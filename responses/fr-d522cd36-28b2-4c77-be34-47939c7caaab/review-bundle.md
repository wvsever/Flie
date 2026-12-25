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
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-99d01b58-b224-45b1-9a64-326855c98f37

- inputSha256: `f53f1bb8958abc716a6a44cad1a620e4ab8a11a74712102f30345fc78d0375f5`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-057d70cc8161df5b2bdd5efd (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-33fd99c215c92a09ee43d368 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d745bfdae347ea85bedc3c90 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-4a8be6dfb13e8b591321e4e4 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-209096728ac1d75584593ac1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99d01b58-b224-45b1-9a64-326855c98f37","kind":"threshold","title":"Historical rule (premium applications made from 1 July 2025 to 28 February 2026): ministerial decree of 26 June 2025 on energy premiums, annex 1 (heat pumps in premium dwellings and residential buildings): geothermal A++ and air-to-water A+ up to 70 kW, above that Ns at least 150% and 123%; air-to-air A+ below 12 kW and Ns at least 137% above 12 kW; hybrid air-to-water package at least 110%","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"1. Geothermisch A++ A++ 150% <= Ns\n2. Lucht/water A+ A+ 123% <= Ns\n3. Lucht/lucht A+ 137% <= Ns 137% <= Ns\n4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-effici"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing."},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e10","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-d745bfdae347ea85bedc3c90","quote":"e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e11","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"<= 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e12","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***"},{"id":"e13","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-057d70cc8161df5b2bdd5efd","quote":"** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;\n*** als volgt wordt vastgelegd:\nNs = COP/2,5\nwaarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511"},{"id":"e14","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling."}],"actor":{"text":"Premium applicant for a heat pump in a (new) premium dwelling, residential building or collective residential building, and the installer.","evidenceIds":["e10"]},"action":{"text":"To qualify for the premium, the heat pump meets the minimum European product label, seasonal efficiency (Ns) or package label of annex 1 for its type and power class.","evidenceIds":["e10","e1","e2"]},"conditions":[{"text":"Power classes in annex 1: below 12 kW; above 12 up to 70 kW; above 70 kW. The table does not literally cover a heat pump of exactly 12 kW (the annex 2 table reads \"up to and including 12 kW\").","evidenceIds":["e2","e11"]},{"text":"Hybrid air-to-water: a European package label with a minimum seasonal space-heating efficiency of 110% under average climate conditions for the combination of gas boiler, heat pump and control.","evidenceIds":["e1","e14"]}],"exceptions":[{"text":"A solar thermal system is not counted for the hybrid minimum.","evidenceIds":["e3"]},{"text":"An air-to-air heat pump without a European product label for the combination of outdoor and indoor units follows point 3 of the annex 2 table instead of the label: at least 160% up to and including 12 kW (Regulation (EU) 206/2012), at least 137% above 12 kW, with Ns = COP/2.5 measured under EN 14511.","evidenceIds":["e4","e11","e12","e13"]}],"timing":[{"text":"Only for premium applications made from 1 July 2025 up to and including 28 February 2026. The 2025 decree started on 1 July 2025; applications made before that day follow the decree of 20 May 2022. The decree of 25 February 2026 repeals it from 1 March 2026 and keeps it for applications made before that day. A file from this period is still judged by these rules.","evidenceIds":["e5","e9","e6","e7","e8"]}],"quantities":[{"text":"Geothermal: label A++ below 12 kW and above 12 up to 70 kW; Ns at least 150% above 70 kW.","evidenceIds":["e1","e2"]},{"text":"Air-to-water: label A+ below 12 kW and above 12 up to 70 kW; Ns at least 123% above 70 kW.","evidenceIds":["e1","e2"]},{"text":"Air-to-air: label A+ below 12 kW; Ns at least 137% above 12 kW.","evidenceIds":["e1","e2"]},{"text":"Hybrid air-to-water: package Ns at least 110% in every class.","evidenceIds":["e1","e2"]}],"limitations":["Source: the ministerial decree of 26 June 2025 in the Belgian Official Gazette (archived), in force from 1 July 2025 and repealed from 1 March 2026; changes in between were not checked. The premium articles themselves (6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energiebesluit of 19 November 2010: amounts, minimum values, who may apply) are not part of this record.","Applications made from 1 March 2026 follow annex 1 of the decree of 25 February 2026: see lk-2012e33e-179e-4109-979d-ad65cd9fa16c. Its label and percentage minimums are the same per class, but an air-to-air heat pump without a label for the unit combination then needs at least 160%, with no separate 137% for larger units. For applications before 1 July 2025 see lk-b9b3730c-564c-44cb-9e4b-50804032b2ec.","The table was read from flattened text; check the columns against the official PDF before use. Heat pumps in other buildings follow annex 2 (see lk-665d13f9-75c6-4b88-9208-f98b4789adad). The other heat-pump rules of art. 3, 1° are in lk-f856a210-f75c-48d5-909f-4ce7b12d538d.","A premium file is the client's application. A contractor can keep the data that its signed certificate must contain, but this record does not say that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e5","e9"],"note":"Art. 8 of the ministerial decree of 26 June 2025. Applications made before 1 July 2025 stay under the decree of 20 May 2022 (art. 7)."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e6","e7","e8"],"note":"Exclusive, by date of the premium application: repealed by art. 7 of the ministerial decree of 25 February 2026, in force on 1 March 2026 (art. 9)."},"repeal":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e6","e8"],"note":"Arts. 7 and 9 of the ministerial decree of 25 February 2026."},"transitional":[{"text":"The 2025 rules keep applying to premium applications made before 1 March 2026 (art. 8 of the decree of 25 February 2026).","evidenceIds":["e7"]}],"verifiedOn":"2026-12-25"}}
```

## lk-b9b3730c-564c-44cb-9e4b-50804032b2ec

- inputSha256: `d7b7428cd8a0eb8df617ba0c8c7d1fbedd2430898032aafd1f7a875700a2de9c`
- dependencyDigests: `{}`
- passages: flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-f1274791b7c161803bf19aab (context), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-8d1089a366c1b0afc842a037 (cited), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-748434190879ada7fbeb3389 (context), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-9949d349e59fe04799a2a6ab (context), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-953f616ce88b177c22846374 (cited), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-308926deec9f2c2b40dc6607 (cited), flemish-energy-premiums-amendment-ministerial-decree-2022-06-29/p-602479ef2efd8666a21bcc5f (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-c14017dfad418b0fa86ae148 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-3fcb11d03e76e14679ede163 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-84b6c25ce6ec732945340123 (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-2f359b24198a90836dcdd65b (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-68544565f8d8ff6c0aba4f81 (context), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-51d83118986700a1b6a16f0d (cited), flemish-energy-premiums-amendment-ministerial-decree-2024-04-15/p-70c2c4c59c729a351b60e8e8 (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-a8143d958a0c25d1bef9ef0d (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-a0c198f84288a15582527614 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-8f25ad6805be39b5d97ae7f1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-56b1af6a0d609d6b5c4022f2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-366ffa492b817df8c66ea865 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-fba1cfffaee26cc9df3f9a5a (context), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-216fc9b6b8b337109ab5a7f8 (cited), flemish-energy-premiums-ministerial-decree-2022-05-20-last-version/p-cc2326afa63b911a5eee9200 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9b3730c-564c-44cb-9e4b-50804032b2ec","kind":"obligation","title":"Historical rule (premium applications made before 1 July 2025; in force from 1 July 2022): ministerial decree of 20 May 2022 on energy premiums, art. 3, 2° and annex 1, for heat pumps in premium dwellings and residential buildings: minimum label or efficiency (stricter table for large heat pumps under the decree of 15 April 2024), air-to-water as the only central heating, no active cooling except with solar panels and as the only central heating, at most 55 °C, and validation by a certified person","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning"},{"id":"e2","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;"},{"id":"e3","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is;"},{"id":"e4","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"d) in afwijking van 2°, c) en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag een fotovoltaïsche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is"},{"id":"e5","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e6","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;"},{"id":"e7","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;"},{"id":"e8","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-8d1089a366c1b0afc842a037","quote":"h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;"},{"id":"e9","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-953f616ce88b177c22846374","quote":"1. Geothermisch A++\n2. Lucht/water A+\n3. Lucht/lucht A+"},{"id":"e10","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-308926deec9f2c2b40dc6607","quote":"4. Hybride lucht/water 110% <= Ns*"},{"id":"e11","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-3fcb11d03e76e14679ede163","quote":"Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW\n1.Geothermisch A++ A++ 150% <= Ns\n2. Lucht/water A+ A+ 123% <= Ns\n3. Lucht/lucht A+ 137% <= Ns 137% <= Ns\n4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*"},{"id":"e12","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-953f616ce88b177c22846374","quote":"Art. 7. Dit besluit treedt in werking op 1 juli 2022."},{"id":"e13","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-84b6c25ce6ec732945340123","quote":"Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025."},{"id":"e14","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2024-04-15","passageId":"p-51d83118986700a1b6a16f0d","quote":"Inwerkingtreding :\n3 mei 2024\n1 januari 2025"},{"id":"e15","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20-last-version","passageId":"p-a0c198f84288a15582527614","quote":"(1)<MB 2024-04-15/04, art. 7, 003; Inwerkingtreding : 01-01-2025>"},{"id":"e16","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-308926deec9f2c2b40dc6607","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing."},{"id":"e17","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-308926deec9f2c2b40dc6607","quote":"3. Lucht/lucht 160% <= Ns ** 137% <= Ns * * * 137% <= Ns * * *"},{"id":"e18","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-56b1af6a0d609d6b5c4022f2","quote":"Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven."},{"id":"e19","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-366ffa492b817df8c66ea865","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025."},{"id":"e20","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-46afd83410b5a3d2fc87313c","quote":"Art. 8. Dit besluit treedt in werking op 1 juli 2025."},{"id":"e21","sourceId":"flemish-energy-premiums-ministerial-decree-2022-05-20-last-version","passageId":"p-216fc9b6b8b337109ab5a7f8","quote":"(1)<MB 2024-04-15/04, art. 3, 003; Inwerkingtreding : 03-05-2024>"},{"id":"e22","sourceId":"flemish-energy-premiums-amendment-ministerial-decree-2022-06-29","passageId":"p-308926deec9f2c2b40dc6607","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie."}],"actor":{"text":"Premium applicant and heat-pump installer under the 2022 decree.","evidenceIds":["e5","e8"]},"action":{"text":"To qualify for the premium, the heat pump met the technical rules below and a certified person validated the quality of the installation.","evidenceIds":["e5","e3","e7","e8"]},"conditions":[{"text":"Active cooling irreversibly disabled. This can only be shown by the fact that 'reversible' is a product option not provided in the heat pump, or that the heat pump is not reversible as standard.","evidenceIds":["e3"]},{"text":"Annex 1 applies to premium dwellings, residential buildings and collective residential buildings, existing or new; other buildings follow annex 2.","evidenceIds":["e5","e6"]},{"text":"An air-to-water heat pump (with any integrated legionella resistance heating) is the only central heating of the building.","evidenceIds":["e1"]},{"text":"A hybrid air-to-water heat pump combines a new electric air-to-water heat pump, used at least for space heating, with a new or existing gas condensing boiler on the same emission system, both run by a common control that selects the most efficient generator or generators.","evidenceIds":["e2"]},{"text":"Maximum emission temperature 55 °C.","evidenceIds":["e7"]},{"text":"The person validating the installation holds a certificate of competence under Energiebesluit art. 8.5.1, § 1, 6° or 7°.","evidenceIds":["e8"]}],"exceptions":[{"text":"Cooling allowed for final invoices from 1 July 2022 if a PV installation is registered with Fluvius on the application date and the heat pump is the only central heating.","evidenceIds":["e4"]},{"text":"For an air-to-air heat pump without a European product label for the combination of outdoor and indoor units, the calculation method for air-to-air heat pumps of annex 2, point 3, applies instead of the label. Annex 2 requires a seasonal efficiency of at least 160% up to 12 kW and at least 137% above.","evidenceIds":["e16","e17"]},{"text":"A solar thermal system does not count towards the 110% of a hybrid package.","evidenceIds":["e22"]}],"timing":[{"text":"In force from 1 July 2022: the replaced art. 3, 2° and annex 1 started on the same day as the decree of 20 May 2022 itself.","evidenceIds":["e12"]},{"text":"Ended for new applications on 1 July 2025: the decree of 26 June 2025 repeals the 2022 decree from that day and keeps it only for premium applications made before it.","evidenceIds":["e18","e19","e20"]},{"text":"UNKNOWN: the start of the 2024 table, either 3 May 2024 or 1 January 2025. Art. 8 of the decree of 15 April 2024 sets 1 January 2025 only for arts. 1, 2, 5 and 6, not for art. 7, which holds the table. Justel gives 3 May 2024 and 1 January 2025 for the decree; its consolidated text marks art. 3, which also is not named in art. 8, with 3 May 2024, but the table with 1 January 2025. So the first table applied at least up to and including 2 May 2024, and the 2024 table at the latest from 1 January 2025.","evidenceIds":["e13","e14","e15","e21"]}],"quantities":[{"text":"First table, from 1 July 2022 at least up to and including 2 May 2024: geothermal A++, air-to-water A+, air-to-air A+; hybrid air-to-water package at least 110%.","evidenceIds":["e9","e10","e12","e14"]},{"text":"Table of the decree of 15 April 2024, at the latest from 1 January 2025 up to and including 30 June 2025, by power class (below 12 kW; above 12 up to 70 kW; above 70 kW): geothermal A++, A++, at least 150%; air-to-water A+, A+, at least 123%; air-to-air A+, at least 137%, at least 137%; hybrid package at least 110% in each class.","evidenceIds":["e11","e14","e15","e19"]}],"limitations":["Sources: the archived ministerial decrees of 29 June 2022 and 15 April 2024, the last consolidated version of the decree of 20 May 2022, and the decree of 26 June 2025. The original art. 3, 2° and annexes of 20 May 2022 were replaced on the day they would have started.","For an application between 3 May 2024 and 31 December 2024 it is open which table applies; no choice is made here. The 2024 table reads \"< 12 kW\" and \"> 12kW\", so exactly 12 kW is not literally covered; annex 2 reads \"up to and including 12 kW\".","Applications made from 1 July 2025 to 28 February 2026: see lk-99d01b58-b224-45b1-9a64-326855c98f37 (annex 1) and lk-f856a210-f75c-48d5-909f-4ce7b12d538d (other rules; no solar panels needed any more for the cooling exception). From 1 March 2026: lk-2012e33e-179e-4109-979d-ad65cd9fa16c.","Art. 3, 2°, i) lists the data of the premium file; that list is not repeated here. Heat pumps in other buildings followed annex 2.","A premium file is the client's application; this record does not say that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e12"],"note":"Art. 7 of the ministerial decree of 29 June 2022, which put the present wording of art. 3, 2° and annex 1 in place. The table of annex 1 was replaced later; that start date is open (3 May 2024 or 1 January 2025), see the timing."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e18","e19","e20"],"note":"Exclusive, by date of the premium application: repealed by art. 6 of the ministerial decree of 26 June 2025, in force on 1 July 2025 (art. 8)."},"repeal":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e18","e20"],"note":"Arts. 6 and 8 of the ministerial decree of 26 June 2025."},"transitional":[{"text":"The 2022 rules keep applying to premium applications made before 1 July 2025 (art. 7 of the decree of 26 June 2025).","evidenceIds":["e19"]}],"verifiedOn":"2026-12-25"}}
```

## lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f

- inputSha256: `3fbcf16a08898dfc27a444ed5155571a295f049a82365f1192db1afccbbc7850`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-d4f74cdff26d9c7fd103325e (context), flemish-lez-annex-gazette-2017-05-09/p-d4a2bdf1228a449ba32084ec (cited), flemish-lez-annex-gazette-2017-05-09/p-705ac220b378cbd143c264ed (context), flemish-lez-annex-gazette-2017-05-09/p-c7bd172454394d5abc4162e7 (context), flemish-lez-annex-gazette-2017-05-09/p-3c4285f5ca822ce64dfc478b (cited), flemish-lez-annex-gazette-2017-05-09/p-fd003e7a9e7bc2172a13c744 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (cited), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2019-09-06/p-f9d7bbacd636fb4df66f7147 (context), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f","kind":"deadline","title":"Flemish low-emission zones, correcting the LEZ database, historical rule until 31 December 2019 (government decree of 26 February 2016, art. 2 § 5, as replaced by the decree of 31 March 2017): if the EEC certificate of conformity or another document accepted by a public authority showed another emission norm, category or fuel type than the LEZ database held, the vehicle holder could have the database corrected by registering with the municipality that runs the LEZ, at the latest 24 hours after entering the LEZ; the registration served only the LEZ and did not change the DIV vehicle registration data. Since 1 January 2020 registration is possible until the day after entering","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4a2bdf1228a449ba32084ec","quote":"§ 5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4a2bdf1228a449ba32084ec","quote":"is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4a2bdf1228a449ba32084ec","quote":"titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4a2bdf1228a449ba32084ec","quote":"de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4a2bdf1228a449ba32084ec","quote":"invoert, uiterlijk 24 uur na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4a2bdf1228a449ba32084ec","quote":"de gegevens in de databank van DIV niet."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3c4285f5ca822ce64dfc478b","quote":"auprès de la commune qui instaure une ZBE sur son territoire, au plus tard 24 heures après l’entrée dans la ZBE. Cet"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 5 wordt de zinsnede \"24 uur\" vervangen door de woorden \"de dag\" en worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;"},{"id":"e14","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"}],"actor":{"text":"Holder of a vehicle whose LEZ database record shows a wrong emission norm, category or fuel type.","evidenceIds":["e3"]},"action":{"text":"Until 31 December 2019 could have the record corrected, using the certificate of conformity or another document accepted by a public authority, by registering with the municipality that runs the LEZ.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"A certificate of conformity or other publicly accepted document shows another norm, category or fuel type than the LEZ database.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"The registration counts only for the LEZ and does not change the DIV registration data.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Under the 2017 wording, at the latest 24 hours after entering a LEZ (French: 24 heures).","evidenceIds":["e5","e7"]},{"text":"The 24-hour limit applied until 31 December 2019: from 1 January 2020 the decree of 6 September 2019 replaced '24 uur' by 'de dag'; the sentence on regularisation conditions for late registration was added by the decree of 22 September 2023 from 27 April 2024.","evidenceIds":["e8","e12","e9","e13","e10","e11"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…). This is the 2017 wording, kept as history: it is not the current text.","Successor: the wording in force from 15 December 2025 is covered by proposition lk-47e281fc-b2e5-4348-9642-409303d20271 (art. 2 §§ 3-6). The amending decrees are recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f (2019), lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 (2023) and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4 (2024); the 2023 access stages, in force from 27 April 2024 to 14 December 2025, are in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036. The decree of 31 March 2017 states no date of entry into force; how the start of 19 May 2017 was found is explained in the period of this record. The amending decrees settle when the wording ended. The French text in the same Gazette issue is printed under the heading 'TRADUCTION', as a translation of the Dutch decree.","Superseded: the Codex consolidation (source flemish-lez-government-decree-2016, passage p-761ac3c954463815e1dbd353) sets the limit at 'uiterlijk de dag na het betreden van een LEZ', refers to the Kruispuntbank instead of the DIV database and lets municipalities set further conditions for late registration. The 24-hour limit quoted here is history since 1 January 2020.","For Flie this is relevant only as background for a company that records LEZ facts per vehicle; Flie submits nothing to a municipality.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e14","e15","e16"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e12","e8","e9"],"note":"Exclusive. From 1 January 2020 the 24 hours were replaced by \"the day\" after entering (decree of 6 September 2019, art. 2, 11°, and art. 6). The current rule is in lk-47e281fc-b2e5-4348-9642-409303d20271."},"verifiedOn":"2026-12-25"}}
```

## lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7

- inputSha256: `7c501df0460a5e07300a743df2010673540111aa09e8d47f85e09474206777b5`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-d4a2bdf1228a449ba32084ec (context), flemish-lez-annex-gazette-2017-05-09/p-705ac220b378cbd143c264ed (cited), flemish-lez-annex-gazette-2017-05-09/p-5e6fbdd4f9411a4059707ad1 (cited), flemish-lez-annex-gazette-2017-05-09/p-5cbd5e47d7212c4a9594cbe4 (context), flemish-lez-annex-gazette-2017-05-09/p-fd003e7a9e7bc2172a13c744 (context), flemish-lez-annex-gazette-2017-05-09/p-6b21721037ac0ac9d82657f8 (cited), flemish-lez-annex-gazette-2017-05-09/p-b273723084c52b64f2ef9d98 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (cited), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2019-09-06/p-f9d7bbacd636fb4df66f7147 (context), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7","kind":"definition","title":"Flemish low-emission zones, 2017 definitions, historical rule until 26 April 2024 (government decree of 26 February 2016, art. 2 § 6, as replaced by the decree of 31 March 2017): emission stages I to IV were the norms for non-road mobile machinery engines (Directive 97/68/EC; stage V added from 1 January 2020); Euro I to VI and EEV the norms for heavy transport; Euro 1 to 6d the norms for passenger cars and light trucks (Directive 70/220/EEC, Regulations (EC) 715/2007 and 692/2008); weight classes I to III those of a van in annex I and the reference mass that of art. 3(3) of Regulation 715/2007; a plug-in hybrid was driven by an electric and a combustion engine with batteries fully chargeable from an external source; the emission standards of § 1 were set out in the annex","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-705ac220b378cbd143c264ed","quote":"§ 6. In dit artikel wordt verstaan onder:"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-705ac220b378cbd143c264ed","quote":"1° emissienorm van fase I, II, IIIa, IIIb en IV: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-705ac220b378cbd143c264ed","quote":"2° Euronorm I, II, III, IV, V, EEV en VI: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden,"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-705ac220b378cbd143c264ed","quote":"3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: de norm voor personenwagens en lichte vrachtauto’s die voldoen aan"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5e6fbdd4f9411a4059707ad1","quote":"4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I van de voormelde"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5e6fbdd4f9411a4059707ad1","quote":"5° referentiemassa: de referentiemassa, vermeld in artikel 3, 3, van de voormelde verordening (EG) nr. 715/2007;"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5e6fbdd4f9411a4059707ad1","quote":"7° plug-in-hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor,"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5e6fbdd4f9411a4059707ad1","quote":"waarvoor de energie geleverd wordt aan de elektrische motor door batterijen die volledig opgeladen kunnen worden"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-5e6fbdd4f9411a4059707ad1","quote":"De emissiestandaarden, als vermeld in paragraaf 1, punt 1° tot en met 3°, zijn opgenomen in bijlage."},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-6b21721037ac0ac9d82657f8","quote":"4° catégorie de poids I, II et III : la catégorie de poids d’une camionnette, visée à l’annexe Ire du Règlement (CE)"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 6, 1°, wordt de zinsnede \"en IV\" vervangen door de zinsnede \", IV en V\";"},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 6 wordt punt 8° opgeheven."},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"4° paragraaf 6 wordt vervangen door wat volgt:"},{"id":"e18","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e19","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e20","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"}],"actor":{"text":"Anyone applying the Flemish LEZ access rules to a vehicle.","evidenceIds":["e1"]},"action":{"text":"Until 26 April 2024 read the emission norms, weight classes, reference mass and plug-in hybrid as defined in art. 2 § 6.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10"]},"timing":[{"text":"From 1 January 2020 the decree of 6 September 2019 added stage V and Regulation (EU) 2016/1628 to point 1° and repealed point 8° (wheelchair lift).","evidenceIds":["e11","e15","e16","e12"]},{"text":"The decree of 22 September 2023 replaced § 6 as a whole from 27 April 2024.","evidenceIds":["e17","e13","e14"]}],"quantities":[{"text":"The emission standards of § 1, 1° to 3° are set out in the annex.","evidenceIds":["e9"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…). This is the 2017 wording, kept as history: it is not the current text.","Successor: the wording in force from 15 December 2025 is covered by proposition lk-47e281fc-b2e5-4348-9642-409303d20271 (art. 2 §§ 3-6). The amending decrees are recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f (2019), lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 (2023) and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4 (2024); the 2023 access stages, in force from 27 April 2024 to 14 December 2025, are in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036. The decree of 31 March 2017 states no date of entry into force; how the start of 19 May 2017 was found is explained in the period of this record. The amending decrees settle when the wording ended. The French text in the same Gazette issue is printed under the heading 'TRADUCTION', as a translation of the Dutch decree.","Changed since: the Codex consolidation (source flemish-lez-government-decree-2016, passage p-204aa6b2137addf802d32781) adds stage V and Regulation (EU) 2016/1628, adds Euro VIe, limits the arabic Euro norms to categories M and N, drops the plug-in hybrid definition in favour of 'hybridevoertuig' and adds definitions of residence register and M2/M3 classes. The 2017 definitions quoted here are history: partly since 1 January 2020 and wholly since 27 April 2024.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e18","e19","e20"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e17","e13","e14"],"note":"Exclusive. The decree of 22 September 2023 replaced § 6 as a whole from 27 April 2024. Two parts changed earlier, from 1 January 2020: stage V and Regulation (EU) 2016/1628 were added to point 1° and point 8° was repealed. The current definitions are in the text named in lk-47e281fc-b2e5-4348-9642-409303d20271."},"verifiedOn":"2026-12-25"}}
```

## lk-67011b2d-b791-44e3-a830-19af9a184999

