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
  "seconds": 9.2,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 3fe631970ceb3694de80012ff46de9f9175202b7"
 }
]
```

## lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008

- inputSha256: `1a72d7a9bc7109b5ebeef8cf795f13e481c110ed4f2ff771bda0e9233acc7929`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (context), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008","kind":"prohibition","title":"F-gas split systems above 12 kW with GWP 750 or more: placing on the market prohibited from 2029","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2029"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."}],"actor":{"text":"Undertaking placing the covered equipment on the Union market (Art. 3(6): release for free circulation, first supply or making available in the Union, or own use)","evidenceIds":["e1","e2","e3"]},"action":{"text":"Art. 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there, including their parts; Annex IV point 9(e) lists split systems with a rated capacity above 12 kW that contain, or rely for their functioning on, F-gases with GWP of 750 or more.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 9 (split air-conditioning and heat pumps) also covers the equipment that Annex IV footnote (1) treats as 'split': in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. Whether 'with two air ducts' also qualifies the heat pumps is not settled by the archived Dutch text alone.","evidenceIds":["e7"]}],"exceptions":[{"text":"Unless necessary to meet safety requirements at the site ('veiligheidseisen' as defined in Art. 3(42)).","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Art. 11(1) prohibition.","evidenceIds":["e3"]},{"text":"Parts needed for the repair and service of existing Annex IV equipment may still be placed on the market, provided the repair or service does not increase the capacity of the equipment, the quantity of F-gas in it, or the GWP of the gas used (Art. 11(1), second subparagraph, points a to c).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment for which ecodesign requirements adopted under Directive 2009/125/EC establish lower life-cycle CO2-equivalent emissions than equivalent equipment meeting those requirements (Art. 11(2)).","evidenceIds":["e5"]},{"text":"On a substantiated request of a Member State competent authority, the Commission may exceptionally grant, by implementing act, an exemption of up to four years where alternatives are unavailable or cannot be used for technical or safety reasons, or where technically feasible and safe alternatives would entail disproportionate costs (Art. 11(5)). No exemption may be assumed without an adopted act.","evidenceIds":["e6"]}],"timing":[{"text":"From 1 January 2029.","evidenceIds":["e1","e2"]}],"limitations":["Separate rules not stated here: the Art. 13 commissioning and servicing restrictions, Art. 12(15) safety-requirement labelling, and later amendments of Annex IV.","Related rule not stated as a claim here: Art. 11(1), last subparagraph (C2 corrigendum text, passage p-72af2cdf20072e9576b288ef), allows later supply or making available in the Union, from one year after the Annex IV date, of equipment lawfully placed on the market before that date only if it is shown that it was lawfully placed on the market before that date; equipment unlawfully placed on the market after the date may not be used, supplied or exported (re-export rules in Art. 11(1)).","Commission implementing acts granting Art. 11(5) exemptions for Annex IV categories are not archived in the legal-sources collection (a reviewer cited Implementing Regulations (EU) 2025/33 and 2026/2486); whether such an exemption covers given equipment, and for which period, is unknown here and must be checked in the Official Journal.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: stated the Art. 11(1) prohibition (not a mere listing), added the Annex IV footnote (1) split-category extension and the Art. 11(1)-(2) and (5) exceptions with evidence; one-year proof rule and unarchived implementing exemptions flagged. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e2","e3"],"note":"Future rule: Annex IV, point 9(e) of Regulation (EU) 2024/573 sets 1 January 2029 as the start of this prohibition (Art. 11(1)). It does not apply before that date. Exemptions under Art. 11(5) are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006

- inputSha256: `35ca6d30b222ec291a8cb3da3e85255962fd9c49e152bd2a50fb4a0613975d50`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006","kind":"definition","title":"F-gas operator identity","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking or owner","evidenceIds":["e1"]},"action":{"text":"Operator means undertaking exercising actual power over technical operation of covered products, equipment or installations, or owner designated by Member State as responsible in specific cases.","evidenceIds":["e1"]},"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 3. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009

- inputSha256: `afcf37cbb8418296e51a58b95df85e7aca0374348c9585d8ce621234d0272b72`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009","kind":"prohibition","title":"F-gas self-contained air conditioners and heat pumps up to 12 kW (excluding chillers): placing on the market prohibited from 2032","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2032"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."}],"actor":{"text":"Undertaking placing the covered equipment on the Union market (Art. 3(6): release for free circulation, first supply or making available in the Union, or own use)","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Art. 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there, including their parts; Annex IV point 8(c) lists plug-in room air conditioners for buildings, monoblock air conditioners, other self-contained air-conditioning equipment and self-contained heat pumps with a rated capacity of at most 12 kW that contain F-gases, whatever their GWP.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Point 8 excludes chillers; small chillers fall under Annex IV point 7 instead.","evidenceIds":["e8"]},{"text":"Equipment that Annex IV footnote (1) treats as 'split' (Dutch text: 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen') belongs to category 9 and its requirements, not to point 8(c).","evidenceIds":["e9"]}],"exceptions":[{"text":"Unless necessary to meet safety requirements; where safety requirements at the site do not allow alternatives to F-gases, the GWP limit is 750.","evidenceIds":["e1","e2","e3"]},{"text":"Military equipment is exempt from the Art. 11(1) prohibition.","evidenceIds":["e4"]},{"text":"Parts needed for the repair and service of existing Annex IV equipment may still be placed on the market, provided the repair or service does not increase the capacity of the equipment, the quantity of F-gas in it, or the GWP of the gas used (Art. 11(1), second subparagraph, points a to c).","evidenceIds":["e5"]},{"text":"The prohibition does not apply to equipment for which ecodesign requirements adopted under Directive 2009/125/EC establish lower life-cycle CO2-equivalent emissions than equivalent equipment meeting those requirements (Art. 11(2)).","evidenceIds":["e6"]},{"text":"On a substantiated request of a Member State competent authority, the Commission may exceptionally grant, by implementing act, an exemption of up to four years where alternatives are unavailable or cannot be used for technical or safety reasons, or where technically feasible and safe alternatives would entail disproportionate costs (Art. 11(5)). No exemption may be assumed without an adopted act.","evidenceIds":["e7"]}],"timing":[{"text":"From 1 January 2032.","evidenceIds":["e1","e2","e3"]}],"limitations":["Separate rules not stated here: the Art. 13 commissioning and servicing restrictions, Art. 12(15) safety-requirement labelling, and later amendments of Annex IV.","Related rule not stated as a claim here: Art. 11(1), last subparagraph (C2 corrigendum text, passage p-72af2cdf20072e9576b288ef), allows later supply or making available in the Union, from one year after the Annex IV date, of equipment lawfully placed on the market before that date only if it is shown that it was lawfully placed on the market before that date; equipment unlawfully placed on the market after the date may not be used, supplied or exported (re-export rules in Art. 11(1)).","Commission implementing acts granting Art. 11(5) exemptions for Annex IV categories are not archived in the legal-sources collection (a reviewer cited Implementing Regulations (EU) 2025/33 and 2026/2486); whether such an exemption covers given equipment, and for which period, is unknown here and must be checked in the Official Journal.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: stated the Art. 11(1) prohibition, the chiller exclusion of the point 8 heading and the footnote (1) move of split-treated equipment to category 9, and the Art. 11(1)-(2) and (5) exceptions with evidence. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e3","e4"],"note":"Future rule: Annex IV, point 8(c) of Regulation (EU) 2024/573 sets 1 January 2032 as the start of this prohibition (Art. 11(1)). It does not apply before that date. Exemptions under Art. 11(5) are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006

- inputSha256: `af54991188c2b47770bb23b48a780ff121e0be6b3f24832df991ca1550efad3d`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006","kind":"prohibition","title":"High-GWP equipment export restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In dergelijke gevallen is artikel 22, lid 3, niet van toepassing."}],"actor":{"text":"Exporter","evidenceIds":["e1","e2"]},"action":{"text":"Do not export Annex IV foams, technical aerosols, stationary refrigeration or air conditioning equipment or stationary heat pumps containing or relying on F-gases with GWP of at least 1000.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Actual export of the listed Annex IV product types containing or relying on a gas with GWP at least 1,000.","evidenceIds":["e1"]}],"exceptions":[{"text":"Military equipment or products/equipment that may be placed on the Union market under Annex IV.","evidenceIds":["e2"]},{"text":"Exceptional Commission authorisation under Article 22(4) by implementing act, on a substantiated Member State authority request, if the prohibition would impose excessive burden given value and remaining expected life; export must comply with destination-country law.","evidenceIds":["e3","e4"]},{"text":"Art. 22(3) does not apply to the re-export of products and equipment whose non-compliance with the Regulation was established before their release for free circulation (Art. 11(1)); this covers re-export only, not export of goods already in free circulation.","evidenceIds":["e5","e6"]}],"timing":[{"text":"From 12 March 2025.","evidenceIds":["e1","e2"]}],"limitations":["Conditional relevance only: the actual activity of a Belgian construction or HVAC undertaking determines whether it is an importer, exporter or supplier. Ordinary installation or intra-EU purchase does not automatically make it an importer/exporter. Check the actual transaction, product and gas classification, current legislation and applicable implementing acts. Research only; independent review required.","Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.","Do not infer a derogation without checking the actual implementing act. Other export requirements remain separate. A contractor may be affected if it exports qualifying used equipment outside the Union, not merely because it dismantles it.","LR5 improvement 2026-12-16: added the Art. 11(1) re-export exception that disapplies Art. 22(3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-12","evidenceIds":["e1"],"note":"Art. 22(3) of Regulation (EU) 2024/573 names 12 March 2025 as the start of this export prohibition."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005

- inputSha256: `76d7d2b80f0ee1bae8c3004595363b3f411d905836599850a86a1efa6fbc8bc8`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-4c80839fd87006e9be3cee09 (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (cited), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (cited), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005","kind":"prohibition","title":"F-gas self-contained refrigeration equipment (excluding chillers) with GWP 150 or more: placing on the market prohibited from 2025","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"1 januari 2025"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-94a5840cd3e622a298e83846","quote":"“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;"}],"actor":{"text":"Undertaking placing the covered equipment on the Union market (Art. 3(6): release for free circulation, first supply or making available in the Union, or own use)","evidenceIds":["e1","e2","e3"]},"action":{"text":"Art. 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there, including their parts; Annex IV point 4 lists all self-contained refrigeration equipment, except chillers, containing F-gases with GWP of 150 or more.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Self-contained: a fully factory-made system in a suitable frame or enclosure, made and transported in one or more parts, possibly with shut-off valves, to which no gas-containing parts are connected on site (Art. 3(38)); chillers are excluded and covered by Annex IV point 7.","evidenceIds":["e7","e1"]}],"exceptions":[{"text":"Unless necessary to meet safety requirements at the site ('veiligheidseisen' as defined in Art. 3(42)).","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Art. 11(1) prohibition.","evidenceIds":["e3"]},{"text":"Parts needed for the repair and service of existing Annex IV equipment may still be placed on the market, provided the repair or service does not increase the capacity of the equipment, the quantity of F-gas in it, or the GWP of the gas used (Art. 11(1), second subparagraph, points a to c).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment for which ecodesign requirements adopted under Directive 2009/125/EC establish lower life-cycle CO2-equivalent emissions than equivalent equipment meeting those requirements (Art. 11(2)).","evidenceIds":["e5"]},{"text":"On a substantiated request of a Member State competent authority, the Commission may exceptionally grant, by implementing act, an exemption of up to four years where alternatives are unavailable or cannot be used for technical or safety reasons, or where technically feasible and safe alternatives would entail disproportionate costs (Art. 11(5)). No exemption may be assumed without an adopted act.","evidenceIds":["e6"]}],"timing":[{"text":"From 1 January 2025.","evidenceIds":["e1","e2"]}],"limitations":["Separate rules not stated here: the Art. 13 commissioning and servicing restrictions, Art. 12(15) safety-requirement labelling, and later amendments of Annex IV.","Related rule not stated as a claim here: Art. 11(1), last subparagraph (C2 corrigendum text, passage p-72af2cdf20072e9576b288ef), allows later supply or making available in the Union, from one year after the Annex IV date, of equipment lawfully placed on the market before that date only if it is shown that it was lawfully placed on the market before that date; equipment unlawfully placed on the market after the date may not be used, supplied or exported (re-export rules in Art. 11(1)). For point 4 that later-supply proof rule applies from 1 January 2026.","Commission implementing acts granting Art. 11(5) exemptions for Annex IV categories are not archived in the legal-sources collection (a reviewer cited Implementing Regulations (EU) 2025/33 and 2026/2486); whether such an exemption covers given equipment, and for which period, is unknown here and must be checked in the Official Journal. A reviewer reports that Implementing Regulation (EU) 2025/33 allowed certain self-contained refrigeration categories from 1 January 2025 to 30 June 2026 subject to labelling; this is unverified here because the act is not archived.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: stated the Art. 11(1) prohibition with the Art. 3(38) self-contained definition and the Art. 11(1)-(2) and (5) exceptions with evidence; the reported Implementing Regulation (EU) 2025/33 derogation is not archived and is flagged as unknown. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3"],"note":"Annex IV, point 4 of Regulation (EU) 2024/573 sets 1 January 2025 as the start of this prohibition (Art. 11(1)). A temporary exemption for some equipment under Implementing Regulation (EU) 2025/33 is reported but not archived, so for that equipment the prohibition may have started later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009

- inputSha256: `4f98fea18386b0fb3a2c9661a68e5a03757e5456c0643ab585cd578225414888`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009","kind":"definition","title":"F-gas split system definition","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Person classifying equipment","evidenceIds":["e1"]},"action":{"text":"Classify as split system where separate interconnected refrigerant-line units require installation and connection of refrigerant circuit parts at place of use.","evidenceIds":["e1"]},"exceptions":[{"text":"For Annex IV, footnote (1) to point 9 treats 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen' as 'split' (category 9) and subjects them to the same requirements, whether or not they meet this definition; the definition itself is unchanged.","evidenceIds":["e2"]}],"limitations":["Contrast 'self-contained' (Art. 3(38)). Implementing Regulation (EU) 2026/2486, which a reviewer reports treats certain double-duct air-to-water monoblocks as split in a derogation context, is not archived; its effect is unknown here. A marketing name does not decide the statutory class.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: added the Annex IV footnote (1) deeming rule for split category 9 with evidence. Review reset because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e3","e4","e5"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 3 or for the footnote to Annex IV. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a

- inputSha256: `3938982b2093da19e7e3081a9914bde95b8039abacf3ac844c0bec4118dfb926`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (context), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (cited), eu-f-gas-regulation-2024-573/p-2286bc285d1013bedd6b7b35 (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a","kind":"definition","title":"F-gas mixture GWP calculation","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Σ (60 % × 1) + (10 % × 124) + (30 % × 0)"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e518f234a01eae22fa00e0f9","quote":"Totaal GWP = 13,0"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Anyone determining the GWP of a mixture for the purposes of Regulation (EU) 2024/573 (method of Annex VI), such as a person calculating a refrigerant mixture's GWP","evidenceIds":["e1","e2"]},"action":{"text":"Calculate the GWP of a mixture as a weighted average: the sum, over its substances, of each substance's weight contribution (mass fraction, with a weight tolerance of +/- 1 %) multiplied by its GWP, including substances that are not fluorinated greenhouse gases, unless otherwise indicated. Only emissive components that fulfil broadly the same function are relevant to the calculation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Component GWP values: Article 3(1) takes the GWP of a substance as listed in Annexes I, II, III and VI, and that of a mixture as calculated under Annex VI. The non-fluorinated substances listed in the Annex VI table take the GWP given there; for other substances not included in Annex VI the default value 0 applies. The default sentence stands in the Annex VI paragraph on non-fluorinated substances; it is not read as replacing the GWP that Annexes I to III give a listed fluorinated greenhouse gas.","evidenceIds":["e4","e8"]}],"timing":[{"text":"Regulation (EU) 2024/573 enters into force on the twentieth day after its publication in the Official Journal (Article 38); Article 38 sets no separate application date for Annex VI. Calculations for facts governed by the repealed Regulation (EU) No 517/2014 are not covered by this record (that regulation's text is not archived here and stays unknown).","evidenceIds":["e9"]}],"quantities":[{"text":"Weight tolerance of +/- 1 % on each substance's weight contribution.","evidenceIds":["e3"]},{"text":"Default GWP 0 for other substances not included in Annex VI.","evidenceIds":["e4"]},{"text":"Annex VI worked example: 60 % dimethyl ether, 10 % HFC-152a and 30 % isobutane give (60 % x 1) + (10 % x 124) + (30 % x 0) = total GWP 13.0.","evidenceIds":["e5","e6","e7"]}],"limitations":["LR5 improvement 2026-12-16: added the Annex VI +/- 1 % weight tolerance, the default value 0 for substances not included in Annex VI, the Annex VI worked example and the Article 3(1) source of component GWP values (findings of the GPT-6.2 near-ready and p1-005 readiness reviews and of both wave-16 reviews); replaced a limitation copied from equipment-restriction records (Annex IV category, Article 11, Article 13(19)), which does not concern this calculation.","LR5 improvement 2026-12-16 (final-review fix): merged the full duplicate lk-f2be4a58-a39d-4c72-9b56-8e21d4f9a013 into this record (MERGED_FROM); carried over its Article 38 entry-into-force timing, its note that facts under repealed Regulation (EU) No 517/2014 are not covered and its broader actor wording; replaced the stale 'possible duplicate' note.","The passage index labels this Annex VI passage \"Art. 20\"; that label is a mechanical artefact. Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; later amendments are not archived and stay unknown. This record states only the mixture method of Annex VI; the GWP values of fluorinated greenhouse gases themselves come from Annexes I to III.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e9","e10","e11"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Annex VI. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"MERGED_FROM","target":"lk-f2be4a58-a39d-4c72-9b56-8e21d4f9a013","evidenceIds":["e1","e2","e3","e4","e9"],"note":"The merged record stated the same Annex VI mixture-GWP rule (weighted mass fractions including non-fluorinated substances, +/- 1 % weight tolerance, Annex VI table for listed non-fluorinated substances, default 0 for other substances, only emissive components with broadly the same function). It added only the Article 38 entry into force and the note that facts under repealed Regulation (EU) No 517/2014 are not covered, both carried over here."}]}
```

## lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009

- inputSha256: `3bcc4dc21a9b575005f94cc3f0bc7fa178a9c7f833aed8ea8be8f30a7d1591ab`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (context), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (cited), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (context), eu-f-gas-regulation-2024-573/p-4c80839fd87006e9be3cee09 (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (cited), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009","kind":"obligation","title":"F-gas Annex IV commissioning exception evidence retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.\n1 januari 2025"}],"actor":{"text":"Operator","evidenceIds":["e1"]},"action":{"text":"Keep the documentation supporting the Article 13(19) ground relied on for at least five years and make it available on request to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e1"]},"conditions":[{"text":"Applies where the operator puts into operation equipment, or uses products, listed in Annex IV points 2(b), 4, 5(c), 7(b) to (d), 8(b) to (e), 9(b) to (f), 11(c), 17(c) or 19(b) after the respective prohibition date, relying on Article 13(19) by demonstrating either (a) that the relevant safety requirements at the specific location do not permit equipment or products using F-gases with a lower GWP than the respective provision prohibits, or (b) that the equipment or product was placed on the market before the relevant Annex IV prohibition date. The two grounds are alternatives.","evidenceIds":["e1","e2","e3","e4"]}],"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-16: bound the retention duty to the two alternative Article 13(19) grounds and the Annex IV points listed there (MAJOR finding of the GPT-6.2 near-ready review, MINOR of the p1-005 readiness review); Article 13(19) is read as corrected by corrigendum C2 in the archived consolidation.","Article 13(20) does not state when the five-year period starts; it stays unknown. The switchgear derogations of Article 13(10) to (15) have their own retention rule in Article 13(16) and are not covered here. No record yet states the Article 13(19) commissioning prohibition itself.","Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e2"],"note":"First prohibition date among the Annex IV points that Art. 13(19) of Regulation (EU) 2024/573 lists (points 4 and 11(c)), and so the first date on which this retention duty can matter. The other listed points follow between 2026 and 2035, several of them on 1 January 2027. Part of the quoted Dutch text comes from a later corrigendum, read as correcting the text from the start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005

- inputSha256: `b910bbe1afcef46ab3459a7f3780ee40198874b4b63d2ac227f8e118d0402f5a`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-85384a4d0134cd79db2920c0 (context), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (cited), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005","kind":"prohibition","title":"Precharged refrigeration and heat pump quota coverage","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d02b3ed320151f62d82ea898","quote":"Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d683eef18976729a43ce29ed","quote":"Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Manufacturer or importer placing covered precharged products on market","evidenceIds":["e1","e2"]},"action":{"text":"Do not place covered precharged refrigeration, air-conditioning equipment, heat pumps or metered-dose inhalers on market unless Annex I Part 1 substances are accounted for in quota regime.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Covered precharged products/equipment contain Annex I Part 1 substances and are placed on the Union market as defined by Article 3(6), including customs release for free circulation.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.","evidenceIds":["e4"]}],"timing":[{"text":"For metered-dose inhalers the prohibition applies from 1 January 2025; the proposition also covers refrigeration, air-conditioning and heat pumps.","evidenceIds":["e2"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e5","e6","e7"],"note":"Latest start among the products this record names: metered-dose inhalers from 1 January 2025 (Art. 19(1) of Regulation (EU) 2024/573). For refrigeration, air conditioning and heat pumps Art. 38 sets no later date than the entry into force on 11 March 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a