- inputSha256: `a43ddfa05d3ea6255169551cace6016c6ee01d4f350f7b86abe4e6ab1f5a0414`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-1a1b3ef1cb7916630552e175 (context), flemish-lez-annex-gazette-2017-05-09/p-ecef4e10eb0f8029cdd110a9 (cited), flemish-lez-annex-gazette-2017-05-09/p-447299839f12a3c70496ef7b (cited), flemish-lez-annex-gazette-2017-05-09/p-3a0892bbced12c4a14a8ae46 (context), flemish-lez-annex-gazette-2017-05-09/p-022a58ff544e0af7bc9f2ec2 (context), flemish-lez-annex-gazette-2017-05-09/p-d4f74cdff26d9c7fd103325e (cited), flemish-lez-annex-gazette-2017-05-09/p-d4a2bdf1228a449ba32084ec (context), flemish-lez-annex-gazette-2017-05-09/p-82af69c9dfc664b803a7de29 (cited), flemish-lez-annex-gazette-2017-05-09/p-8987b8c47e4de0e88d823278 (cited), flemish-lez-annex-gazette-2017-05-09/p-44a1a8e0aba70db90430f993 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-annex-gazette-2017-05-09/p-a24b375cdb741f61fcd9cf8d (cited), flemish-lez-annex-gazette-2017-05-09/p-208992ccdfc8f32209cad4d8 (context), flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (context), flemish-lez-government-decree-2016/p-cbb1937937a4eed606065065 (cited), flemish-lez-government-decree-2016/p-d767e9a6244b9658522eeb43 (cited), flemish-lez-government-decree-2016/p-b399e5b695586432182a0f88 (context), flemish-lez-government-decree-2016/p-cf8d891e07476c5bd28d61e3 (cited), flemish-lez-government-decree-2016/p-761ac3c954463815e1dbd353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67011b2d-b791-44e3-a830-19af9a184999","kind":"definition","title":"Flemish low-emission zones, unknown Euro norm of cars, vans and M2 vehicles (government decree of 26 February 2016, art. 2 § 3, 1° to 3°, and § 4; in this form since 1 January 2020): a norm that is not in the Crossroads Bank for Vehicles (Belgian vehicles), or not on the registration certificate or in the reachable foreign registers (foreign vehicles), is derived from the date of first registration in Belgium or abroad; for M1 euro 1 from 1 July 1992, euro 2 from 1 January 1997, euro 3 from 1 January 2001, euro 4 from 1 January 2006, euro 5 from 1 January 2011, euro 6 from 1 September 2015, euro 6d-temp from 1 September 2019, euro 6d from 1 January 2021; for N1 weight class I euro 1 from 1 October 1994, euro 2 from 1 January 1998, then the M1 dates; for M2 and N1 weight classes II and III euro 1 from 1 October 1994, euro 2 from 1 January 1998, then one year later than M1 from euro 3 on; the derived norm is entered in the LEZ database","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"§ 3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat. De volgende data worden"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"1° voor voertuigen van de categorie M1:"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 juli 1992 tot en met 31 december 1996 euro 1"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 januari 2021 euro 6d"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"2° voor voertuigen van de categorie N1, gewichtsklasse I:"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"vanaf 1 september 2016 tot en met 31 augustus 2020 euro 6"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"vanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"vanaf 1 januari 2022 euro 6d"},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-d4f74cdff26d9c7fd103325e","quote":"§ 4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt"},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-8987b8c47e4de0e88d823278","quote":"du 1 septembre 2016 au 31 décembre 2021 euro 6d-temp"},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e20","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e22","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e23","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 3 worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e24","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"de woorden \"of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ\" ingevoegd;"},{"id":"e25","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:"},{"id":"e26","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 januari 1997 tot en met 31 december 2000 euro 2"},{"id":"e27","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"vanaf 1 januari 1998 tot en met 31 december 2000 euro 2"},{"id":"e28","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"vanaf 1 januari 2001 tot en met 31 december 2005 euro 3"},{"id":"e29","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1\nvanaf 1 januari 1998 tot en met 31 december 2001 euro 2\nvanaf 1 januari 2002 tot en met 31 december 2006 euro 3"},{"id":"e30","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-82af69c9dfc664b803a7de29","quote":"du 1er janvier 2015 au 31 août 2019 euro 6"},{"id":"e31","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a24b375cdb741f61fcd9cf8d","quote":"du 1 janvier 2015 au 31 août 2019 euro 6"},{"id":"e32","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig."},{"id":"e33","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ."},{"id":"e34","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"1° voor voertuigen van de categorie M1:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 juli 1992 tot en met 31 december 1996 euro 1\nvanaf 1 januari 1997 tot en met 31 december 2000 euro 2\nvanaf 1 januari 2001 tot en met 31 december 2005 euro 3\nvanaf 1 januari 2006 tot en met 31 december 2010 euro 4\nvanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5\nvanaf 1 september 2015 tot en met 31 augustus 2019 euro 6\nvanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp\nvanaf 1 januari 2021 euro 6d"},{"id":"e35","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"2° voor voertuigen van de categorie N1, gewichtsklasse I:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1994 tot en met 31 december 1997 euro 1\nvanaf 1 januari 1998 tot en met 31 december 2000 euro 2\nvanaf 1 januari 2001 tot en met 31 december 2005 euro 3\nvanaf 1 januari 2006 tot en met 31 december 2010 euro 4\nvanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5\nvanaf 1 september 2015 tot en met 31 augustus 2019 euro 6\nvanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp"},{"id":"e36","sourceId":"flemish-lez-government-decree-2016","passageId":"p-d767e9a6244b9658522eeb43","versionId":"1535122","versionStart":"2025-12-15","quote":"vanaf 1 januari 2021 euro 6d"},{"id":"e37","sourceId":"flemish-lez-government-decree-2016","passageId":"p-d767e9a6244b9658522eeb43","versionId":"1535122","versionStart":"2025-12-15","quote":"3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1994 tot en met 31 december 1997 euro 1\nvanaf 1 januari 1998 tot en met 31 december 2001 euro 2\nvanaf 1 januari 2002 tot en met 31 december 2006 euro 3\nvanaf 1 januari 2007 tot en met 31 december 2011 euro 4\nvanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5\nvanaf 1 september 2016 tot en met 31 augustus 2020 euro 6\nvanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp\nvanaf 1 januari 2022 euro 6d"},{"id":"e38","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cf8d891e07476c5bd28d61e3","versionId":"1535122","versionStart":"2025-12-15","quote":"§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank."}],"actor":{"text":"LEZ database administration and holders of M1, N1 and M2 vehicles whose Euro norm is not known.","evidenceIds":["e1","e5","e10","e12"]},"action":{"text":"An unknown Euro norm is derived from the date of first registration in Belgium or abroad using the tables, and the derived norm is entered in the LEZ database.","evidenceIds":["e32","e38","e1","e2","e17"]},"conditions":[{"text":"The norm counts as unknown for a Belgian vehicle when it is not in the Crossroads Bank for Vehicles, and for a foreign vehicle when it is not on the registration certificate or not in the foreign registers that can be reached through the national contact point.","evidenceIds":["e33","e23","e24"]}],"timing":[{"text":"Euro 2 starts on 1 January 1997 for M1 and on 1 January 1998 for N1 class I, M2 and N1 classes II and III. Euro 3 starts on 1 January 2001 for M1 and N1 class I and on 1 January 2002 for M2 and N1 classes II and III.","evidenceIds":["e26","e27","e28","e29"]},{"text":"M1 and N1 class I: euro 6 from 1 September 2015, euro 6d-temp from 1 September 2019, euro 6d from 1 January 2021 (first registration dates); M2 and N1 classes II and III: euro 6 from 1 September 2016, euro 6d-temp from 1 September 2020, euro 6d from 1 January 2022.","evidenceIds":["e7","e8","e9","e14","e15","e16"]},{"text":"The French text gives 1 September 2016 instead of 1 September 2020 as the start of euro 6d-temp for M2 and N1 classes II and III, overlapping the euro 6 row.","evidenceIds":["e18"]},{"text":"Until 31 December 2019 the wording of the decree of 31 March 2017 applied: a norm was unknown for a Belgian vehicle when it was not in the DIV database and for a foreign vehicle when it was not on the registration certificate. The decree of 6 September 2019 changed that test from 1 January 2020 and left tables 1° to 3° unchanged; the decree of 22 September 2023 replaced only table 4° of § 3 from 27 April 2024.","evidenceIds":["e3","e4","e19","e23","e24","e20","e21","e22","e25"]},{"text":"The French tables for M1 and N1 class I start euro 6 on 1 January 2015 instead of 1 September 2015, overlapping their euro 5 rows.","evidenceIds":["e31","e30"]}],"quantities":[{"text":"M1, date of first registration: 1 July 1992 to 31 December 1996 euro 1; 1 January 1997 to 31 December 2000 euro 2; 1 January 2001 to 31 December 2005 euro 3; 1 January 2006 to 31 December 2010 euro 4; 1 January 2011 to 31 August 2015 euro 5; 1 September 2015 to 31 August 2019 euro 6; 1 September 2019 to 31 December 2020 euro 6d-temp; from 1 January 2021 euro 6d.","evidenceIds":["e34","e5","e6"]},{"text":"N1 weight class I: 1 October 1994 to 31 December 1997 euro 1; 1 January 1998 to 31 December 2000 euro 2; from 1 January 2001 the same dates as M1.","evidenceIds":["e35","e36","e10","e11"]},{"text":"M2 and N1 weight classes II and III: 1 October 1994 to 31 December 1997 euro 1; 1 January 1998 to 31 December 2001 euro 2; 1 January 2002 to 31 December 2006 euro 3; 1 January 2007 to 31 December 2011 euro 4; 1 January 2012 to 31 August 2016 euro 5; 1 September 2016 to 31 August 2020 euro 6; 1 September 2020 to 31 December 2021 euro 6d-temp; from 1 January 2022 euro 6d.","evidenceIds":["e37","e12","e13"]}],"limitations":["The tables are quoted twice: from the Codex Vlaanderen consolidation of the government decree of 26 February 2016 on low-emission zones (flemish-lez-government-decree-2016, art. 2 in the version from 15 December 2025), which is the current text, and from the decree of 31 March 2017 that introduced them (flemish-lez-annex-gazette-2017-05-09, Belgian Official Gazette of 9 May 2017). The dates are the same in both.","The general rule of art. 2 §§ 3-6 is also in lk-47e281fc-b2e5-4348-9642-409303d20271; this record adds the full tables for light vehicles. The amending decrees are recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f (2019), lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 (2023) and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4 (2024). The French text in the Gazette of 9 May 2017 is printed under the heading 'TRADUCTION', as a translation of the Dutch decree.","The Dutch and French texts differ on the euro 6d-temp start date for M2 and N1 weight classes II and III (1 September 2020 against 1 September 2016). The French text is the translation printed with the Dutch decree, its date makes the euro 6d-temp row overlap the euro 6 row, and the Dutch consolidation in force from 15 December 2025 (source flemish-lez-government-decree-2016, passage p-d767e9a6244b9658522eeb43) has 1 September 2020; the Dutch date is the one claimed here. The difference changes no Flie behaviour and is recorded here only.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e19","e23","e24","e20"],"note":"Since 1 January 2020 the test for an unknown norm refers to the Crossroads Bank for Vehicles and the foreign registers (decree of 6 September 2019, art. 2, 8° and 9°, and art. 6). The tables themselves are older: they came with the decree of 31 March 2017, with another test for an unknown norm."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The current consolidated text (version from 15 December 2025) holds the same tables."},"verifiedOn":"2026-12-25"}}
```

## lk-676dac31-6049-4efc-8015-6664d1c266d2

- inputSha256: `483cd60b3695f49bbb5947aed5421531ffb9b4892305de889871efc5ac5f13dd`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e599f9b34ce1ac02d6c8b6f3 (context), flemish-lez-annex-gazette-2017-05-09/p-692af48874a96e5f1992cafd (cited), flemish-lez-annex-gazette-2017-05-09/p-1f570dad8e3b1c38b2ae90b8 (context), flemish-lez-annex-gazette-2017-05-09/p-e13c763ff0f3679c9af18ca7 (cited), flemish-lez-annex-gazette-2017-05-09/p-1a1b3ef1cb7916630552e175 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-676dac31-6049-4efc-8015-6664d1c266d2","kind":"exception","title":"Flemish low-emission zones, vehicles always admitted, historical rule until 26 April 2024 (government decree of 26 February 2016, art. 2 § 1, 4°, as replaced by the decree of 31 March 2017): regardless of category and Euro norm, a LEZ admitted electric vehicles, plug-in hybrids emitting at most 50 g CO2 per km and hydrogen vehicles, priority vehicles under art. 37 of the Road Code, exceptional vehicles under art. 3 of the royal decree of 2 June 2010 holding a valid permit, armed-forces vehicles, certain vehicles of holders of the special card of art. 27.4.3 of the Road Code or adapted for transporting persons with disabilities, vehicles with a wheelchair lift, and mobile cranes as referred to in art. 1, § 1, 9 of the royal decree of 15 March 1968; since 27 April 2024 plug-in hybrids are no longer in the list","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"4° in afwijking van punt 1°, 2° en 3° zijn alle voertuigen behorende tot de hiernavolgende opsomming steeds"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"a) de elektrische voertuigen, plug-in-hybridevoertuigen met een maximale CO2-uitstoot van 50 gram per kilometer"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"of met waterstof aangedreven voertuigen;"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"c) uitzonderlijke voertuigen, vermeld in artikel 3 van het Koninklijk besluit van 2 juni 2010 betreffende het"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"d) de voertuigen van de krijgsmacht;"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op hetzelfde adres"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap, waarvoor een goedkeuring"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e13c763ff0f3679c9af18ca7","quote":"g) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e13c763ff0f3679c9af18ca7","quote":"h) de voertuigen die uitgerust zijn met een rolstoellift en die geen voertuigen zijn als vermeld in punt e), f) of g)."},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e13c763ff0f3679c9af18ca7","quote":"i) mobiele kranen als vermeld in artikel 1, § 1, 9, van het koninklijk besluit van 15 maart 1968."},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e13c763ff0f3679c9af18ca7","quote":"De toegang geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2°;"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e18","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"vervangen door de zin \"De toegang geldt voor vijf jaar;\";"},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e20","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"a) elektrische voertuigen of door waterstof aangedreven voertuigen;"},{"id":"e22","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e23","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e24","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"}],"actor":{"text":"Holder or driver of a vehicle in one of the listed groups.","evidenceIds":["e1"]},"action":{"text":"Until 26 April 2024 the vehicle was always admitted to a LEZ, by derogation from the category and Euro-norm criteria.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e12"]},"conditions":[{"text":"Exceptional vehicles only with a valid permit.","evidenceIds":["e5","e6"]},{"text":"Plug-in hybrids only with at most 50 g CO2 per km.","evidenceIds":["e2"]}],"exceptions":[{"text":"Vehicles of special-card holders, vehicles adapted for persons with disabilities and vehicles with a wheelchair lift were admitted under further conditions in points e) to h), some only until the next change of the access conditions.","evidenceIds":["e8","e9","e10","e11","e13"]}],"timing":[{"text":"From 1 January 2020 the decree of 6 September 2019 made the access under points e) and f) last five years instead of until the next change of the access conditions, extended f) to vehicles adapted for driving by a person with a disability, redefined the wheelchair lift of h) and added point j) (T under 130 kW until 31 December 2028).","evidenceIds":["e14","e18","e19","e15"]},{"text":"The decree of 22 September 2023 replaced § 1 from 27 April 2024; its point a) lists only electric and hydrogen vehicles, so plug-in hybrids of at most 50 g CO2/km were admitted under the 2017 list until 26 April 2024.","evidenceIds":["e20","e21","e16","e17"]}],"quantities":[{"text":"50 g CO2 per km for plug-in hybrids.","evidenceIds":["e2"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…). This is the 2017 wording, kept as history: it is not the current text.","Successor: the wording in force from 15 December 2025 is covered by proposition lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 (art. 2 § 1, 4°). The amending decrees are recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f (2019), lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 (2023) and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4 (2024); the 2023 access stages, in force from 27 April 2024 to 14 December 2025, are in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036. Points m) and n) (vehicles over thirty years) were added by the 2024 decree. The decree of 31 March 2017 states no date of entry into force; how the start of 19 May 2017 was found is explained in the period of this record. The amending decrees settle when the wording ended. The French text in the same Gazette issue is printed under the heading 'TRADUCTION', as a translation of the Dutch decree.","Superseded: in the current wording (decree of 28 November 2025, source flemish-lez-government-decree-2025-11-28, passage p-b6f2c08f8db2b3ab8b7bdbf2) point 4°, a) admits only electric and hydrogen vehicles, hybrids are admitted on the basis of their combustion engine, mobile cranes are referenced as art. 1, § 2, 74 of the royal decree of 15 March 1968 (point k)), and points l) to n) were added (T under 130 kW until 2030, vehicles over thirty years old). The 2017 list quoted here is history.","The details of points e) to h) (special card, address of the plate holder, duration of the access) were not reproduced; for a construction company the relevant groups are mainly exceptional vehicles with a permit and mobile cranes.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e22","e23","e24"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e20","e16","e17"],"note":"Exclusive. The decree of 22 September 2023 replaced § 1 as a whole from 27 April 2024. Points e), f) and h) changed and point j) was added from 1 January 2020 (see the timing). The current list is in lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3."},"verifiedOn":"2026-12-25"}}
```

## lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65

- inputSha256: `0167ccbec7af8023df9bcfeb45461539e063fae45531cfce0907607fe9937ac1`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-ecef4e10eb0f8029cdd110a9 (cited), flemish-lez-annex-gazette-2017-05-09/p-447299839f12a3c70496ef7b (cited), flemish-lez-annex-gazette-2017-05-09/p-3a0892bbced12c4a14a8ae46 (cited), flemish-lez-annex-gazette-2017-05-09/p-1a1b3ef1cb7916630552e175 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (context), flemish-lez-annex-gazette-2017-05-09/p-022a58ff544e0af7bc9f2ec2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65","kind":"definition","title":"Flemish low-emission zones, unknown Euro norm of N2 vehicles up to 2610 kg reference mass, historical table until 26 April 2024 (government decree of 26 February 2016, art. 2 § 3, 4°, as replaced by the decree of 31 March 2017): the norm was derived from the date of first registration: euro I from 1 October 1993, euro II from 1 October 1996, euro III from 1 October 2001, euro IV from 1 October 2006, euro V from 1 January 2012 and euro VI from 1 September 2016","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-447299839f12a3c70496ef7b","quote":"4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:"},{"id":"e8","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 oktober 1993 tot en met 30 september 1996 euro I\nvanaf 1 oktober 1996 tot en met 30 september 2001 euro II\nvanaf 1 oktober 2001 tot en met 30 september 2006 euro III\nvanaf 1 oktober 2006 tot en met 31 december 2011 euro IV\nvanaf 1 januari 2012 tot en met 31 augustus 2016 euro V\nvanaf 1 september 2016 euro VI"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"§ 3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat. De volgende data worden"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 3 worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5\nvanaf 1 september 2016 tot en met 31 december 2021 euro 6\nVanaf 1 januari 2022 euro 6d"}],"actor":{"text":"LEZ database administration and holders of N2 vehicles with a reference mass of at most 2610 kg whose emission norm was not known.","evidenceIds":["e12","e1"]},"action":{"text":"Until 26 April 2024 the unknown norm was derived from the date of first registration using this table.","evidenceIds":["e12","e2","e1","e11"]},"conditions":[{"text":"Until 31 December 2019 the norm was unknown for a Belgian vehicle when it was not in the DIV database, and for a foreign vehicle when it was not on the registration certificate; from 1 January 2020 the Crossroads Bank for Vehicles replaced the DIV database.","evidenceIds":["e13","e14","e3","e15","e4"]}],"timing":[{"text":"From 27 April 2024 the decree of 22 September 2023 replaced this table: the same dates up to euro IV, then euro 5 from 1 January 2012, euro 6 from 1 September 2016 and euro 6d from 1 January 2022.","evidenceIds":["e7","e16","e5","e6"]}],"quantities":[{"text":"Date of first registration: 1 October 1993 to 30 September 1996 euro I; 1 October 1996 to 30 September 2001 euro II; 1 October 2001 to 30 September 2006 euro III; 1 October 2006 to 31 December 2011 euro IV; 1 January 2012 to 31 August 2016 euro V; from 1 September 2016 euro VI. Reference mass at most 2610 kg.","evidenceIds":["e1","e11"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (flemish-lez-annex-gazette-2017-05-09). This is history, not the current text.","The current rule is in lk-47e281fc-b2e5-4348-9642-409303d20271 (art. 2 §§ 3-6; current table in flemish-lez-government-decree-2016, passage p-d767e9a6244b9658522eeb43). The amending decree of 2023 is recorded in lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3. The other tables of the same paragraph: lk-b47bf89e-3148-443d-9649-c3d6d95daf08 (heavier vehicles, still applies) and lk-a011a79e-c36a-47b5-8232-6285a69929da (tractors).","Interpretation note: the reference mass is defined by Regulation (EC) No 715/2007, art. 3(3), per § 6 of the same article; whether a given company vehicle is N2 or N3 depends on the classification in the royal decree of 15 March 1968, not checked here.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e8","e9","e10"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e7","e5","e6"],"note":"Exclusive. The decree of 22 September 2023 replaced the table of § 3, 4° from 27 April 2024."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e","evidenceIds":["e1","e11"],"note":"Successor for the table for N2 vehicles up to 2610 kg, which ended on 26 April 2024."}]}
```

## lk-a011a79e-c36a-47b5-8232-6285a69929da

- inputSha256: `743acd11a123cb8765df1e834a60d3c2c3eea29277457f12d045565f48af3ffc`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-447299839f12a3c70496ef7b (context), flemish-lez-annex-gazette-2017-05-09/p-3a0892bbced12c4a14a8ae46 (cited), flemish-lez-annex-gazette-2017-05-09/p-022a58ff544e0af7bc9f2ec2 (cited), flemish-lez-annex-gazette-2017-05-09/p-1a1b3ef1cb7916630552e175 (context), flemish-lez-annex-gazette-2017-05-09/p-ecef4e10eb0f8029cdd110a9 (cited), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (cited), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (context), flemish-lez-annex-gazette-2017-05-09/p-d4f74cdff26d9c7fd103325e (context), flemish-lez-amendment-decree-2019-09-06/p-f9d7bbacd636fb4df66f7147 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a011a79e-c36a-47b5-8232-6285a69929da","kind":"definition","title":"Flemish low-emission zones, unknown emission stage of tractors (category T), historical table until 31 December 2019 (government decree of 26 February 2016, art. 2 § 3, 6°, as replaced by the decree of 31 March 2017): the stage was derived from the date of first registration: stage I from 1 January 1999, stage II from 1 January 2002, stage IIIa from 1 January 2006, stage IIIb from 1 January 2011 and stage IV from 1 January 2014","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"6° voor voertuigen van de categorie T:"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 januari 1999 tot en met 31 december 2001 fase I"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"10° in paragraaf 3 wordt punt 6° vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"§ 3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat. De volgende data worden"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-022a58ff544e0af7bc9f2ec2","quote":"vanaf 1 januari 2002 tot en met 31 december 2005 fase II\nvanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa\nvanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb\nvanaf 1 januari 2014 fase IV"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-458f0fd5ef659b473d39ce57","versionId":"1387014","versionStart":"2020-01-01","quote":"vanaf 1 januari 2019 fase V"}],"actor":{"text":"LEZ database administration and holders of category T vehicles whose emission stage was not known.","evidenceIds":["e10","e1"]},"action":{"text":"Until 31 December 2019 the unknown stage was derived from the date of first registration using this table.","evidenceIds":["e10","e3","e1","e2","e13"]},"conditions":[{"text":"The stage was unknown for a Belgian vehicle when it was not in the DIV database, and for a foreign vehicle when it was not on the registration certificate.","evidenceIds":["e11","e12"]}],"timing":[{"text":"From 1 January 2020 the decree of 6 September 2019 replaced this table by one for T vehicles of 130 kW or more, which adds stage V from 1 January 2019.","evidenceIds":["e4","e6","e14","e15","e5"]}],"quantities":[{"text":"Date of first registration: 1 January 1999 to 31 December 2001 stage I; 1 January 2002 to 31 December 2005 stage II; 1 January 2006 to 31 December 2010 stage IIIa; 1 January 2011 to 31 December 2013 stage IIIb; from 1 January 2014 stage IV.","evidenceIds":["e2","e13"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (flemish-lez-annex-gazette-2017-05-09). This is history, not the current text.","The current rule is in lk-47e281fc-b2e5-4348-9642-409303d20271 (art. 2 §§ 3-6; current table in flemish-lez-government-decree-2016, passage p-b399e5b695586432182a0f88). The amending decree of 2019 is recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f. The other tables of the same paragraph: lk-b47bf89e-3148-443d-9649-c3d6d95daf08 (heavy vehicles, still applies) and lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65 (N2 up to 2610 kg).","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e7","e8","e9"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e6","e4","e5"],"note":"Exclusive. The decree of 6 September 2019 (art. 2, 10°, and art. 6) replaced the table of § 3, 6° from 1 January 2020."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e","evidenceIds":["e1","e2"],"note":"Successor for the table for category T, which ended on 31 December 2019."}]}
```

## lk-b47bf89e-3148-443d-9649-c3d6d95daf08

- inputSha256: `a11c5d620aa32991d07a3e7cc041391cf1f091602bb623c221aa08681f5443be`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e13c763ff0f3679c9af18ca7 (context), flemish-lez-annex-gazette-2017-05-09/p-1a1b3ef1cb7916630552e175 (cited), flemish-lez-annex-gazette-2017-05-09/p-ecef4e10eb0f8029cdd110a9 (cited), flemish-lez-annex-gazette-2017-05-09/p-447299839f12a3c70496ef7b (context), flemish-lez-annex-gazette-2017-05-09/p-3a0892bbced12c4a14a8ae46 (cited), flemish-lez-annex-gazette-2017-05-09/p-022a58ff544e0af7bc9f2ec2 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (cited), flemish-lez-government-decree-2016/p-cbb1937937a4eed606065065 (cited), flemish-lez-government-decree-2016/p-d767e9a6244b9658522eeb43 (context), flemish-lez-government-decree-2016/p-b399e5b695586432182a0f88 (cited), flemish-lez-government-decree-2016/p-cf8d891e07476c5bd28d61e3 (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), flemish-lez-government-decree-2016/p-761ac3c954463815e1dbd353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b47bf89e-3148-443d-9649-c3d6d95daf08","kind":"definition","title":"Flemish low-emission zones, unknown Euro norm of heavy vehicles (government decree of 26 February 2016, art. 2 §§ 2 and 3, 5°; in this form since 1 January 2020): for M3, N3 and N2 vehicles with a reference mass of more than 2610 kg an unknown norm is derived from the date of first registration in Belgium or abroad: euro I from 1 October 1993, euro II from 1 October 1996, euro III from 1 October 2001, euro IV from 1 October 2006, euro V from 1 October 2009 and euro VI from 1 January 2014; the EEV norm counts as Euro V","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-1a1b3ef1cb7916630552e175","quote":"§ 2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm."},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 oktober 2009 tot en met 31 december 2013 euro V"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 januari 2014 euro VI"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e8","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ."},{"id":"e10","sourceId":"flemish-lez-government-decree-2016","passageId":"p-b399e5b695586432182a0f88","versionId":"1535122","versionStart":"2025-12-15","quote":"5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1993 tot en met 30 september 1996 euro I\nvanaf 1 oktober 1996 tot en met 30 september 2001 euro II\nvanaf 1 oktober 2001 tot en met 30 september 2006 euro III\nvanaf 1 oktober 2006 tot en met 30 september 2009 euro IV\nvanaf 1 oktober 2009 tot en met 31 december 2013 euro V\nvanaf 1 januari 2014 euro VI"},{"id":"e11","sourceId":"flemish-lez-government-decree-2016","passageId":"p-3e56d708183beb457290c35a","versionId":"1535122","versionStart":"2025-12-15","quote":"§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm."},{"id":"e12","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cf8d891e07476c5bd28d61e3","versionId":"1535122","versionStart":"2025-12-15","quote":"§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 3 worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"de woorden \"of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ\" ingevoegd;"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse"}],"actor":{"text":"LEZ database administration and holders of M3, N3 and heavier N2 vehicles whose emission norm is not known.","evidenceIds":["e8","e10"]},"action":{"text":"The unknown norm is derived from the date of first registration using the table, and the derived norm is entered in the LEZ database; an EEV vehicle counts as Euro V.","evidenceIds":["e8","e10","e11","e12"]},"conditions":[{"text":"The norm counts as unknown for a Belgian vehicle when it is not in the Crossroads Bank for Vehicles, and for a foreign vehicle when it is not on the registration certificate or not in the foreign registers that can be reached through the national contact point.","evidenceIds":["e9"]}],"timing":[{"text":"The table and the EEV rule came with the decree of 31 March 2017 and have not changed since. Until 31 December 2019 the norm of a Belgian vehicle was unknown when it was not in the DIV database.","evidenceIds":["e1","e2","e3","e4","e5","e15","e6","e13","e7"]}],"quantities":[{"text":"Date of first registration: 1 October 1993 to 30 September 1996 euro I; 1 October 1996 to 30 September 2001 euro II; 1 October 2001 to 30 September 2006 euro III; 1 October 2006 to 30 September 2009 euro IV; 1 October 2009 to 31 December 2013 euro V; from 1 January 2014 euro VI.","evidenceIds":["e10"]},{"text":"Reference mass of more than 2610 kg for N2.","evidenceIds":["e10"]}],"limitations":["Quoted from the Codex Vlaanderen consolidation of the government decree of 26 February 2016 on low-emission zones (flemish-lez-government-decree-2016, art. 2 in the version from 15 December 2025) and, for the origin of the table, from the decree of 31 March 2017 (Belgian Official Gazette of 9 May 2017).","The general rule of art. 2 §§ 3-6 is also in lk-47e281fc-b2e5-4348-9642-409303d20271 and the EEV rule in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a; this record adds the full table for heavy vehicles. Light vehicles: lk-67011b2d-b791-44e3-a830-19af9a184999. The earlier tables for N2 up to 2610 kg and for tractors: lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65 and lk-a011a79e-c36a-47b5-8232-6285a69929da.","Interpretation note: the reference mass is defined by Regulation (EC) No 715/2007, art. 3(3), per § 6 of the same article; whether a given company vehicle is N2 or N3 depends on the classification in the royal decree of 15 March 1968, not checked here.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e6","e13","e14","e7"],"note":"Since 1 January 2020 the test for an unknown norm refers to the Crossroads Bank for Vehicles and the foreign registers (decree of 6 September 2019, art. 2, 8° and 9°, and art. 6). The table and the EEV rule are older, with another test for an unknown norm."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The current consolidated text (version from 15 December 2025) holds the same table."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e","evidenceIds":["e10","e2"],"note":"Successor for the heavy-vehicle table and the EEV rule, which still apply."}]}
```

## lk-bffff4e5-fd40-4d86-8b02-deca459886f3

- inputSha256: `faa7f81b95a441ed5e362ad45518bfa66843cbe751890462e7878d54ba2d709c`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e599f9b34ce1ac02d6c8b6f3 (context), flemish-lez-annex-gazette-2017-05-09/p-692af48874a96e5f1992cafd (cited), flemish-lez-annex-gazette-2017-05-09/p-1f570dad8e3b1c38b2ae90b8 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bffff4e5-fd40-4d86-8b02-deca459886f3","kind":"threshold","title":"Flemish low-emission zones, access criteria for category T, historical rule until 26 April 2024 (government decree of 26 February 2016, art. 2 § 1, 3°, as replaced by the decree of 31 March 2017): access was allowed for T motor vehicles whose engine met at least emission stage IIIa until 31 December 2019 and stage IIIb from 1 January 2020; stage IV, planned from 1 January 2025, never applied; T vehicles under 130 kW were always admitted from 1 January 2020. The current text also requires stage IIIb and admits T vehicles under 130 kW until 31 December 2030","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"3° de motorvoertuigen van de categorie T, vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968,"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"emissienorm van fase IIIa;"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2024: motorvoertuigen waarvan de motor ten minste voldoet aan"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"emissienorm van fase IIIb;"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"c) vanaf 1 januari 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;\";"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e14","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"4° in afwijking van punt 1°, 2° en 3° zijn alle voertuigen behorende tot de hiernavolgende opsomming steeds"}],"actor":{"text":"Holder or driver of a category T motor vehicle (agricultural or forestry tractor) entering a Flemish LEZ.","evidenceIds":["e1"]},"action":{"text":"Until 26 April 2024 the vehicle was admitted only if its engine met the emission stage set for the period, unless it was in the list of vehicles that are always admitted.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"From 1 January 2020 T vehicles under 130 kW were always admitted, whatever their stage (point 4°, j), then until 31 December 2028; now until 31 December 2030).","evidenceIds":["e17","e8"]},{"text":"Vehicles in the list of point 4° were admitted by derogation; the list of that time is in lk-676dac31-6049-4efc-8015-6664d1c266d2.","evidenceIds":["e18"]}],"timing":[{"text":"Stage IIIa from 1 January 2016 to 31 December 2019; stage IIIb from 1 January 2020. The 2017 text also planned to end stage IIIb on 31 December 2024 and to require stage IV from 1 January 2025; that never applied.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"From 1 January 2020 the decree of 6 September 2019 added to point 3° a stage V requirement from 1 January 2028 (point d)); the 2017 stages a) to c) were unchanged.","evidenceIds":["e7","e11","e8"]},{"text":"The decree of 22 September 2023 replaced § 1 from 27 April 2024, extending stage IIIb to 31 December 2025; so stage IIIb applied from 1 January 2020, and the 2017 stage IV from 1 January 2025 never took effect.","evidenceIds":["e12","e13","e9","e10"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…). This is the 2017 wording, kept as history: it is not the current text.","Successor: the wording in force from 15 December 2025 is covered by proposition lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (art. 2 §§ 1-2). The amending decrees are recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f (2019), lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 (2023) and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4 (2024); the 2023 access stages, in force from 27 April 2024 to 14 December 2025, are in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036. The decree of 31 March 2017 states no date of entry into force; how the start of 19 May 2017 was found is explained in the period of this record. The amending decrees settle when the wording ended. The French text in the same Gazette issue is printed under the heading 'TRADUCTION', as a translation of the Dutch decree.","Superseded: the decree of 28 November 2025 (source flemish-lez-government-decree-2025-11-28, passage p-b6f2c08f8db2b3ab8b7bdbf2, in force 15 December 2025) keeps stage IIIa for 2016-2019 and stage IIIb from 1 January 2020 with no stage IV step, and admits T vehicles under 130 kW until 31 December 2030 (point 4°, l)); the stage IV requirement quoted here is not in force.","That category T covers agricultural and forestry tractors is the general meaning of the royal decree of 15 March 1968 classification; it was not checked in that decree for this proposition.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e14","e15","e16"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e12","e9","e10"],"note":"Exclusive. The decree of 22 September 2023 replaced § 1 as a whole from 27 April 2024. Stage IIIb stayed the requirement after that; see lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036 (until 14 December 2025) and lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (current)."},"verifiedOn":"2026-12-25"}}
```

## lk-e0d92153-7351-4c90-af85-44b80950ee16

- inputSha256: `02ea53a0f0a6a1ec6556c1e9361f1abffce2dd09410df2ec59f497749fb4e74a`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-fbb28ab925061677e8965d18 (cited), flemish-lez-annex-gazette-2017-05-09/p-2e76b9843eb14e76de157c2a (cited), flemish-lez-annex-gazette-2017-05-09/p-e599f9b34ce1ac02d6c8b6f3 (cited), flemish-lez-annex-gazette-2017-05-09/p-692af48874a96e5f1992cafd (cited), flemish-lez-annex-gazette-2017-05-09/p-6cee53db68ac302d2b201ed5 (context), flemish-lez-annex-gazette-2017-05-09/p-0a7149078b5ae50fa4a55e87 (cited), flemish-lez-annex-gazette-2017-05-09/p-2444edb515ddd717a2c18ebb (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-lez-government-decree-2016/p-915fcad14faba1c5a7d6ad54 (cited), flemish-lez-government-decree-2016/p-2d58f7b3e01a088992f86914 (context), flemish-lez-annex-gazette-2017-05-09/p-79b623f9001af32207c4dc88 (context), flemish-lez-annex-gazette-2017-05-09/p-1f570dad8e3b1c38b2ae90b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d92153-7351-4c90-af85-44b80950ee16","kind":"threshold","title":"Flemish low-emission zones, access criteria for categories M and N, historical rule until 26 April 2024 (government decree of 26 February 2016, art. 2 § 1, 2°, as replaced by the decree of 31 March 2017): access to a LEZ was allowed for M and N motor vehicles meeting, until 31 December 2019, diesel Euro 4/IV (or Euro 3/III with a certified particle filter capturing at least 30% of soot) or petrol or natural gas Euro 1/I, and from 1 January 2020 diesel Euro 5/V or petrol or natural gas Euro 2/II; the stricter stages planned from 1 January 2025, 1 September 2027 and 1 January 2028 never applied. The current text still requires diesel Euro 5/V or petrol or natural gas Euro 2/II","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2e76b9843eb14e76de157c2a","quote":"Artikel 1. Artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-2e76b9843eb14e76de157c2a","quote":"“Art. 2. § 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"2° de motorvoertuigen van de categorie M en N, vermeld in artikel 1, § 1, van het koninklijk besluit van"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"uitgerust zijn met een door de bevoegde instantie gecertificeerde roetfilter die minstens 30% van het roet opvangt;"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2024: een van de volgende soorten motorvoertuigen:"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e11","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"c) vanaf 1 januari 2025 tot en met 31 augustus 2027: motorvoertuigen waarvan de dieselmotor ten minste voldoet"},{"id":"e12","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"d) vanaf 1 september 2027: motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;"},{"id":"e13","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"e) vanaf 1 januari 2025 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:"},{"id":"e14","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"f) vanaf 1 januari 2028: een van de volgende soorten motorvoertuigen:"},{"id":"e16","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;"},{"id":"e17","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-e599f9b34ce1ac02d6c8b6f3","quote":"1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm VI;"},{"id":"e18","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-0a7149078b5ae50fa4a55e87","quote":"a) à partir du 1er janvier 2025 au 31 août 2027 : les véhicules dont le moteur diesel répond au moins à"},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e20","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e22","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e23","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e24","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:"},{"id":"e25","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:"},{"id":"e26","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."},{"id":"e27","sourceId":"flemish-lez-government-decree-2016","passageId":"p-915fcad14faba1c5a7d6ad54","versionId":"1316257","versionStart":"2017-05-19","quote":"http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166"},{"id":"e28","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit"},{"id":"e29","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-fbb28ab925061677e8965d18","quote":"MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499"},{"id":"e30","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-692af48874a96e5f1992cafd","quote":"4° in afwijking van punt 1°, 2° en 3° zijn alle voertuigen behorende tot de hiernavolgende opsomming steeds"},{"id":"e31","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"\"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.\";"}],"actor":{"text":"Holder or driver of a motor vehicle of category M or N entering a Flemish LEZ.","evidenceIds":["e2","e3"]},"action":{"text":"Until 26 April 2024 the vehicle was admitted only if it met the Euro standard set for its fuel and period, unless it was in the list of vehicles that are always admitted.","evidenceIds":["e1","e2","e3","e4","e5","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17"]},"conditions":[{"text":"From 1 January 2020 vehicles running on LPG or bio-ethanol counted as petrol vehicles.","evidenceIds":["e31","e20"]}],"exceptions":[{"text":"From 1 March 2016 to 31 December 2019 a diesel of Euro III or 3 was admitted with a particle filter certified by the competent body capturing at least 30% of soot.","evidenceIds":["e6"]},{"text":"Vehicles in the list of point 4° were admitted by derogation, whatever their Euro standard; the list of that time is in lk-676dac31-6049-4efc-8015-6664d1c266d2.","evidenceIds":["e30"]}],"timing":[{"text":"Stages that applied: 1 March 2016 to 31 December 2019, and from 1 January 2020. Stages in the 2017 text that never applied: diesel Euro 6 from 1 January 2025 to 31 August 2027 and Euro 6d from 1 September 2027; diesel Euro VI or petrol or natural gas Euro 3/III from 1 January 2025 to 31 December 2027; diesel Euro VI or petrol or natural gas Euro 4/IV from 1 January 2028.","evidenceIds":["e4","e8","e11","e12","e13","e15","e17","e14","e16"]},{"text":"The French text letters the second and third stages 'a)' instead of 'b)' and 'c)'.","evidenceIds":["e18"]},{"text":"The decree of 6 September 2019 amended art. 2 from 1 January 2020 but did not change point 2° (M and N); the 2017 stages stood until the decree of 22 September 2023 replaced § 1 as a whole, in force six months after publication, on 27 April 2024.","evidenceIds":["e19","e20","e23","e21","e22"]},{"text":"So the second 2017 stage (diesel Euro 5/V, petrol or gas Euro 2/II from 1 January 2020) applied from 1 January 2020 to 26 April 2024 in its 2017 wording, and the same requirement continued under the 2023 wording (which dated it to 31 December 2025) until 14 December 2025 and, since 15 December 2025, under the wording of the decree of 28 November 2025, which states it from 1 January 2020 without an end date; the 2017 stages from 1 January 2025, 1 September 2027 and 1 January 2028 were replaced before they started.","evidenceIds":["e20","e24","e22","e25","e26"]}],"quantities":[{"text":"Particle filter capturing at least 30% of soot.","evidenceIds":["e6"]}],"limitations":["Quoted from the Flemish government decree of 31 March 2017 replacing art. 2 of the government decree of 26 February 2016 on low-emission zones (LEZ), as published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…). This is the 2017 wording, kept as history: it is not the current text.","Successor: the wording in force from 15 December 2025 is covered by proposition lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (art. 2 §§ 1-2). The amending decrees are recorded in lk-5d99b653-7e2e-4689-853a-4a6dd345296f (2019), lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3 (2023) and lk-3950e698-c1ff-4ffe-a7b8-105a0e7dbee4 (2024); the 2023 access stages, in force from 27 April 2024 to 14 December 2025, are in lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036. The decree of 31 March 2017 states no date of entry into force; how the start of 19 May 2017 was found is explained in the period of this record. The amending decrees settle when the wording ended. The French text in the same Gazette issue is printed under the heading 'TRADUCTION', as a translation of the Dutch decree.","The 2017 text does not say which stage applies to which vehicle type; arabic Euro norms (6, 6d) are defined for passenger cars and light trucks and roman norms (VI) for heavy transport in § 6 of the same article (see the definitions proposition of this batch). That reading is not stated in the quoted lines.","Superseded: the decree of 28 November 2025 (source flemish-lez-government-decree-2025-11-28, passage p-b6f2c08f8db2b3ab8b7bdbf2, in force 15 December 2025) replaced § 1, keeping for M and N only the 2016-2019 stage and, from 1 January 2020, diesel Euro 5/V or petrol or natural gas Euro 2/II; the 2025, 2027 and 2028 stages quoted here are not in force; they had already been replaced on 27 April 2024 by the 2023 wording, whose own stages from 2026 were in turn removed on 15 December 2025. A pending annulment appeal before the Council of State is noted in docs/legal-sources.md and was not followed up.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-05-19","evidenceIds":["e27","e28","e29"],"note":"Start date of the Codex Vlaanderen version that holds the annex of the decree of 31 March 2017 (Gazette of 9 May 2017, PDF page 166); the same decree replaced art. 2, with this wording. The decree has no start clause. 19 May 2017 is also the tenth day after its publication, the usual start of a decree without a start clause; the text of that general rule is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e23","e21","e22"],"note":"Exclusive. The decree of 22 September 2023 replaced § 1 as a whole from 27 April 2024. The requirement of diesel Euro 5/V or petrol or gas Euro 2/II stayed; see lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036 (until 14 December 2025) and lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (current)."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-057d70cc8161df5b2bdd5efd (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Type warmtepomp Minimum eis voor verwarming
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
4. Hybride lucht/water 110% <= Ns**** 110% <= Ns**** 110% <= Ns****
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
**** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-366ffa492b817df8c66ea865 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 7. De bepalingen van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 juli 2025.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-56b1af6a0d609d6b5c4022f2 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37, lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 6. Het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, gewijzigd bij het ministerieel besluit van 29 juni 2022 en het ministerieel besluit van 15 april 2024, wordt opgeheven.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-33fd99c215c92a09ee43d368 (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d745bfdae347ea85bedc3c90 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Art. 3. De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, zesde lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, en in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 2°, c), en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen, nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-4a8be6dfb13e8b591321e4e4 (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat hetzij:
(i) de actieve koelfunctie onmogelijk is voor het geplaatste toestel;
(ii) combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het niet de enige centrale verwarming voor het gebouw is;
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, en in artikel 6.4.1/5/1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw, collectief woongebouw of ander gebouw dan een premiewoning of nieuwe premiewoning komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-209096728ac1d75584593ac1 (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2025/06/26/2025004902/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 juni 2025
JUSTEL - Geconsolideerde wetgeving
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-f1274791b7c161803bf19aab (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 2. Artikel 19 van het besluit van de Vlaamse Regering van 20 mei 2022 tot wijziging van het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, wat betreft flexibiliteit en renovatie- en energiepremies, treedt in werking.
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-8d1089a366c1b0afc842a037 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 3. In artikel 3 van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010, wordt punt 2° vervangen door wat volgt:
"2° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° en in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de warmtepomp kan niet worden gebruikt voor actieve koeling. Als de warmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'reversibel' een productoptie is die niet voorzien werd in de warmtepomp of de warmtepomp standaard niet reversibel is;
d) in afwijking van 2°, c) en voor investeringen met eindfactuur vanaf 1 juli 2022, mag de warmtepomp gebruikt worden voor actieve koeling als voor het gebouw waar de warmtepomp wordt geplaatst op de datum van de premieaanvraag een fotovoltaïsche installatie is aangemeld bij Fluvius en de nieuw geplaatste warmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming de enige centrale verwarming is voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw of een ander gebouw;
e) als de warmtepomp wordt geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de warmtepomp voldoen aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 2 bij dit besluit;
g) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
h) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een bestaande premiewoning of nieuwe premiewoning: het Europees productlabel of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) voor warmtepompen geplaatst in andere gebouwen dan premiewoningen, woongebouwen, collectieve woongebouwen, nieuwe premiewoningen, nieuwe woongebouwen of nieuwe collectieve woongebouwen: een bewijs van de minimale energie-efficiëntie, vermeld in bijlage 2 bij dit besluit;
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-748434190879ada7fbeb3389 (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
10) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;
11) in voorkomend geval: de technische fiche waarop wordt aangetoond dat de actieve koelfunctie onmogelijk is voor het geplaatste toestel of combinatie van het geplaatste toestel met standaard productoptie om de koelfunctie onomkeerbaar uit te schakelen, in het geval het gebouw niet beschikt over een fotovoltaïsche installatie of de warmtepomp niet de enige centrale verwarming voor het gebouw is;
12) voor warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw en dat het gebouw beschikt over een fotovoltaïsche installatie;
13) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
14) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
15) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
16) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7° van het Energiebesluit van 19 november 2010;".
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-9949d349e59fe04799a2a6ab (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 6. Artikel 8 van het ministerieel besluit van 23 mei 2022 tot vaststelling van de nadere regels en technische vereisten en de hoogten van de premies, trajectbegeleidingen en collectieve renovatieprojecten, vermeld in artikels 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/5, 6.4.1/5/2, 6.4.1/9, 6.4.1/9/1 en 12.3.29 van het Energiebesluit van 19 november 2010, wordt opgeheven.
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-953f616ce88b177c22846374 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 7. Dit besluit treedt in werking op 1 juli 2022.
BIJLAGEN.
Art. N1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
Type warmtepomp Minimaal Europees productlabel voor
ruimteverwarming of minimale Europese
pakketlabeleis
1. Geothermisch A++
2. Lucht/water A+
3. Lucht/lucht A+
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-308926deec9f2c2b40dc6607 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
4. Hybride lucht/water 110% <= Ns*
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 29 juni 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
Art. N2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
Type warmtepomp Minimum eis voor verwarming
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns * * * 137% <= Ns * * *
4. Hybride lucht/water 110% <= Ns* * ** 110% <= Ns* * ** 110% <= Ns* * **
```

### flemish-energy-premiums-amendment-ministerial-decree-2022-06-29 p-602479ef2efd8666a21bcc5f (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
* * * als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
* * ** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
Gezien om gevoegd te worden bij het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2019.
Brussel, 29 juni 2022.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-c14017dfad418b0fa86ae148 (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 6. In artikel 4 van hetzelfde besluit, wordt tussen de zinsnede "6.4.1/1/1," en de zinsnede "6.4.1/5" de zinsnede "6.4.1/1/4," ingevoegd.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-3fcb11d03e76e14679ede163 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, gewijzigd bij het besluit van 29 juni 2022, worden de volgende wijzigingen aangebracht:
1° de volgende definities worden toegevoegd:
"- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
-Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.";
2° de tabel wordt vervangen door volgende tabel:
"
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
".
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-84b6c25ce6ec732945340123 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 8. Artikel 1, 2, 5 en 6 treden in werking op 1 januari 2025.
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-2f359b24198a90836dcdd65b (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Handtekening
Brussel, 15 april 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-68544565f8d8ff6c0aba4f81 (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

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
Dossiernummer : 2024041504
Naar boven
Naar boven
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-51d83118986700a1b6a16f0d (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Titel
2024003863
15 APRIL 2024. - Ministerieel besluit tot wijziging van het ministerieel besluit van 20 mei 2022 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010
Bron: Vlaamse Overheid
Publicatie: 23 april 2024
Nummer: 2024003863
bladzijde: 45402
Dossiernummer: 2024-04-15/04
Inwerkingtreding :
3 mei 2024
1 januari 2025
Deze tekst wijzigt de volgende tekst:
2022032229
```

### flemish-energy-premiums-amendment-ministerial-decree-2024-04-15 p-70c2c4c59c729a351b60e8e8 (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Inhoudstafel
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-a8143d958a0c25d1bef9ef0d (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 4.Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de invulling van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, [1 6.4.1/1/4,]1 artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
----------
(1)<MB 2024-04-15/04, art. 6, 003; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-a0c198f84288a15582527614 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 5. Dit besluit treedt in werking op 1 juli 2022.
BIJLAGEN.
Art. N1. Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4° van het Energiebesluit van 19 november 2010
[2 Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
-Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen]2
Tabel
[1 Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*]1
(1)<MB 2024-04-15/04, art. 7, 003; Inwerkingtreding : 01-01-2025>
waarbij het productlabel is toegekend volgens de Gedelegeerde Verordening (EU) nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft; of de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van de airconditioners.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4° van het Energiebesluit van 19 november 2010, waarvoor geen productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
(2)<MB 2024-04-15/04, art. 7, 003; Inwerkingtreding : 01-01-2025>
Art. N2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2° van het Energiebesluit van 19 november 2010
Tabel
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-8f25ad6805be39b5d97ae7f1 (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
[1 Type warmtepomp Minimum eis voor verwarming
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns * * * 137% <= Ns * * *
4. Hybride lucht/water 110% <= Ns* * ** 110% <= Ns* * ** 110% <= Ns* * **]1
(1)<MB 2022-06-29/01, art. 5, 002; Inwerkingtreding : 01-07-2022>
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
* * * als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-fba1cfffaee26cc9df3f9a5a (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht.
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak-, onderdak- of geveloppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten, gevelleien) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak, onderdak dan wel de buitengevel;
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-216fc9b6b8b337109ab5a7f8 (cited by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers';
7) [1 ...]1
----------
(1)<MB 2024-04-15/04, art. 3, 003; Inwerkingtreding : 03-05-2024>
```

### flemish-energy-premiums-ministerial-decree-2022-05-20-last-version p-cc2326afa63b911a5eee9200 (context by lk-b9b3730c-564c-44cb-9e4b-50804032b2ec)

```text
Art. 3.De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste lid en artikel 6.4.1/5/1, tiende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft het thermische zonnecollectorsysteem, vermeld in artikel 6.4.1/1/1, eerste lid, 1° en artikel 6.4.1/5/1, eerste lid, 1° van het Energiebesluit van 19 november 2010:
a) de collector heeft een systeemtest (volgens EN12976 of volgens EN/TS 12977) ondergaan of bezit een Solar KeyMark;
b) fabrieksmatig geproduceerde systemen zijn gemarkeerd conform EN 12976-1;
c) de apertuuroppervlakte wordt berekend volgens NEN-EN12975;
d) enkel indien er voor de plaatsing van de thermische zonnecollectoren al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water, wordt naverwarming uitsluitend op basis van elektrische weerstandsverwarming aanvaard;
e) de persoon die de kwaliteitsvolle uitvoering van de installatie valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
f) enkel voor thermische zonnecollectorsystemen geplaatst in een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw moet de inhoud van het boilervat minstens 40 liter per vierkante meter apertuuroppervlakte bedragen ingeval van vlakkeplaat collectoren en minstens 55 liter per vierkante meter apertuuroppervlakte ingeval van buiscollectoren;
g) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7° van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop het thermisch zonnecollectorsysteem werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van het thermisch zonnecollectorsysteem;
3) het merk en het type van het thermisch zonnecollectorsysteem;
4) het aantal vierkante meter apertuuroppervlakte van de thermische zonnecollectoren;
5) het aantal liter van het opslagvat;
6) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
7) een verklaring dat de collector een systeemtest (volgens EN12976 of volgens EN/TS 12977) heeft ondergaan of een Solar KeyMark bezit of dat fabrieksmatig geproduceerde systemen gemarkeerd zijn conform EN 12976-1;
8) een verklaring dat de apertuuroppervlakte werd berekend volgens NEN-EN12975;
9) een verklaring dat de naverwarming niet uitsluitend met elektrische weerstandsverwarming gebeurt, tenzij er voordien al een elektrische boiler aanwezig was die instond voor de volledige productie van het sanitair warm water;
10) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 2° of 3° van het Energiebesluit van 19 november 2010;
11) een gedateerde foto van de geïnstalleerde thermische zonnecollectoren waarbij ook het gebouw waarop de collectoren werden geplaatst duidelijk in beeld wordt gebracht;
```

### flemish-lez-annex-gazette-2017-05-09 p-d4f74cdff26d9c7fd103325e (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-a011a79e-c36a-47b5-8232-6285a69929da)

```text
§ 4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt
opgenomen in de LEZ-databank.
```

### flemish-lez-annex-gazette-2017-05-09 p-d4a2bdf1228a449ba32084ec (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999)

```text
§ 5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie
is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden
afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de
titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan
de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied
invoert, uiterlijk 24 uur na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt
de gegevens in de databank van DIV niet.
```

### flemish-lez-annex-gazette-2017-05-09 p-705ac220b378cbd143c264ed (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7)

```text
§ 6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb en IV: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en
die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van
16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen
de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in
niet voor de weg bestemde mobiele machines;
2° Euronorm I, II, III, IV, V, EEV en VI: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden,
vermeld in richtlijn nr. 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de
wetgevingen der Lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes
door dieselmotoren bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en
de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking
tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieont-
steking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmo-
toren met elektrische ontsteking, en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van
18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware
bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG)
nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: de norm voor personenwagens en lichte vrachtauto’s die voldoen aan
de bijbehorende emissiestandaarden, vermeld in richtlijn (EEG) nr. 70/220 van de Raad van 20 maart 1970 inzake de
onderlinge aanpassing van de wetgevingen der Lidstaten met betrekking tot maatregelen tegen luchtverontreiniging
```

### flemish-lez-annex-gazette-2017-05-09 p-c7bd172454394d5abc4162e7 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f)

```text
§ 4. La norme d’émission déduite sur la base de la date de première immatriculation, est reprise dans la base de
données ZBE.
55512 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
```

### flemish-lez-annex-gazette-2017-05-09 p-3c4285f5ca822ce64dfc478b (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f)

```text
§ 5. Si, sur la base du certificat de conformité CEE ou d’un autre document accepté par une instance publique, une
autre norme d’émission, une autre catégorie ou un autre type de carburant du véhicule que celle ou celui repris(e) dans
la base de données ZBE peut être déduite, le titulaire du véhicule peut faire adapter la norme d’émission, la catégorie
ou le type de carburant dans la base de données ZBE à l’aide de ces documents. Cela s’effectue par l’enregistrement
auprès de la commune qui instaure une ZBE sur son territoire, au plus tard 24 heures après l’entrée dans la ZBE. Cet
enregistrement se fait uniquement en fonction de la ZBE et ne modifie pas les données dans la base de données de
la DIV.
```

### flemish-lez-annex-gazette-2017-05-09 p-fd003e7a9e7bc2172a13c744 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7)

```text
§ 6. Dans le présent article, on entend par :
1° norme d’émission des phases I, II, IIIa et IV : la norme applicable aux véhicules à moteur non routiers répondant
aux normes d’émission, visées à la directive 97/68/CE du Parlement européen et du Conseil du 16 décembre 1997 sur
le rapprochement des législations des États membres relatives aux mesures contre les émissions de gaz et de particules
polluants provenant des moteurs à combustion interne destinés aux engins mobiles non routiers ;
2° l’euronorme I, II, III, IV, V EEV et VI : la norme applicable aux poids lourds répondant aux normes d’émission,
visées à la directive 88/77/CEE du Conseil du 3 décembre 1987 concernant le rapprochement des législations des États
membres relatives aux mesures à prendre contre les émissions de gaz polluants provenant des moteurs Diesel destinés
à la propulsion des véhicules, la directive 2005/55/CE du Parlement européen et du Conseil du 28 septem-
bre 2005 concernant le rapprochement des législations des États membres relatives aux mesures à prendre contre les
émissions de gaz polluants et de particules polluantes provenant des moteurs à allumage par compression destinés à
la propulsion des véhicules et les émissions de gaz polluants provenant des moteurs à allumage commandé
fonctionnant au gaz naturel ou au gaz de pétrole liquéfié et destinés à la propulsion des véhicules, et au Règlement (CE)
n° 595/2009 du Parlement européen et du Conseil du 18 juin 2009 relatif à la réception des véhicules à moteur et des
moteurs au regard des émissions des véhicules utilitaires lourds (Euro VI) et à l’accès aux informations sur la réparation
et l’entretien des véhicules, et modifiant le règlement (CE) n° 715/2007 et la directive 2007/46/CE, et abrogeant les
directives 80/1269/CEE, 2005/55/CE et 2005/78/CE ;
3° l’euronorme 1, 2, 3, 4, 5, 6, 6d-temp et 6d : la norme applicable aux voitures particulières et véhicules utilitaires
légers répondant aux normes d’émission, visées à la directive (CEE) n° 70/220 du Conseil du 20 mars 1970 concernant
le rapprochement des législations des États membres relatives aux mesures à prendre contre la pollution de l’air par les
```

### flemish-lez-amendment-decree-2019-09-06 p-ba1a447448efb2f95f1208a1 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;";
2° er wordt een punt 11° toegevoegd, dat luidt als volgt:
"11° nationaal contactpunt: het Nationaal contactpunt, vermeld in artikel 2, 16°, van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen.".
```