- inputSha256: `3bdb9e1bf1244c8fcf7bbae5049ec363823ee6f7ec81334630e0db9c4c46e637`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a","kind":"prohibition","title":"Medium self-contained HVAC and heat pump GWP 150 restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2027"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."}],"actor":{"text":"Undertaking placing covered equipment on the EU market","evidenceIds":["e4"]},"action":{"text":"Article 11(1) prohibits, from the date set in Annex IV, placing on the market the products and equipment listed there, including their parts; Annex IV point 8(d) lists monobloc and other self-contained air-conditioning equipment and heat pumps, other than chillers, with a rated capacity above 12 kW and not above 50 kW containing F-gases with a GWP of 150 or more.","evidenceIds":["e1","e4","e8"]},"conditions":[{"text":"Classification: Annex IV footnote (1) treats fixed heat pumps and double-duct air-conditioning equipment as \"split\" (point 9) and subjects them to the same requirements, so such equipment falls under point 9 rather than point 8(d).","evidenceIds":["e9"]}],"exceptions":[{"text":"Safety: the prohibition does not apply where needed to meet safety requirements; where safety requirements on the site preclude F-gases with a GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market, provided the repair or service does not increase capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1) second subparagraph, points a to c; stated in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e5"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e6"]},{"text":"The Commission may by implementing act grant an exemption of up to four years for specific Annex IV products or equipment (Article 11(5)). Commission Implementing Regulations (EU) 2026/1975 (compressed-air refrigerated dryers), 2026/2486 (indoor-installed monoblock heat pumps) and 2026/2520 (commercial laundry equipment with heat pumps) are recorded in the project's acquisition list as derogations touching point 8(d) but are not archived: their scope, conditions, periods and labelling requirements are unknown, and none is a general derogation for air conditioning or heat pumps.","evidenceIds":["e7"]}],"timing":[{"text":"From 1 January 2027.","evidenceIds":["e3","e4"]}],"limitations":["LR5 improvement 2026-12-16: restated the action as the Article 11(1) placing-on-the-market prohibition and added the Article 11(1) military and repair-part exceptions, the Article 11(2) ecodesign exception, the Article 11(5) implementing-act exemptions with the unarchived Implementing Regulations 2026/1975, 2026/2486 and 2026/2520 marked unknown, the point 8 chiller exclusion and Annex IV footnote (1) (MAJOR findings of the GPT-6.2 near-ready and p1-005 readiness reviews; MINOR findings of both wave-16 reviews).","Related separate rules: the Article 13(19) prohibition on putting the same equipment into operation after the Annex IV date (with the retention duty in lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009), and the Article 11(1) rule that, one year after the Annex IV date, further supply of equipment lawfully placed on the market before that date is allowed only with proof of that earlier placing. The Dutch \"vaste warmtepompen\" in footnote (1) has not been compared with other language versions (not archived).","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; later amendments are not archived and stay unknown.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4"],"note":"Annex IV, point 8(d) of Regulation (EU) 2024/573 sets 1 January 2027 as the start of this prohibition (Art. 11(1)). It does not apply before that date. The exemptions in Implementing Regulations (EU) 2026/1975, 2026/2486 and 2026/2520 are not archived, so for some equipment the prohibition may start later."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004

- inputSha256: `2b2306db770a46edaca1a29b56658fe557611b2f371142f4a0c798b1fcd29914`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (cited), eu-f-gas-regulation-2024-573/p-379dcb4c6dcc4cfd904b424d (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004","kind":"obligation","title":"F-gas portal registration before import or export","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b60938ae851225d69f19cce3","quote":"Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b60938ae851225d69f19cce3","quote":"de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"De registratie in het F-gasportaal is pas geldig zodra zij door de Commissie is gevalideerd en zolang zij niet door de Commissie is geschorst of ingetrokken of door de onderneming is ingetrokken."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"Een geldige registratie in het F-gasportaal op het moment van invoer of uitvoer vormt een uit hoofde van artikel 22 vereiste vergunning."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking importing or exporting F-gases or products/equipment containing them.","evidenceIds":["e1","e2"]},"action":{"text":"Hold valid F-gas Portal registration before the covered import or export; valid registration at import/export constitutes the Article 22 licence.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Actual import (Article 3(7): bringing substances, products or equipment into the customs territory of the Union, including temporary storage, which Article 20(4)(a) excludes again) or export (Article 3(8): their leaving that territory). Buying from a supplier within the Union is neither import nor export and, unlike placing on the market (Article 3(6)), does not by itself trigger point (a). The registration must have been validated by the Commission and not be suspended or withdrawn.","evidenceIds":["e2","e3","e4","e7","e8"]}],"exceptions":[{"text":"Temporary storage within the meaning of Article 5(17) of Regulation (EU) No 952/2013 is excluded from Article 20(4)(a). Article 22(1) separately exempts personal effects from its licence rule.","evidenceIds":["e2","e6"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","LR5 improvement 2026-12-16: based the import/export condition on the Article 3(7) and 3(8) definitions (MINOR findings of both wave-16 reviews) and replaced the stale note describing procedure 2025/0130(COD) as a proposal (findings of the GPT-6.2 near-ready and p1-005 readiness reviews).","Procedure 2025/0130(COD) (COM(2025) 501), which changes Article 20(4)(a): the project's acquisition list records legislative adoption (Council vote of 11 December 2026), but the final act is not archived and its Official Journal publication, entry into force and application dates are not established. Until then the archived Article 20(4)(a) is applied; the amendment's effect stays unknown. Commission Implementing Regulation (EU) 2024/2473 on the F-gas Portal registration procedure is not archived; its procedural conditions are unknown. Article 38 defers only Article 20(2) and (3), not Article 20(4)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e9","e10","e11"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 20(4) and (5) or Art. 22(1). Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text. An amendment of Art. 20(4)(a) (procedure 2025/0130(COD)) was adopted in December 2026, but the act is not archived and its start is unknown."},"verifiedOn":"2026-12-24"}}
```

## lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007

- inputSha256: `d4a41fad77949a92046090c13a9d485dca2c402dc1bdac3e7c39e5367a2c75f6`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (context), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (cited), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007","kind":"definition","title":"F-gas hermetically sealed equipment","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b417e7a7994f83a2f9fc73a9","quote":"“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Person classifying equipment","evidenceIds":["e1"]},"action":{"text":"Hermetically sealed equipment is equipment in which all parts containing F-gases are sealed during the manufacturing process at the manufacturer's premises by welding, brazing or a similar permanent connection, which may include capped valves or capped service ports that allow proper repair or disposal, and whose joints in the closed system have a tested leakage of less than 3 g per year under a pressure of at least one quarter of the maximum allowable pressure.","evidenceIds":["e1"]},"conditions":[{"text":"Cumulative elements: (1) every part containing F-gases is sealed; (2) the sealing is made during manufacture at the manufacturer's premises; (3) by welding, brazing or a similar permanent connection; (4) the tested leakage at the joints of the closed system is below 3 g per year at a pressure of at least one quarter of the maximum allowable pressure. Parts joined on site (installation) are not sealed at the manufacturer's premises.","evidenceIds":["e1"]}],"quantities":[{"text":"Tested leakage below 3 g per year at the joints of the closed system.","evidenceIds":["e1"]},{"text":"Test pressure at least one quarter of the maximum allowable pressure.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-16: restated all elements of Article 3(9), including all parts, manufacturing stage and premises, the permanent connection and the joint-specific leak test, and stated capped valves or service ports as permitted, not required (findings of the GPT-6.2 near-ready and p1-005 readiness reviews and of wave-16 review b).","The Dutch \"met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen\" is read as allowing such capped valves or ports within the sealed design, not as requiring them; the English text (\"which may include\", cited by an earlier review) is not archived. Consequences of the classification, such as the leak-check rules of Articles 4 and 5, are stated in separate records; no exemption is inferred from this definition alone.","Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: the twentieth day after its publication on 20 February 2024 (Art. 38), which Art. 32(2) confirms as 11 March 2024. Art. 38 sets no later date for Art. 3. Similar rules of the earlier Regulation (EU) No 517/2014 were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c

- inputSha256: `28a2e30e39bfa97634ce4675b8969a26e826b6a4803e5f2007dc24daf148efd1`
- dependencyDigests: `{"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a"}`
- passages: eu-f-gas-regulation-2024-573/p-d7c1328bc6c06cbbe632c931 (cited), eu-f-gas-regulation-2024-573/p-4ca3b8d70386e4cece29d0cb (cited), eu-f-gas-regulation-2024-573/p-7cd27c8d5630b49354d15a64 (context), eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context), eu-f-gas-regulation-2024-573/p-6975987d39b50a9d12797e28 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c","kind":"deadline","title":"F-gas leak check interval for highest covered tier","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"bij apparatuur die 500 ton CO2-equivalent of meer van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 100 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"ten minste om de drie maanden of, wanneer in zulke apparatuur een lekkagedetectiesysteem is geïnstalleerd, ten minste om de zes maanden."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c)."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"De controles op lekken zoals bedoeld in lid 1 worden uitgevoerd met de volgende frequentie:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Aan de verplichtingen van lid 1 voor mobiele klimaatregelingsapparatuur en warmtepompen, zoals bedoeld in lid 3, punt c), wordt geacht te zijn voldaan indien de mobiele klimaatregelingsapparatuur en de warmtepompen onderworpen worden aan een regelmatige keuringsregeling die lekcontroles omvat."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"er worden inspecties uitgevoerd volgens een regime dat voldoet aan ISO-norm 14520- of EN 15004, en"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"de brandbeveiligingsapparatuur wordt zo vaak als uit hoofde van lid 6 vereist is, geïnspecteerd."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"Wat betreft de in de punten a) tot en met e) van lid 2 en in de punten a) en b) van dit lid genoemde apparatuur worden de controles verricht door natuurlijke personen die gecertificeerd zijn overeenkomstig artikel 10."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Wat betreft de in lid 3, punt c), genoemde mobiele apparatuur worden de controles verricht door natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operators and manufacturers of equipment subject to Article 5(1), within the applicable equipment and actor scope of Article 5(2)–(5).","evidenceIds":["e3","e4","e5"]},"action":{"text":"Ensure that leak checks are carried out at least every 3 months, or at least every 6 months if a leakage detection system is installed.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"At least 500 tonnes CO2-equivalent Annex I or at least 100 kg Annex II section 1. Article 5(1) must require checks; assess the equipment categories in Article 5(2) and (3), threshold and exemptions before using the interval.","evidenceIds":["e1","e3","e5"]},{"text":"The operator or manufacturer ensures checks; the checks themselves are performed by the certified natural persons for equipment covered by Article 5(3), final subparagraph, or by natural persons with at least the training attestation for Article 5(3)(c) equipment, as Article 5(4) specifies.","evidenceIds":["e3","e10","e11"]}],"exceptions":[{"text":"Until 12 March 2027, Article 5(1) and (6) do not apply to operators of the mobile equipment in Article 5(3)(b) and (c), including qualifying air-conditioning and heat pumps in vans and non-road construction machinery. This operator derogation does not automatically exempt manufacturers.","evidenceIds":["e4","e9","e12"]},{"text":"Article 5(7) deems the Article 5(1) duty satisfied for covered fire-protection equipment if the inspection regime complies with ISO 14520 or EN 15004 and the Article 5(6) frequency is met; for Article 5(3)(c) mobile air conditioning and heat pumps, a regular inspection regime including leak checks satisfies Article 5(1).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"At least every 3 months, or at least every 6 months with an installed leakage detection system, subject to the operator transition in Article 5(5).","evidenceIds":["e2","e4"]}],"limitations":["Article 5(1) includes special exemptions for labelled hermetically sealed equipment and electrical switchgear; check full original criteria, not only the linked trigger summary. Equipment subject to mandatory detector installation under Article 6 cannot omit it merely because Article 5(6) lists an interval without a detector.","Check gas annex classification, mixtures, equipment type, actor, current EU implementing measures and Belgian regional requirements. Research proposition, not an executable compliance rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e3","e5"],"note":"Article 5(6) frequency applies only to checks required by Article 5(1); assess the Article 5 trigger and full exemptions, including the operator transition, before use."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e13","e14","e15"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 5 is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d

- inputSha256: `3cbc65603a581cffb8e7722b9591dfe41f09800db290c3d0b162f4f6994eeb78`
- dependencyDigests: `{"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a"}`
- passages: eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-eb099de30b055b5ccf975f9e (cited), eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context), eu-f-gas-regulation-2024-573/p-6975987d39b50a9d12797e28 (cited), eu-f-gas-regulation-2024-573/p-d7c1328bc6c06cbbe632c931 (cited), eu-f-gas-regulation-2024-573/p-4ca3b8d70386e4cece29d0cb (cited), eu-f-gas-regulation-2024-573/p-7cd27c8d5630b49354d15a64 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d","kind":"deadline","title":"Post-repair F-gas leak check by a certified person (Article 4(5))","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-eb099de30b055b5ccf975f9e","quote":"Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd, zorgen de exploitanten van de apparatuur ervoor dat, wanneer een lek in de apparatuur is gerepareerd, de apparatuur op z’n vroegst nadat een bedrijfstijd van 24 uur is verstreken maar in elk geval binnen één maand na de reparatie door een overeenkomstig artikel 10 gecertificeerde natuurlijke persoon wordt gecontroleerd om na te gaan of de reparatie doeltreffend is geweest."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-eb099de30b055b5ccf975f9e","quote":"Voor mobiele apparatuur zoals bedoeld in artikel 5, lid 3, punten a), b) en c), kan direct na een reparatie een lekcontrole worden uitgevoerd."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c)."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Wat betreft de in lid 3, punt c), genoemde mobiele apparatuur worden de controles verricht door natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Hermetisch gesloten apparatuur wordt niet op lekken gecontroleerd, mits die is geëtiketteerd als hermetisch gesloten apparatuur en aan een van de volgende voorwaarden voldoet:"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Een elektrische schakelinrichting wordt niet op lekken gecontroleerd mits die voldoet aan een van de volgende voorwaarden:"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operator of equipment that must be checked for leaks under Article 5(1)","evidenceIds":["e1"]},"action":{"text":"When a leak in the equipment has been repaired, ensure that a natural person certified in accordance with Article 10 checks the equipment to verify that the repair has been effective.","evidenceIds":["e1"]},"conditions":[{"text":"The equipment must be subject to leak checks under Article 5(1): equipment containing 5 tonnes CO2-equivalent or more of Annex I F-gases, or 1 kg or more of Annex II part 1 gases, not contained in foams, of the stationary and mobile types listed in Article 5(2) and (3), and not exempted by the Article 5(1) rules for labelled hermetically sealed equipment and electrical switchgear (stated in lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e); and a leak in it has been repaired.","evidenceIds":["e1","e3","e8","e9"]},{"text":"Transition: until 12 March 2027, Article 5(1) and (6) do not apply to operators of the mobile equipment of Article 5(3)(b) (refrigeration units of light refrigerated vehicles, refrigerated intermodal containers including reefers and refrigerated rail wagons) and Article 5(3)(c) (air conditioning and heat pumps in heavy vehicles, vans, non-road mobile machinery used for agriculture, mining and construction, trains, metros, trams and aircraft); for those operators the Article 4(5) post-repair check, which applies where Article 5(1) requires leak checks, does not arise before that date.","evidenceIds":["e4","e5","e6","e1"]},{"text":"Qualification: Article 4(5) requires a natural person certified in accordance with Article 10. For Article 5(3)(c) mobile equipment, Article 5(4) lets the ordinary Article 5(1) checks be carried out by persons holding at least a training attestation under Article 10(1), second subparagraph; whether that attestation also suffices for the Article 4(5) post-repair check is not settled by the archived text and stays unknown. This record keeps the Article 4(5) wording.","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"For the mobile equipment of Article 5(3)(a), (b) and (c), the leak check may be carried out immediately after the repair instead of after 24 operating hours.","evidenceIds":["e2"]}],"timing":[{"text":"At the earliest after 24 operating hours, and in any case within one month after the repair (Article 5(3)(a) to (c) mobile equipment: may be checked immediately after the repair).","evidenceIds":["e1","e2"]}],"limitations":["The duty to repair a detected leak without undue delay (Article 4(5), first subparagraph) and the Article 5(7) deemed-compliance rule for mobile air conditioning in a regular inspection scheme are not stated in this record; their effect on the post-repair check is not assessed.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; the authentic Official Journal text, later amendments and implementing or national rules are not archived and stay unknown. Check gas annex classification, equipment category and role before use.","Research draft from archived passages. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: bound the Article 5(1) trigger with its thresholds and exemptions, added the Article 5(5) transition to 12 March 2027 for Article 5(3)(b) and (c) mobile equipment with those categories, separated the immediate-check exception from the timing, and recorded the open Article 4(5)/5(4) qualification question; DEPENDS_ON link to the Article 5(1) trigger record."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e1","e3"],"note":"Article 4(5) applies only 'Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd', the leak-check trigger recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e10","e11","e12"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 4(5) is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006

- inputSha256: `b90a693b9b642307446607647f56bfef388925f6656f4605de57f9660859397e`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006","kind":"prohibition","title":"Recovered F-gas refill restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Person filling or refilling equipment","evidenceIds":["e1"]},"action":{"text":"Do not use recovered Annex I or Annex II section 1 gases to fill or refill equipment unless recycled or reclaimed.","evidenceIds":["e1"]},"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 8(6) is not among the provisions that Art. 38 lets apply later. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007

- inputSha256: `0bd5274e0bd42aad02e78bbdf8a1bb7bf0d11b88c59fe91fc16fc30795568e97`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (cited), eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007","kind":"prohibition","title":"SF6 for maintenance or servicing of electrical switchgear must be reclaimed or recycled from 2035 (Article 13(7))","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"om technische redenen niet kunnen worden gebruikt, of"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"niet beschikbaar zijn in geval van een noodreparatie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Dit lid is niet van toepassing op militaire apparatuur."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik."}],"actor":{"text":"User of SF6 for the maintenance or servicing of electrical switchgear","evidenceIds":["e1","e5"]},"action":{"text":"From 1 January 2035, do not use SF6 for the maintenance or servicing of electrical switchgear unless the SF6 has been reclaimed or recycled.","evidenceIds":["e1"]},"exceptions":[{"text":"SF6 that is not reclaimed or recycled may be used where it is shown that reclaimed or recycled SF6 (a) cannot be used for technical reasons, or (b) is not available in the case of an emergency repair. In those cases the user provides, on request, evidence justifying the use to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e1","e2","e3","e5"]},{"text":"Article 13(7) does not apply to military equipment.","evidenceIds":["e4"]}],"timing":[{"text":"From 1 January 2035; not in force on 23 December 2026.","evidenceIds":["e1"]}],"limitations":["Check the Article 3 definitions of reclaimed and recycled gases, equipment classification, applicable implementing acts and Belgian implementation. The Article 13(6) Commission exemption route covers only Article 13(4) and (5), not paragraph 7.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; the authentic Official Journal text and later amendments are not archived and stay unknown. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: replaced 'virgin SF6' by the Article 13(7) test (SF6 not reclaimed or recycled), quoted the on-request evidence duty of the user and separated the military-equipment exclusion."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2035-01-01","evidenceIds":["e1"],"note":"Art. 13(7) of Regulation (EU) 2024/573 sets this start date itself. The rule does not apply before it. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005

- inputSha256: `e929eb6f8d6181c16f71c57da11881e6bd8ca79acb028eca81c16420c9b2cf43`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005","kind":"prohibition","title":"Placing on the market of stationary air-to-water split systems up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2027"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"}],"actor":{"text":"Undertaking placing the air-to-water split systems on the Union market (Article 3(6)), including an undertaking that releases them for free circulation in the Union or uses manufactured equipment for its own purposes. Import as such is a wider notion (Article 3(7) also counts temporary storage and special customs procedures).","evidenceIds":["e3","e11","e19"]},"action":{"text":"Do not place on the market, from 1 January 2027, stationary air-to-water split systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(b)).","evidenceIds":["e1","e2","e3","e13","e16"]},"conditions":[{"text":"Only stationary equipment is covered: the point stands in Annex IV under the heading 'STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN', and 'stationary' means normally not in motion during operation (Article 3(20); it also covers air conditioning for buildings that can be moved from one room to another). Mobile equipment, normally in motion during operation (Article 3(21)), is outside this point.","evidenceIds":["e16","e17","e18"]},{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(b), under the point 9 heading for split air-conditioning equipment and heat pumps, covers air-to-water split systems with a rated capacity up to and including 12 kW and a GWP of 150 or more (inclusive).","evidenceIds":["e15","e1","e13"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. The words 'met twee luchtkanalen' (with two air ducts) can qualify only the air-conditioning equipment or also the heat pumps. The archived context points to the second reading (double-duct heat pumps and double-duct air conditioners): point 8, under the heading for stationary equipment, separately lists self-contained heat pumps, which would be left without object if every fixed heat pump were split. The exact reach stays unknown on the archived Dutch text alone.","evidenceIds":["e14","e13","e16","e20"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2027 (not yet reached on 23 December 2026). From 1 January 2035, point 9(d) prohibits split systems up to and including 12 kW containing any F-gas (lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Commission Implementing Regulation (EU) 2026/2486 is an unread source: it is listed in the project's acquisition list (docs/texts-to-download.md) as concerning indoor-installed monoblock heat pumps, but it is not archived. Whether it exempts any equipment from point 9(b), and its scope, conditions, period and labelling, stay unknown. No other Article 11(5) implementing act for point 9(b) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Annex IV footnote (1) was read against the archived Dutch text only; no other language version is archived, so whether 'met twee luchtkanalen' also qualifies the heat pumps stays unknown (same open question in lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the unarchived Implementing Regulation (EU) 2026/2486 as unknown and the separate Article 13(19) commissioning rule.","LR5 improvement 2026-12-23 (second correction): limited to stationary equipment, footnote 1 stated as an open reading instead of covering all fixed heat pumps, import narrowed to release for free circulation, unread Implementing Regulation moved from exceptions to limitations."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 9(b) that is 1 January 2027. From 1 January 2035 point 9(d) adds a wider ban, as the record says. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e

- inputSha256: `3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context), eu-f-gas-regulation-2024-573/p-6975987d39b50a9d12797e28 (cited), eu-f-gas-regulation-2024-573/p-d7c1328bc6c06cbbe632c931 (cited), eu-f-gas-regulation-2024-573/p-4ca3b8d70386e4cece29d0cb (cited), eu-f-gas-regulation-2024-573/p-7cd27c8d5630b49354d15a64 (context), eu-f-gas-regulation-2024-573/p-fdbc8c86f44b9a57ad97e46a (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (cited), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","kind":"threshold","title":"F-gas leak-check quantity trigger","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Hermetisch gesloten apparatuur wordt niet op lekken gecontroleerd, mits die is geëtiketteerd als hermetisch gesloten apparatuur en aan een van de volgende voorwaarden voldoet:"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Een elektrische schakelinrichting wordt niet op lekken gecontroleerd mits die voldoet aan een van de volgende voorwaarden:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"zij bevat minder dan 10 ton CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen, of"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"zij bevat minder dan 2 kg van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"In afwijking van de tweede alinea wordt, wanneer hermetisch gesloten apparatuur in residentiële gebouwen is geïnstalleerd, die niet op lekken gecontroleerd indien die apparatuur minder dan 3 kg gefluoreerde broeikasgassen bevat, mits die als hermetisch gesloten is geëtiketteerd."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Lid 1 geldt voor exploitanten en fabrikanten van de volgende stationaire apparatuur die in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevat:"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"zij heeft een getest lekkagepercentage van minder dan 0,1 % per jaar zoals vermeld in de technische specificatie van de fabrikant en is als zodanig geëtiketteerd;"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"zij is uitgerust met een toestel voor online druk- of densiteitsmonitoring met een automatisch waarschuwingssysteem terwijl die in bedrijf is;"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"zij bevat minder dan 6 kg van de in bijlage I vermelde gefluoreerde broeikasgassen."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"organische rankinecycli;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"Lid 1 geldt voor exploitanten en fabrikanten van de volgende mobiele apparatuur die in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevat:"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van koelwagens en koelaanhangwagens;"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen."},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c)."},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Aan de verplichtingen van lid 1 met betrekking tot brandbeveiligingsapparatuur zoals bedoeld in lid 2, punt d), wordt geacht te zijn voldaan indien aan de volgende voorwaarden is voldaan:"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"er worden inspecties uitgevoerd volgens een regime dat voldoet aan ISO-norm 14520- of EN 15004, en"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"de brandbeveiligingsapparatuur wordt zo vaak als uit hoofde van lid 6 vereist is, geïnspecteerd."},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Aan de verplichtingen van lid 1 voor mobiele klimaatregelingsapparatuur en warmtepompen, zoals bedoeld in lid 3, punt c), wordt geacht te zijn voldaan indien de mobiele klimaatregelingsapparatuur en de warmtepompen onderworpen worden aan een regelmatige keuringsregeling die lekcontroles omvat."},{"id":"e21","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bb6ddc02ae00df48cda1a69b","quote":"Verordening (EU) nr. 517/2014 wordt ingetrokken."},{"id":"e22","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie"},{"id":"e23","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koelingapparatuur;"},{"id":"e24","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"brandbeveiligingsapparatuur;"},{"id":"e25","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"elektrische schakelinrichtingen."},{"id":"e26","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur;"},{"id":"e27","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"warmtepompen;"},{"id":"e28","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e29","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e30","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operators and manufacturers of the stationary equipment listed in Article 5(2) and the mobile equipment listed in Article 5(3).","evidenceIds":["e1","e7","e12"]},"action":{"text":"Ensure that the equipment is checked for leaks when it contains 5 tonnes CO2-equivalent or more of Annex I fluorinated greenhouse gases, or 1 kg or more of Annex II part 1 gases, not contained in foams (either threshold suffices).","evidenceIds":["e1"]},"conditions":[{"text":"Stationary equipment (Article 5(2)): refrigeration, air conditioning, heat pumps, fire protection, organic Rankine cycles and electrical switchgear containing Annex I or Annex II part 1 gases.","evidenceIds":["e7","e11","e23","e24","e25","e26","e27"]},{"text":"Mobile equipment (Article 5(3)): (a) refrigeration units of refrigerated trucks and trailers; (b) refrigeration units of light refrigerated vehicles, intermodal containers including reefers and refrigerated railway wagons; (c) air conditioning and heat pumps in heavy vehicles, vans, non-road mobile machinery used in agriculture, mining and construction, trains, metros, trams and aircraft.","evidenceIds":["e12","e13","e14","e15"]}],"exceptions":[{"text":"Hermetically sealed equipment labelled as such is not leak-checked if it contains less than 10 tonnes CO2-equivalent of Annex I gases or less than 2 kg of Annex II part 1 gases; in residential buildings, labelled hermetically sealed equipment with less than 3 kg of F-gases is not leak-checked.","evidenceIds":["e2","e4","e5","e6"]},{"text":"Electrical switchgear is not leak-checked if it meets any one of: (a) a tested leakage rate below 0.1 % per year as stated in the manufacturer's technical specification, and labelled as such; (b) an online pressure or density monitoring device with an automatic alarm while in operation; (c) less than 6 kg of Annex I gases.","evidenceIds":["e3","e8","e9","e10"]},{"text":"Until 12 March 2027, Article 5(1) and (6) do not apply to operators of the mobile equipment in Article 5(3)(b) and (c), including air conditioning and heat pumps in vans, heavy vehicles and non-road construction machinery. The derogation covers operators only, not manufacturers, and not Article 5(3)(a) equipment.","evidenceIds":["e16","e14","e15"]},{"text":"Deemed compliance (Article 5(7)): fire-protection equipment meets Article 5(1) if it is inspected under a regime complying with ISO 14520 or EN 15004 at the Article 5(6) frequency; Article 5(3)(c) mobile air conditioning and heat pumps meet it if they are subject to a regular inspection regime that includes leak checks.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"Applies under Regulation (EU) 2024/573 from its entry into force on the twentieth day after its publication in the Official Journal (Article 38), which repealed Regulation (EU) No 517/2014 (Article 37(1)); the archived text does not state the calendar date. Leak checks for earlier periods fall under Regulation (EU) No 517/2014, which is not archived.","evidenceIds":["e22","e21"]},{"text":"For operators of Article 5(3)(b) and (c) mobile equipment, from 12 March 2027.","evidenceIds":["e16"]}],"quantities":[{"text":"5 tonnes CO2-equivalent or more of Annex I gases (inclusive lower bound).","evidenceIds":["e1"]},{"text":"1 kg or more of Annex II part 1 gases (inclusive lower bound).","evidenceIds":["e1"]},{"text":"Hermetically sealed exemption: less than 10 tonnes CO2-equivalent (Annex I) or less than 2 kg (Annex II part 1); less than 3 kg in residential buildings.","evidenceIds":["e4","e5","e6"]},{"text":"Switchgear exemption: tested leakage rate below 0.1 % per year, or less than 6 kg of Annex I gases.","evidenceIds":["e8","e10"]}],"limitations":["Check gas annex classification (Annexes I, II and VI for CO2-equivalent), equipment category, role, implementing acts under Article 5(8) and regional rules (for example VLAREM II in Flanders). The check frequency is in lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b and lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: stated the 5 t CO2-eq / 1 kg thresholds in the action and quantities; added the Article 5(3) mobile categories, the full switchgear criteria, the Article 5(5) operator transition until 12 March 2027, Article 5(7) deemed compliance, and the Article 37(1)/38 application basis."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e28","e29","e30"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 5 is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The record says that the archived text does not state the calendar date; the date here is calculated from the Official Journal date in the heading of that text. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b

- inputSha256: `d5954ca431f52af75ea5608bb58d5cd7bd0f315e99128cf62e58c1e709406dd5`
- dependencyDigests: `{"lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006": "ec360c98d419b784eea46358161d1263e74610b57ccd826e08178b9553430368", "lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "b910bbe1afcef46ab3459a7f3780ee40198874b4b63d2ac227f8e118d0402f5a"}`
- passages: eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-b108ad28af82be5833c0044f (cited), eu-f-gas-regulation-2024-573/p-47831c3dfbd6377bff4ab8d6 (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (context), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (cited), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b","kind":"obligation","title":"F-gas precharged equipment customs conformity documents","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b108ad28af82be5833c0044f","quote":"De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d683eef18976729a43ce29ed","quote":"Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Importer of Article 19 covered equipment","evidenceIds":["e1"]},"action":{"text":"Make Article 19(2) declaration of conformity and documentation available to customs upon filing declaration for release for free circulation.","evidenceIds":["e1"]},"conditions":[{"text":"The undertaking is the importer of Article 19 covered equipment and files a customs declaration for release for free circulation; Article 19(2) documentation must be applicable.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Article 19(6): Article 19 is inapplicable when the undertaking places less than 10 tonnes CO2-equivalent of HFCs in Article 19(1) products or equipment on the market per year; exactly 10 tonnes is not exempt. This does not exempt other F-gas obligations.","evidenceIds":["e3"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","The Article 19 exemption concerns those documents, not all customs or portal requirements."],"relationships":[{"type":"DEPENDS_ON","target":"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005","evidenceIds":["e3"],"note":"Article 19(1) covered product and quota scope is a prerequisite."},{"type":"DEPENDS_ON","target":"lk-68e0bcf2-e16a-4db8-9ac3-d0a3b7c10006","evidenceIds":["e1"],"note":"The documents referred to are the Article 19(2) declaration and supporting documentation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e4","e5","e6"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 23(8), and Art. 19 to which it refers, is not among the provisions that Art. 38 lets apply later. Art. 38 defers only Art. 23(5) of that article. For metered dose inhalers the ban of Art. 19(1) starts on 1 January 2025. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (cited by lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008, lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (cited by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (context by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (context by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
02024R0573 — NL — 20.02.2024 — 000.006
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
(PB L 573 van 20.2.2024, blz. 1)
Gerectificeerd bij:
►C1
Rectificatie, PB L 90731, 19.11.2024, blz. 1 (2024/573)
►C2
Rectificatie, PB L 90271, 24.3.2025, blz. 1 (2024/573)
►C3
Rectificatie, PB L 90393, 7.5.2025, blz. 1 (2024/573)
▼B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
```

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 32
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼C2
2.
De bevoegdheid om de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde gedelegeerde handelingen vast te stellen, wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼C2
6.
Een op grond van artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-8c9a1d3e-c7b1-48d3-9a2e-b7c1d9a30006, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a, lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (cited by lk-8e2a7c31-e31c-46a9-8db7-d31a6f2c0009, lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009, lk-a19c3b72-e31c-46a9-8db7-d31a6f2c000a, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-2071a4eeb35607c0ab541495 (context by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
Artikel 21
Overdracht van quota en toestemming om quota te gebruiken voor het in de handel brengen van fluorkoolwaterstoffen in ingevoerde apparatuur
1.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal zijn op basis van artikel 17, lid 4, toegewezen quota geheel of gedeeltelijk overdragen aan een andere producent of importeur in de Unie of aan een andere producent of importeur die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 18, lid 1.
Uit hoofde van de eerste alinea overgedragen quota mogen geen tweede keer worden overgedragen.
2.
Iedere producent of importeur voor wie op grond van artikel 17, lid 1, een referentiewaarde is vastgesteld, mag in het F-gasportaal aan een onderneming in de Unie of aan een onderneming die in de Unie wordt vertegenwoordigd door een enige vertegenwoordiger zoals bedoeld in artikel 19, lid 5, toestemming geven om zijn quotum geheel of gedeeltelijk te gebruiken voor de invoer van de in artikel 19 bedoelde voorgevulde apparatuur.
De respectieve hoeveelheden fluorkoolwaterstoffen worden geacht door de toestemming verlenende producent of importeur op het tijdstip van toestemming in de handel te zijn gebracht.
3.
Elke onderneming die toestemmingen ontvangt, kan die toestemming voor het gebruik van overeenkomstig lid 2 in het F-gasportaal ontvangen quota delegeren aan een onderneming met het oog op de invoer van voorgevulde apparatuur zoals bedoeld in artikel 19. Een gedelegeerde toestemming kan niet voor een tweede maal worden gedelegeerd.
4.
Overdrachten van quota, toestemmingen voor het gebruik van quota en delegaties van toestemmingen die via het F-gasportaal worden uitgevoerd, zijn slechts geldig indien de ontvangende onderneming die via het F-gasportaal aanvaardt.
HOOFDSTUK V
Handel
```

### eu-f-gas-regulation-2024-573 p-d69e94f822684243af53b00b (cited by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
Artikel 22
In- en uitvoer
1.
►C2 Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag. ◄
Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn.
2.
In de Unie ingevoerde gefluoreerde broeikasgassen worden beschouwd als nieuw geproduceerde gassen.
3.
Vanaf 12 maart 2025 is de uitvoer verboden van de in bijlage IV bedoelde schuimen, technische aerosolen, stationaire koeling- en klimaatregelingsapparatuur en stationaire warmtepompen die gefluoreerde broeikasgassen met een GWP van 1 000 of meer bevatten of nodig hebben voor hun werking.
Het in de eerste alinea vermelde verbod geldt niet voor militaire apparatuur of producten en apparatuur die overeenkomstig bijlage IV in de Unie in de handel kunnen worden gebracht.
4.
In afwijking van lid 3 kan de Commissie bij wijze van uitzondering op grond van een onderbouwd verzoek van de bevoegde autoriteit van de betrokken lidstaat en rekening houdend met de doelstellingen van deze verordening, door middel van uitvoeringshandelingen de uitvoer van de in lid 3 bedoelde producten en apparatuur toestaan, indien wordt aangetoond dat het uitvoerverbod, gezien de economische waarde en de verwachte resterende levensduur van de goederen in kwestie, zou neerkomen op een buitensporige last voor de exporteur. Dergelijke uitvoer is alleen toegestaan mits de uitvoer overeenkomstig het nationale recht van het land van bestemming gebeurt.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Ondernemingen met een vestiging binnen de Unie nemen alle nodige maatregelen om ervoor te zorgen dat de uitvoer van koeling- en klimaatregelingsapparatuur en warmtepompen niet in strijd is met de invoerbeperkingen die de invoerende staat uit hoofde van het protocol heeft meegedeeld.
```

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (context by lk-8e72a1b4-a72c-4bd9-8e61-dc39a7b20006, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 23
Handelscontroles
1.
Douaneautoriteiten en markttoezichtautoriteiten handhaven de verbodsbepalingen en andere in deze verordening uiteengezette in- en uitvoerbeperkingen.
2.
Met het oog op het in het vrije verkeer brengen is de importeur die in de douaneaangifte is vermeld, de onderneming die houder is van het quotum of de toestemming om het quotum te gebruiken als vereist uit hoofde van deze verordening, en die op grond van artikel 20 in het F-gasportaal is geregistreerd.
Ten behoeve van andere invoer dan het in het vrije verkeer brengen wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de in de douaneaangifte vermelde aangever die houder is van de vergunning voor een andere bijzondere regeling dan een doorvoerregeling, tenzij er een overdracht van rechten en verplichtingen op grond van artikel 218 van Verordening (EU) nr. 952/2013 plaatsvindt om een andere persoon als aangever toe te staan. ►C3 In het geval van een doorvoerregeling is de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, de houder van de regeling. ◄
Ten behoeve van de uitvoer wordt de onderneming die op grond van artikel 20 in het F-gasportaal is geregistreerd, aangemerkt als de exporteur zoals vermeld in de douaneaangifte.
3.
Bij invoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, verstrekt de in de douaneaangifte of in de aangifte voor tijdelijke opslag vermelde importeur of, indien die niet beschikbaar is, de in de douaneaangifte vermelde aangever, en in geval van uitvoer de in de douaneaangifte vermelde exporteur, aan de douaneautoriteiten de volgende informatie in de douaneaangifte, indien relevant:
a)
het identificatienummer in het F-gasportaal;
b)
het registratie- en identificatienummer van de marktdeelnemer (exploitant) (EORI-nummer);
c)
de nettomassa van gassen in bulk en van gassen die in producten en apparatuur, en in onderdelen daarvan, voorkomen;
d)
de goederencode waaronder de goederen zijn ingedeeld;
e)
de tonnen CO2-equivalent van gassen in bulk en van gassen die in producten of apparatuur, en in onderdelen daarvan, voorkomen.
```

### eu-f-gas-regulation-2024-573 p-4c80839fd87006e9be3cee09 (context by lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009)

```text
(3)
WMO et al. (2018). Scientific Assessment of Ozone Depletion.
(4)
REACH registration dossier. https://echa.europa.eu/registration-dossier/-/registered-dossier/10075/5/1
BIJLAGE IV
In artikel 11, lid 1, bedoelde verbodsbepalingen inzake het in de handel brengen
Producten en apparatuur
Ingangsdatum verbod
1) Niet-hervulbare containers voor in bijlage I opgenomen gefluoreerde broeikasgassen, leeg, gedeeltelijk of volledig gevuld, die worden gebruikt voor de service, het onderhoud of het vullen van koeling-, klimaatregelings- of warmtepompapparatuur, brandbeveiligingssystemen of elektrische schakelinstallaties, of als oplosmiddelen.
4 juli 2007
STATIONAIRE KOELING
2) Huishoudelijke koelkasten en diepvriezers:
a) die HFK’s met een GWP van 150 of meer bevatten;
1 januari 2015
b) die soorten schuim met gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2026
3) Koelkasten en diepvriezers voor commercieel gebruik (autonoom opererende apparatuur):
a) die HFK’s met een GWP van 2 500 of meer bevatten.
1 januari 2020
b) die HFK’s met een GWP van 150 of meer bevatten.
```

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (cited by lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-a2b9c7d1-c7b1-48d3-9a2e-b7c1d9a30007, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“nieuw geproduceerde stof”: een stof die niet eerder is gebruikt;
20)
“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;
21)
“mobiel”: is gewoonlijk in beweging tijdens de werking;
22)
“ééncomponentschuim”: een schuimsamenstelling in één spuitbus in een vloeibare toestand die niet gereageerd heeft of gedeeltelijk gereageerd heeft, en die uitzet en verhardt wanneer zij de spuitbus verlaat;
23)
“koelwagen”: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
24)
“koelaanhangwagen”: een voertuig dat bestemd en gebouwd is om door een wegvoertuig of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
25)
“licht koelvoertuig”: een motorvoertuig met een gewicht van niet meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
26)
“lekkagedetectiesysteem”: een gekalibreerd mechanisch, elektrisch of elektronisch toestel om lekkage van gefluoreerde broeikasgassen op te sporen dat, bij detectie, de exploitant waarschuwt;
27)
“onderneming”: elke natuurlijke persoon of rechtspersoon die een in deze verordening bedoelde activiteit uitoefent;
28)
“grondstof”: elk in bijlage I of II vermeld gefluoreerd broeikasgas die van chemische samenstelling verandert tĳdens een proces waarbĳ de oorspronkelijke samenstelling ervan volledig wordt omgezet, en waarvan de emissies onbeduidend zijn;
29)
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (cited by lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-9b3c2f71-e31c-46a9-8db7-d31a6f2c0005, lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-9f4b2c7a-c7b1-48d3-9a2e-b7c1d9a30009, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-2286bc285d1013bedd6b7b35 (context by lk-9fe2a7c3-a37b-4ce2-9d81-b6c21f3a000a)

```text
CH4
27,9
distikstofoxide
N2O
273
dimethylether
CH3OCH3
1 (2)
methyleenchloride
CH2Cl2
11,2
methylchloride
CH3Cl
5,54
chloroform
CHC13
20,6
ethaan
R-170
CH3CH3
```

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (context by lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009)

```text
a)
gedurende de eerste twee jaar na de in lid 9, punten a) en b), bedoelde relevante datums werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken;
b)
gedurende de eerste twee jaar na de relevante datums zoals bedoeld in lid 9, punten c) en d), werden geen biedingen ontvangen of werden uitsluitend biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één;
c)
na de in punt a) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium die geen gefluoreerde broeikasgassen gebruiken, of
d)
na de in punt b) bedoelde periode van twee jaar werden geen biedingen ontvangen met apparatuur die afkomstig is van één fabrikant van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan één.
12.
In afwijking van lid 11 is het in bedrijf stellen van elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van 1 000 of meer toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, geen biedingen zijn ontvangen voor elektrische schakelinrichtingen met een isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 .
13.
Lid 9 geldt niet voor elektrische schakelinrichtingen waarvoor in uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan de desbetreffende eisen inzake ecologisch ontwerp voldoet en dat die CO2-equivalente emissies aan de GWP-grenswaarden van lid 9 voldoen.
14.
Lid 9 is niet van toepassing indien de exploitant kan aantonen dat de bestelling voor de elektrische schakelinrichtingen vóór 11 maart 2024 is geplaatst.
15.
Lid 9 is niet van toepassing wanneer de toestellen voor de uitbreiding van bestaande elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan de gefluoreerde broeikasgassen die in de bestaande elektrische schakelinrichtingen worden gebruikt, niet verenigbaar zijn met de bestaande elektrische schakelinrichtingen en het gebruik van die toestellen zou vereisen dat de bestaande elektrische schakelinrichtingen volledig worden vervangen.
16.
Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
17.
Wanneer de elektrische schakelinrichting in bedrijf worden gesteld bij toepassing van een in lid 11, 12, 14 of 15 bedoelde afwijking, stelt de exploitant de bevoegde autoriteit in de lidstaat daarvan in kennis.
```

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (cited by lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009)

```text
18.
Onderdelen van apparatuur mogen worden geïnstalleerd voor de reparatie of de service van bestaande elektrische schakelinrichtingen mits daarbij geen verandering in het gebruikte type gefluoreerde broeikasgassen plaatsvindt die leidt tot een toename van het aardopwarmingsvermogen van de gebruikte gefluoreerde broeikasgassen of van de hoeveelheid gefluoreerde broeikasgassen in de apparatuur.
▼C2
19.
Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:
a)
het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of
b)
de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV.
▼B
20.
De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
HOOFDSTUK IV
Productierechten en vermindering van de in handel gebrachte hoeveelheid fluorkoolwaterstoffen
```

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (context by lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009)

```text
Artikel 14
Productie van fluorkoolwaterstoffen
1.
Voor de toepassing van dit artikel, artikel 15 en bijlage V wordt onder productie van fluorkoolwaterstoffen verstaan de hoeveelheid geproduceerde fluorkoolwaterstoffen, verminderd met de hoeveelheid die is vernietigd met behulp van een door de partijen bij het protocol goedgekeurde technologie, en verminderd met de hoeveelheid die volledig als grondstof voor de vervaardiging van andere chemische stoffen is gebruikt, maar met inbegrip van de als bijproduct geproduceerde fluorkoolwaterstoffen, tenzij die niet worden afgevangen of tenzij dat bijproduct als onderdeel van of na het productieproces door de producent wordt vernietigd of ter vernietiging aan een andere onderneming wordt overgedragen. De hoeveelheid geregenereerde fluorkoolwaterstoffen wordt bij de berekening van de productie van fluorkoolwaterstoffen niet in aanmerking genomen.
2.
Fluorkoolwaterstoffen mogen alleen worden geproduceerd voor zover de Commissie aan de producenten productierechten heeft toegewezen overeenkomstig dit artikel.
3.
Vóór 1 januari 2025 wijst de Commissie, door middel van uitvoeringshandelingen, productierechten toe op basis van bijlage V bij deze verordening aan producenten die in 2022 fluorkoolwaterstoffen hebben geproduceerd, en baseert zich daarbij op de uit hoofde van artikel 19 van Verordening (EU) nr. 517/2014 gerapporteerde gegevens. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, van deze verordening bedoelde onderzoeksprocedure.
4.
De Commissie kan, door middel van uitvoeringshandelingen, op verzoek van de bevoegde autoriteit van een lidstaat de in lid 3 bedoelde uitvoeringshandelingen wijzigen teneinde aan de in lid 3 bedoelde producenten of aan andere in de Unie gevestigde ondernemingen extra productierechten toe te kennen, tenzij de productielimieten die uit hoofde van het protocol op de lidstaat van toepassing zijn, worden overschreden. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Bij het ontbreken van een uitvoeringshandeling die van kracht is vóór 1 januari 2025 mogen producenten fluorkoolwaterstoffen blijven produceren zonder dat productierechten worden toegekend. De fluorkoolwaterstoffen die in die periode worden geproduceerd, tellen mee in het kader van de toekenning van de productierechten zodra die zijn verleend overeenkomstig de in lid 3 bedoelde uitvoeringshandeling.
6.
Drie jaar na de vaststelling van de in lid 3 bedoelde uitvoeringshandelingen, en vervolgens om de drie jaar, evalueert de Commissie die uitvoeringshandelingen en wijzigt zij die zo nodig, rekening houdend met de wijzigingen van de productierechten op grond van artikel 15 tijdens de voorafgaande periode van drie jaar. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-85384a4d0134cd79db2920c0 (context by lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005)

```text
Artikel 18
Voorwaarden voor registratie en ontvangst van quota
1.
Quota worden uitsluitend toegewezen aan producenten of importeurs die een vestiging hebben binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening en van de vereisten van titel II van Verordening (EG) nr. 1907/2006 op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
2.
Alleen producenten en importeurs die gedurende drie opeenvolgende jaren voorafgaand aan de toewijzingsperiode ervaring hebben opgedaan in de handel met chemische stoffen, of met de service van koeling-, klimaatregelings-, of brandbeveiligingsapparatuur of van warmtepompen, kunnen een in artikel 17, lid 3, bedoelde verklaring indienen of op die basis een quotum op grond van artikel 17, lid 4, toegewezen krijgen. De producenten en importeurs leggen de Commissie daartoe desgevraagd bewijsstukken voor.
3.
Met het oog op de registratie in het F-gasportaal moeten producenten en importeurs een fysiek adres opgeven waar de onderneming is gevestigd en van waaruit zij haar activiteiten uitoefent. Per fysiek adres mag slechts één onderneming zijn geregistreerd.
Voor de indiening van een quotaverklaring op grond van artikel 17, lid 3, en voor de ontvangst van de quotumtoewijzing op grond van artikel 17, lid 4, alsook voor de vaststelling van de referentiewaarden op grond van artikel 17, lid 1, worden alle ondernemingen met dezelfde uiteindelijke begunstigde als een onderneming beschouwd. Tenzij anders aangegeven door de uiteindelijke begunstigde, heeft alleen de onderneming die als eerste in het F-gasportaal is ingeschreven recht op een referentiewaarde op grond van artikel 17, lid 1, en op een quotumtoewijzing op grond van artikel 17, lid 4.
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (cited by lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 19
Met fluorkoolwaterstoffen voorgevulde producten of apparatuur
1.
Met in deel 1 van bijlage I vermelde stoffen voorgevulde koeling- en klimaatregelingsapparatuur, warmtepompen en doseerinhalatoren worden niet in de handel gebracht, tenzij die stoffen waarmee die producten of apparatuur zijn (is) voorgevuld, zijn opgenomen in de in dit hoofdstuk bedoelde quotumregeling.
Het in de eerste alinea vastgestelde verbod is met ingang van 1 januari 2025 van toepassing op dergelijke doseerinhalatoren.
2.
Bij het in de handel brengen van de in lid 1 bedoelde voorgevulde producten of apparatuur moeten fabrikanten en importeurs van producten of apparatuur ervoor zorgen dat de naleving van lid 1 volledig gedocumenteerd is en stellen zij in dat verband een conformiteitsverklaring op.
Door de opstelling van de conformiteitsverklaring nemen de fabrikanten en importeurs van producten of apparatuur de verantwoordelijkheid op zich voor de naleving van dit lid en lid 1.
Fabrikanten en importeurs van producten of apparatuur bewaren de documentatie en de conformiteitsverklaring gedurende een periode van minstens vijf jaar nadat die producten of apparatuur in de handel zijn (is) gebracht en zij stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Indien fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur niet vóór het vullen van de producten of apparatuur in de handel zijn gebracht, zorgen de importeurs van die producten of apparatuur er met ingang van 30 april 2025 en vervolgens elk jaar voor dat de nauwkeurigheid van de documentatie, de conformiteitsverklaring en de waarheidsgetrouwheid van hun verslag op grond van artikel 26, lid 7, voor het voorafgaande kalenderjaar, met een redelijke mate van zekerheid, door een onafhankelijke, in het F-gasportaal geregistreerde auditor wordt bevestigd.
De onafhankelijke auditor is:
a)
ofwel erkend op grond van Richtlijn 2003/87/EG van het Europees Parlement en de Raad ( 3 ), ofwel
b)
overeenkomstig de wetgeving van de betrokken lidstaat geaccrediteerd om financiële staten te verifiëren.
4.
De Commissie bepaalt, door middel van uitvoeringshandelingen, de nadere regelingen met betrekking tot de in lid 2 bedoelde conformiteitsverklaring, de verificatie door de onafhankelijke auditor en de accreditatie van auditors. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Een importeur van de in lid 1 bedoelde producten of apparatuur die geen vestiging binnen de Unie heeft, wijst een enige vertegenwoordiger met een vestiging binnen de Unie aan die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt. De enige vertegenwoordiger kan dezelfde zijn als die welke is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (cited by lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (cited by lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005, lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004, lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
Artikel 20
Het F-gasportaal
1.
De Commissie zet een elektronisch systeem op voor het beheer van de quotumregeling, de vergunningsvereisten voor in- en uitvoer en de rapportageverplichtingen inzake gefluoreerde broeikasgassen (“het F-gasportaal”), en zorgt voor de werking ervan.
2.
De Commissie zorgt voor de interconnectie van het F-gasportaal met de EU-éénloketomgeving voor de douane door middel van het bij Verordening (EU) 2022/2399 ingestelde EU-douane-éénloketsysteem voor de uitwisseling van certificaten (EU CSW-CERTEX).
3.
De lidstaten zorgen voor de interconnectie van hun nationale éénloketomgevingen voor de douane met het EU CSW-CERTEX met het oog op de uitwisseling van informatie met het F-gasportaal.
4.
Ondernemingen moeten over een geldige registratie in het F-gasportaal beschikken voordat zij een van de volgende activiteiten uitoefenen:
a)
de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;
b)
het indienen van een verklaring op grond van artikel 17, lid 3;
c)
het ontvangen van een quotumtoewijzing voor het in de handel brengen van fluorkoolwaterstoffen overeenkomstig artikel 17, lid 4, of het verrichten of ontvangen van een overdracht van quota overeenkomstig artikel 21, lid 1, of het geven of ontvangen van toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 2, of het delegeren van die toestemming voor het gebruik van quota overeenkomstig artikel 21, lid 3;
d)
het leveren of ontvangen van fluorkoolwaterstoffen voor de in artikel 16, lid 2, punten a) tot en met e), vermelde doeleinden;
e)
het uitoefenen van alle andere activiteiten waarover uit hoofde van artikel 26 verslag moet worden uitgebracht;
```

### eu-f-gas-regulation-2024-573 p-379dcb4c6dcc4cfd904b424d (cited by lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004)

```text
f)
het ontvangen van productierechten op grond van artikel 14 en het geven of ontvangen van een overdracht en een toestemming van productierechten zoals bedoeld in artikel 15;
g)
het controleren van de in artikel 19, lid 3, en artikel 26, lid 8, bedoelde verslagen.
De registratie in het F-gasportaal is pas geldig zodra zij door de Commissie is gevalideerd en zolang zij niet door de Commissie is geschorst of ingetrokken of door de onderneming is ingetrokken.
5.
Een geldige registratie in het F-gasportaal op het moment van invoer of uitvoer vormt een uit hoofde van artikel 22 vereiste vergunning.
6.
De Commissie verduidelijkt de regels voor de registratie in het F-gasportaal, voor zover dat noodzakelijk is, door middel van uitvoeringshandelingen om de vlotte werking van het F-gasportaal en de verenigbaarheid met de EU-éénloketomgeving voor de douane te verzekeren. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
7.
De bevoegde autoriteiten van de lidstaten, met inbegrip van de douaneautoriteiten, hebben toegang tot het F-gasportaal om de uitvoering van de relevante voorschriften en controles mogelijk te maken. De douaneautoriteiten krijgen toegang tot het F-gasportaal via de EU-éénloketomgeving voor de douane.
De bevoegde autoriteiten van de lidstaten en de Commissie waarborgen de vertrouwelijkheid van de in het F-gasportaal opgenomen gegevens.
Uiterlijk drie maanden nadat de toewijzing voor een bepaald jaar voltooid is, maakt de Commissie de volgende gegevens openbaar:
a)
een lijst van de quotumhouders;
b)
een lijst van de ondernemingen waarop de in artikel 26 vastgelegde rapportageverplichtingen van toepassing zijn.
8.
Verzoeken van producenten en importeurs om de informatie die zij in het F-gasportaal hebben ingevoerd te corrigeren met betrekking tot de in artikel 21, lid 1, bedoelde overdracht van quota, de in artikel 21, lid 2, bedoelde toestemmingen voor het gebruik van quota of de in artikel 21, lid 3, bedoelde delegatie van toestemmingen, worden, naargelang het geval, met instemming van alle bij de transactie betrokken ondernemingen, zonder onnodige vertraging en uiterlijk op 31 maart van het jaar volgend op het jaar van registratie van de overdracht van het quotum of van de toestemming voor het gebruik ervan, of de delegatie van de toestemming, naargelang het geval, meegedeeld aan de Commissie. Het verzoek wordt gestaafd met bewijsstukken waaruit blijkt dat het om een administratieve vergissing gaat.
Niettegenstaande de eerste alinea worden verzoeken om gegevens te corrigeren die een negatieve invloed hebben op de rechten van andere, niet bij de onderliggende transactie betrokken producenten en importeurs, afgewezen.
```

### eu-f-gas-regulation-2024-573 p-d7c1328bc6c06cbbe632c931 (cited by lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
organische rankinecycli;
f)
elektrische schakelinrichtingen.
3.
Lid 1 geldt voor exploitanten en fabrikanten van de volgende mobiele apparatuur die in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevat:
a)
koeleenheden van koelwagens en koelaanhangwagens;
b)
koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;
c)
klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
Wat betreft de in de punten a) tot en met e) van lid 2 en in de punten a) en b) van dit lid genoemde apparatuur worden de controles verricht door natuurlijke personen die gecertificeerd zijn overeenkomstig artikel 10.
```