### flemish-lez-amendment-decree-2019-09-06 p-66cedbf30007429a51cd0639 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, 3°, wordt een punt d) toegevoegd, dat luidt als volgt:
"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;";
2° in paragraaf 1, 4°, e), wordt de zin "De toegang kan slechts voor één voertuig per speciale kaart aangevraagd worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
3° in paragraaf 1, 4°, f), worden tussen de woorden "personen met een handicap" en de zinsnede ", waarvoor" de woorden "of voor het besturen door een persoon met een handicap" ingevoegd;
4° in paragraaf 1, 4°, f), wordt de zin "De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
5° in paragraaf 1, 4°, h), worden de woorden "een rolstoellift" vervangen door de woorden "een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen";
6° in paragraaf 1, 4°, wordt een punt j) toegevoegd dat luidt als volgt:
"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
7° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.";
8° in paragraaf 3 worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
9° in paragraaf 3 worden tussen het woord "staat" en de woorden "De volgende" de woorden "of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ" ingevoegd;
10° in paragraaf 3 wordt punt 6° vervangen door wat volgt:
"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
```

### flemish-lez-amendment-decree-2019-09-06 p-458f0fd5ef659b473d39ce57 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
11° in paragraaf 5 wordt de zinsnede "24 uur" vervangen door de woorden "de dag" en worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
12° in paragraaf 6, 1°, wordt de zinsnede "en IV" vervangen door de zinsnede ", IV en V";
13° aan paragraaf 6, 1°, wordt de zinsnede "en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG" toegevoegd;
14° in paragraaf 6 wordt punt 8° opgeheven.
```

### flemish-lez-amendment-decree-2019-09-06 p-ecd7a95b5786e8fed007a010 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 7 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "inning bedoeld" vervangen door de zinsnede "inning en de consignatie, vermeld";
2° in het eerste lid wordt de zinsnede "artikel 10, § 9" vervangen door de zinsnede "artikel 10, § 9 en § 10,";
3° het tweede lid wordt opgeheven;
4° in het bestaande derde lid, dat het tweede lid wordt, wordt het woord "betaling" vervangen door het woord "inning";
5° na het bestaande derde lid, dat het tweede lid wordt, wordt een lid ingevoegd, dat luidt als volgt:
"Van de betaling die wordt uitgevoerd in het kader van een consignatie, wordt melding gemaakt in het verslag van vaststelling dat overeenkomstig artikel 10, § 10, vijfde lid, van het decreet van 27 november 2015, persoonlijk overhandigd wordt aan de overtreder.";
6° in het vijfde lid wordt tussen het woord "inning" en het woord "bepalen" de zinsnede "en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015," ingevoegd.
```

### flemish-lez-amendment-decree-2019-09-06 p-9549e4d5632fe24532f1c6d8 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen, die ingaat op de dag na de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020.
```

### flemish-lez-amendment-decree-2019-09-06 p-5bf4a26f9af7b1baf8944688 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2023-09-22 p-6be11df4baecf4b4f56119f9 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
De gemeenten bevestigen het ingaan van nieuwe voorwaarden vermeld in art.2, 1°, 2° en 3° zoals bepaald in art.3, §2 van het Decreet betreffende lage-emissiezones.
```

### flemish-lez-amendment-decree-2023-09-22 p-a054d158df4241ca25d91d1a (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2023-09-22 p-21b3c77baf83c0c2aa412be5 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
De Vlaamse minister, bevoegd voor omgeving, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2024-04-26 p-4636eb36b2602903b8cccd3a (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 maart 2024.
- De Raad van State heeft spoedeisend advies gegeven op 26 april 2024 omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden. Om te vermijden dat er boetes uitgeschreven worden aan eigenaars van oldtimers die vanaf 27 april 2024 12 keer per jaar tegen betaling de lage emissiezone kunnen binnenrijden, is een aanpassing van het besluit op korte termijn nodig..
Motivering
Dit besluit is gebaseerd op het volgende motief:
- oldtimers die ouder dan dertig jaar zijn, toelaten in de lage-emissiezones in Vlaanderen.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-amendment-decree-2024-04-26 p-ac52739bd3a3f411b4e55eb5 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:
"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;
n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.".
```