### eu-f-gas-regulation-2024-573 p-4ca3b8d70386e4cece29d0cb (cited by lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
4.
Wat betreft de in lid 3, punt c), genoemde mobiele apparatuur worden de controles verricht door natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea.
5.
Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
De controles op lekken zoals bedoeld in lid 1 worden uitgevoerd met de volgende frequentie:
a)
bij apparatuur die minder dan 50 ton CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of minder dan 10 kg van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen: ten minste om de twaalf maanden, of, wanneer in zulke apparatuur een lekkagedetectiesysteem is geïnstalleerd, ten minste om de vierentwintig maanden;
b)
bij apparatuur die 50 ton CO2-equivalent of meer, maar minder dan 500 ton CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 10 kg of meer, maar minder dan 100 kg van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen: ten minste om de zes maanden of, wanneer in zulke apparatuur een lekkagedetectiesysteem is geïnstalleerd, ten minste om de twaalf maanden;
c)
bij apparatuur die 500 ton CO2-equivalent of meer van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 100 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen: ten minste om de drie maanden of, wanneer in zulke apparatuur een lekkagedetectiesysteem is geïnstalleerd, ten minste om de zes maanden.
7.
Aan de verplichtingen van lid 1 met betrekking tot brandbeveiligingsapparatuur zoals bedoeld in lid 2, punt d), wordt geacht te zijn voldaan indien aan de volgende voorwaarden is voldaan:
a)
er worden inspecties uitgevoerd volgens een regime dat voldoet aan ISO-norm 14520- of EN 15004, en
b)
de brandbeveiligingsapparatuur wordt zo vaak als uit hoofde van lid 6 vereist is, geïnspecteerd.
Aan de verplichtingen van lid 1 voor mobiele klimaatregelingsapparatuur en warmtepompen, zoals bedoeld in lid 3, punt c), wordt geacht te zijn voldaan indien de mobiele klimaatregelingsapparatuur en de warmtepompen onderworpen worden aan een regelmatige keuringsregeling die lekcontroles omvat.
8.
```

### eu-f-gas-regulation-2024-573 p-7cd27c8d5630b49354d15a64 (context by lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
De Commissie kan door middel van uitvoeringshandelingen vereisten vaststellen voor de controles op lekken die overeenkomstig lid 1 voor elk type apparatuur zoals bedoeld in de leden 2 en 3 moeten worden uitgevoerd, en de apparatuuronderdelen identificeren die het meest waarschijnlijk zullen lekken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-390bfea214050a4fa659cf79 (context by lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
de productiefaciliteit van oorsprong van de in de handel te brengen gefluoreerde broeikasgassen kan worden geïdentificeerd, met inbegrip van de identificatie van die faciliteiten van oorsprong van eventuele precursoren waar chloordifluormethaan (R-22) ontstaat als onderdeel van het productieproces om in de handel te brengen gefluoreerde broeikasgassen te produceren;
c)
bewijs wordt geleverd van de beschikbaarheid en werking van een in de faciliteit van oorsprong aanwezige emissiereductietechnologie die gelijkwaardig is aan de door het UNFCCC goedgekeurde referentiemethode AM0001 voor de verbranding van afvalstromen van trifluormethaan, of van de methode voor afvang en vernietiging die waarborgt dat emissies van trifluormethaan overeenkomstig de vereisten uit hoofde van het protocol worden vernietigd;
d)
aanvullende informatie wordt verstrekt om het volgen van de gefluoreerde broeikasgassen voorafgaand aan de invoer te vergemakkelijken.
Producenten en importeurs bewaren de conformiteitsverklaring en de ondersteunende documentatie gedurende een periode van minstens vijf jaar vanaf dat zij de producten in de handel hebben gebracht, en stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan, door middel van uitvoeringshandelingen, nadere regelingen met betrekking tot de conformiteitsverklaring en de ondersteunende documentatie zoals bedoeld in de tweede alinea vaststellen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoeld onderzoeksprocedure.
7.
Natuurlijke personen die de in artikel 10, lid 1, eerste alinea, punten a), b) en c), bedoelde activiteiten uitvoeren, worden gecertificeerd overeenkomstig artikel 10 en nemen voorzorgsmaatregelen om lekkage van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen te voorkomen en, in het geval van gebruik in elektrische schakelinrichtingen, alsook de in bijlage III vermelde gefluoreerde broeikasgassen.
Rechtspersonen die de in artikel 5, lid 2, punten a) tot en met e), en artikel 5, lid 3, punten a) tot en met b) bedoelde apparatuur installeren, onderhouden of servicen, repareren of buiten dienst stellen, worden gecertificeerd overeenkomstig artikel 10 en nemen voorzorgsmaatregelen om lekkage van de in de bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen te voorkomen.
Natuurlijke personen die het onderhoud of de service en reparatie uitvoeren van klimaatregelingsapparatuur met gefluoreerde broeikasgassen in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad ( 1 ) vallen, en van in artikel 5, lid 3, punt c), van deze verordening vermelde mobiele apparatuur, zijn ten minste houder van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
```