### flemish-lez-amendment-decree-2019-09-06 p-f9d7bbacd636fb4df66f7147 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-a011a79e-c36a-47b5-8232-6285a69929da)

```text
Artikel 4 van hetzelfde besluit wordt vervangen door wat volgt:
"Art. 4. § 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 1° tot en met 4°, a), van dit besluit;
2° de voertuigen, vermeld in artikel 2, § 1, eerste lid, 4°, e), f) en h), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 2° en 4°, a), van dit besluit;
3° tot en met 31 december 2028 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, § 1, eerste lid, 3°, b) tot en met d), van dit besluit.
In afwijking van het eerste lid geldt er geen registratieverplichting voor:
1° voertuigen die al in de LEZ-databank zijn geregistreerd, op voorwaarde dat de nummerplaat die bij het geregistreerde voertuig hoort, niet is gewijzigd;
2° buitenlandse voertuigen waarvan de gegevens uit de kentekenregisters van de betrokken landen kunnen worden opgevraagd via het nationaal contactpunt.
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;
g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
```

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-bffff4e5-fd40-4d86-8b02-deca459886f3)

```text
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”
2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:
“
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
”;
3° aan paragraaf 5 wordt de volgende zin toegevoegd:
“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;
4° paragraaf 6 wordt vervangen door wat volgt:
```

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-67011b2d-b791-44e3-a830-19af9a184999, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65)

```text
“§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.”.
```

### flemish-lez-government-decree-2016 p-f8a1c6741efd42183cf353ef (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-lez-government-decree-2016 p-915fcad14faba1c5a7d6ad54 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
http://www.ejustice.just.fgov.be/mopdf/2017/05/09_1.pdf#page=166
```

### flemish-lez-government-decree-2016 p-2d58f7b3e01a088992f86914 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
De personeelsleden die in uitvoering van artikel 8, § 1, eerste lid van het decreet van 27 november 2015 bevoegd zijn om toezicht uit te oefenen op de LEZ-reglementering, hebben een legitimatiebewijs bij zich en dragen dat op zichtbare wijze.
Het legitimatiebewijs bevat in elk geval de volgende gegevens:
- de naam, voornaam en foto van de houder;
- de naam van de gemeente in wiens opdracht de LEZ-toezichthouder werkt;
- de vermelding van de regelgeving in uitvoering waarvan de LEZ-toezichthouder optreedt.
Het model van het legitimatiebewijs wordt nader bepaald door de gemeente.
```

### flemish-lez-annex-gazette-2017-05-09 p-79b623f9001af32207c4dc88 (context by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Art. 6. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 6. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 18 avril 2017. Gegeven te Brussel, 18 april 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
(1) Références au Moniteur belge : (1) Verwijzingen naar het Belgisch Staatsblad :
Loi du 3 juillet 1978, Wet van 3 juli 1978,
Moniteur belge du 22 août 1978. Belgisch Staatsblad van 22 augustus 1978.
Loi du 30 décembre 2001, Wet van 30 december 2001,
Moniteur belge du 31 décembre 2001. Belgisch Staatsblad van 31 december 2001.
Loi-programme du 4 juillet 2011, Programmawet van 4 juli 2011,
Moniteur belge du 19 juillet 2011. Belgisch Staatsblad van 19 juli 2011.
GOUVERNEMENTS DE COMMUNAUTE ET DE REGION
GEMEENSCHAPS- EN GEWESTREGERINGEN
GEMEINSCHAFTS- UND REGIONALREGIERUNGEN
VLAAMSE GEMEENSCHAP — COMMUNAUTE FLAMANDE
VLAAMSE OVERHEID
[C − 2017/30270]
```

### flemish-lez-annex-gazette-2017-05-09 p-fbb28ab925061677e8965d18 (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
31 MAART 2017. — Besluit van de Vlaamse Regering houdende wijziging van artikel 2 van het besluit
van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones
DE VLAAMSE REGERING,
Gelet op het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4 en 5;
Gelet op het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones;
Gelet op het advies van de Inspectie van Financiën, gegeven op 2 februari 2017;
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55499
Gelet op advies 61.028/1 van de Raad van State, gegeven op 22 maart 2017, met toepassing van artikel 84, § 1,
eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Omgeving, Natuur en Landbouw;
Na beraadslaging,
Besluit :
```

### flemish-lez-annex-gazette-2017-05-09 p-2e76b9843eb14e76de157c2a (cited by lk-3b47fd5f-8448-46cd-ba6d-f5675c3e554f, lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Artikel 1. Artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones
wordt vervangen door wat volgt:
“Art. 2. § 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ
toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van de categorie M, N of T, vermeld in artikel 1,
```

### flemish-lez-annex-gazette-2017-05-09 p-5e6fbdd4f9411a4059707ad1 (cited by lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7)

```text
door emissies van motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van
20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en
bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG)
nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I van de voormelde
verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, 3, van de voormelde verordening (EG) nr. 715/2007;
6° koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op
de technische eisen waaraan de auto’s, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten
voldoen;
7° plug-in-hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor,
waarvoor de energie geleverd wordt aan de elektrische motor door batterijen die volledig opgeladen kunnen worden
via een aansluiting aan een externe energiebron buiten het voertuig;
8° rolstoellift: een liftsysteem dat in of aan het voertuig gemonteerd is en dat gebruikt wordt om de rolstoel samen
met de gebruiker in het voertuig te plaatsen.”.
De emissiestandaarden, als vermeld in paragraaf 1, punt 1° tot en met 3°, zijn opgenomen in bijlage.
```

### flemish-lez-annex-gazette-2017-05-09 p-5cbd5e47d7212c4a9594cbe4 (context by lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7)

```text
Art. 2. De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit
besluit.
Brussel, 31 maart 2017.
De minister-president van de Vlaamse Regering,
G. BOURGEOIS
De Vlaamse minister van Omgeving, Natuur en Landbouw,
J. SCHAUVLIEGE
55502
312 535 5 357145 511 5 2 3425714565115685 4 5
3
323425714513
557145 5 357145 511 5 2 3425
7145 5 1356 5  4 512 !33
4 "5
5
#$%&'("5)(*#+,-5&.5/(5(0)0(1(5(2#11#(1-&./&&/(.5&%15(2(%/5#.5&-#3(%5455 "5
5
678998:9;<=><<?>:=@ABB?@7B;B?AB:?;C8D:=@>8:@=8:;@ABB?@>:@E:D@F:9;:7>@G8H=@
@
5 05 +)5 ,+5 .)M5 ,+N.)M5 0-5
```

### flemish-lez-annex-gazette-2017-05-09 p-6b21721037ac0ac9d82657f8 (cited by lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7)

```text
gaz provenant des moteurs à allumage commandé équipant les véhicules à moteur, au Règlement (CE) n° 715/2007 du
Parlement européen et du Conseil du 20 juin 2007 du Parlement européen et du Conseil du 20 juin 2007 relatif à la
réception des véhicules à moteur au regard des émissions des véhicules particuliers et utilitaires légers (Euro 5 et
Euro 6) et aux informations sur la réparation et l’entretien des véhicules, et au Règlement (CE) n° 692/2008 en ce qui
concerne les émissions des véhicules particuliers et utilitaires légers (Euro 6) ;
4° catégorie de poids I, II et III : la catégorie de poids d’une camionnette, visée à l’annexe Ire du Règlement (CE)
n° 715/2007 précité ;
5° masse de référence : la masse de référence, visée à l’article 3, 3 du Règlement (CE) n° 715/2007 précité ;
6° arrêté royal du 15 mars 1968 : l’arrêté royal du 15 mars 1968 portant règlement général sur les conditions
techniques auxquelles doivent répondre les véhicules automobiles et leurs remorques, leurs éléments ainsi que les
accessoires de sécurité ;
7° véhicule hybride rechargeable : un véhicule à moteur électrique et à moteur à combustion, dont l’énergie est
fournie au moteur électrique par des batteries pouvant être chargées complètement par un raccordement à une source
d’énergie externe ;
8° élévateur à fauteuil roulant : un système élévateur monté dans ou au véhicule, qui est utilisé en vue de monter
le fauteuil roulant ensemble avec son utilisateur dans le véhicule. ».
Les normes d’émission, telles que visés au paragraphe 1er, points 1° à 3°, sont reprises en annexe.
```

### flemish-lez-annex-gazette-2017-05-09 p-b273723084c52b64f2ef9d98 (context by lk-45e3c306-66ce-447b-96ab-71dcfdacf2b7)

```text
Art. 2. Le Ministre flamand ayant l’environnement et la politique de l’eau dans ces attributions, est chargé de
l’exécution du présent arrêté.
Bruxelles, le 31 mars 2017.
Le Ministre-Président du Gouvernement flamand,
G. BOURGEOIS
La Ministre flamande de l’Environnement, de la Nature et de l’Agriculture,
J. SCHAUVLIEGE
 


 

!" #$ 
%
%&%  %&! ' 