### eu-f-gas-regulation-2024-573 p-6975987d39b50a9d12797e28 (cited by lk-a2c83f71-e25a-4b13-8c40-8df9b31c000c, lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
Artikel 5
Lekcontroles
1.
Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd.
Hermetisch gesloten apparatuur wordt niet op lekken gecontroleerd, mits die is geëtiketteerd als hermetisch gesloten apparatuur en aan een van de volgende voorwaarden voldoet:
a)
zij bevat minder dan 10 ton CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen, of
b)
zij bevat minder dan 2 kg van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen.
In afwijking van de tweede alinea wordt, wanneer hermetisch gesloten apparatuur in residentiële gebouwen is geïnstalleerd, die niet op lekken gecontroleerd indien die apparatuur minder dan 3 kg gefluoreerde broeikasgassen bevat, mits die als hermetisch gesloten is geëtiketteerd.
Een elektrische schakelinrichting wordt niet op lekken gecontroleerd mits die voldoet aan een van de volgende voorwaarden:
a)
zij heeft een getest lekkagepercentage van minder dan 0,1 % per jaar zoals vermeld in de technische specificatie van de fabrikant en is als zodanig geëtiketteerd;
b)
zij is uitgerust met een toestel voor online druk- of densiteitsmonitoring met een automatisch waarschuwingssysteem terwijl die in bedrijf is;
c)
zij bevat minder dan 6 kg van de in bijlage I vermelde gefluoreerde broeikasgassen.
2.
Lid 1 geldt voor exploitanten en fabrikanten van de volgende stationaire apparatuur die in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevat:
a)
```

### eu-f-gas-regulation-2024-573 p-eb099de30b055b5ccf975f9e (cited by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

```text
Artikel 4
Preventie van emissies
1.
Het opzettelijk uitstoten van gefluoreerde broeikasgassen in de atmosfeer is verboden indien voor het beoogde gebruik de emissie technisch niet noodzakelijk is.
Indien een opzettelijke emissie technisch noodzakelijk is voor het beoogde gebruik, nemen exploitanten van apparatuur die gefluoreerde broeikasgassen bevat of van inrichtingen waar gefluoreerde broeikasgassen worden gebruikt, alle technisch en economisch haalbare maatregelen om, voor zover mogelijk, te voorkomen dat die gassen in de atmosfeer terechtkomen, onder meer door de uitgestoten gassen weer op te vangen.
2.
In het geval van begassing met sulfurylfluoride worden de genomen afvang- en verzamelingsmaatregelen door exploitanten gedocumenteerd, of specificeren zij de redenen waarom afvang- en verzamelingsmaatregelen technisch of economisch niet haalbaar waren. De exploitanten bewaren de bewijsstukken gedurende vijf jaar en stellen die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Exploitanten en fabrikanten van apparatuur die gefluoreerde broeikasgassen bevat of exploitanten van inrichtingen waar gefluoreerde broeikasgassen worden gebruikt, alsook ondernemingen die in het bezit zijn van dergelijke apparatuur tijdens het vervoer of de opslag ervan, treffen alle nodige voorzorgsmaatregelen om de onopzettelijke uitstoot van die gassen te voorkomen. Zij nemen alle technisch en economisch haalbare maatregelen om lekkage van de gassen tot een minimum te beperken.
4.
Tijdens de productie, de opslag, het vervoer en de overdracht van de ene houder of het ene systeem naar een andere, of naar apparatuur of naar een inrichting, van gefluoreerde broeikasgassen, neemt de betrokken onderneming alle nodige voorzorgsmaatregelen om de uitstoot van gefluoreerde broeikasgassen zo veel mogelijk te beperken. Dat geldt ook wanneer gefluoreerde broeikasgassen als bijproducten worden geproduceerd.
5.
Indien een lekkage van gefluoreerde broeikasgassen wordt vastgesteld, zorgen de exploitanten en de fabrikanten van apparatuur en de exploitanten van inrichtingen waar gefluoreerde broeikasgassen worden gebruikt, en de ondernemingen die in het bezit zijn van dergelijke apparatuur tijdens het vervoer of de opslag ervan, ervoor dat de apparatuur of de inrichting waar gefluoreerd broeikasgas wordt gebruikt, zonder onnodige vertraging wordt gerepareerd.
Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd, zorgen de exploitanten van de apparatuur ervoor dat, wanneer een lek in de apparatuur is gerepareerd, de apparatuur op z’n vroegst nadat een bedrijfstijd van 24 uur is verstreken maar in elk geval binnen één maand na de reparatie door een overeenkomstig artikel 10 gecertificeerde natuurlijke persoon wordt gecontroleerd om na te gaan of de reparatie doeltreffend is geweest. Voor mobiele apparatuur zoals bedoeld in artikel 5, lid 3, punten a), b) en c), kan direct na een reparatie een lekcontrole worden uitgevoerd.
6.
Onverminderd de eerste alinea van artikel 11, lid 1, is het in de handel brengen van gefluoreerde broeikasgassen verboden, tenzij producenten of importeurs op het ogenblik van het in de handel brengen de bevoegde autoriteit van een lidstaat van bewijs voorzien dat alle trifluormethaan (HFK-23), dat als bijproduct wordt geproduceerd tijdens het productieproces van het gefluoreerde broeikasgas, inclusief tijdens het productieproces van grondstof voor de productie van die gassen, volgens de beste beschikbare technieken is vernietigd of voor later gebruik is teruggewonnen.
Ten behoeve van het verstrekken van dat bewijs stellen producenten en importeurs een conformiteitsverklaring op, vergezeld van ondersteunende documentatie aan de hand waarvan:
a)
de oorsprong van de in de handel te brengen gefluoreerde broeikasgassen kan worden vastgesteld;
b)
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context by lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006)

```text
Artikel 8
Terugwinning en vernietiging
1.
De exploitanten van apparatuur die niet in schuimen opgenomen gefluoreerde broeikasgassen bevat, zorgen ervoor dat die stoffen worden teruggewonnen en, na buitengebruikstelling van de apparatuur, worden gerecycled, geregenereerd of vernietigd.
De terugwinning van die stoffen wordt uitgevoerd door natuurlijke personen die houder zijn van de relevante certificaten zoals bedoeld in artikel 10.
2.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende stationaire apparatuur:
a)
de koelcircuits van koeling- en klimaatregelingsapparatuur en van warmtepompen;
b)
apparatuur die oplosmiddelen op basis van gefluoreerde broeikasgassen bevat;
c)
brandbeveiligingsapparatuur;
d)
elektrische schakelinrichtingen.
3.
De in lid 1 vastgestelde verplichting is van toepassing op exploitanten van alle volgende mobiele apparatuur:
a)
de koelcircuits van koeleenheden op koelwagens en op koelaanhangwagens;
b)
```

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited by lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006)

```text
de koelcircuits van koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers, met inbegrip van reefers, en van gekoelde treinwagons;
c)
de koelcircuits van klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen.
4.
Voor de terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG vallen en uit mobiele apparatuur zoals bedoeld in lid 3, punten b) en c), worden uitsluitend natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening beschouwd als personen die over passende kwalificaties beschikken.
5.
Vanaf 12 maart 2027 is de in lid 1 vastgestelde verplichting van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c).
6.
Teruggewonnen gefluoreerde broeikasgassen zoals vermeld in bijlage I en deel 1 van bijlage II mogen niet worden gebruikt voor het vullen of navullen van apparatuur, tenzij het gas is gerecycled of geregenereerd.
7.
Een onderneming die een houder met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen onmiddellijk vóór verwijdering heeft gebruikt, organiseert de terugwinning van alle restgassen om ervoor te zorgen dat die worden gerecycled, geregenereerd of vernietigd.
▼C1
8.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
9.
Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimen in gelamineerde platen die zijn aangebracht in holle ruimten of opgebouwde structuren en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd. Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken.
▼B
Wanneer de verwijdering van de schuimen zoals bedoeld in de eerste alinea technisch niet haalbaar is, stelt de eigenaar van het gebouw of de aannemer documenten op waaruit de onhaalbaarheid van de verwijdering in het specifieke geval blijkt. Dergelijke documentatie wordt gedurende vijf jaar bewaard en, op verzoek, ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
10.
Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen en die in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, organiseren de terugwinning van de gassen, tenzij kan worden aangetoond dat dat technisch niet haalbaar is of buitensporige kosten met zich mee zou brengen. De exploitanten zorgen ervoor dat de terugwinning wordt uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken, zodat de gassen worden gerecycled, geregenereerd of vernietigd, of organiseren de vernietiging ervan zonder voorafgaande terugwinning.
```

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (context by lk-a9e85b13-a16b-46c8-8d3f-7c9e24b10006)