()*+,+-,
./,0123453,.65/,357)840,)-9,:;*5<,+5,=)<<5<,1(4<<4;*<>,
,
?@@ABA>,CDEFGHDIJKELDIHMLNIINKJDGEKCMDJJDIODPPDIQGDRNIMDIPEONSPD!TUVW,
```

### flemish-lez-annex-gazette-2017-05-09 p-1a1b3ef1cb7916630552e175 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§ 2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm.
EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton.
55500 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
```

### flemish-lez-annex-gazette-2017-05-09 p-ecef4e10eb0f8029cdd110a9 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§ 3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend
is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse
voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse
voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat. De volgende data worden
gebruikt om de norm te bepalen als die niet bekend is:
1° voor voertuigen van de categorie M1:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 juli 1992 tot en met 31 december 1996 euro 1
vanaf 1 januari 1997 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
;
2° voor voertuigen van de categorie N1, gewichtsklasse I:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2000 euro 2
```

### flemish-lez-annex-gazette-2017-05-09 p-447299839f12a3c70496ef7b (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
;
3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2001 euro 2
vanaf 1 januari 2002 tot en met 31 december 2006 euro 3
vanaf 1 januari 2007 tot en met 31 december 2011 euro 4
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 augustus 2020 euro 6
vanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp
vanaf 1 januari 2022 euro 6d
;
4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
```

### flemish-lez-annex-gazette-2017-05-09 p-3a0892bbced12c4a14a8ae46 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro V
vanaf 1 september 2016 euro VI
;
5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55501
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV
vanaf 1 oktober 2009 tot en met 31 december 2013 euro V
vanaf 1 januari 2014 euro VI
;
6° voor voertuigen van de categorie T:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
```

### flemish-lez-annex-gazette-2017-05-09 p-022a58ff544e0af7bc9f2ec2 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65, lk-a011a79e-c36a-47b5-8232-6285a69929da, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
vanaf 1 januari 2014 fase IV
```

### flemish-lez-annex-gazette-2017-05-09 p-82af69c9dfc664b803a7de29 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999)

```text
2° pour les véhicules de la catégorie N1, catégorie de poids I :
date de première immatriculation du véhicule en Belgique ou à l’étranger norme d’émission
du 1er octobre 1994 au 31 décembre 1997 euro 1
du 1er janvier 1998 au 31 décembre 2000 euro 2
du 1er janvier 2001 au 31 décembre 2005 euro 3
er
du 1 janvier 2006 au 31 décembre 2010 euro 4
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55511
du 1er janvier 2011 au 31 août 2015 euro 5
du 1er janvier 2015 au 31 août 2019 euro 6
du 1er septembre 2019 au 31 décembre 2020 euro 6d-temp
er
à partir du 1 janvier 2021 euro 6d
;
3° pour les véhicules des catégories M2 ou N1, catégorie de poids II ou III :
date de première immatriculation du véhicule en Belgique ou à l’étranger norme d’émission
du 1er octobre 1994 au 31 décembre 1997 euro 1
du 1er janvier 1998 au 31 décembre 2001 euro 2
du 1er janvier 2002 au 31 décembre 2006 euro 3
er
```

### flemish-lez-annex-gazette-2017-05-09 p-8987b8c47e4de0e88d823278 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999)

```text
du 1 janvier 2007 au 31 décembre 2011 euro 4
du 1er janvier 2012 au 31 août 2016 euro 5
er
du 1 septembre 2016 au 31 août 2020 euro 6
er
du 1 septembre 2016 au 31 décembre 2021 euro 6d-temp
à partir du 1er janvier 2022 euro 6d
;
4° pour les véhicules de la catégorie N2 ayant une masse de référence de 2610 kg au maximum :
date de première immatriculation du véhicule en Belgique ou à l’étranger norme d’émission
du 1er octobre 1993 au 30 septembre 1996 euro I
er
du 1 octobre 1996 au 30 septembre 2001 euro II
du 1er octobre 2001 au 30 septembre 2006 euro III
er
du 1 octobre 2006 au 31 décembre 2011 euro IV
du 1er janvier 2012 au 31 août 2016 euro V
du 1er septembre 2016 euro VI
;
5° pour les véhicules de la catégorie M3, N2 ayant une masse de référence de plus de 2610 kg ou N3 :
```

### flemish-lez-annex-gazette-2017-05-09 p-44a1a8e0aba70db90430f993 (context by lk-67011b2d-b791-44e3-a830-19af9a184999)

```text
date de première immatriculation du véhicule en Belgique ou à l’étranger norme d’émission
er
du 1 octobre 1993 au 30 septembre 1996 euro I
er
du 1 octobre 1996 au 30 septembre 2001 euro II
du 1er octobre 2001 au 30 septembre 2006 euro III
er
du 1 octobre 2006 au 30 septembre 2009 euro IV
du 1er octobre 2009 au 31 décembre 2013 euro V
du 1er janvier 2014 euro VI
;
6° pour les véhicules de la catégorie T :
date de première immatriculation du véhicule en Belgique ou à l’étranger norme d’émission
er
du 1 janvier 1999 au 31 décembre 2001 phase I
du 1er janvier 2002 au 31 décembre 2005 phase II
er
du 1 janvier 2006 au 31 décembre 2010 phase IIIa
du 1er janvier 2011 au 31 décembre 2013 phase IIIb
er
```

### flemish-lez-annex-gazette-2017-05-09 p-a24b375cdb741f61fcd9cf8d (cited by lk-67011b2d-b791-44e3-a830-19af9a184999)

```text
§ 3. Lorsque la norme d’émission d’un véhicule, tel que visé aux paragraphes 1er, 2° et 3°, n’est pas connue, elle
est déterminée sur la base de la date de première immatriculation du véhicule. La norme d’émission d’un véhicule
national n’est pas connue lorsque cette norme ne figure pas dans la base de données de la DIV. La norme d’émission
d’un véhicule étranger n’est pas connue lorsque cette norme ne figure pas sur le certificat d’immatriculation. Les dates
suivantes sont utilisées pour déterminer la norme lorsque celle-ci n’est pas connue :
1° pour les véhicules de la catégorie M1 :
date de première immatriculation du véhicule en Belgique ou à l’étranger norme d’émission
er
du 1 juillet 1992 au 31 décembre 1996 euro 1
du 1er janvier 1997 au 31 décembre 2000 euro 2
du 1er janvier 2001 au 31 décembre 2005 euro 3
er
du 1 janvier 2006 au 31 décembre 2010 euro 4
du 1er janvier 2011 au 31 août 2015 euro 5
er
du 1 janvier 2015 au 31 août 2019 euro 6
du 1er septembre 2019 au 31 décembre 2020 euro 6d-temp
er
à partir du 1 janvier 2021 euro 6d
;
```

### flemish-lez-annex-gazette-2017-05-09 p-208992ccdfc8f32209cad4d8 (context by lk-67011b2d-b791-44e3-a830-19af9a184999)

```text
§ 2. En ce qui concerne les véhicules visés au paragraphe 1er, 2°, la norme EEV est assimilée à la norme euro V. EEV
est le terme européen formel désignant les véhicules propres des catégories N2 et N3 d’un poids supérieur à 3,5 tonnes.
```

### flemish-lez-government-decree-2016 p-3e56d708183beb457290c35a (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm. EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton.
```

### flemish-lez-government-decree-2016 p-cbb1937937a4eed606065065 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ. De volgende data worden gebruikt om de norm te bepalen als die niet bekend is:
1° voor voertuigen van de categorie M1:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 juli 1992 tot en met 31 december 1996 euro 1
vanaf 1 januari 1997 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
2° voor voertuigen van de categorie N1, gewichtsklasse I:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
```

### flemish-lez-government-decree-2016 p-d767e9a6244b9658522eeb43 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2021 euro 6d
3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2001 euro 2
vanaf 1 januari 2002 tot en met 31 december 2006 euro 3
vanaf 1 januari 2007 tot en met 31 december 2011 euro 4
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 augustus 2020 euro 6
vanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp
vanaf 1 januari 2022 euro 6d
4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
```

### flemish-lez-government-decree-2016 p-b399e5b695586432182a0f88 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV
vanaf 1 oktober 2009 tot en met 31 december 2013 euro V
vanaf 1 januari 2014 euro VI
6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
```

### flemish-lez-government-decree-2016 p-cf8d891e07476c5bd28d61e3 (cited by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank.
```

### flemish-lez-government-decree-2016 p-761ac3c954463815e1dbd353 (context by lk-67011b2d-b791-44e3-a830-19af9a184999, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt de gegevens in de Kruispuntbank niet. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-annex-gazette-2017-05-09 p-e599f9b34ce1ac02d6c8b6f3 (cited by lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
§ 1, van het koninklijk besluit van 15 maart 1968;
2° de motorvoertuigen van de categorie M en N, vermeld in artikel 1, § 1, van het koninklijk besluit van
15 maart 1968, en die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen
uitgerust zijn met een door de bevoegde instantie gecertificeerde roetfilter die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2024: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2025 tot en met 31 augustus 2027: motorvoertuigen waarvan de dieselmotor ten minste voldoet
aan Euronorm 6;
d) vanaf 1 september 2027: motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
e) vanaf 1 januari 2025 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
f) vanaf 1 januari 2028: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
```

### flemish-lez-annex-gazette-2017-05-09 p-692af48874a96e5f1992cafd (cited by lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
3° de motorvoertuigen van de categorie T, vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968,
en die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan
emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2024: motorvoertuigen waarvan de motor ten minste voldoet aan
emissienorm van fase IIIb;
c) vanaf 1 januari 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
4° in afwijking van punt 1°, 2° en 3° zijn alle voertuigen behorende tot de hiernavolgende opsomming steeds
toegelaten:
a) de elektrische voertuigen, plug-in-hybridevoertuigen met een maximale CO2-uitstoot van 50 gram per kilometer
of met waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen, vermeld in artikel 3 van het Koninklijk besluit van 2 juni 2010 betreffende het
wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op hetzelfde adres
als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart,
vermeld in artikel 27.4.3 van de Wegcode. De toegang kan slechts voor één voertuig per speciale kaart aangevraagd
worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2°;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap, waarvoor een goedkeuring
```

### flemish-lez-annex-gazette-2017-05-09 p-1f570dad8e3b1c38b2ae90b8 (context by lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
van de aanpassing van een voertuig is afgeleverd door de bevoegde overheidsinstantie en waarvan de titularis van de
nummerplaat of een persoon, gedomicilieerd op het adres van de titularis van de nummerplaat, houder is van de
speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in
```

### flemish-lez-annex-gazette-2017-05-09 p-e13c763ff0f3679c9af18ca7 (cited by lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
artikel 27.4.1 van de Wegcode. De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van
de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de
nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2°;
g) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld
in het kader van het decreet van 21 december 2012 tot compensatie van de openbare dienstverplichting tot het vervoer
van personen met een handicap of een ernstig beperkte mobiliteit;
h) de voertuigen die uitgerust zijn met een rolstoellift en die geen voertuigen zijn als vermeld in punt e), f) of g).
De toegang geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2°;
i) mobiele kranen als vermeld in artikel 1, § 1, 9, van het koninklijk besluit van 15 maart 1968.
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (context by lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-676dac31-6049-4efc-8015-6664d1c266d2, lk-bffff4e5-fd40-4d86-8b02-deca459886f3, lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
```

### flemish-lez-government-decree-2016 p-15e4740546e5c1f9ca6237d2 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, §2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.
```

### flemish-lez-annex-gazette-2017-05-09 p-6cee53db68ac302d2b201ed5 (context by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Article 1er. L’article 2 de l’arrêté du Gouvernement flamand du 26 février 2016 relatif aux zones de basses
émissions est remplacé par ce qui suit :
« Art. 2. § 1er. En exécution de l’article 4, § 1er, du décret du 27 novembre 2015, l’accès à une ZBE est autorisé pour
les véhicules qui appartiennent à l’une ou à plusieurs des catégories suivantes :
1° les véhicules à moteur n’appartenant pas aux véhicules à moteur des catégories M, N ou T, visés à l’article 1er,
```

### flemish-lez-annex-gazette-2017-05-09 p-0a7149078b5ae50fa4a55e87 (cited by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
§ 1er, de l’arrêté royal du 15 mars 1968 ;
2° les véhicules à moteur des catégories M et N, visés à l’article 1er, § 1er, de l’arrêté royal du 15 mars 1968, et qui
remplissent les conditions suivantes :
a) à partir du 1er mars 2016 jusqu’au 31 décembre 2019, l’un des types de véhicules à moteur suivants :
1) les véhicules dont le moteur diesel répond au moins à l’euronorme IV ou 4 ;
2) les véhicules dont le moteur diesel répond à l’euronorme III ou 3, à la condition que ces véhicules soient équipés
d’un filtre à particules certifié par l’instance compétente qui retient au moins 30% du noir de carbone ;
3) les véhicules dont le moteur à essence ou au gaz naturel répond au moins à l’euronorme I ou 1 ;
a) à partir du 1er janvier 2020 jusqu’au 31 décembre 2024, l’un des types de véhicules à moteur suivants :
1) les véhicules dont le moteur diesel répond au moins à l’euronorme V ou 5 ;
2) les véhicules dont le moteur à essence ou au gaz naturel répond au moins à l’euronorme II ou 2 ;
a) à partir du 1er janvier 2025 au 31 août 2027 : les véhicules dont le moteur diesel répond au moins à
l’euronorme 6 ;
d) à partir du 1er septembre 2027 : les véhicules dont le moteur diesel répond au moins à l’euronorme 6d ;
e) à partir du 1er janvier 2025 jusqu’au 31 décembre 2027, l’un des types de véhicules à moteur suivants :
1) les véhicules dont le moteur diesel répond au moins à l’euronorme VI ;
2) les véhicules dont le moteur à essence ou au gaz naturel répond au moins à l’euronorme III ou 3 ;
f) à partir du 1er janvier 2028, l’un des types de véhicules à moteur suivants :
1) les véhicules dont le moteur diesel répond au moins à l’euronorme VI ;
2) les véhicules dont le moteur à essence ou au gaz naturel répond au moins à l’euronorme IV ou 4 ;
```

### flemish-lez-annex-gazette-2017-05-09 p-2444edb515ddd717a2c18ebb (context by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
3° les véhicules à moteur de la catégorie T, visés à l’article 1er, § 1er, de l’arrêté royal du 15 mars 1968, et qui
remplissent les conditions suivantes :
a) à partir du 1er janvier 2016 au 31 décembre 2019 : les véhicules dont le moteur répond au moins à la norme
d’émission de la phase IIIa ;
b) à partir du 1er janvier 2020 au 31 décembre 2024 : les véhicules dont le moteur répond au moins à la norme
d’émission de la phase IIIb ;
c) à partir du 1er janvier 2025 : les véhicules dont le moteur répond au moins à la norme d’émission de la phase IV ;
55510 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
4° par dérogation aux points 1°, 2° et 3°, tous les véhicules appartenant à l’énumération suivante, sont toujours
autorisés :
a) les véhicules électriques, les véhicules hybrides rechargeables avec une émission de CO2 maximum
de 50 grammes au kilomètre ou les véhicules fonctionnant à l’hydrogène ;
b) les véhicules prioritaires, visés à l’article 37 du Code de la route ;
c) des véhicules exceptionnels, visés à l’article 3 de l’arrêté royal du 2 juin 2010 relatif à la circulation routière des
véhicules exceptionnels, qui disposent d’une autorisation valable ;
d) les véhicules des forces armées ;
e) les véhicules dont le titulaire de la plaque d’immatriculation ou une personne domiciliée à la même adresse que
le titulaire de la plaque d’immatriculation a droit à une intervention majorée et est titulaire de la carte spéciale, visée
à l’article 27.4.3 du Code de la route. L’accès ne peut être demandé que pour un seul véhicule par carte spéciale à la
fois et est accordé jusqu’à la prochaine modification des conditions d’accès, visées au point 2° ;
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, eerste lid, en § 2, tweede lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies (KS/2025003362) gegeven op 17 september 2025.
- De Raad van State heeft advies 78.245/1 gegeven op 22 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren.
- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:
"§ 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-e0d92153-7351-4c90-af85-44b80950ee16)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