```text
De terugwinning van de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen uit klimaatregelingssystemen in motorvoertuigen die buiten het toepassingsgebied van Richtlijn 2006/40/EG van het Europees Parlement en de Raad vallen, wordt uitsluitend uitgevoerd door natuurlijke personen die ten minste houder zijn van een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea, van deze verordening.
11.
In deel 1 van bijlage I opgenomen gefluoreerde broeikasgassen, en producten en apparatuur die dergelijke gassen bevatten, mogen alleen worden vernietigd met behulp van de door de partijen bij het protocol goedgekeurde vernietigingstechnologieën.
Andere gefluoreerde broeikasgassen waarvoor nog geen vernietigingstechnologie is goedgekeurd, mogen alleen worden vernietigd met behulp van een vernietigingstechnologie die in overeenstemming is met het Unierecht en het nationale recht inzake afvalstoffen en op voorwaarde dat is voldaan aan de aanvullende vereisten uit hoofde van dat recht.
12.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen ter aanvulling van deze verordening door een lijst op te stellen van producten en apparatuur waarvoor de terugwinning van de in de bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen dan wel de vernietiging van producten en apparatuur die dergelijke gassen bevatten zonder voorafgaande terugwinning van die gassen, technisch en economisch haalbaar wordt geacht, indien passend met specificatie van de toe te passen technologieën.
13.
De lidstaten bevorderen de terugwinning, recycling, regeneratie en vernietiging van de in de bijlagen I en II vermelde gefluoreerde broeikasgassen.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (cited by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007)

```text
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
5.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden.
Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen.
Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
6.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen. ►C2 Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure. ◄
7.
Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:
a)
om technische redenen niet kunnen worden gebruikt, of
b)
niet beschikbaar zijn in geval van een noodreparatie.
In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik.
Dit lid is niet van toepassing op militaire apparatuur.
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (context by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007)

```text
8.
Het gebruik van desfluraan als inhalatie-anestheticum is met ingang van 1 januari 2026 verboden, behalve wanneer dat gebruik strikt noodzakelijk is en er om medische redenen geen ander anestheticum kan worden gebruikt. De zorginstelling bewaart het bewijsmateriaal betreffende de medische rechtvaardiging en verstrekt dat op verzoek aan de bevoegde autoriteit van de betrokken lidstaat of aan de Commissie.
9.
Het in bedrijf stellen van de volgende elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking in een isolerend of onderbrekend medium is als volgt verboden:
a)
vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;
b)
vanaf 1 januari 2030 middenspanningsschakelaars voor primaire en secundaire verdeling van meer dan 24 kV tot en met 52 kV;
▼C2
c)
vanaf 1 januari 2028 hoogspanningsschakelaars vanaf meer dan 52 kV tot en met 145 kV en tot en met 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer;
▼B
d)
vanaf 1 januari 2032 hoogspanningsschakelaars van meer dan 145 kV of meer dan 50 kA kortsluitstroom, met een aardopwarmingsvermogen van 1 of meer.
10.
Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling.
11.
▼C2
In afwijking van lid 9 is het in bedrijf stellen van elektrische schakelinrichtingen die gefluoreerde broeikasgassen gebruiken of nodig hebben voor hun werking als isolerend of onderbrekend medium met een aardopwarmingsvermogen van minder dan 1 000 toegestaan indien na een aanbestedingsprocedure waarbij rekening is gehouden met de technische kenmerken van de apparatuur die vereist is voor het specifieke gebruik in kwestie, een van de volgende situaties van toepassing is:
▼B
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-fdbc8c86f44b9a57ad97e46a (context by lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
Artikel 36
Wijziging van Richtlijn (EU) 2019/1937
In deel I, afdeling E, punt 2, van de bijlage bij Richtlijn (EU) 2019/1937 wordt het volgende punt toegevoegd:
“vi)
Verordening (EU) 2024/573 van het Europees Parlement en de Raad van 7 februari 2024 betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014 (PB L, 2024/573, 20.2.2024, ELI: http://data.europa.eu/eli/reg/2024/573/oj.).”.
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (cited by lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (context by lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (cited by lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
4.
De douaneautoriteiten gaan in het bijzonder na of voor goederen die in het vrije verkeer worden gebracht, de in de douaneaangifte vermelde importeur over quota beschikt of over vergunningen om quota te gebruiken zoals vereist uit hoofde van deze verordening, voordat de goederen in het vrije verkeer worden gebracht. De douaneautoriteiten zien erop toe dat in gevallen van invoer de in de douaneaangifte vermelde importeur of, indien die niet beschikbaar is, de aangever, en in gevallen van uitvoer de in de douaneaangifte vermelde exporteur, op grond van artikel 20 in het F-gasportaal is geregistreerd.
5.
Indien relevant delen de douaneautoriteiten informatie over de inklaring van de goederen in het F-gasportaal via de EU-éénloketomgeving voor de douane.
6.
Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling.
7.
Importeurs van gefluoreerde broeikasgassen verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend de in artikel 4, lid 6, bedoelde bewijsstukken aan de douaneautoriteiten.
8.
De conformiteitsverklaring en de in artikel 19, lid 2, bedoelde documentatie worden ter beschikking gesteld van de douaneautoriteiten op het moment waarop de douaneaangifte in verband met de vrijgave voor vrij verkeer wordt gedaan.
9.
De douaneautoriteiten gaan na of de in deze verordening uiteengezette regels inzake invoer en uitvoer zijn nageleefd, wanneer ze de controles op basis van een risicoanalyse verrichten binnen het douanerisicobeheersysteem en overeenkomstig artikel 46 van Verordening (EU) nr. 952/2013. In die risicoanalyse wordt in het bijzonder rekening gehouden met beschikbare informatie over de waarschijnlijkheid van illegale handel in gefluoreerde broeikasgassen, en de nalevingsgeschiedenis van de betrokken onderneming.
10.
Op basis van een risicoanalyse gaat de douaneautoriteit bij fysieke douanecontroles van de onder deze verordening vallende stoffen, producten en apparatuur voor wat de ingevoerde en uitgevoerde goederen betreft met name na:
a)
of de bij de douane aangeboden goederen overeenkomen met de beschrijving in de vergunning en in de douaneaangifte;
b)
of het aangeboden product of de aangeboden apparatuur niet onder de in artikel 11, leden 1 en 3, bedoelde verboden valt;
c)
of de goederen naar behoren zijn geëtiketteerd overeenkomstig artikel 12 voordat zij in het vrije verkeer worden gebracht.
```

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (context by lk-b2f7c8a1-e4b7-4a2d-9f31-c1b8d7a2000b)

```text
De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten.
11.
De douaneautoriteiten of de markttoezichtautoriteiten nemen alle nodige maatregelen om pogingen tot in- of uitvoer te voorkomen van de onder deze verordening vallende stoffen, producten en apparatuur die het grondgebied reeds niet mochten binnenkomen of verlaten.
12.
De douaneautoriteiten gaan over tot de inbeslagname of verbeurdverklaring van de door deze verordening verboden niet-navulbare houders, zoals vermeld in artikel 11, lid 3, tweede alinea, punt a), van deze verordening, met het oog op verwijdering door vernietiging overeenkomstig de artikelen 197 en 198 van Verordening (EU) nr. 952/2013, of stellen de bevoegde autoriteiten in kennis teneinde de inbeslagname of verbeurdverklaring van die houders met het oog op verwijdering door vernietiging te verzekeren. De markttoezichtautoriteiten nemen dergelijke houders ook uit de handel of roepen ze terug overeenkomstig artikel 16 van Verordening (EU) 2019/1020.
In andere, niet in de eerste alinea genoemde gevallen van illegale invoer, verdere levering of uitvoer die in strijd met deze verordening plaatsvinden, met name wanneer de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen in strijd met de in deze verordening opgenomen voorschriften inzake quota en toestemmingen in de handel zijn gebracht, in bulk of als vulling in producten en apparatuur, kunnen de douaneautoriteiten of markttoezichtautoriteiten alternatieve maatregelen nemen. Zij kunnen onder meer besluiten tot veiling, mits het vervolgens in de handel brengen in overeenstemming is met deze verordening.
De uitvoer van de in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen waarvoor niet-naleving is vastgesteld na de vrijgave ervan voor vrij verkeer, is verboden.
13.
De lidstaten wijzen douanekantoren of andere plaatsen aan of keuren die goed en specificeren de route naar die kantoren en plaatsen, overeenkomstig de artikelen 135 en 267 van Verordening (EU) nr. 952/2013, voor het aanbrengen bij de douaneautoriteiten van de in bijlage I bij deze verordening vermelde gefluoreerde broeikasgassen en de in artikel 19 van deze verordening bedoelde producten en apparatuur bij het binnenkomen of het verlaten van het douanegebied van de Unie. Controles worden uitgevoerd door personeel van de douanekantoren of andere gemachtigde personen overeenkomstig de nationale voorschriften, die kennis hebben van aangelegenheden die verband houden met de voorkoming van onder deze verordening vallende illegale activiteiten en die toegang hebben tot geschikte apparatuur om de relevante fysieke controles uit te voeren op basis van een risicoanalyse.
Alleen de aangewezen of goedgekeurde douanekantoren of andere plaatsen zoals bedoeld in de eerste alinea zijn bevoegd om een procedure voor de doorvoer van de onder deze verordening vallende gassen, producten of apparatuur te starten of te beëindigen.
```

