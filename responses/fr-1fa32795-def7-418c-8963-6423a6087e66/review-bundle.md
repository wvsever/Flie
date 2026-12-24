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
  "seconds": 9.3,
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

## lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a

- inputSha256: `757284df5189d9f6b31c7fb8eb65d10711eb0fc693185047462e9001d45595f5`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-497598a68edaaeee9122ed45 (context), eu-f-gas-regulation-2024-573/p-f035e43d85fcbd96c49bcc2c (cited), eu-f-gas-regulation-2024-573/p-007e898595e952ff18898ec2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a","kind":"prohibition","title":"HFC trade with non-party states from 2028","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f035e43d85fcbd96c49bcc2c","quote":"De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f035e43d85fcbd96c49bcc2c","quote":"In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd,"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f035e43d85fcbd96c49bcc2c","quote":"voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f035e43d85fcbd96c49bcc2c","quote":"Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f035e43d85fcbd96c49bcc2c","quote":"Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn."}],"actor":{"text":"Importer or exporter","evidenceIds":["e1"]},"action":{"text":"Prohibits HFC trade and trade in products or equipment containing or relying on HFCs with states or regional economic integration organisations not consenting to be bound by the relevant protocol provisions from 1 January 2028.","evidenceIds":["e1"]},"conditions":[{"text":"Actual import/export involving HFCs or covered products/equipment and a state or regional economic integration organisation not bound by the relevant Protocol provisions; non-covered territories are subject to Article 25(4).","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Article 25(3) Commission implementing-act authorization requires a Meeting of the Parties determination of full compliance and submission of Article 7 data.","evidenceIds":["e2","e3"]},{"text":"Article 25(5) allows Commission implementing acts disapplying some/all paragraph 1 requirements for qualifying non-covered territories.","evidenceIds":["e5"]}],"timing":[{"text":"From 1 January 2028; future general prohibition as of 13 December 2026.","evidenceIds":["e1"]}],"limitations":["Conditional construction-domain relevance: verify whether a Belgian construction/HVAC undertaking actually imports, exports or first places covered gas/products on the Union market. Mere purchase or installation of products already marketed in the EU is not automatically import or first placement.","Research only; Regulation (EU) 2024/573 original EUR-Lex text https://eur-lex.europa.eu/eli/reg/2024/573/oj and archived Dutch source. Check current consolidated text, implementing/delegated acts, gas classification and independent final-digest review. No executable rule.","Determine the actual Protocol status of the trading counterpart and any adopted authorization at the transaction date; do not infer a list of prohibited countries from this proposition. Article 25(2) delegated rules for products made using HFCs are separate."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e1"],"note":"Art. 25(1) of Regulation (EU) 2024/573 sets this start date itself. The rule does not apply before it. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008

- inputSha256: `7164bfc0c3a590293be7a906309ec41f1c36f57d237fcb28125892f08ccf362d`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (cited), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008","kind":"obligation","title":"Electrical switchgear derogation evidence retention","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-ef8ef78537b4c0dc2cbb41c4","quote":"Wanneer een in lid 10, 11, 12, 13, 14 of 15 bedoelde afwijking van toepassing is, bewaart de exploitant gedurende ten minste vijf jaar documentatie ter staving van de afwijking en stelt hij die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"}],"actor":{"text":"Operator","evidenceIds":["e1"]},"action":{"text":"Keep documentation substantiating an Article 13(10)–(15) derogation and make available on request to competent authority or Commission.","evidenceIds":["e1"]},"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["Check equipment or foam classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e1"],"note":"Art. 13(16) of Regulation (EU) 2024/573 has no date of its own. It concerns derogations from the bans on putting switchgear into service in Art. 13(9), of which the first starts on 1 January 2026 (point (a)). The Regulation itself entered into force on 11 March 2024. For other switchgear the bans start in 2028, 2030 and 2032. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006

- inputSha256: `e9e007d4f114f3abdb9dab16b8cb5f6d2658c070fde61a2e71f08cf3943bffe7`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (cited), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-4c80839fd87006e9be3cee09 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006","kind":"prohibition","title":"Placing on the market of stationary chillers up to 12 kW containing any F-gas prohibited from 2032","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2032"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"Chillers die het volgende bevatten of nodig hebben voor hun werking:"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"STATIONAIRE CHILLERS"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"1 januari 2027"}],"actor":{"text":"Undertaking placing the chillers on the Union market (Article 3(6)), including an undertaking that releases them for free circulation in the Union or uses manufactured equipment for its own purposes. Import as such is a wider notion (Article 3(7) also counts temporary storage and special customs procedures).","evidenceIds":["e3","e11","e18"]},"action":{"text":"Do not place on the market, from 1 January 2032, stationary chillers with a rated capacity of at most 12 kW that contain or rely for their functioning on fluorinated greenhouse gases, whatever their GWP (Article 11(1) with Annex IV point 7(c)).","evidenceIds":["e1","e2","e3","e13","e15"]},"conditions":[{"text":"Only stationary equipment is covered: the point stands in Annex IV under the heading 'STATIONAIRE CHILLERS', and 'stationary' means normally not in motion during operation (Article 3(20)). Mobile equipment, normally in motion during operation (Article 3(21)), is outside this point.","evidenceIds":["e15","e16","e17"]},{"text":"A chiller is a separate system whose main function is to cool a heat-transfer fluid (such as water, glycol, brine or CO2) for refrigeration, process, storage or comfort purposes (Article 3). Annex IV point 7 covers chillers containing or relying on the listed gases; point 7(c) applies to rated capacity of at most 12 kW (inclusive) and to any fluorinated greenhouse gas, with no GWP threshold.","evidenceIds":["e14","e13","e1"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 7(c) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2032 (point 7(c)); not yet reached on 23 December 2026.","evidenceIds":["e2","e3"]},{"text":"Before then, point 7(b) separately prohibits, from 1 January 2027, chillers of at most 12 kW with F-gases of GWP 150 or more, except where necessary to meet safety requirements at the site.","evidenceIds":["e19","e20","e13","e3"]}],"quantities":[{"text":"Rated capacity at most 12 kW.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 7(c) is in the saved sources; none is assumed. Implementing Regulation (EU) 2026/286 (semiconductor-manufacturing chillers) is listed in the project's acquisition list for points 7(b) and 7(d), not 7(c); it is not archived and stays unknown. Servicing existing chillers is not prohibited by this point.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and chiller definitions and the point 7 heading; added the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the earlier 7(b) step and the separate Article 13(19) commissioning rule.","LR5 improvement 2026-12-23 (second correction): limited to stationary chillers, point 7(b) and its date quoted, import narrowed to release for free circulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 7(c) that is 1 January 2032. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005

- inputSha256: `cddc83d5e8ef3cefec04c674ad62fcdcd69d9491ba738bdeb198b9be65442dfc`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005","kind":"definition","title":"F-gas tonnes CO2 equivalent","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Person calculating regulated gas quantity","evidenceIds":["e1"]},"action":{"text":"Calculate tonnes CO2-equivalent as gas mass in metric tonnes multiplied by GWP.","evidenceIds":["e1"]},"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. The definition of tonnes of CO2 equivalent in Art. 3 is not among the provisions that Art. 38 lets apply later. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a

- inputSha256: `0be28fc7fb10afc61967dbd6509ffc0a2578f6a5fc47b86fb2e8e0ee7b75edc8`
- dependencyDigests: `{"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a"}`
- passages: eu-f-gas-regulation-2024-573/p-d7c1328bc6c06cbbe632c931 (cited), eu-f-gas-regulation-2024-573/p-4ca3b8d70386e4cece29d0cb (cited), eu-f-gas-regulation-2024-573/p-7cd27c8d5630b49354d15a64 (context), eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context), eu-f-gas-regulation-2024-573/p-6975987d39b50a9d12797e28 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a","kind":"deadline","title":"F-gas leak check interval for lowest covered tier","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"bij apparatuur die minder dan 50 ton CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of minder dan 10 kg van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"ten minste om de twaalf maanden, of, wanneer in zulke apparatuur een lekkagedetectiesysteem is geïnstalleerd, ten minste om de vierentwintig maanden;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c)."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"De controles op lekken zoals bedoeld in lid 1 worden uitgevoerd met de volgende frequentie:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Aan de verplichtingen van lid 1 voor mobiele klimaatregelingsapparatuur en warmtepompen, zoals bedoeld in lid 3, punt c), wordt geacht te zijn voldaan indien de mobiele klimaatregelingsapparatuur en de warmtepompen onderworpen worden aan een regelmatige keuringsregeling die lekcontroles omvat."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"er worden inspecties uitgevoerd volgens een regime dat voldoet aan ISO-norm 14520- of EN 15004, en"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"de brandbeveiligingsapparatuur wordt zo vaak als uit hoofde van lid 6 vereist is, geïnspecteerd."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"Wat betreft de in de punten a) tot en met e) van lid 2 en in de punten a) en b) van dit lid genoemde apparatuur worden de controles verricht door natuurlijke personen die gecertificeerd zijn overeenkomstig artikel 10."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Wat betreft de in lid 3, punt c), genoemde mobiele apparatuur worden de controles verricht door natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operators and manufacturers of equipment subject to Article 5(1), within the applicable equipment and actor scope of Article 5(2)–(5).","evidenceIds":["e3","e4","e5"]},"action":{"text":"Ensure that leak checks are carried out at least every 12 months, or at least every 24 months if a leakage detection system is installed.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Below 50 tonnes CO2-equivalent Annex I or below 10 kg Annex II section 1. Article 5(1) must require checks; assess the equipment categories in Article 5(2) and (3), threshold and exemptions before using the interval.","evidenceIds":["e1","e3","e5"]},{"text":"The operator or manufacturer ensures checks; the checks themselves are performed by the certified natural persons for equipment covered by Article 5(3), final subparagraph, or by natural persons with at least the training attestation for Article 5(3)(c) equipment, as Article 5(4) specifies.","evidenceIds":["e3","e10","e11"]}],"exceptions":[{"text":"Until 12 March 2027, Article 5(1) and (6) do not apply to operators of the mobile equipment in Article 5(3)(b) and (c), including qualifying air-conditioning and heat pumps in vans and non-road construction machinery. This operator derogation does not automatically exempt manufacturers.","evidenceIds":["e4","e9","e12"]},{"text":"Article 5(7) deems the Article 5(1) duty satisfied for covered fire-protection equipment if the inspection regime complies with ISO 14520 or EN 15004 and the Article 5(6) frequency is met; for Article 5(3)(c) mobile air conditioning and heat pumps, a regular inspection regime including leak checks satisfies Article 5(1).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"At least every 12 months, or at least every 24 months with an installed leakage detection system, subject to the operator transition in Article 5(5).","evidenceIds":["e2","e4"]}],"limitations":["Article 5(1) includes special exemptions for labelled hermetically sealed equipment and electrical switchgear; check full original criteria, not only the linked trigger summary. Equipment subject to mandatory detector installation under Article 6 cannot omit it merely because Article 5(6) lists an interval without a detector.","Check gas annex classification, mixtures, equipment type, actor, current EU implementing measures and Belgian regional requirements. Research proposition, not an executable compliance rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e3","e5"],"note":"Article 5(6) frequency applies only to checks required by Article 5(1); assess the Article 5 trigger and full exemptions, including the operator transition, before use."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e13","e14","e15"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 5 is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b

- inputSha256: `0ac8664580351188a381294df1e3209c8d2cfebcb8e874df2aed13011e965368`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b","kind":"prohibition","title":"Placing on the market of other stationary self-contained air conditioning and heat pumps (not chillers, not points 8(a) to 8(d)) with F-gases of GWP 150 or more prohibited from 2030","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2030"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verhoging van de capaciteit van het product of de apparatuur;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas."},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e21","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e22","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e23","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"}],"actor":{"text":"Undertaking placing the covered equipment on the Union market (Article 3(6): release for free circulation, first supply or making available in the Union, or own use of manufactured equipment).","evidenceIds":["e1","e4","e23"]},"action":{"text":"Article 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there; Annex IV point 8(e) lists other stationary self-contained air-conditioning equipment and heat pumps, other than chillers and other than equipment covered by points 8(a) to 8(d), containing F-gases with GWP of 150 or more.","evidenceIds":["e1","e4","e7","e17"]},"conditions":[{"text":"Only stationary equipment is covered: the point stands in Annex IV under the heading 'STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN', and 'stationary' means normally not in motion during operation (Article 3(20); it also covers air conditioning for buildings that can be moved from one room to another). Mobile equipment, normally in motion during operation (Article 3(21)), is outside this point.","evidenceIds":["e17","e18","e19"]},{"text":"Point 8 covers self-contained air-conditioning equipment and heat pumps excluding chillers. Point 8(e) ('andere ...') is read as the residual category of point 8: equipment covered by points 8(a) (movable plug-in room air conditioning), 8(b) and 8(c) (up to 12 kW) and 8(d) (above 12 kW but not above 50 kW) follows those points and their own dates.","evidenceIds":["e7","e1","e14","e15","e16"]},{"text":"Classification: Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. The words 'met twee luchtkanalen' (with two air ducts) can qualify only the air-conditioning equipment or also the heat pumps. The archived context points to the second reading (double-duct heat pumps and double-duct air conditioners): point 8, under the heading for stationary equipment, separately lists self-contained heat pumps, which would be left without object if every fixed heat pump were split. The exact reach stays unknown on the archived Dutch text alone. Equipment that the footnote treats as split follows point 9, not point 8(e); other stationary self-contained heat pumps outside points 8(b) to 8(d) stay under point 8(e).","evidenceIds":["e8","e7","e1","e17"]},{"text":"Equipment, including its parts, unlawfully placed on the market after the date may no longer be used, supplied or made available to others in the Union, or exported (Article 11(1), third subparagraph; that subparagraph also has rules on re-export, storage and transport).","evidenceIds":["e20"]},{"text":"From one year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e21"]},{"text":"Equipment placed on the market under the safety exception of points 8(b) to 8(e) must carry a label stating that it may be used only where safety requirements or national safety standards require it (Article 12(15)).","evidenceIds":["e22"]}],"exceptions":[{"text":"Safety exception: where safety requirements on site preclude F-gases with GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market, provided the repair or service does not lead to (a) an increase in the capacity of the product or equipment, (b) an increase in the quantity of F-gas in it, or (c) a change of F-gas type that increases the GWP of the gas used (Article 11(1), second subparagraph).","evidenceIds":["e5","e11","e12","e13"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements.","evidenceIds":["e6"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)). No implementing act exempting point 8(e) is in the saved sources; none is assumed.","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 1 January 2030.","evidenceIds":["e3","e4"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Annex IV footnote (1) was read against the archived Dutch text only; no other language version is archived, so whether 'met twee luchtkanalen' also qualifies the heat pumps stays unknown (same open question in lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","Verify the equipment category against points 8(a) to 8(d) and point 9, and subsequent amendments and corrigenda (not archived; unknown).","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: quoted the point 8 heading (chillers excluded) and stated the residual 8(e) scope against points 8(a) to 8(d); added Annex IV footnote (1), the Article 11(1) points a to c for repair parts, the Article 11(5) implementing-act route with Article 12(2) labelling and the separate Article 13(19) commissioning rule.","LR5 improvement 2026-12-23 (second correction): limited to stationary equipment, footnote 1 stated as an open reading, and the unlawful-placing, one-year proof and Article 12(15) label rules added."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2030-01-01","evidenceIds":["e3","e4"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 8(e) that is 1 January 2030. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005

- inputSha256: `f10227109cc6b33e01c72b54c11b1588322c26e0493b4b66e1d686f602ada80a`
- dependencyDigests: `{"lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004": "2b2306db770a46edaca1a29b56658fe557611b2f371142f4a0c798b1fcd29914"}`
- passages: eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (cited), eu-f-gas-regulation-2024-573/p-379dcb4c6dcc4cfd904b424d (cited), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (context), eu-f-gas-regulation-2024-573/p-b108ad28af82be5833c0044f (context), eu-f-gas-regulation-2024-573/p-47831c3dfbd6377bff4ab8d6 (cited), eu-f-gas-regulation-2024-573/p-497598a68edaaeee9122ed45 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005","kind":"obligation","title":"F-gas import and export: valid licence (F-gas Portal registration) required by customs (Article 22(1))","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"Een geldige registratie in het F-gasportaal op het moment van invoer of uitvoer vormt een uit hoofde van artikel 22 vereiste vergunning."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"De registratie in het F-gasportaal is pas geldig zodra zij door de Commissie is gevalideerd en zolang zij niet door de Commissie is geschorst of ingetrokken of door de onderneming is ingetrokken."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b60938ae851225d69f19cce3","quote":"de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-47831c3dfbd6377bff4ab8d6","quote":"De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Importer or exporter of F-gases or of products and equipment containing them; during customs controls, the importer or, where the importer is not available, the declarant, or the exporter, as the case may be, provides the licence (Article 23(10)).","evidenceIds":["e1","e6"]},"action":{"text":"Present a valid licence issued by the Commission to the customs authorities for the import or export of F-gases or of products and equipment containing them (Article 22(1)); under Article 20(5), a valid F-gas Portal registration at the time of import or export constitutes that licence.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A registration in the F-gas Portal is valid only once validated by the Commission and as long as it has not been suspended or withdrawn by the Commission or withdrawn by the undertaking; it must be held before the import or export (Article 20(4)(a), stated in lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004).","evidenceIds":["e4","e5","e3"]}],"exceptions":[{"text":"Temporary storage: Article 22(1) does not require the licence in the case of temporary storage; Article 20(4)(a) refers to temporary storage as defined in Article 5, point 17, of Regulation (EU) No 952/2013 (not archived).","evidenceIds":["e1","e5"]},{"text":"Personal belongings: Article 22(1) does not apply to products and equipment that are personal belongings; the exclusion does not cover bulk F-gases.","evidenceIds":["e2","e1"]}],"limitations":["Separate obligations not stated here: quota requirements for placing hydrofluorocarbons on the market, the Article 22(3) export prohibition and the Article 23 customs data. The archived Dutch Article 22(1) names products and equipment 'die gefluoreerde broeikasgassen bevatten'; other language versions are not archived and are not compared.","The project's acquisition list records a final amending regulation under procedure 2025/0130(COD) changing Article 20(4)(a); it is not archived, so its content, publication and application dates stay unknown. Implementing Regulation (EU) 2024/2473 on the Portal registration procedure is also not archived.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; the authentic Official Journal text and later amendments are not archived and stay unknown. Check product classification, gas annex and role before use. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: identified the licence as a valid, Commission-validated F-gas Portal registration (Article 20(4)(a) and (5)), added the Article 23(10) declarant fallback, limited the personal-belongings exclusion to products and equipment, separated temporary storage and added a DEPENDS_ON link to the registration record."],"relationships":[{"type":"DEPENDS_ON","target":"lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004","evidenceIds":["e1","e3"],"note":"Article 22(1) requires the licence 'op grond van artikel 20, leden 4 en 5'; Article 20(5) makes valid Portal registration, the duty recorded in the target, that licence."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e7","e8","e9"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 22(1), with Arts. 20(4), 20(5) and 23(10), is not among the provisions that Art. 38 lets apply later. Art. 38 defers only Arts. 20(2), 20(3) and 23(5). The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The project's acquisition list reports that an amending regulation (procedure 2025/0130(COD)), adopted by the Council on 11 December 2026, changes Art. 20(4)(a); its text, publication and start are not archived. Check this before relying on the registration rule for products and equipment."},"verifiedOn":"2026-12-24"}}
```

## lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008

- inputSha256: `86eb2520deff1a8e1df671c212cb05478402e5cc0992b52c810716e81b9d8bf4`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (context), eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008","kind":"exception","title":"Relocation of existing EU electrical switchgear","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"Voor de toepassing van dit artikel wordt het buiten bedrijf stellen van elektrische schakelinrichtingen die in de Unie in bedrijf zijn en vervolgens op een andere plaats in de Unie in bedrijf stellen van die schakelinrichtingen niet beschouwd als inbedrijfstelling."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0544b893f398c4d415cb59fa","quote":"vanaf 1 januari 2026 middenspanningsschakelaars voor primaire en secundaire verdeling tot en met 24 kV;"}],"actor":{"text":"Operator of electrical switchgear already in service in EU","evidenceIds":["e1"]},"action":{"text":"Decommissioning and recommissioning in another EU location is not considered putting into service for Article 13.","evidenceIds":["e1"]},"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e2","e1"],"note":"Art. 13(10) of Regulation (EU) 2024/573 has no date of its own. It limits the bans on putting switchgear into service in Art. 13(9), of which the first starts on 1 January 2026 (point (a)); before that it had no effect on them, although the Regulation entered into force on 11 March 2024. For other switchgear the bans start in 2028, 2030 and 2032. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-727c97a5-36e0-40e1-921a-10185950f5ec

- inputSha256: `bc4d255a05c4837c0bc48b031fd277b9a26dbba3fa9aa541e45f15682a274c83`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bd691e957b30648241956734 (context), eu-regulation-2017-1151/p-996a23a89e00c37f411096f2 (cited), eu-regulation-2017-1151/p-9d81a102e5e0534b926929ea (context), eu-regulation-2017-1151/p-0f270d7a385fcfce0eed7259 (context), eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (cited), eu-regulation-2017-1151/p-acc1197a59fabf9ac5d9600a (cited), eu-regulation-2017-1151/p-ffb731bdea3d0162a2aa3dc6 (cited), eu-regulation-2017-1151/p-4d016f486689a8bbd6c8f7e8 (cited), eu-regulation-2017-1151/p-ba025f0ff1b593b79910a2cd (context), eu-regulation-2017-1151/p-1474ec327ef1874fe7de8636 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-727c97a5-36e0-40e1-921a-10185950f5ec","kind":"definition","title":"Regulation (EU) 2017/1151, Annex I, explanatory note: OBD standard \"Euro 6-2\" means all Euro 6 OBD requirements with the definitive OBD limit values; the Annex XI point it cites for those values is absent from the current text","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-996a23a89e00c37f411096f2","quote":"OBD-norm „Euro 6-2” = alle OBD-voorschriften van Euro 6 maar met definitieve OBD-grenswaarden zoals bepaald in punt 2.3.3 van bijlage XI;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-6192dfe80d87899647d750d8","quote":"▼M5\nBIJLAGE XI\nBoorddiagnosesystemen (obd-systemen) voor motorvoertuigen"},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-4d016f486689a8bbd6c8f7e8","quote":"►M5\nVERORDENING (EU) 2023/443 VAN DE COMMISSIE van 8 februari 2023"},{"id":"e4","sourceId":"eu-regulation-2017-1151","passageId":"p-6192dfe80d87899647d750d8","quote":"2. ALGEMENE EISEN\nVoor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.\n3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN"},{"id":"e5","sourceId":"eu-regulation-2017-1151","passageId":"p-acc1197a59fabf9ac5d9600a","quote":"3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154."},{"id":"e6","sourceId":"eu-regulation-2017-1151","passageId":"p-ffb731bdea3d0162a2aa3dc6","quote":"02017R1151 — NL — 13.08.2026"}],"actor":{"text":"Type-approval classification users.","evidenceIds":["e1"]},"action":{"text":"OBD standard \"Euro 6-2\" means all Euro 6 OBD requirements with the definitive OBD limit values. The note says that these values are laid down in point 2.3.3 of Annex XI. In the archived consolidation of 13 August 2026 that reference finds nothing: Annex XI, in the text of Regulation (EU) 2023/443, has a point 2 without subpoints, which applies the OBD requirements of point 6.8 of UN Regulation No 154.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"For the provisions on deficiencies of OBD systems, point 3.2 of the current Annex XI reads the \"OBD limit values\" as those in table 4A of point 6.8.2 of UN Regulation No 154.","evidenceIds":["e5"]}],"limitations":["UNKNOWN: which numerical limit values apply to a vehicle designated \"Euro 6-2\", in particular one approved under the earlier Annex XI. Missing sources: Annex XI as it stood before Regulation (EU) 2023/443 (old point 2.3.3), and UN Regulation No 154 (point 6.8.2, table 4A). The archived text does not say that table 4A replaces the old point 2.3.3 for this note.","The OBD norm is not the same as the vehicle emission classification, registration status or regional low-emission-zone eligibility.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im3): the outdated reference to Annex XI point 2.3.3 and the current content of Annex XI were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e6"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EU) 2017/1151, the version that this record describes. The explanatory note stands after a mark for Regulation (EU) 2026/1791 and Annex XI after a mark for Regulation (EU) 2023/443; the start clauses of those amending regulations are not archived. The wording of the note may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e101

- inputSha256: `b9af63b3dc13a5b8cbc8057124c885829dbd719522fe9f40e2eb7cb022083062`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d3fd9f2432dbfcab35bf7eaf (context), eu-regulation-2017-1151/p-32f1957a2b8bb5fb1b66459d (cited), eu-regulation-2017-1151/p-f8d61ee6c98e226edc5dbc1d (context), eu-regulation-2017-1151/p-ffb731bdea3d0162a2aa3dc6 (cited), eu-regulation-2017-1151/p-4d016f486689a8bbd6c8f7e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e101","kind":"reference","title":"Regulation (EU) 2017/1151, Article 2(10), (11) and (13): a bifuel vehicle has two separate fuel storage systems and is designed to run primarily on one fuel at a time; a flexfuel vehicle has one storage system and can run on fuel mixtures","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-32f1957a2b8bb5fb1b66459d","quote":"„bifuelvoertuig” : voertuig met twee afzonderlijke brandstofopslagsystemen dat volgens het ontwerp meestal in de eerste plaats op slechts één brandstof tegelijkertijd rijdt;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-32f1957a2b8bb5fb1b66459d","quote":"„flexfuelvoertuig” : voertuig met één brandstofopslagsysteem dat op verschillende mengsels van twee of meer brandstoffen kan rijden;"},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-32f1957a2b8bb5fb1b66459d","quote":"„monofuelvoertuig op gas” : monofuelvoertuig dat in de eerste plaats op lpg, aardgas/biomethaan of waterstof rijdt, maar dat ook een benzinetank mag hebben voor noodgevallen of alleen voor het starten van de motor, op voorwaarde dat de inhoud van deze tank niet meer dan 15 l bedraagt;"},{"id":"e4","sourceId":"eu-regulation-2017-1151","passageId":"p-ffb731bdea3d0162a2aa3dc6","quote":"02017R1151 — NL — 13.08.2026"}],"actor":{"text":"Actor identifying vehicle fuel configuration.","evidenceIds":["e1"]},"action":{"text":"A bifuel vehicle has two separate fuel storage systems and is designed to run primarily on only one fuel at a time (point 11). A flexfuel vehicle has one fuel storage system and can run on different mixtures of two or more fuels (point 13).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A monofuel gas vehicle is not a bifuel vehicle merely because it also has a petrol tank. It is a monofuel vehicle that runs primarily on LPG, natural gas/biomethane or hydrogen; it may have a petrol tank for emergencies or for starting only, provided that the tank holds no more than 15 litres (point 10).","evidenceIds":["e3"]}],"quantities":[{"text":"Petrol tank of a monofuel gas vehicle: at most 15 litres (15 litres included).","evidenceIds":["e3"]}],"limitations":["Article 2 points 10, 11 and 13. Definitions for type-approval analysis, not a basis for inferring taxation or Belgian LEZ eligibility.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b39-im3): the design element of point 11, the monofuel gas vehicle of point 10 and the defined terms in the quotations were added. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e4"],"note":"Date of the archived EUR-Lex consolidation of Regulation (EU) 2017/1151, so the wording applies from this day at the latest. Points 10 and 11 of Art. 2 come from Regulation (EU) 2023/443, whose start clause is not archived; point 13 is original text of 2017. This wording very probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e106

- inputSha256: `63f7da309521acf9d1f5bc51138268ae51fcbd69e9017dd37d69c465262a9374`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8f3061e41f0f1113c1244c60 (context), eu-regulation-2017-1151/p-35843028f4aa60c138c1b6cc (cited), eu-regulation-2017-1151/p-a2afba4c6f1d696adad24758 (context), eu-regulation-2017-1151/p-997adb85e13d74546648a82d (context), eu-regulation-2017-1151/p-1f31d07c0babadbb3a58b5aa (cited), eu-regulation-2017-1151/p-73f522e134aab487028273d5 (context), eu-regulation-2017-1151/p-ffb731bdea3d0162a2aa3dc6 (cited), eu-regulation-2017-1151/p-4d016f486689a8bbd6c8f7e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e106","kind":"reference","title":"Regulation 2017/1151 Article 2: real driving emissions definition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-35843028f4aa60c138c1b6cc","quote":"de emissies van een voertuig onder normale gebruiksomstandigheden;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-1f31d07c0babadbb3a58b5aa","quote":"Deze verordening treedt in werking op de twintigste dag na de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-ffb731bdea3d0162a2aa3dc6","quote":"(PB L 175 van 7.7.2017, blz. 1)"}],"actor":{"text":"Actor assessing vehicle emissions evidence.","evidenceIds":["e1"]},"action":{"text":"Distinguish real driving emissions under normal vehicle use conditions from other emissions test results.","evidenceIds":["e1"]},"limitations":["Article 2 point 41. Apply the operative RDE testing conditions and limits separately; definition alone does not determine compliance.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-07-27","evidenceIds":["e2","e3"],"note":"Entry into force of Regulation (EU) 2017/1151: under its Art. 20 the twentieth day after publication in the Official Journal of 7 July 2017, which is 27 July 2017. The consolidation marks Art. 2, point 41 as original text. The date is for the definition only, not for the emission tests that use it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-46b66feb-d522-49a6-a769-318bda223943

- inputSha256: `0a8dad0f69472b3b617c5cec02a2947902d08e7fb76c71685cf6efd930853756`
- dependencyDigests: `{}`
- passages: federal-grid-code-royal-decree-2019-04-22-gazette/p-2c9a8da914428ebd028bdea0 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-025d97b7c81b79c2f45cffaa (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-e6b811986a7ef9dae11fe591 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-8c94112705bdc71aa4201e0b (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-fa7f96e192437acc6e747460 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-24d11b829ff845036fbe67d4 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-0204be89548fac6c0a9527d4 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-c64628f1143318c09c5258ff (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-971758c8c3bc05089ccbd6b7 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-6e58f63df91c0c84d6d34c3d (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-10ae8ffa060078cfd31ac080 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-f2981992e5f4d5f0933377fa (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-7b16480c7028b71a74a06a65 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-21e88fdfba0705ed4a32e2ca (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-ea07b277132ad3a8901b7fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46b66feb-d522-49a6-a769-318bda223943","kind":"obligation","title":"Federal grid code (royal decree of 22 April 2019), art. 278: any person, including the transmission grid user, who enters installations where metering equipment is located is responsible in particular for respecting the confidentiality of the metering data to which it may have access, and access to the metering equipment may not disturb the security of the grid or cause damage to persons or property (text as published in 2019; later amendments not verified)","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-2c9a8da914428ebd028bdea0","quote":"22 AVRIL 2019. — Arrêté royal établissant un règlement technique"},{"id":"e2","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-2c9a8da914428ebd028bdea0","quote":"pour la gestion du réseau de transport de l’électricité et l’accès à"},{"id":"e3","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-8c94112705bdc71aa4201e0b","quote":"Art. 278. Toute personne, y compris l’utilisateur du réseau de"},{"id":"e4","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-8c94112705bdc71aa4201e0b","quote":"de mesure est responsable notamment du respect de la confidentialité"},{"id":"e5","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-8c94112705bdc71aa4201e0b","quote":"conséquence de perturber la sécurité du réseau, ni ne peut engendrer"},{"id":"e6","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-8c94112705bdc71aa4201e0b","quote":"des dommages aux personnes ou aux biens."},{"id":"e7","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-0204be89548fac6c0a9527d4","quote":"sont les équipements sur lesquels le gestionnaire de réseau de transport"},{"id":"e8","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-6e58f63df91c0c84d6d34c3d","quote":"Art. 380. Le présent arrêté entre en vigueur le 27 avril 2019."},{"id":"e9","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-7b16480c7028b71a74a06a65","quote":"§ 2. Le présent arrêté ne s’applique pas :"},{"id":"e10","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-7b16480c7028b71a74a06a65","quote":"3° aux véhicules électriques."},{"id":"e11","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-f2981992e5f4d5f0933377fa","quote":"59° ″ utilisateur du réseau de transport ″ : un utilisateur de réseau,"}],"actor":{"text":"Any person, including the transmission grid user, who enters installations where metering equipment within the meaning of art. 265 is located.","evidenceIds":["e1","e2","e3","e7","e11"]},"action":{"text":"Respect the confidentiality of the metering data to which it may have access, and make sure that its access to the metering equipment neither disturbs grid security nor causes damage to persons or property.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Entering installations where metering equipment is located; metering equipment for this part is the equipment over which the transmission system operator must exercise control to operate the transmission grid, settle its tasks financially and meet its legal obligations (art. 265).","evidenceIds":["e3","e7"]}],"exceptions":[{"text":"The royal decree does not apply to back-up generating units and back-up storage installations that run in parallel with the transmission grid for less than five minutes per calendar month in normal state and provide no ancillary service, nor to electric vehicles (art. 2, § 2).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The royal decree states that it enters into force on 27 April 2019.","evidenceIds":["e8"]}],"limitations":["Research package rq-c5d97c1368505e50dac2798ea89f8aa3 (batch P1-102), first read in the whole Belgian Official Gazette of 29 April 2019 (edition 1) then archived as brussels-roadworks-decree-2019-gazette-annexes. That issue was cut down on 10 December 2026 to the Brussels road-works pages, and the federal grid code pages were kept as their own source, federal-grid-code-royal-decree-2019-04-22-gazette: an excerpt of the same issue, PDF pages 16 to 151 (printed pp. 41040-41175), the federal royal decree of 22 April 2019 establishing a technical regulation for the management of the electricity transmission grid and access to it (C-2019/12009), with its report to the King. The quotations were rebound to that excerpt on 10 December 2026; the wording is the same. It is a federal text, not part of the Brussels road-works decree, so the jurisdiction is BE (federal), not BE-BRU.","Read in the bilingual two-column Gazette text (French and Dutch on the same extracted line); quotations are line fragments of one language column. Art. 273 § 1, art. 265 (definition of metering equipment for this part), arts. 267, 270 and 279 (location, ownership and the grid user's duty to give the operator access) and art. 380 were read as context. The archived copy is the text as published in 2019, not a consolidation: Justel's consolidated text answered with a CAPTCHA page on 10 December 2026 and was not taken, so later amendments of the federal grid code and its force on 10 December 2026 were not verified.","Product relevance is narrow: the rule concerns installations connected to the federal transmission grid (generally large industrial sites, generation or storage parks and substations), not ordinary low-voltage distribution connections, which fall under the Brussels, Flemish and Walloon distribution technical regulations. It may matter to an electrical contractor working inside such an installation. Whether a given site is a transmission grid user must be checked case by case; the separate AREI/RGIE electrical-safety rules are not covered here.","'Responsible in particular' (notamment) shows the list is not exhaustive; the article sets no sanction. The operator's own access to metering equipment (title 2 after art. 278) and the grid user's access duty (arts. 267, 270 and 279) were read as context and are not quoted. The seal prohibition of art. 273, § 2 is lk-a3bc7754.","LR5 improvement 2026-12-16: new successor of lk-dcfb89e2, split after the blind reviews run-lr5-opus-w22-b78f-a and -b (ATOMICITY): the art. 278 access-conduct rule is separated from the art. 273, § 2 seal prohibition, with the decree's scope exclusions (art. 2, § 2) and the definition of the transmission grid user added; the currency of the 2019 text on the review date stays UNKNOWN.","Unreviewed research proposition; empty claim arrays or the absence of a listed condition or exception do not establish their absence in law. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dcfb89e2-30aa-4d61-a2a7-b127e097286b","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 278 conduct of persons entering installations with metering equipment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-27","evidenceIds":["e8"],"note":"Art. 380 of the royal decree of 22 April 2019 puts the decree in force on 27 April 2019; it was published on 29 April 2019. Art. 278 is not among the provisions with their own start in the transitional articles."},"applicationUntil":{"status":"UNKNOWN","note":"The archived text is the 2019 Gazette publication, not a consolidation; later amendments or a later end were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed

- inputSha256: `420d24050ffe31d08b1f287ed265e38a9cd56493994cd2dd2b1d637b12b265a4`
- dependencyDigests: `{}`
- passages: federal-grid-code-royal-decree-2019-04-22-gazette/p-2c9a8da914428ebd028bdea0 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-025d97b7c81b79c2f45cffaa (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-ee8f6d2fef3e86134122d951 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-a7bd68ab7714d7b3a915f15d (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-df48f5eb87da8e75fb82cfe9 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-5408469b8d888fd42e73b78b (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-24d11b829ff845036fbe67d4 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-0204be89548fac6c0a9527d4 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-c64628f1143318c09c5258ff (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-971758c8c3bc05089ccbd6b7 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-6e58f63df91c0c84d6d34c3d (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-10ae8ffa060078cfd31ac080 (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-f2981992e5f4d5f0933377fa (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-7b16480c7028b71a74a06a65 (cited), federal-grid-code-royal-decree-2019-04-22-gazette/p-21e88fdfba0705ed4a32e2ca (context), federal-grid-code-royal-decree-2019-04-22-gazette/p-ea07b277132ad3a8901b7fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed","kind":"prohibition","title":"Federal grid code (royal decree of 22 April 2019), art. 273, § 2: the seals that the transmission system operator has placed or had placed on the metering equipment it designated for sealing under § 1 may not be broken without its prior written consent; if they are broken without consent, the operator reserves the right to restore them at the transmission grid user's cost and to replace suspect metering data by data it considers equivalent under art. 306 (text as published in 2019; later amendments not verified)","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-2c9a8da914428ebd028bdea0","quote":"22 AVRIL 2019. — Arrêté royal établissant un règlement technique"},{"id":"e2","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-2c9a8da914428ebd028bdea0","quote":"pour la gestion du réseau de transport de l’électricité et l’accès à"},{"id":"e3","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-a7bd68ab7714d7b3a915f15d","quote":"Art. 273. § 1 . Le gestionnaire de réseau de transport détermine les"},{"id":"e4","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-a7bd68ab7714d7b3a915f15d","quote":"scellés et procède ou fait procéder à la mise en place des scellés."},{"id":"e5","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-df48f5eb87da8e75fb82cfe9","quote":"§ 2. Les scellés visés au paragraphe 1er ne peuvent pas être rompus"},{"id":"e6","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-df48f5eb87da8e75fb82cfe9","quote":"sans le consentement écrit préalable du gestionnaire de réseau de"},{"id":"e7","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-df48f5eb87da8e75fb82cfe9","quote":"De verzegeling bedoeld in paragraaf 1 mag niet verbroken"},{"id":"e8","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-df48f5eb87da8e75fb82cfe9","quote":"Si les scellés venaient à être rompus sans son consentement, le"},{"id":"e9","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-df48f5eb87da8e75fb82cfe9","quote":"scellés aux frais de l’utilisateur du réseau de transport et de remplacer"},{"id":"e10","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-0204be89548fac6c0a9527d4","quote":"sont les équipements sur lesquels le gestionnaire de réseau de transport"},{"id":"e11","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-6e58f63df91c0c84d6d34c3d","quote":"Art. 380. Le présent arrêté entre en vigueur le 27 avril 2019."},{"id":"e12","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-7b16480c7028b71a74a06a65","quote":"§ 2. Le présent arrêté ne s’applique pas :"},{"id":"e13","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-7b16480c7028b71a74a06a65","quote":"3° aux véhicules électriques."},{"id":"e14","sourceId":"federal-grid-code-royal-decree-2019-04-22-gazette","passageId":"p-f2981992e5f4d5f0933377fa","quote":"59° ″ utilisateur du réseau de transport ″ : un utilisateur de réseau,"}],"actor":{"text":"Anyone: the rule is framed against breaking the seals; the cost consequence falls on the transmission grid user (a grid user whose unit or installation is connected to the transmission grid).","evidenceIds":["e1","e2","e5","e9","e14"]},"action":{"text":"Do not break the seals that the transmission system operator has placed, or had placed, on the metering equipment it designated, without its prior written consent.","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"The seals referred to in § 1: those on the metering equipment (art. 267, § 1) that the transmission system operator designated for sealing and has sealed or had sealed; metering equipment for this part is the equipment over which the operator must exercise control to operate the transmission grid, settle its tasks financially and meet its legal obligations (art. 265).","evidenceIds":["e3","e4","e5","e10"]},{"text":"Consequence, not a quantity: if the seals are broken without consent, the transmission system operator reserves the right to restore them at the transmission grid user's cost and to replace suspect metering data by data it considers equivalent under art. 306.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Breaking a seal is allowed with the prior written consent of the transmission system operator.","evidenceIds":["e6"]},{"text":"The royal decree does not apply to back-up generating units and back-up storage installations that run in parallel with the transmission grid for less than five minutes per calendar month in normal state and provide no ancillary service, nor to electric vehicles (art. 2, § 2).","evidenceIds":["e12","e13"]}],"timing":[{"text":"The royal decree states that it enters into force on 27 April 2019.","evidenceIds":["e11"]}],"limitations":["Research package rq-c5d97c1368505e50dac2798ea89f8aa3 (batch P1-102), first read in the whole Belgian Official Gazette of 29 April 2019 (edition 1) then archived as brussels-roadworks-decree-2019-gazette-annexes. That issue was cut down on 10 December 2026 to the Brussels road-works pages, and the federal grid code pages were kept as their own source, federal-grid-code-royal-decree-2019-04-22-gazette: an excerpt of the same issue, PDF pages 16 to 151 (printed pp. 41040-41175), the federal royal decree of 22 April 2019 establishing a technical regulation for the management of the electricity transmission grid and access to it (C-2019/12009), with its report to the King. The quotations were rebound to that excerpt on 10 December 2026; the wording is the same. It is a federal text, not part of the Brussels road-works decree, so the jurisdiction is BE (federal), not BE-BRU.","Read in the bilingual two-column Gazette text (French and Dutch on the same extracted line); quotations are line fragments of one language column. Art. 273 § 1, art. 265 (definition of metering equipment for this part), arts. 267, 270 and 279 (location, ownership and the grid user's duty to give the operator access) and art. 380 were read as context. The archived copy is the text as published in 2019, not a consolidation: Justel's consolidated text answered with a CAPTCHA page on 10 December 2026 and was not taken, so later amendments of the federal grid code and its force on 10 December 2026 were not verified.","Product relevance is narrow: the rule concerns installations connected to the federal transmission grid (generally large industrial sites, generation or storage parks and substations), not ordinary low-voltage distribution connections, which fall under the Brussels, Flemish and Walloon distribution technical regulations. It may matter to an electrical contractor working inside such an installation. Whether a given site is a transmission grid user must be checked case by case; the separate AREI/RGIE electrical-safety rules are not covered here.","Art. 306 (replacement of suspect metering data) was not read for this record. The access-conduct rule of art. 278 is lk-46b66feb.","LR5 improvement 2026-12-16: new successor of lk-dcfb89e2, split after the blind reviews run-lr5-opus-w22-b78f-a and -b (ATOMICITY): the art. 273, § 2 seal prohibition is separated from the art. 278 access-conduct rule, with the decree's scope exclusions (art. 2, § 2) and the definition of the transmission grid user added; the currency of the 2019 text on the review date stays UNKNOWN.","Unreviewed research proposition; empty claim arrays or the absence of a listed condition or exception do not establish their absence in law. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dcfb89e2-30aa-4d61-a2a7-b127e097286b","evidenceIds":["e5","e6"],"note":"Atomic successor: art. 273, § 2 seal prohibition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-27","evidenceIds":["e11"],"note":"Art. 380 of the royal decree of 22 April 2019 puts the decree in force on 27 April 2019; it was published on 29 April 2019. Art. 273 is not among the provisions with their own start in the transitional articles. Art. 379 gives time to bring existing metering equipment into line; it does not name the seals."},"applicationUntil":{"status":"UNKNOWN","note":"The archived text is the 2019 Gazette publication, not a consolidation; later amendments or a later end were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2c74577e-8554-41ef-8ab8-23a873f0923b

- inputSha256: `ce3451198c9c64d4ae6c8de4a4ffdb8bfd28fb8e401de7a670b88f43b053ad05`
- dependencyDigests: `{"lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f": "bbc77cfbe01d478cb57eccd7fb2f53e76f732e4ebdf88fad9621517e79dc7d9c"}`
- passages: flemish-accessibility-decree-2009/p-ed61e8530f5bd640a702a7b3 (context), flemish-accessibility-decree-2009/p-528942333adef8319336b019 (cited), flemish-accessibility-decree-2009/p-dc6a97c320549ac3bd86f9b6 (context), flemish-accessibility-decree-2009/p-cbd373351fd8d13f27949709 (cited), flemish-accessibility-decree-2009/p-fb69e360f1cb58c8f68f65ec (cited), flemish-accessibility-decree-2009/p-6dc293202e1f5e21f8f553d0 (context), flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (cited), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2c74577e-8554-41ef-8ab8-23a873f0923b","kind":"exception","title":"Flemish accessibility regulation (decree of 5 June 2009), art. 33 (version from 31 March 2011): on a reasoned request of the applicant, the permitting authority may grant deviations from the regulation's obligations where local circumstances or specific technical requirements call for another construction method, or where special new techniques guarantee equivalent accessibility; it may seek the advice of a body recognised by the Flemish Government, given within 30 days from the day after receipt of the request, after which the advice requirement may be disregarded; within the regulation's scope (art. 2, art. 3, applications filed from 1 March 2010)","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-528942333adef8319336b019","quote":"Artikel 33. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-528942333adef8319336b019","quote":"De vergunningverlenende overheid kan, op gemotiveerd verzoek van de aanvrager, afwijkingen toestaan op de verplichtingen van dit besluit als de plaatselijke omstandigheden of specifieke eisen van technische aard een andere bouwwijze vereisen of als bijzondere nieuwe technieken een evenwaardige toegankelijkheid garanderen. Ze kan hierbij het advies inwinnen van een door de Vlaamse Regering erkende instantie over de toegankelijkheid van de handelingen."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-528942333adef8319336b019","quote":"De adviezen worden uitgebracht binnen een termijn van 30 dagen, ingaand de dag na deze van ontvangst van de adviesvraag. Indien deze termijn wordt overschreden, kan aan de adviesvereiste voorbij worden gegaan."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-fb69e360f1cb58c8f68f65ec","quote":"§ 1. Dit besluit is van toepassing op het bouwen, herbouwen, verbouwen of uitbreiden van constructies, of delen ervan, die publiek toegankelijk zijn en waarvoor een stedenbouwkundige vergunning vereist is of een meldingsplicht geldt."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cbd373351fd8d13f27949709","quote":"Artikel 2. ( 01/04/2017 - ... )"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Artikel 3. ( 21/09/2011 - ... )"}],"actor":{"text":"The permitting authority, acting on a reasoned request of the permit applicant.","evidenceIds":["e2"]},"action":{"text":"May grant deviations from the obligations of the regulation, and may seek the accessibility advice of a body recognised by the Flemish Government before deciding.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The applicant has made a reasoned request for the deviation.","evidenceIds":["e2"]},{"text":"Local circumstances or specific technical requirements call for another construction method, or special new techniques guarantee equivalent accessibility.","evidenceIds":["e2"]},{"text":"Scope: the regulation applies to building, rebuilding, renovating or extending publicly accessible constructions or parts of them that need an urban-planning permit or are subject to notification (art. 2, § 1; exclusions of art. 2, § 2 in lk-9ad63b64). For buildings with a total publicly accessible area below 150 m² the regulation does not apply, but (except for the buildings of arts. 4 and 5) the access provisions listed in art. 3, which include art. 33, do apply to the access to those buildings.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Where advice is sought: it is given within 30 days from the day after receipt of the request; once that period is exceeded the advice requirement may be disregarded.","evidenceIds":["e3"]},{"text":"The regulation entered into force on 1 March 2010; applications for an urban-planning permit filed before 1 March 2010 are exempt from it (art. 38).","evidenceIds":["e6"]}],"limitations":["Successor of lk-3710ff81 for art. 33 only (context passages p-52894233…, p-fb69e360…, p-3a3f6534…, p-80f9a4d1…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Art. 33 is a discretionary power of the permitting authority, not a right of the applicant: whether a deviation is granted, and on what terms, is decided in the permit. Arts. 6, 9 and 18 refer to deviations 'met toepassing van artikelen 33 en 34, § 1' in specific cases (a consumption space over several levels, an access that cannot be made compliant, lift exemptions for industry and craft buildings and small tourist accommodation); art. 6 is in lk-8a8d40fb, the others were not researched here. The separate advice duty of the applicant under art. 34 (government constructions and buildings of 7,500 m² or more) is lk-11ca0087.","The regulation still refers to the urban-planning permit and the notification duty; these have to be read with the current Flemish environmental-permit framework, which was not read for this record. Whether a body has been recognised that could give the optional advice (art. 39) was not verified.","For a contractor this matters only as a reason why a permit may lawfully depart from the standard accessibility figures; the permit and its conditions prevail. Flie must not record a deviation as granted unless the company enters it from the permit.","LR5 improvement 2026-12-16: new successor of lk-3710ff81, split after the blind reviews run-lr5-opus-w22-b78f-a and -b (ATOMICITY): the authority's deviation power (art. 33) is separated from the applicant's advice duty (art. 34), with the article's own 30-day advice term, the scope articles 2 and 3 (art. 33 also applies to the access of buildings below 150 m²) and the art. 38 transitional exemption.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3710ff81-b1da-4390-bc61-df9ef3a6e737","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 33 deviation power of the permitting authority."},{"type":"DEPENDS_ON","target":"lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f","evidenceIds":["e4"],"note":"Applies only within the scope of the regulation set by art. 2 (lk-9ad63b64)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e7","e8","e1","e6"],"note":"Start of the archived Codex version of art. 2, which gives the scope: the latest start among the quoted articles. Art. 33, which holds the exception, stands in its version from 31 March 2011 and art. 3 in its version from 21 September 2011. The regulation entered into force on 1 March 2010 (art. 38). The exception itself therefore very probably applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f

- inputSha256: `bbc77cfbe01d478cb57eccd7fb2f53e76f732e4ebdf88fad9621517e79dc7d9c`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-da6db485e37da0a5fae38768 (context), flemish-accessibility-decree-2009/p-cbd373351fd8d13f27949709 (cited), flemish-accessibility-decree-2009/p-fb69e360f1cb58c8f68f65ec (cited), flemish-accessibility-decree-2009/p-6dc293202e1f5e21f8f553d0 (cited), flemish-accessibility-decree-2009/p-3a3f6534a82398851bd1e4ce (cited), flemish-accessibility-decree-2009/p-33e366962c0bd5812b3a10fa (context), flemish-accessibility-decree-2009/p-82fa4e06d601d5d004ae96de (cited), flemish-accessibility-decree-2009/p-dd2b2a01e9c6829db9a980cc (context), flemish-accessibility-decree-2009/p-4003d8a71cf9c55aaa752a69 (context), flemish-accessibility-decree-2009/p-ff68d69b0d4402effab9eab1 (cited), flemish-accessibility-decree-2009/p-4acfc68a42718bb063bed191 (context), flemish-accessibility-decree-2009/p-551ae266cc159814a4e1040d (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-architect-exemption-decree-2003-05-23/p-4759d5c5de3c9c595d81c420 (context), flemish-architect-exemption-decree-2003-05-23/p-8dde0d7dcf9d689ff15a5b86 (cited), flemish-architect-exemption-decree-2003-05-23/p-b9187d9a8f45d342ee9151c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f","kind":"reference","title":"Flemish accessibility regulation (decree of 5 June 2009), art. 2 (version from 1 April 2017) and art. 11: the regulation applies to building, rebuilding, renovating or extending publicly accessible constructions or parts of them that need an urban-planning permit or are subject to notification, except technical acts listed in art. 3, 2° to 14° of the decree of 23 May 2003 on works exempt from an architect, permit works limited to parts for which it sets no norms, and (without prejudice to art. 35) works advised by the regional heritage officer for protected heritage; where an application is in scope, the permit imposes compliance with the norms of chapter III. Art. 2 is not the whole scope: art. 3 (version from 21 September 2011) excludes acts on buildings with a total publicly accessible area below 150 m² except for the listed access provisions and limits the parts covered according to the 400 m² threshold, arts. 4 and 5 set their own rules for the buildings they list, and art. 38 exempts permit applications filed before 1 March 2010","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cbd373351fd8d13f27949709","quote":"Artikel 2. ( 01/04/2017 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-fb69e360f1cb58c8f68f65ec","quote":"§ 1. Dit besluit is van toepassing op het bouwen, herbouwen, verbouwen of uitbreiden van constructies, of delen ervan, die publiek toegankelijk zijn en waarvoor een stedenbouwkundige vergunning vereist is of een meldingsplicht geldt."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6dc293202e1f5e21f8f553d0","quote":"1. technische handelingen zoals opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect;\n2. vergunningsplichtige handelingen die beperkt blijven tot onderdelen van een constructie waarvoor in dit besluit geen normen worden opgelegd;"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-6dc293202e1f5e21f8f553d0","quote":"3. onverminderd de toepassing van artikel 35, vergunningsplichtige handelingen die worden geadviseerd door de gewestelijke erfgoedambtenaar van het agentschap van het beleidsdomein Omgeving dat belast is met het uitvoeren van het beleid inzake onroerend erfgoed op grond van een decretale of reglementaire adviesverplichting voor aanvragen met betrekking tot voorlopig of definitief beschermde monumenten of archeologische sites of voor aanvragen met betrekking tot percelen die gelegen zijn in voorlopig of definitief beschermde stads- en dorpsgezichten,cultuurhistorisch landschappen of voor aanvragen met betrekking tot het varend erfgoed."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-82fa4e06d601d5d004ae96de","quote":"Indien een aanvraag valt onder het toepassingsgebied van deze stedenbouwkundige verordening, dan wordt in de stedenbouwkundige vergunning opgelegd dat de normbepalingen van hoofdstuk III dienen te worden nageleefd."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-ff68d69b0d4402effab9eab1","quote":"Of met andere woorden, enkel de werken die het voorwerp zijn van de vergunningsaanvraag moeten aan de normbepalingen voldoen en niet de werken die reeds in het verleden vergund werden."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-ff68d69b0d4402effab9eab1","quote":"Voorbeeld : Hoewel een stedenbouwkundige vergunning vereist is voor werken aan de ramen van een gebouw waarbij het uitzicht van de gevel gewijzigd wordt, valt een dergelijke verbouwing niet onder het toepassingsgebied van dit besluit aangezien het geen bepalingen bevat m.b.t. ramen."},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies."},{"id":"e9","sourceId":"flemish-accessibility-decree-2009","passageId":"p-3a3f6534a82398851bd1e4ce","quote":"Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing."},{"id":"e10","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."},{"id":"e11","sourceId":"flemish-architect-exemption-decree-2003-05-23","passageId":"p-8dde0d7dcf9d689ff15a5b86","versionId":"1139629","versionStart":"2009-09-01","quote":"De medewerking van een architect is niet verplicht voor de hiernavolgende handelingen, in casu de opgesomde technische werken met hun aanhorigheden, voor zover het geen gebouwen betreft:"}],"actor":{"text":"Permit applicants and builders of works on publicly accessible constructions.","evidenceIds":["e2"]},"action":{"text":"The regulation applies to permit- or notification-bound building, rebuilding, renovating or extending of publicly accessible constructions or parts of them; the permit then imposes compliance with the chapter III norms.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"The construction or part is publicly accessible and the works need an urban-planning permit or are subject to notification.","evidenceIds":["e2"]},{"text":"Only the parts that are newly built, rebuilt, renovated or extended are covered (art. 3: above 400 m² total publicly accessible area all such publicly accessible parts; at 400 m² or less the ground-floor parts, and upper-floor parts unless a room on another floor or outdoor infrastructure with the same function complies; full rule in lk-8a8d40fb). The 2009 explanatory report (interpretation only, not the regulation) adds that works permitted in the past need not meet the norms.","evidenceIds":["e8","e6"]}],"exceptions":[{"text":"Technical acts listed in art. 3, 2° to 14° of the decree of 23 May 2003 (works exempt from an architect): in the archived Codex text (art. 3, version from 1 September 2009) technical works with their appurtenances insofar as they are not buildings, such as bridges and tunnels, transport infrastructure, energy installations and pipelines, masts and antennas, water, coastal, sewerage and waste works, other technical installations and their demolition; 1° (paving, roads, parking and squares) is not in the exclusion.","evidenceIds":["e3","e11"]},{"text":"Permit works limited to parts of a construction for which the regulation sets no norms; the explanatory report gives facade-changing window works as an example.","evidenceIds":["e3","e7"]},{"text":"Works advised by the regional heritage officer under a decree-based or regulatory duty to advise on applications concerning provisionally or definitively protected monuments or archaeological sites, plots in protected town or village views or cultural-historical landscapes, or maritime heritage, without prejudice to art. 35 (heritage balancing).","evidenceIds":["e4"]},{"text":"Acts on buildings with a total publicly accessible area below 150 m² (art. 3): the regulation does not apply, except that (other than for the buildings of arts. 4 and 5) arts. 10, § 1, 12 to 14, 16, 18, 19, 22 to 25 and 33 apply to the access to those buildings; that access duty does not bind renovation works where the norms could only be met by works structurally disproportionate to the renovation requested.","evidenceIds":["e9"]}],"timing":[{"text":"The regulation entered into force on 1 March 2010; applications for an urban-planning permit filed before 1 March 2010 are exempt from it (art. 38).","evidenceIds":["e10"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-6dc29320…, p-82fa4e06…) and rq-76326adb9a58a2e102b57bb7e05e13f8 (p-ff68d69b…, explanatory report); context passages p-cbd37335… and p-fb69e360… (art. 2 header and § 1, not assigned to this batch). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The explanatory report ('Verslag aan de Vlaamse Regering') explains the original 2009 text; it is not the regulation and some of its figures differ from the amended articles. It is cited only for interpretation.","The decree of 23 May 2003 on works exempt from an architect is archived as flemish-architect-exemption-decree-2003-05-23 (Codex open data); its art. 3 was read in the version from 1 September 2009, with no end date in the archive. A text search of the archived amending decree of 10 July 2026 on permit-free acts and architect exemptions (flemish-permit-free-acts-architect-amendment-decree-2026-07-10) found no reference to the decree of 23 May 2003; other later amendments were not checked.","Arts. 3 to 10 further delimit scope; art. 3 (area thresholds) and art. 6 are recorded in full in lk-8a8d40fb, and arts. 4 and 5 (rules for the building types they list, such as accommodation and multi-dwelling buildings) were not researched for this record. A negative case such as renovating a shop of 120 m² publicly accessible area is outside the regulation except for the access provisions listed in art. 3.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-16 (blind reviews run-lr5-opus-w22-b78f-a and -b): the title and claims no longer read art. 2, § 2 as the complete list of exclusions; the art. 3 exclusion below 150 m² (with the access provisions that still apply and the proportionality limit), the parts covered under the 400 m² rule, arts. 4 and 5 and the art. 38 transitional exemption are added from the binding text; the explanatory-report statement is no longer a separate condition but supports the binding art. 3 rule as interpretation; the 2003 architect-exemption decree is cited from its archived art. 3.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e1","e10"],"note":"Start of the archived Codex version of art. 2, the latest start among the quoted articles (art. 3 from 21 September 2011, art. 11 from 1 March 2010, art. 3 of the decree of 23 May 2003 from 1 September 2009). The regulation entered into force on 1 March 2010 (art. 38); an earlier wording of art. 2 applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-237e0aea-dd0a-4a86-af47-f9514ba536e4

- inputSha256: `38c196233d39dacee6d7b3a6deb945a131756cfffa13932fe6d57e6be6064e30`
- dependencyDigests: `{"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b": "c96772fca606ed8817b9bd7bcda5326177bcea343bca3e02bb08ca5333f1d0a6"}`
- passages: flemish-dabm-decree-1995/p-2aeab44d362956af6b767e0a (context), flemish-dabm-decree-1995/p-723e563840c82edfcbc68c3e (cited), flemish-dabm-decree-1995/p-56aa42b25869311391ff474b (context), flemish-dabm-decree-1995/p-499ac9397219a75b8466f424 (cited), flemish-dabm-decree-1995/p-b9009d272fb4fd9b48083387 (cited), flemish-dabm-decree-1995/p-673d574fc6a45ed59149b7e0 (context), flemish-dabm-amendment-decree-2026-07-10/p-ed5d33457c8a4da5b98b54c7 (context), flemish-dabm-amendment-decree-2026-07-10/p-4b8541450932728292c2c06f (cited), flemish-dabm-amendment-decree-2026-07-10/p-1617ea96699932cd15cd39db (context), flemish-dabm-amendment-decree-2026-07-10/p-b03b1fd714e1b5e4a69bbc08 (context), flemish-dabm-amendment-decree-2026-07-10/p-2eb49c51635a1563937dfca9 (cited), flemish-dabm-amendment-decree-2026-07-10/p-2073aaaddb336c361efe1d0b (context), flemish-dabm-amendment-decree-2026-07-10/p-7cbcb75faf86b2fb50ec5da6 (context), flemish-dabm-amendment-decree-2026-07-10/p-2b622b2ab110673c3513fff6 (cited), flemish-dabm-amendment-decree-2026-07-10/p-8fa11bc8dae3ce2778ed97b2 (context), flemish-dabm-decree-1995/p-6a702f06902d2b58e7f37fa6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-237e0aea-dd0a-4a86-af47-f9514ba536e4","kind":"obligation","title":"DABM art. 3.2.4 (version from 3 November 2026): the operator does what is needed so that the environmental coordinator can perform the task properly; the former express duty to provide auxiliary staff, premises, equipment and resources as far as required was repealed by the decree of 10 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-723e563840c82edfcbc68c3e","versionStart":"2026-11-03","quote":"De exploitant doet het nodige opdat de milieucoördinator zijn taak naar behoren kan vervullen."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-b9009d272fb4fd9b48083387","versionStart":"2026-11-03","quote":"§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan."},{"id":"e3","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-4b8541450932728292c2c06f","quote":"Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027."},{"id":"e4","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2eb49c51635a1563937dfca9","quote":"Inwerkingtreding : 3 november 2026"},{"id":"e5","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2b622b2ab110673c3513fff6","quote":"de woorden \"is gehouden het nodige te doen\" worden vervangen door de woorden \"doet het nodige\";"},{"id":"e6","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2b622b2ab110673c3513fff6","quote":"de zin \"Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.\" wordt opgeheven."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-723e563840c82edfcbc68c3e","versionStart":"2026-11-03","quote":"ART. 3.2.4. (vanaf 2026-11-03)"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-499ac9397219a75b8466f424","versionStart":"2026-11-03","quote":"ART. 3.2.1. (vanaf 2026-11-03)"}],"actor":{"text":"The operator that has (or must have) an environmental coordinator.","evidenceIds":["e1","e2"]},"action":{"text":"Does what is needed so that the environmental coordinator can perform the task properly.","evidenceIds":["e1"]},"conditions":[{"text":"An environmental coordinator is appointed (art. 3.2.1).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Version from 3 November 2026: art. 8 of the decree of 10 July 2026 replaced 'is gehouden het nodige te doen' by 'doet het nodige' and repealed the sentence obliging the operator to provide auxiliary staff, premises, equipment and resources as far as required; that decree enters into force on a date set by the Government and at the latest on 1 January 2027 (Justel: 3 November 2026).","evidenceIds":["e7","e3","e4","e5","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The amending decree of 10 July 2026 (Belgian Official Gazette 13 August 2026) is archived as Justel copy flemish-dabm-amendment-decree-2026-07-10: under its art. 23 it enters into force on a date set by the Flemish Government and at the latest on 1 January 2027; the Justel header gives entry into force on 3 November 2026 and notes an implementing Government decree of 1 October 2026 (published 20 November 2026), which matches the Codex heading. The Justel header is editorial metadata; the Government decree setting the date was not read.","Before 3 November 2026 the article (inserted 1995) also contained the express sentence on auxiliary staff, premises, equipment and resources; the full earlier wording is not archived and is known here only from the amending provision. The current text does not list the means; what is 'needed' is not specified in the DABM.","The appointment duty is recorded in lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b; the protection against disadvantage in lk-2416242c-e4aa-4986-bc77-60236e74cf18.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the operator's support duty of art. 3.2.4 and dates its 2026 rewording with the archived amending decree (arts. 8 and 23). Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be","evidenceIds":["e1"],"note":"Atomic successor: the support duty of art. 3.2.4, which the original stated as part of its action."},{"type":"DEPENDS_ON","target":"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b","evidenceIds":["e1","e2"],"note":"The support duty presupposes an appointed coordinator under art. 3.2.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8","e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 3.2.4, Art. 3.2.1. The Justel copy of the amending decree of 10 July 2026 gives the same day as its entry into force. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2416242c-e4aa-4986-bc77-60236e74cf18

- inputSha256: `86c3dddcd10c1071b7a89680afd956dfd7969c20da8c9848580fffe25b082b0e`
- dependencyDigests: `{"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b": "c96772fca606ed8817b9bd7bcda5326177bcea343bca3e02bb08ca5333f1d0a6"}`
- passages: flemish-dabm-decree-1995/p-723e563840c82edfcbc68c3e (context), flemish-dabm-decree-1995/p-56aa42b25869311391ff474b (cited), flemish-dabm-decree-1995/p-5660294d95f21fc58fe34cb4 (context), flemish-dabm-decree-1995/p-8396367cbb4965c960513e53 (context), flemish-dabm-decree-1995/p-7f75a1dcf9d75403cb114c4e (cited), flemish-dabm-decree-1995/p-41c7498fd8f9f15c46b534e6 (context), flemish-dabm-amendment-decree-2026-07-10/p-ed5d33457c8a4da5b98b54c7 (context), flemish-dabm-amendment-decree-2026-07-10/p-4b8541450932728292c2c06f (cited), flemish-dabm-amendment-decree-2026-07-10/p-1617ea96699932cd15cd39db (context), flemish-dabm-amendment-decree-2026-07-10/p-b03b1fd714e1b5e4a69bbc08 (context), flemish-dabm-amendment-decree-2026-07-10/p-2eb49c51635a1563937dfca9 (cited), flemish-dabm-amendment-decree-2026-07-10/p-2073aaaddb336c361efe1d0b (context), flemish-dabm-amendment-decree-2026-07-10/p-2b622b2ab110673c3513fff6 (context), flemish-dabm-amendment-decree-2026-07-10/p-8fa11bc8dae3ce2778ed97b2 (cited), flemish-dabm-amendment-decree-2026-07-10/p-1d8f21de685001205e680053 (context), flemish-dabm-decree-1995/p-6a702f06902d2b58e7f37fa6 (context), flemish-dabm-decree-1995/p-499ac9397219a75b8466f424 (cited), flemish-dabm-decree-1995/p-b9009d272fb4fd9b48083387 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2416242c-e4aa-4986-bc77-60236e74cf18","kind":"prohibition","title":"DABM art. 3.2.5 (version from 3 November 2026): the environmental coordinator may suffer no disadvantage because of the task performed as coordinator; since the decree of 10 July 2026 the protection is no longer limited to a coordinator who is an employee of the operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-56aa42b25869311391ff474b","versionStart":"2026-11-03","quote":"De milieucoördinator mag geen nadeel ondervinden omwille van de taak die hij als milieucoördinator vervult."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-7f75a1dcf9d75403cb114c4e","versionStart":"2026-11-03","quote":"§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon."},{"id":"e3","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-4b8541450932728292c2c06f","quote":"Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027."},{"id":"e4","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2eb49c51635a1563937dfca9","quote":"Inwerkingtreding : 3 november 2026"},{"id":"e5","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-8fa11bc8dae3ce2778ed97b2","quote":"in het eerste lid wordt de zinsnede \"die een werknemer is van de exploitant,\" opgeheven;"},{"id":"e6","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-8fa11bc8dae3ce2778ed97b2","quote":"het tweede lid wordt opgeheven."},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-56aa42b25869311391ff474b","versionStart":"2026-11-03","quote":"ART. 3.2.5. (vanaf 2026-11-03)"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-499ac9397219a75b8466f424","versionStart":"2026-11-03","quote":"ART. 3.2.1. (vanaf 2026-11-03)"}],"actor":{"text":"The text is impersonal ('mag geen nadeel ondervinden'); it names no addressee and protects the environmental coordinator, whether an employee of the operator or an external person.","evidenceIds":["e1","e2"]},"action":{"text":"No disadvantage may be caused to the environmental coordinator because of the task performed as coordinator.","evidenceIds":["e1"]},"timing":[{"text":"Version from 3 November 2026: art. 9 of the decree of 10 July 2026 deleted the words 'die een werknemer is van de exploitant,' from the first paragraph and repealed the second paragraph; that decree enters into force on a date set by the Government and at the latest on 1 January 2027 (Justel: 3 November 2026). Before that date the protection covered only a coordinator who was an employee of the operator.","evidenceIds":["e7","e3","e4","e5","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The amending decree of 10 July 2026 (Belgian Official Gazette 13 August 2026) is archived as Justel copy flemish-dabm-amendment-decree-2026-07-10: under its art. 23 it enters into force on a date set by the Flemish Government and at the latest on 1 January 2027; the Justel header gives entry into force on 3 November 2026 and notes an implementing Government decree of 1 October 2026 (published 20 November 2026), which matches the Codex heading. The Justel header is editorial metadata; the Government decree setting the date was not read.","The content of the repealed second paragraph is not archived and stays unknown. The DABM text does not say what counts as a disadvantage or which remedy applies; employment-law protection of an employee coordinator was not researched.","The appointment duty is recorded in lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b; the operator's support duty in lk-237e0aea-dd0a-4a86-af47-f9514ba536e4.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the protection of the coordinator of art. 3.2.5, now stated without limiting it to the operator, and dates the 2026 widening to external coordinators with the archived amending decree (arts. 9 and 23). Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be","evidenceIds":["e1"],"note":"Atomic successor: the protection of art. 3.2.5, which the original stated as the operator's duty not to disadvantage the coordinator."},{"type":"DEPENDS_ON","target":"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b","evidenceIds":["e1","e2"],"note":"The protection concerns a coordinator appointed under art. 3.2.1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8","e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 3.2.5, Art. 3.2.1. The Justel copy of the amending decree of 10 July 2026 gives the same day as its entry into force. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2787c4a1-8685-4f65-8790-c384e9dded92

- inputSha256: `18b23f85595949b9a16300cdd1bb89f1e286c147e4a0fea5e3656caeb0ec88b3`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-93ad8555336ac0ef889b6e32 (context), flemish-dabm-decree-1995/p-204f9c963b228cb7009ace00 (cited), flemish-dabm-decree-1995/p-2937b15b29773974deedcfc4 (context), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (cited), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-5f817d48803f735081ed02fe (context), flemish-dabm-decree-1995/p-700550a09a3e6982f338896b (cited), flemish-dabm-decree-1995/p-acf7b4fc243fe828eb0d9b4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2787c4a1-8685-4f65-8790-c384e9dded92","kind":"prohibition","title":"DABM art. 16.6.3quinquies (version from 12 July 2018): whoever, intentionally or through lack of foresight or care and in breach of the environmental rules, performs acts by which a tree-covered area as referred to in art. 3 §§ 1 and 2 of the Forest Decree of 13 June 1990 wholly or partly disappears and the land is given another purpose or use is punishable by one month to five years' imprisonment and/or EUR 100 to 500,000 (intentional) or one month to three years and/or EUR 100 to 350,000 (negligent); when prosecuted administratively, an alternative administrative fine of EUR 50 to 2,000,000 applies (art. 16.6.5, from 1 April 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-204f9c963b228cb7009ace00","versionStart":"2018-07-12","quote":"ART. 16.6.3quinquies (vanaf 2018-07-12)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-204f9c963b228cb7009ace00","versionStart":"2018-07-12","quote":"Wie opzettelijk, in strijd met de milieuvoorschriften, handelingen stelt waardoor een met bomen begroeide oppervlakte als vermeld in artikel 3, § 1 en § 2, van het Bosdecreet van 13 juni 1990, geheel of gedeeltelijk verdwijnt en er aan de grond een andere bestemming of gebruik wordt gegeven, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met één van die straffen."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-204f9c963b228cb7009ace00","versionStart":"2018-07-12","quote":"Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften, handelingen stelt waardoor een met bomen begroeide oppervlakte als vermeld in artikel 3, § 1 en § 2, van het Bosdecreet van 13 juni 1990, geheel of gedeeltelijk verdwijnt en er aan de grond een andere bestemming of gebruik wordt gegeven, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"ART. 16.6.5. (vanaf 2026-04-01)"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-700550a09a3e6982f338896b","quote":"AFDELING I MISDRIJVEN"}],"actor":{"text":"Anyone (natural or legal person) who performs the acts, for example clearing a site.","evidenceIds":["e2","e3"]},"action":{"text":"Must not, in breach of the environmental rules, perform acts by which a tree-covered area within art. 3 §§ 1 and 2 of the Forest Decree wholly or partly disappears and the land is given another purpose or use.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Both elements: the tree-covered area (Forest Decree art. 3 §§ 1 and 2) wholly or partly disappears, and the land is given another purpose or use; the acts are in breach of the environmental rules and intentional or through lack of foresight or care.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 16.6.3quinquies applies in its version from 12 July 2018 (no later version in the archived copy); art. 16.6.5 in its version from 1 April 2026.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Intentional: one month to five years' imprisonment and a fine of EUR 100 to 500,000, or one of those penalties.","evidenceIds":["e2"]},{"text":"Lack of foresight or care: one month to three years' imprisonment and a fine of EUR 100 to 350,000, or one of those penalties.","evidenceIds":["e3"]},{"text":"When prosecuted administratively (Afdeling I 'Misdrijven', art. 16.6.5, from 1 April 2026): alternative administrative fine of EUR 50 to 2,000,000.","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The Forest Decree of 13 June 1990 is not archived here: whether an area counts as forest under its art. 3 and whether a felling or clearance is lawful (permit, compensation) stay unknown in this record.","The penalty ranges are those set by DABM title XVI itself, as the consolidated text states them; this record applies no Criminal Code conversion or surcharge, and none is stated in the archived DABM text. The choice between criminal and administrative prosecution and the procedure for the alternative administrative fine follow the Kaderdecreet Vlaamse Handhaving of 14 July 2023 (archived separately, not restated here). The general offence of art. 16.6.1 with arts. 16.6.5 and 16.6.6 is recorded in lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb; the Kaderdecreet default rule for alternative fines (lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947, lk-75196dff-6918-45a3-8d9f-dcc8cfd81037) was not compared with the specific range of art. 16.6.5. 'Milieuvoorschriften' are those enforced by title XVI (art. 16.1.1, see lk-c9f8fc3f-342b-4b7f-99c6-74b98aafd4ec).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the deforestation offence of art. 16.6.3quinquies with the art. 16.6.5 alternative administrative fine that the original omitted. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6","evidenceIds":["e2","e3"],"note":"Atomic successor: the deforestation offence of art. 16.6.3quinquies."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 16.6.5. Other quoted articles started earlier: art. 16.6.3quinquies (2018-07-12). This is the start of the alternative administrative fine. The offence and its criminal penalties already stood in the version from 12 July 2018 and so applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-804d6d04-3f89-47a6-abfe-30f900f8a162

- inputSha256: `9e3c23a8d21d449f84b2b9c499210147e218af7d418e3fd97489fbfa99e7f0c8`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-d059c3ee5c305f964402c1ff (context), flemish-dabm-decree-1995/p-93ad8555336ac0ef889b6e32 (cited), flemish-dabm-decree-1995/p-204f9c963b228cb7009ace00 (context), flemish-dabm-decree-1995/p-902f0ae6dbff0e427b1b9c47 (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (cited), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (context), flemish-dabm-decree-1995/p-5f817d48803f735081ed02fe (context), flemish-dabm-decree-1995/p-700550a09a3e6982f338896b (cited), flemish-dabm-decree-1995/p-acf7b4fc243fe828eb0d9b4c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-804d6d04-3f89-47a6-abfe-30f900f8a162","kind":"prohibition","title":"DABM art. 16.6.3quater, third and fourth paragraphs (version from 12 July 2018): whoever, intentionally or through lack of foresight or care, does not comply with the environmental rules of art. 25 § 3, 2° of the Nature Conservation Decree of 21 October 1997 is punishable by one month to five years' imprisonment and/or EUR 100 to 500,000 (intentional) or one month to three years and/or EUR 100 to 350,000 (negligent); when prosecuted administratively, an alternative administrative fine of EUR 50 to 2,000,000 applies (art. 16.6.5, from 1 April 2026)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-93ad8555336ac0ef889b6e32","versionStart":"2018-07-12","quote":"ART. 16.6.3quater (vanaf 2018-07-12)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-93ad8555336ac0ef889b6e32","versionStart":"2018-07-12","quote":"Wie opzettelijk de milieuvoorschriften van artikel 25, § 3, 2°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu niet naleeft, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met één van die straffen alleen."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-93ad8555336ac0ef889b6e32","versionStart":"2018-07-12","quote":"Wie door gebrek aan voorzorg of voorzichtigheid, de milieuvoorschriften van artikel 25, § 3, 2°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud niet naleeft, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met één van die straffen alleen."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"ART. 16.6.5. (vanaf 2026-04-01)"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-398a6f479c714e7d4c575513","versionStart":"2026-04-01","quote":"De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro."},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-700550a09a3e6982f338896b","quote":"AFDELING I MISDRIJVEN"}],"actor":{"text":"Anyone (natural or legal person) bound by art. 25 § 3, 2° of the Nature Conservation Decree.","evidenceIds":["e2","e3"]},"action":{"text":"Must comply with the environmental rules of art. 25 § 3, 2° of the Nature Conservation Decree; non-compliance is an offence.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Non-compliance is intentional or through lack of foresight or care.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 16.6.3quater applies in its version from 12 July 2018 (no later version in the archived copy); art. 16.6.5 in its version from 1 April 2026.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Intentional: one month to five years' imprisonment and a fine of EUR 100 to 500,000, or one of those penalties alone.","evidenceIds":["e2"]},{"text":"Lack of foresight or care: one month to three years' imprisonment and a fine of EUR 100 to 350,000, or one of those penalties alone.","evidenceIds":["e3"]},{"text":"When prosecuted administratively (Afdeling I 'Misdrijven', art. 16.6.5, from 1 April 2026): alternative administrative fine of EUR 50 to 2,000,000.","evidenceIds":["e4","e5","e6"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The Nature Conservation Decree of 21 October 1997 is not archived here; the content of its art. 25 § 3, 2° (the conduct penalised) is unknown in this record and must be read before relying on it.","The habitat-damage offence of the first and second paragraphs of the same article is recorded in lk-8fc31a2b-0ba8-4166-9eee-ce0d9dda0b7d.","The penalty ranges are those set by DABM title XVI itself, as the consolidated text states them; this record applies no Criminal Code conversion or surcharge, and none is stated in the archived DABM text. The choice between criminal and administrative prosecution and the procedure for the alternative administrative fine follow the Kaderdecreet Vlaamse Handhaving of 14 July 2023 (archived separately, not restated here). The general offence of art. 16.6.1 with arts. 16.6.5 and 16.6.6 is recorded in lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb; the Kaderdecreet default rule for alternative fines (lk-c4d3f2fb-6464-4c41-9dc6-cdd8c2ac6947, lk-75196dff-6918-45a3-8d9f-dcc8cfd81037) was not compared with the specific range of art. 16.6.5. 'Milieuvoorschriften' are those enforced by title XVI (art. 16.1.1, see lk-c9f8fc3f-342b-4b7f-99c6-74b98aafd4ec).","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the separate offence of art. 16.6.3quater, third and fourth paragraphs (non-compliance with art. 25 § 3, 2° of the Nature Conservation Decree), which the original read but left out. Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-74e7d3a0-6aef-4e8f-baf3-ff2ad00f11f6","evidenceIds":["e2","e3"],"note":"Atomic successor: the art. 25 § 3, 2° offence of art. 16.6.3quater, third and fourth paragraphs, which the original mentioned only in its limitations."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e4"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted articles, that of Art. 16.6.5. Other quoted articles started earlier: art. 16.6.3quater (2018-07-12). This is the start of the alternative administrative fine. The offence and its criminal penalties already stood in the version from 12 July 2018 and so applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (context by lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 24
Maatregelen voor het monitoren van de illegale handel
1.
Op basis van de regelmatige monitoring van de handel in gefluoreerde broeikasgassen en de beoordeling van de potentiële risico’s van illegale handel in verband met de verplaatsing van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, is de Commissie bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om:
a)
deze verordening aan te vullen middels precisering van de criteria waarmee de bevoegde autoriteiten van de lidstaten rekening moeten houden wanneer zij overeenkomstig artikel 29 controles uitvoeren om vast te stellen of ondernemingen hun verplichtingen uit hoofde van deze verordening nakomen;
b)
deze verordening aan te vullen middels precisering van de vereisten die moeten worden gecontroleerd bij de controle, overeenkomstig artikel 23, op gefluoreerde broeikasgassen en op producten en apparatuur die dergelijk gassen bevatten of nodig hebben voor hun werking, die onder tijdelijke opslag of onder een douaneprocedure zoals een douane-entrepot of de vrije zone worden geplaatst, of die worden doorgevoerd door het douanegebied van de Unie;
c)
deze verordening te wijzigen middels de toevoeging van traceringsmethoden voor in de handel gebrachte gefluoreerde broeikasgassen met het oog op de monitoring, overeenkomstig artikel 22, op de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die dergelijke gassen bevatten of nodig hebben voor hun werking, en die onder tijdelijke opslag of onder een douaneprocedure zijn geplaatst.
2.
Bij de vaststelling van een gedelegeerde handeling uit hoofde van lid 1 houdt de Commissie rekening met de milieuvoordelen en sociaaleconomische effecten van de uit hoofde van de punten a), b) en c) van dat lid vast te stellen methode.
```

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (cited by lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a)

```text
Artikel 25
Handel met staten of regionale organisaties voor economische integratie die geen partij zijn bij het protocol
1.
De in- en uitvoer van fluorkoolwaterstoffen en van producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking, uit en naar een staat of regionale organisatie voor economische integratie die niet heeft ingestemd om te worden gebonden door de bepalingen van het protocol inzake die gassen, is met ingang van 1 januari 2028 verboden.
2.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen met regels voor het in het vrije verkeer brengen en het uitvoeren van producten en apparatuur die worden ingevoerd uit of uitgevoerd naar een staat of regionale organisatie voor economische integratie in de zin van lid 1, en die werden geproduceerd met gebruikmaking van fluorkoolwaterstoffen maar geen gassen bevatten die met zekerheid als fluorkoolwaterstoffen kunnen worden geïdentificeerd, alsook met regels voor de identificatie van dergelijke producten en apparatuur. Bij de vaststelling van die gedelegeerde handelingen houdt de Commissie rekening met de relevante besluiten van de partijen bij het protocol en, wat de regels voor de identificatie van dergelijke producten en apparatuur betreft, met periodieke technische aanwijzingen aan de partijen bij het protocol.
3.
In afwijking van lid 1 kan de Commissie door middel van uitvoeringshandelingen toestemming verlenen voor handel in fluorkoolwaterstoffen en in producten en apparatuur die fluorkoolwaterstoffen bevatten of nodig hebben voor hun werking of die met een of meer van dergelijke gassen zijn vervaardigd, met een staat of regionale organisatie voor economische integratie in de zin van lid 1, voor zover in een vergadering van de partijen bij het protocol op grond van artikel 4, lid 8, van het protocol is vastgesteld dat die staat of regionale organisatie voor economische integratie volledig aan het protocol voldoet en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens heeft verstrekt. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
4.
Onder voorbehoud van een door de partijen bij het protocol genomen besluit zoals bedoeld in lid 2, geldt lid 1 voor niet onder het protocol vallende gebieden op dezelfde wijze als dergelijke besluiten gelden voor staten of regionale organisaties voor economische integratie in de zin van lid 1.
5.
Indien de autoriteiten van een niet onder het protocol vallend gebied volledig aan het protocol hebben voldaan en daaromtrent de in artikel 7 van het protocol gespecificeerde gegevens hebben verstrekt, kan de Commissie door middel van uitvoeringshandelingen besluiten dat sommige of alle bepalingen van lid 1 van dit artikel niet voor dat gebied van toepassing zijn. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
HOOFDSTUK VI
Rapportage en verzameling van emissiegegevens
```

### eu-f-gas-regulation-2024-573 p-007e898595e952ff18898ec2 (context by lk-e9a1d3c7-e4b7-4a2d-9f31-c1b8d7a2000a)

```text
Artikel 26
Rapportage door de ondernemingen
1.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert iedere producent, importeur en exporteur die tijdens het voorgaande kalenderjaar fluorkoolwaterstoffen of hoeveelheden van meer dan een metrische ton of 100 ton CO2-equivalent van andere gefluoreerde broeikasgassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar. Dit lid is ook van toepassing op alle ondernemingen die een quotum ontvangen op grond van artikel 21, lid 1.
Uiterlijk op 31 maart 2024 en vervolgens elk jaar brengt elke producent of importeur aan wie quota op grond van artikel 17, lid 4, zijn toegewezen of aan wie quota op grond van artikel 21, lid 1, zijn overgedragen, maar die in het voorgaande kalenderjaar geen fluorkoolwaterstoffen in de handel heeft gebracht, verslag uit aan de Commissie door indiening van een “nulrapport”.
2.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar fluorkoolwaterstoffen of hoeveelheden van andere gefluoreerde broeikasgassen van meer dan een metrische ton of 100 ton CO2-equivalent heeft vernietigd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
3.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 1 000 ton CO2-equivalent of meer van de in bijlage I vermelde gefluoreerde broeikasgassen als grondstof heeft gebruikt, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
4.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 10 ton CO2-equivalent of meer fluorkoolwaterstoffen of 100 ton CO2-equivalent of meer gefluoreerde broeikasgassen in producten of apparatuur in de handel heeft gebracht, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
5.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die hoeveelheden fluorkoolwaterstoffen zoals bedoeld in artikel 16, lid 2, heeft ontvangen, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke producent of importeur die fluorkoolwaterstoffen in de handel heeft gebracht voor de productie van doseerinhalatoren voor de toediening van farmaceutische ingrediënten, aan de Commissie de in bijlage IX beschreven gegevens. De fabrikanten van dergelijke doseerinhalatoren rapporteren aan de Commissie de in bijlage IX beschreven gegevens betreffende de ontvangen fluorkoolwaterstoffen.
6.
Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die hoeveelheden van meer dan een metrische ton of 100 ton CO2-equivalent van andere gefluoreerde broeikasgassen heeft geregenereerd, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar.
7.
Uiterlijk op 30 april 2025 en vervolgens elk jaar dient elke importeur van apparatuur die de in artikel 19 bedoelde voorgevulde apparatuur met ten minste 1 000 ton CO2-equivalent aan fluorkoolwaterstoffen in de handel heeft gebracht, en waarbij die fluorkoolwaterstoffen niet vóór het vullen van de apparatuur in de handel zijn gebracht, bij de Commissie een op grond van artikel 19, lid 3, opgesteld verificatieverslag in.
8.
Elke onderneming die uit hoofde van lid 1 rapporteert over het in de handel brengen tijdens het voorgaande kalenderjaar van 1 000 ton of meer CO2-equivalent aan fluorkoolwaterstoffen, ziet er bovendien op toe dat uiterlijk op 30 april 2025 en vervolgens elk jaar de waarheidsgetrouwheid van zijn rapportage door een onafhankelijke auditor met een redelijke mate van zekerheid wordt bevestigd. De auditor is geregistreerd in het F-gasportaal en is geaccrediteerd:
```

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (cited by lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008, lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008)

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

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (cited by lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008, lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008)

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

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (context by lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008)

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

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (context by lk-e9b302f1-a16b-46c8-8d3f-7c9e24b10008, lk-fd347b10-a8d1-42b7-9c3e-ace8f13b0008)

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

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-4c80839fd87006e9be3cee09 (context by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (cited by lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (context by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (context by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-f71d2c8a-c7b1-48d3-9a2e-b7c1d9a30005, lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a, lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### eu-f-gas-regulation-2024-573 p-d7c1328bc6c06cbbe632c931 (cited by lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a)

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

### eu-f-gas-regulation-2024-573 p-4ca3b8d70386e4cece29d0cb (cited by lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a)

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

### eu-f-gas-regulation-2024-573 p-7cd27c8d5630b49354d15a64 (context by lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a)

```text
De Commissie kan door middel van uitvoeringshandelingen vereisten vaststellen voor de controles op lekken die overeenkomstig lid 1 voor elk type apparatuur zoals bedoeld in de leden 2 en 3 moeten worden uitgevoerd, en de apparatuuronderdelen identificeren die het meest waarschijnlijk zullen lekken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-390bfea214050a4fa659cf79 (context by lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a)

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

### eu-f-gas-regulation-2024-573 p-6975987d39b50a9d12797e28 (cited by lk-f811e9b0-e25a-4b13-8c40-8df9b31c000a)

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

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-2071a4eeb35607c0ab541495 (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-d69e94f822684243af53b00b (cited by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (cited by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-379dcb4c6dcc4cfd904b424d (cited by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (cited by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

### eu-regulation-2017-1151 p-bd691e957b30648241956734 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Brandstofcel
28.5.2029
AT
n.v.t.
n.v.t.
M1, N1 SVM (2)
Brandstofcel
30.6.2030
AT
n.v.t.
n.v.t.
M2, N2 SVM (3)
Brandstofcel
30.6.2031
AZ
n.v.t.
n.v.t.
M1- en N1-voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
30.6.2030
```

### eu-regulation-2017-1151 p-996a23a89e00c37f411096f2 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
AZ
n.v.t.
n.v.t.
M2- en N2-voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
30.6.2031
(1)
Deze beperking is niet van toepassing indien voor een voertuig typegoedkeuring is verleend in overeenstemming met de voorschriften van Verordening (EG) nr. 715/2007 en de uitvoeringsbepalingen daarvan vóór 1 september 2017 in geval van voertuigen uit de categorieën M en N1, klasse I, of vóór 1 september 2018 in geval van voertuigen uit categorie N1, klassen II en III, en categorie N2, overeenkomstig de laatste alinea van artikel 15, lid 4.
▼M6
(2)
Voertuigen van de categorieën M1 en N1 die worden gebouwd door kleine fabrikanten zoals gedefinieerd in artikel 3, punt 48, van Verordening (EU) 2024/1257 of door zeer kleine fabrikanten zoals gedefinieerd in artikel 3, punt 49, van Verordening (EU) 2024/1257.
(3)
Voertuigen van de categorieën M2 en N2 die worden gebouwd door kleine fabrikanten zoals gedefinieerd in artikel 3, punt 48, van Verordening (EU) 2024/1257 of door zeer kleine fabrikanten zoals gedefinieerd in artikel 3, punt 49, van Verordening (EU) 2024/1257.
Verklaring:
OBD-norm „Euro 6-1” = alle OBD-voorschriften van Euro 6 maar met voorlopige OBD-grenswaarden zoals bepaald in punt 2.3.4 van bijlage XI en gedeeltelijk versoepelde IUPR;
OBD-norm „Euro 6-2” = alle OBD-voorschriften van Euro 6 maar met definitieve OBD-grenswaarden zoals bepaald in punt 2.3.3 van bijlage XI;
emissienorm „Euro 6b” = Euro 6-emissievoorschriften, inclusief herziene meetprocedure voor deeltjes, deeltjesaantalnormen (voorlopige waarden voor PI directie inspuiting);
emissienorm „Euro 6c” = RDE-NOx-tests uitsluitend voor monitoringdoeleinden (geen toepassing van niet te overschrijden emissiegrenswaarden), anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE);
emissienorm „Euro 6c-EVAP” = RDE-NOx-tests uitsluitend voor monitoringdoeleinden (geen toepassing van niet te overschrijden emissiegrenswaarden), anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), herziene testprocedure voor verdampingsemissies;
emissienorm „Euro 6d-TEMP” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE);
```

### eu-regulation-2017-1151 p-9d81a102e5e0534b926929ea (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
▼M3
emissienorm „Euro 6d-TEMP-ISP” = RDE-tests met tijdelijke conformiteitsfactoren, alle Euro 6-emissievoorschriften (met inbegrip van PN RDE) en nieuwe ISC-procedure;
emissienorm „Euro 6d-TEMP-EVAP-ISC” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), 48H-testprocedure voor verdampingsemissies en nieuwe ISC-procedure;
▼M2
emissienorm „Euro 6d-TEMP-EVAP” = RDE-NOx-tests met tijdelijke conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften (met inbegrip van PN RDE), herziene testprocedure voor verdampingsemissies;
emissienorm „Euro 6d” = RDE-tests met definitieve conformiteitsfactoren, anders alle Euro 6-uitlaatemissievoorschriften, herziene testprocedure voor verdampingsemissies;
▼M3
emissienorm „Euro 6d-ISC” = RDE-NOx-tests met definitieve conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften, 48H-testprocedure voor verdampingsemissies en nieuwe ISC-procedure;
emissienorm „Euro 6d-ISC-FCM” = RDE-NOx-tests met definitieve conformiteitsfactoren, alle Euro 6-uitlaatemissievoorschriften, 48H-testprocedure voor verdampingsemissies, voorzieningen voor monitoring van het brandstofverbruik en/of het elektrische-energieverbruik en nieuwe ISC-procedure;
▼M5
„Euro 6e” = zoals hierboven + RDE-naleving met inachtname van bijgewerkte PEMS-marges, OBFCM voor N2-voertuigen;
„Euro 6e-bis” = zoals hierboven + verhoogde uitgebreide omgevingsomstandigheden voor RDE-naleving + AES-markering + gebruiksfactor op basis van dneb (zie punt 3.2 van bijlage XXI);
„Euro 6e-bis-FCM” Euro 6e-bis-FCMzoals hierboven + gebruiksfactor op basis van dnec (zie punt 3.2. van bijlage XXI).(1)(1) In het geval dat de waarde van dnec verandert na de herziening van 2024 zal een andere letter worden toegewezen aan de voertuigentypen die worden goedgekeurd met de herziene dnec.
zoals hierboven + gebruiksfactor op basis van dnec (zie punt 3.2. van bijlage XXI).(1)
(1) In het geval dat de waarde van dnec verandert na de herziening van 2024 zal een andere letter worden toegewezen aan de voertuigentypen die worden goedgekeurd met de herziene dnec.
▼M2
▼M5
2.
VOORBEELDEN VAN TYPEGOEDKEURINGSNUMMERS
2.1. Onderstaand nummer is een voorbeeld van een typegoedkeuring van een lichte personenauto die voldoet aan Euro 6, met betrekking tot emissienorm „Euro 6d” en OBD-norm „Euro 6-2”, overeenkomstig tabel 1 aangeduid door de letters AJ. De goedkeuring is verleend krachtens de Verordening (EG) nr. 715/2007 (de basisverordening) en Verordening (EU) 2017/1151, die tot uitvoering daarvan strekt. Het is de 17e goedkeuring van deze soort die door Luxemburg wordt afgegeven, aangeduid met de code e13, zonder uitbreidingen. Het vierde en het vijfde onderdeel van het certificaatnummer zijn dus respectievelijk 0017 en 00.
```

### eu-regulation-2017-1151 p-0f270d7a385fcfce0eed7259 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Koperstripcorrosie (3 uur bij 50 °C)
classificatie
klasse 1
EN ISO 2160
Zuurgraad (als azijnzuur CH3COOH)
massa %
0,005
ASTM D 1613
EN 15491
mg/l
40
Koolstof-waterstofverhouding
rapport
Koolstof-zuurstofverhouding
rapport
(1)
De in de specificaties vermelde waarden zijn "reële waarden". De grenswaarden zijn vastgesteld aan de hand van ISO 4259, "Petroleum products - Determination and application of precision data in relation to methods of test", terwijl voor het vastleggen van een minimumwaarde rekening is gehouden met een minimumverschil van 2R boven nul. Bij het vaststellen van een maximum- en minimumwaarde was het gebruikte minimumverschil 4R (R = reproduceerbaarheid). Ondanks deze maatregel, die om technische redenen noodzakelijk is, moet de brandstoffabrikant streven naar een nulwaarde als de voorgestelde maximumwaarde 2R bedraagt, en naar de gemiddelde waarde als maximum- en minimumgrenswaarden worden vermeld. Indien moet worden nagegaan of een brandstof al dan niet aan de specificatievoorschriften voldoet, moet ISO 4259 worden toegepast.
(2)
Bij geschillen moeten de in EN ISO 4259 beschreven procedures voor het oplossen van geschillen en voor de interpretatie van de resultaten op basis van de precisie van de testmethode worden toegepast.
(3)
```

### eu-regulation-2017-1151 p-6192dfe80d87899647d750d8 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
Bij nationale geschillen over het zwavelgehalte moet een beroep worden gedaan op hetzij EN ISO 20846, hetzij EN ISO 20884 overeenkomstig de verwijzing in de nationale bijlage bij EN 228.
(4)
Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren.
(5)
Ethanol die aan de specificatie van EN 15376 voldoet, is de enige zuurstofhoudende verbinding die opzettelijk aan deze referentiebrandstof moet worden toegevoegd.
(6)
Het gehalte aan loodvrije benzine mag worden bepaald als 100 min de som van het percentage water en alcoholen.
(7)
Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd.
BIJLAGE X
Gereserveerd
▼M5
BIJLAGE XI
Boorddiagnosesystemen (obd-systemen) voor motorvoertuigen
1. INLEIDING
1.1. In deze bijlage worden de functionele aspecten van boorddiagnosesystemen (OBD-systemen) ter beheersing van de emissies van motorvoertuigen beschreven.
2. ALGEMENE EISEN
Voor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.
3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN
3.1. De administratieve bepalingen voor gebreken van OBD-systemen zoals vermeld in artikel 6, lid 2, zijn die van punt 4 van bijlage C5 bij VN-Reglement nr. 154, met de volgende uitzonderingen:
```

### eu-regulation-2017-1151 p-acc1197a59fabf9ac5d9600a (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154.
3.3. Punt 4.6, tweede alinea, van bijlage C5 bij VN-Reglement nr. 154 wordt als volgt gelezen:
„De typegoedkeuringsinstantie deelt haar beslissing mee om een verzoek in verband met een gebrek te accepteren overeenkomstig artikel 6, lid 2.”.
4. TECHNISCHE VEREISTEN
Voor deze bijlage gelden de definities, voorschriften en tests voor OBD-systemen in de punten 3.10, 4, 5.10, 6.8 en bijlage C5 bij VN-Reglement nr. 154. De prestatievoorschriften tijdens het gebruik zijn gespecificeerd in aanhangsel 1.
Aanhangsel 1
PRESTATIES TIJDENS HET GEBRUIK
1.1. Algemene voorschriften
De technische voorschriften en specificaties zijn die van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83, met de in de punten 1.1.1 tot en met 1.1.6 beschreven uitzonderingen en extra voorschriften.
1.1.1. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.5, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
Voor nieuwe typegoedkeuringen en nieuwe voertuigen geldt tot drie jaar na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 genoemde data een IUPR van ten minste 0,1 voor de in punt 3.3.4.7 van bijlage 11 bij VN/ECE-Reglement nr. 83 voorgeschreven bewakingsfunctie.
1.1.2. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.7, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
De fabrikant toont tegenover de goedkeuringsinstantie en, op verzoek, tegenover de Commissie aan dat alle bewakingsfuncties die overeenkomstig bijlage 11, aanhangsel 1, punt 7.6, bij VN/ECE-Reglement nr. 83 door het OBD-systeem moeten worden gemeld, aan deze statistische voorwaarden voldoen, zulks uiterlijk 18 maanden nadat het eerste voertuigtype met IUPR binnen een OBD-familie in de handel is gebracht en vervolgens om de 18 maanden. Daartoe moet voor OBD-families met meer dan 1 000 registraties in de Unie, die tijdens de bemonsteringsperiode worden bemonsterd, de in bijlage II beschreven procedure worden toegepast, onverminderd bijlage 11, aanhangsel 1, punt 7.1.9, bij VN/ECE-Reglement nr. 83.
Behalve de voorschriften van bijlage II en ongeacht het resultaat van de in punt 2 van bijlage II beschreven controle, past de instantie die de goedkeuring heeft verleend, de in aanhangsel 1 van bijlage II beschreven controle van de conformiteit tijdens het gebruik voor IUPR toe in een passend aantal willekeurig bepaalde gevallen. „In een passend aantal willekeurig bepaalde gevallen” wil zeggen dat deze maatregel een afschrikkingseffect heeft op niet-naleving van de voorschriften van punt 3 van deze bijlage of op het verstrekken van gemanipuleerde, valse of niet-representatieve gegevens voor de controle. Als geen bijzondere omstandigheden gelden en geen bijzondere omstandigheden door de typegoedkeuringsinstanties kunnen worden aangetoond, wordt de aselecte toepassing van de controle van de conformiteit tijdens het gebruik op 5 % van de OBD-families waarvoor typegoedkeuring is verleend, toereikend geacht voor de naleving van dit voorschrift. Daartoe kunnen de typegoedkeuringsinstanties regelingen treffen met de fabrikant om dubbele tests van een bepaalde OBD-familie te beperken, zolang deze regelingen geen afbreuk doen aan het afschrikkingseffect van de controle van de conformiteit tijdens het gebruik door de typegoedkeuringsinstantie zelf op niet-naleving van de voorschriften van punt 3 van deze bijlage. Gegevens die in het kader van monitoringtestprogramma’s door de lidstaten zijn verzameld, mogen voor de controles van de conformiteit tijdens het gebruik worden aangewend. Op verzoek verstrekken de typegoedkeuringsinstanties de Commissie en andere typegoedkeuringsinstanties gegevens over de uitgevoerde controles en aselecte controles van de conformiteit tijdens het gebruik, inclusief over de toegepaste methoden om te bepalen in welke gevallen de aselecte controle van de conformiteit tijdens het gebruik wordt uitgevoerd.
1.1.3. Niet-naleving van de voorschriften van bijlage 11, aanhangsel 1, punt 7.1.6, bij VN/ECE-Reglement nr. 83, vastgesteld door in punt 1.1.2 van dit aanhangsel of in bijlage 11, aanhangsel 1, punt 7.1.9, van VN/ECE-Reglement nr. 83 beschreven tests, wordt beschouwd als inbreuk waarvoor de in artikel 13 van Verordening (EG) nr. 715/2007 vermelde sancties worden opgelegd. Dit belet niet dat dergelijke sancties ook kunnen worden getroffen bij andere inbreuken op andere bepalingen van Verordening (EG) nr. 715/2007 of van deze verordening, waarin niet uitdrukkelijk naar artikel 13 van Verordening (EG) nr. 715/2007 wordt verwezen.
1.1.4. Bijlage 11, aanhangsel 1, punt 7.6.1, bij VN/ECE-Reglement nr. 83 wordt vervangen door:
„7.6.1.
Het OBD-systeem maakt overeenkomstig de in punt 6.5.3.2, onder a), van bijlage C5 bij VN-Reglement nr. 154 melding van het aantal ontstekingscycli en de algemene noemer, alsook van de afzonderlijke tellers en noemers voor de volgende bewakingsfuncties, als die overeenkomstig deze bijlage op het voertuig aanwezig moeten zijn:
a)
katalysatoren (afzonderlijke melding voor elke cilinderrij);
```

### eu-regulation-2017-1151 p-ffb731bdea3d0162a2aa3dc6 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec, lk-8e5c4d2a-b671-4af0-9c12-134aa490e101, lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
02017R1151 — NL — 13.08.2026 — 005.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2017/1151 VAN DE COMMISSIE
van 1 juni 2017
tot aanvulling van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van Richtlijn 2007/46/EG van het Europees Parlement en de Raad, Verordening (EG) nr. 692/2008 van de Commissie en Verordening (EU) nr. 1230/2012 van de Commissie en tot intrekking van Verordening (EG) nr. 692/2008 van de Commissie
(Voor de EER relevante tekst)
(PB L 175 van 7.7.2017, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2017/1154 VAN DE COMMISSIE van 7 juni 2017
L 175
708
7.7.2017
►M2
VERORDENING (EU) 2017/1347 VAN DE COMMISSIE van 13 juli 2017
```

### eu-regulation-2017-1151 p-4d016f486689a8bbd6c8f7e8 (cited by lk-727c97a5-36e0-40e1-921a-10185950f5ec, lk-8e5c4d2a-b671-4af0-9c12-134aa490e101, lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
L 192
1
24.7.2017
►M3
VERORDENING (EU) 2018/1832 VAN DE COMMISSIE van 5 november 2018
L 301
1
27.11.2018
M4
VERORDENING (EU) 2020/49 VAN DE COMMISSIE van 21 januari 2020
L 17
1
22.1.2020
►M5
VERORDENING (EU) 2023/443 VAN DE COMMISSIE van 8 februari 2023
L 66
1
2.3.2023
►M6
VERORDENING (EU) 2026/1791 VAN DE COMMISSIE van 23 juli 2026
```

### eu-regulation-2017-1151 p-ba025f0ff1b593b79910a2cd (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
L 1791
1
24.7.2026
Gerectificeerd bij:
C1
Rectificatie, PB L 256, 4.10.2017, blz. 11 (2017/1154)
C2
Rectificatie, PB L 056, 28.2.2018, blz. 66 (2017/1151)
C3
Rectificatie, PB L 195, 23.7.2019, blz. 47 (2018/1832)
►C4
Rectificatie, PB L 263, 16.10.2019, blz. 41 (2018/1832)
►C5
Rectificatie, PB L 90779, 8.10.2025, blz. 1 (Verordening (EU) 2023/443)
▼B
VERORDENING (EU) 2017/1151 VAN DE COMMISSIE
van 1 juni 2017
tot aanvulling van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van Richtlijn 2007/46/EG van het Europees Parlement en de Raad, Verordening (EG) nr. 692/2008 van de Commissie en Verordening (EU) nr. 1230/2012 van de Commissie en tot intrekking van Verordening (EG) nr. 692/2008 van de Commissie
(Voor de EER relevante tekst)
```

### eu-regulation-2017-1151 p-1474ec327ef1874fe7de8636 (context by lk-727c97a5-36e0-40e1-921a-10185950f5ec)

```text
b)
zuurstof-/uitlaatgassensoren, inclusief secundaire zuurstofsensoren (afzonderlijke melding voor elke sensor);
c)
verdampingssysteem;
d)
EGR-systeem;
e)
VVT-systeem;
f)
secundaire-luchtsysteem;
g)
deeltjesvanger/-filter:
h)
NOx-nabehandelingssysteem (bv. NOx-absorberende inrichting, NOx-systeem met reagens/katalysator);
i)
compressordrukregelsysteem.”
1.1.5. Punt 7.6.2 van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83 wordt als volgt gelezen:
„7.6.2.
Voor specifieke onderdelen of systemen met meervoudige bewakingsfuncties, waarvan overeenkomstig dit punt melding moet worden gemaakt (bv. de zuurstofsensor van cilinderrij 1 kan meerdere bewakingsfuncties hebben voor sensorrespons of andere sensorkenmerken), volgt het OBD-systeem afzonderlijk de tellers en noemers voor elke specifieke bewakingsfunctie, maar maakt het alleen melding van de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de laagste getalverhouding. Als twee of meer specifieke bewakingsfuncties een identieke verhouding hebben, worden voor het specifieke onderdeel de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de hoogste noemer gemeld.”.
1.1.6. Naast de voorschriften van punt 7.6.2 van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83 is het volgende van toepassing:
```

### eu-regulation-2017-1151 p-d3fd9f2432dbfcab35bf7eaf (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e101)

```text
7)
„originele vervangingsvoorziening voor verontreinigingsbeheersing” : een voorziening voor verontreinigingsbeheersing of een samenstel van dergelijke voorzieningen waarvan de verschillende typen in aanhangsel 4 van bijlage I zijn aangegeven, maar die door de houder van de typegoedkeuring van het voertuig als technische eenheid in de handel worden gebracht;
8)
„type voorziening voor verontreinigingsbeheersing” :
katalysatoren en deeltjesfilters die niet van elkaar verschillen op de volgende essentiële punten:
▼M5
a)
aantal en soort substraten, structuur en materiaal;
▼B
b)
type activiteit van elk substraat;
c)
volume, verhouding tussen het frontale gebied en de lengte van het substraat;
d)
hoeveelheid katalytisch materiaal;
e)
relatieve concentratie katalytisch materiaal;
f)
celdichtheid;
g)
```

### eu-regulation-2017-1151 p-32f1957a2b8bb5fb1b66459d (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e101)

```text
afmetingen en vorm;
h)
thermische beveiliging;
▼M5
i)
vereist reagens (indien van toepassing);
▼B
9)
„monofuelvoertuig” : voertuig dat ontworpen is om in de eerste plaats op één type brandstof rijden;
▼M5
10)
„monofuelvoertuig op gas” : monofuelvoertuig dat in de eerste plaats op lpg, aardgas/biomethaan of waterstof rijdt, maar dat ook een benzinetank mag hebben voor noodgevallen of alleen voor het starten van de motor, op voorwaarde dat de inhoud van deze tank niet meer dan 15 l bedraagt;
11)
„bifuelvoertuig” : voertuig met twee afzonderlijke brandstofopslagsystemen dat volgens het ontwerp meestal in de eerste plaats op slechts één brandstof tegelijkertijd rijdt;
▼M3
12)
„bifuelvoertuig op gas” : bifuelvoertuig met als twee brandstoffen benzine (benzinemodus) en hetzij lpg, hetzij aardgas/biomethaan, hetzij waterstof;
▼B
13)
„flexfuelvoertuig” : voertuig met één brandstofopslagsysteem dat op verschillende mengsels van twee of meer brandstoffen kan rijden;
```

### eu-regulation-2017-1151 p-f8d61ee6c98e226edc5dbc1d (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e101)

```text
14)
„flexfuelvoertuig op ethanol” : flexfuelvoertuig dat zowel op benzine als op een mengsel van benzine en ethanol met maximaal 85 % ethanol (E85) kan rijden;
15)
„flexfuelvoertuig op biodiesel” : flexfuelvoertuig dat zowel op minerale diesel als op een mengsel van minerale diesel en biodiesel kan rijden;
16)
„hybride elektrisch voertuig” (HEV) : een hybride voertuig waarbij een van de energieomzetters voor de aandrijving een elektrische machine is;
▼M5
17)
„in goede staat van onderhoud en gebruik” : betekent, in verband met een testvoertuig, dat het voertuig voldoet aan de criteria voor aanvaarding van een geselecteerd voertuig, zoals vastgesteld in aanhangsel 1 van bijlage II;
▼B
18)
„systeem voor emissiebeheersing” : in verband met het OBD-systeem, het elektronische motormanagement en alle emissiegerelateerde onderdelen van het uitlaat- en het verdampingssysteem die ingangssignalen leveren aan of uitgangssignalen ontvangen van het motormanagement;
19)
„storingsindicator” (MI) : optische of akoestische indicator die de bestuurder van het voertuig duidelijk op de hoogte brengt van een storing in een van de emissiegerelateerde onderdelen die op het OBD-systeem zijn aangesloten, of in het OBD-systeem zelf;
▼M5
20)
„storing” : een fout in een emissiegerelateerd onderdeel of systeem die ertoe kan leiden dat de emissies de drempelwaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 overschrijden of een situatie waarin het OBD-systeem niet aan de fundamentele bewakingsvoorschriften van bijlage C5 bij VN-Reglement nr. 154 kan voldoen;
▼B
21)
„secundaire lucht” : lucht die door middel van een pomp, aanzuigklep of ander systeem in het uitlaatsysteem wordt gebracht en die de oxidatie van koolwaterstoffen en CO in de uitlaatgasstroom moet bevorderen;
```

### eu-regulation-2017-1151 p-8f3061e41f0f1113c1244c60 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
„eigen ontwerpcentrum” : een faciliteit waar het volledige voertuig wordt ontworpen en ontwikkeld en die door de fabrikant wordt beheerd en gebruikt;
32 quater)
„zeer kleine fabrikant” : een kleine fabrikant in de zin van punt 32 die voor het jaar voorafgaand aan dat waarvoor typegoedkeuring wordt verleend, minder dan 1 000 voertuigen in de Unie heeft geregistreerd;
▼M2 —————
▼M3
33)
„puur-ICE-voertuig” : voertuig waarbij alle aandrijfenergieomzetters interne verbrandingsmotoren (internal combustion engines — ICE's) zijn;
▼B
34)
„puur elektrisch voertuig” (PEV) : een voertuig met een aandrijflijn die uitsluitend elektrische machines als aandrijfenergieomzetters en uitsluitend oplaadbare elektrische-energieopslagsystemen als aandrijfenergieopslagsystemen omvat;
35)
„brandstofcel” : een energieomzetter die chemische energie (input) omzet in elektrische energie (output) of omgekeerd;
36)
„brandstofcelvoertuig” (FCV) : een voertuig met een aandrijflijn die uitsluitend een of meer brandstofcellen en elektrische machines als aandrijfenergieomzetters omvat;
37)
„nettovermogen” : het vermogen dat op een testbank wordt vastgesteld aan het uiteinde van de krukas of het equivalent ervan bij het overeenkomstige motortoerental, met hulpapparatuur, getest overeenkomstig bijlage XX (Meting van het nettovermogen en het maximumvermogen gedurende 30 minuten van de elektrische aandrijflijn) en bepaald onder atmosferische referentieomstandigheden;
▼M3
38)
„nominaal motorvermogen” (Prated) : maximaal nettovermogen van de motor in kW, gemeten volgens de voorschriften van bijlage XX;
▼B
```

### eu-regulation-2017-1151 p-35843028f4aa60c138c1b6cc (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
39)
„maximumvermogen gedurende 30 minuten” : het maximale nettovermogen, vastgesteld overeenkomstig punt 5.3.2 van VN/ECE-Reglement nr. 85 ( 4 ), dat een elektrische aandrijving bij gelijkstroomspanning kan leveren;
40)
„koudstart” : in het kader van de bewaking van de verhouding van de prestaties tijdens het gebruik van OBD-bewakingsfuncties, een motorkoelmiddeltemperatuur (of gelijkwaardige temperatuur) bij het starten van de motor van 35 °C of minder en maximaal 7 °C hoger dan de omgevingstemperatuur, indien bekend;
41)
„emissies onder reële rijomstandigheden” (RDE) : de emissies van een voertuig onder normale gebruiksomstandigheden;
42)
„draagbaar emissiemeetsysteem” (PEMS) : draagbaar emissiemeetsysteem dat voldoet aan de voorschriften van aanhangsel 1 van bijlage IIIA;
43)
„primaire emissiestrategie” : een emissiestrategie die over het hele toerental- en belastingsbereik van het voertuig actief is, tenzij een aanvullende emissiestrategie is geactiveerd;
44)
„aanvullende emissiestrategie” : een emissiestrategie die naar aanleiding van een specifieke reeks omgevings- of bedrijfsomstandigheden actief wordt en een primaire emissiestrategie vervangt of wijzigt met een specifiek doeleinde, en die alleen operationeel blijft zolang deze omstandigheden zich voordoen;
▼M3
45)
„brandstoftanksysteem” : systeem voor de opslag van brandstof, bestaande uit de brandstoftank, de brandstofvuller, de tankdop en de brandstofpomp, wanneer die in of op de brandstoftank gemonteerd is;
46)
„permeabiliteitsfactor” (PF) : de factor die bepaald wordt op basis van de koolwaterstofverliezen gedurende een periode en die gebruikt wordt om de definitieve verdampingsemissies te bepalen;
47)
„eenlagige niet-metalen tank” : een brandstoftank gebouwd met één laag niet-metalen materiaal, met inbegrip van gefluoreerde/gesulfoneerde materialen;
48)
```

### eu-regulation-2017-1151 p-a2afba4c6f1d696adad24758 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
„meerlagige tank” : een brandstoftank gebouwd met ten minste twee verschillende lagen materialen, waarvan één een barrièremateriaal tegen koolwaterstoffen is;
▼M2
49)
„traagheidscategorie” : een categorie testmassa's van het voertuig die overeenkomt met een gelijkwaardige traagheid, zoals bepaald in tabel A4a/3 van bijlage 4a bij VN/ECE-Reglement nr. 83, wanneer de testmassa gelijk is aan de referentiemassa.
▼B
```

### eu-regulation-2017-1151 p-997adb85e13d74546648a82d (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
Artikel 19
Intrekking
Verordening (EG) nr. 692/2008 wordt ingetrokken met ingang van 1 januari 2022.
```

### eu-regulation-2017-1151 p-1f31d07c0babadbb3a58b5aa (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
Artikel 20
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
▼M5
LIJST VAN BIJLAGEN
BIJLAGE I
Bestuursrechtelijke bepalingen voor EG-typegoedkeuring
Aanhangsel 1
—
Aanhangsel 2
—
Aanhangsel 3
Model van het inlichtingenformulier
Aanhangsel 3a
Documentatiepakketten
Aanhangsel 3b
Methodologie voor de beoordeling van de aanvullende emissiestrategie
Aanhangsel 4
Model van het EG-typegoedkeuringscertificaat
```

### eu-regulation-2017-1151 p-73f522e134aab487028273d5 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e106)

```text
Aanhangsel 5
—
Aanhangsel 6
Nummeringssysteem EG-typegoedkeuringscertificaten
Aanhangsel 7
Certificaat van de fabrikant — Naleving van de prestatievoorschriften voor OBD-systemen tijdens het gebruik
Aanhangsel 8a
Testrapporten
Aanhangsel 8b
Testrapport van de wegbelasting
Aanhangsel 8c
Model voor testblad
Aanhangsel 8d
Testrapport van de verdampingsemissie
BIJLAGE II
Methode voor de conformiteit tijdens het gebruik
Aanhangsel 1
Criteria voor de voertuigselectie en de beslissing over het niet-slagen van voertuigen
Aanhangsel 2
ISC-testvoorschriften voor de test van type 4
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-2c9a8da914428ebd028bdea0 (cited by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
41040 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL ECONOMIE, FEDERALE OVERHEIDSDIENST ECONOMIE,
P.M.E., CLASSES MOYENNES ET ENERGIE K.M.O., MIDDENSTAND EN ENERGIE
[C − 2019/12009] [C − 2019/12009]
22 AVRIL 2019. — Arrêté royal établissant un règlement technique 22 APRIL 2019. — Koninklijk besluit houdende een technisch
pour la gestion du réseau de transport de l’électricité et l’accès à reglement voor het beheer van het transmissienet van elektriciteit
celui-ci en de toegang ertoe
Rapport au Roi Verslag aan de Koning
Sire, Sire,
L’article 11, § 1er, alinéa 1, de la loi du 29 avril 1999 relative à Artikel 11, § 1e, lid 1, van de wet van 29 april 1999 betreffende de
l’organisation du marché de l’électricité (M.B., 11/05/1999; ci-après organisatie van de elektriciteitsmarkt (Belgisch Staatsblad 11/05/1999 :
« loi du 29 avril 1999 »)) permet à Sa Majesté, par arrêté sur avis de la hierna : “wet van 29 april 1999”) laat Uwe Majesteit toe om bij een
Commission de Régulation de l’Electricité et du Gaz (ci-après, « la besluit vastgesteld na advies van de Commissie voor de Regulering van
commission ») et en concertation avec le gestionnaire du réseau, de Elektriciteit en het Gas (hierna ″commissie″) en in overleg met de
d’établir un règlement technique pour la gestion du réseau de transport netbeheerder, een technisch reglement op te stellen voor het beheer van
et l’accès à celui-ci. Le présent projet d’arrêté royal a pour objet de het transmissienet van elektriciteit en de toegang ertoe. Het voorge-
remplacer l’arrêté royal du 19 décembre 2002 établissant un règlement legde ontwerp van koninklijk besluit strekt ertoe het koninklijk besluit
technique pour la gestion du réseau de transport de l’électricité et van 19 december 2002 houdende een technisch reglement voor het
l’accès à celui-ci (M.B., 28/12/2002). beheer van het transmissienet van elektriciteit en de toegang ertoe, te
vervangen (Belgisch Staatsblad 28/12/2002).
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-025d97b7c81b79c2f45cffaa (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
I. Contexte légal européen du présent projet d’arrêté royal I. Europese wettelijke context van huidig ontwerp van koninklijk
besluit,
Le règlement (CE) n° 714/2009 du Parlement européen et du Conseil De verordening (EG) nr. 714/2009 van het Europees Parlement en de
du 13 juillet 2009 sur les conditions d’accès au réseau pour les échanges Raad van 13 juli 2009 betreffende de voorwaarden voor toegang tot het
transfrontaliers d’électricité (ci-après, le Règlement « 714/2009 ») net voor grensoverschrijdende handel in elektriciteit (hierna, de
prévoit l’élaboration de codes de réseau ainsi que d’orientations (ou Verordening “714/2009”) voorziet in de ontwikkeling van netcodes en
lignes directrices) qui, une fois adoptés par la Commission européenne richtsnoeren die, eens aangenomen door de Europese Commissie, door
via le processus de comitologie, prennent la forme de règlements middel van het comitologie-proces, de vorm aannemen van Europese
européens. Ces codes de réseau ont notamment vocation à établir un verordeningen. Deze netcodes zijn bedoeld om een geheel aan gehar-
ensemble de règles harmonisées pour les échanges transfrontaliers, afin moniseerde regels vast te leggen voor de grensoverschrijdende handel,
d’améliorer la concurrence sur le marché intérieur de l’électricité tout ter verbetering van de mededinging van de interne elektriciteitsmarkt
en renforçant la sécurité d’approvisionnement. Chaque code de réseau en ter versterking van de elektriciteitsvoorzieningszekerheid. Elke
fait partie intégrante de la dynamique d’achèvement du marché netcode vormt een integraal onderdeel van het streven naar de
intérieur de l’énergie et d’atteinte des objectifs énergétiques 20-20-20 de voltooiing van de interne energiemarkt en het bereiken van de 20-20-20
l’Union européenne, ainsi que les objectifs du cadre pour le climat et energiedoelstellingen van de Europese Unie, alsook de klimaat- en
l’énergie à l’horizon 2030 : energiedoelstellingen tegen 2030 :
• réduire les émissions de gaz à effet de serre de 40 % (par rapport • het terugdringen van de uitstoot van broeikasgassen met 40 % (in
aux niveaux de 1990); vergelijking met het niveau van 1990);
• porter à 27 % la part des énergies renouvelables dans la • de toename van het aandeel van hernieuwbare energie met 27 %
consommation d’énergie de l’UE; in het energieverbruik van de EU;
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-e6b811986a7ef9dae11fe591 (context by lk-46b66feb-d522-49a6-a769-318bda223943)

```text
Art. 277. Le gestionnaire de réseau de transport détermine de Art. 277. De transmissienetbeheerder bepaalt op objectieve, transpa-
manière objective, transparente et non discriminatoire les procédures rante en niet-discriminerende wijze de procedures met betrekking tot
relatives aux équipements de mesure visés à l’article 267, § 1er, que le de in artikel 267, § 1, bedoelde meetuitrustingen die de transmissienet-
gestionnaire de réseau de transport et l’utilisateur du réseau de beheerder en de transmissienetgebruiker in gebruik nemen en brengt
transport mettent en œuvre et notifie celles-ci sans délai à la commis- deze onverwijld aan de commissie ter kennis.
sion.
Livre 3. Accès aux équipements de mesure et données de mesure. Boek 3. Toegang tot de meetuitrustingen en de meetgegevens
er
Titre 1 . Accès aux équipements de mesure Titel 1. Toegang tot de meetuitrustingen en meetgegevens
et aux données de mesure.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-8c94112705bdc71aa4201e0b (cited by lk-46b66feb-d522-49a6-a769-318bda223943)

```text
Art. 278. Toute personne, y compris l’utilisateur du réseau de Art. 278. Elke persoon, met inbegrip van de transmissienetgebruiker,
transport, qui accède aux installations où se trouvent des équipements die de installaties waar zich de meetuitrustingen bevinden, betreedt, is
de mesure est responsable notamment du respect de la confidentialité onder meer verantwoordelijk voor de naleving van de vertrouwelijk-
des données de mesure auxquelles cet utilisateur du réseau de heid van de meetgegevens waartoe deze transmissienetgebruiker of
transport ou ces autres personnes peuvent avoir accès. deze andere personen toegang kunnen hebben.
L’accès aux équipements de mesure ne peut pas avoir pour De toegang tot de meetuitrustingen mag niet tot gevolg hebben dat
conséquence de perturber la sécurité du réseau, ni ne peut engendrer de veiligheid van het net wordt verstoord, noch dat schade aan
des dommages aux personnes ou aux biens. personen of goederen wordt toegebracht.
41154 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
Titre 2. Accès aux équipements de mesure Titel 2. Toegang tot de meetuitrustingen
par le gestionnaire du réseau de transport. door de transmissienetbeheerder
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-fa7f96e192437acc6e747460 (context by lk-46b66feb-d522-49a6-a769-318bda223943)

```text
Art. 279. L’utilisateur du réseau de transport garantit au gestionnaire Art. 279. De transmissienetgebruiker waarborgt dat de transmissie-
du réseau de transport l’accès conformément au titre 4 du livre 4 de la netbeheerder te allen tijde toegang overeenkomstig titel 4 van boek 4
partie 1re, à tout moment, aux équipements de mesure visés à van deel 1 heeft tot de in artikel 267, § 1, bedoelde meetuitrustingen die
l’article 267, § 1er, situés dans les installations de l’utilisateur du réseau zich in de installaties van de transmissienetgebruiker bevinden.
de transport.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-24d11b829ff845036fbe67d4 (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 264. Sauf disposition contraire dans la législation applicable, le Art. 264. Tenzij anders bepaald in de van toepassing zijnde wetge-
gestionnaire du réseau de transport donne, conformément à l’article 11, ving geeft de transmissienetbeheerder, overeenkomstig artikel 11,
alinéa 2, 3°, de la loi du 29 avril 1999, la priorité aux unités de tweede lid, 3°, van de wet van 29 april 1999, voorrang aan
production d’électricité qui utilisent des sources d’énergie renouvela- elektriciteitsproductie-eenheden die hernieuwbare energiebronnen
bles et aux unités de production combinée de chaleur et d’électricité, en gebruiken en aan warmtekrachtkoppelingseenheden, rekening hou-
tenant compte de la sécurité d’approvisionnement. dend met bevoorradingszekerheid.
Partie 7. Comptages et mesures. Deel 7. Meteropnames en metingen
Livre 1er. Equipements et données de mesure. Boek 1. Meetuitrustingen en meetgegevens
er
Titre 1 . Principes généraux. Titel 1. Algemene beginselen
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-0204be89548fac6c0a9527d4 (cited by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 265. Les équipements de mesure aux fins de la présente partie Art. 265. Voor de toepassing van dit deel zijn de meetuitrustingen de
sont les équipements sur lesquels le gestionnaire de réseau de transport uitrustingen waarop de transmissienetbeheerder een controle dient uit
doit exercer un contrôle en vue d’assurer l’exploitation du réseau de te oefenen om de exploitatie van het transmissienet, en de financiële
transport, les règlements financiers consécutifs à l’exercice de ses afwikkeling na uitvoering van zijn taken te verzekeren, alsook om zijn
missions, ainsi que pour répondre à ses obligations légales. wettelijke verplichtingen na te komen.
Les équipements de mesure et leurs composants doivent répondre De meetuitrustingen en hun onderdelen moeten voldoen aan de
aux exigences des normes belges et internationales applicables. vereisten van de toepasselijke Belgische en internationale normen.
Le contrat de raccordement et/ou le contrat de service auxiliaire Het aansluitingscontract en/of de overeenkomst voor ondersteu-
règle la manière dont le comptage est effectué. nende diensten regelen of regelt de manier waarop de meteropname
wordt uitgevoerd.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-c64628f1143318c09c5258ff (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 266. Les contrats conclus conformément au présent arrêté et/ou Art. 266. De overeenkomstig dit besluit en/of de toepasselijke
la législation applicable déterminent notamment les règles régissant les wetgeving gesloten overeenkomsten bepalen, onder meer, de regels
équipements de mesure telles que les critères techniques de conformité betreffende de meetuitrustingen, zoals de technische conformiteitscri-
et les règles relatives à la mise en œuvre et à l’utilisation des teria en de regels betreffende de ingebruikname en het gebruik van de
équipements de mesure, à la transmission et la mise à disposition des meetuitrustingen, het doorgeven en het ter beschikkingstellen van de
données de mesure, à l’accès aux installations et aux modalités de meetgegevens, de toegang tot de installaties en de betalingsmodalitei-
paiement. ten.
41152 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
Titre 2. Localisation. Titel 2. Lokalisatie.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-971758c8c3bc05089ccbd6b7 (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 379. Les équipements de mesure en service au moment de Art. 379. De meetuitrustingen die in dienst zijn op het moment van
l’entrée en vigueur du présent arrêté et qui ne sont pas conformes au de inwerkingtreding van dit besluit en die niet conform zijn aan dit
présent arrêté et aux dispositions contractuelles applicables, sont mis en besluit en aan de toepasselijke contractuele bepalingen, worden
conformité avec les dispositions du présent arrêté et les dispositions geconformeerd met de bepalingen van dit besluit en de toepasselijke
contractuelles applicables au plus tard dans les trois mois suivant la contractuele bepalingen uiterlijk binnen de drie maanden volgend op
notification du gestionnaire de réseau de transport à cet effe, lorsqu’il de melding van de transmissienetbeheerder te dien einde indien hij
démontre de manière dûment motivée que ces équipements peuvent omstandig aantoont dat deze uitrustingen schade kunnen toebrengen
porter préjudice à tout autre utilisateur du réseau de transport, à un aan iedere andere transmissienetgebruiker, aan een evenwichtsverant-
responsable d’équilibre, à un détenteur d’accès, au gestionnaire de woordelijke, aan een toegangshouder, aan de transmissienetbeheerder
réseau de transport ou à toute autre personne. of aan iedere andere persoon.
Livre 5. Dispositions finales. Boek 5. Slotbepalingen
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-6e58f63df91c0c84d6d34c3d (cited by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 380. Le présent arrêté entre en vigueur le 27 avril 2019. Art. 380. Dit besluit treedt in werking op 27 april 2019.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-10ae8ffa060078cfd31ac080 (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 381. Le ministre ayant l’Energie dans ses attributions est chargé Art. 381. De minister bevoegd voor Energie is belast met de
de l’exécution du présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 22 avril 2019. Gegeven te Brussel, 22 april 2019.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
La Ministre de l’Energie, de l’Environnement De Minister van Energie, Leefmilieu
et du Développement durable, en Duurzame Ontwikkeling,
M. C. MARGHEM M. C. MARGHEM
41174 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
01123245647898 924212412418814
4
9424 898 9241142111 242418814214922 294241924 291 2489424
21189242492842498194249 248142419842498 922164
14 829449284249819424 2942411 242111 24
241221494249814
 242441 142489
8141 2442118924249284249819647824 8142984 924
18248142419842498 9221488
264
!"#$%&'&()*'+,29)+-./,$)/(01+-./,$23.1/$+1,)&44&)+51$(51,+2*'*/$(566/$/7+,)&1)/$/7+,)&1)/$(5185'6*6/1)$9$4:&')+(4/$;<4
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-f2981992e5f4d5f0933377fa (cited by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
58° ″ utilisateur du/d’un CDS ″ : personne naturelle ou juridique qui 58° ″CDS-gebruiker″: natuurlijke persoon of rechtspersoon die elek-
injecte de l’électricité dans ou prélève de l’électricité du/d’un CDS ; triciteit injecteert op of afneemt van het/een CDS;
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41055
59° ″ utilisateur du réseau de transport ″ : un utilisateur de réseau, 59° ″transmissienetgebruiker″: een netgebruiker wiens
dont l’unité de production d’électricité, l’installation de consommation, elektriciteitsproductie-eenheid, verbruiksinstallatie, asynchroon opslag-
le parc non-synchrone de stockage, le réseau fermé industriel, le réseau park, gesloten industrieel net, gesloten distributienet, of HVDC-
fermé de distribution ou le système HVDC est raccordé au réseau de systeem, op het transmissienet is aangesloten;
transport ;
60° ″ zone de réglage ″ : la zone de contrôle au sens de l’article 2, 60° ″regelzone″: de controlezone in de zin van artikel 2, eerste alinea,
premier alinéa, 6., du règlement 543/2013 ; 6., van Verordening 543/2013 ;
61° ″ FCR ″ : les réserves de stabilisation de la fréquence au sens de 61° ″FCR″ : de frequentiebegrenzingsreserves in de zin van artikel 3,
l’article 3, deuxième alinéa, 6., de la ligne directrice européenne SOGL ; tweede alinea, 6., van Europese richtsnoeren SOGL;
62° ″ FRR ″ les réserves de restauration de la fréquence au sens de 62° ″FRR″ : de frequentieherstelreserves in de zin van artikel 3,
l’article 3, deuxième alinéa, 7., de la ligne directrice européenne SOGL ; tweede alinea, 7., van Europese richtsnoeren SOGL;
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-7b16480c7028b71a74a06a65 (cited by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
§ 2. Le présent arrêté ne s’applique pas : § 2. Dit besluit is niet van toepassing:
1° aux unités de production d’électricité qui ont été installées en vue 1° op elektriciteitsproductie-eenheden die geïnstalleerd zijn met het
de fournir une alimentation de secours, fonctionnent en parallèle avec oog op het leveren van een noodvoeding, minder dan vijf minuten per
le réseau de transport pendant moins de cinq minutes par mois civil civiele maand parallel functioneren met het net wanneer deze in een
alors que le réseau est à l’état normal et ne fournissent aucun service normale toestand verkeert en geen ondersteunende dienst leveren;
auxiliaire ;
2° aux installations de stockage qui servent uniquement à l’alimen- 2° op opslaginstallaties die enkel dienen voor de noodvoeding van de
tation de secours des utilisateurs du réseau de transport, à savoir celles transmissienetgebruiker, met name deze die geen enkele ondersteu-
qui ne fournissent aucun service auxiliaire et qui fonctionnent, en mode nende dienst leveren en, in ontladingsmodus, minder dan vijf minuten
de décharge, en parallèle avec le réseau de transport moins de 5 per civiele maand parallel functioneren met het transmissienet wanneer
minutes par mois civil alors que le réseau de transport est à l’état deze in een normale toestand verkeert;
normal ;
3° aux véhicules électriques. 3° op elektrische voertuigen.
Le fonctionnement en parallèle du réseau de transport de ces unités Het parallel functioneren met het transmissienet van deze
de production d’électricité et installations de stockage pendant des elektriciteitsproductie-eenheden en de opslaginstallaties tijdens de
opérations de maintenance ou des essais de mise en service n’est pas onderhoudswerkzaamheden of testen voor indienstname wordt niet
compté dans le calcul des cinq minutes. meegerekend in de berekening van de vijf minuten.
Livre 2. Principes de base. Boek 2. Basisbeginselen
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-21e88fdfba0705ed4a32e2ca (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 3. § 1er.Le gestionnaire de réseau de transport, en concertation Art. 3. § 1. De transmissienetbeheerder waakt, na gezamenlijk
avec les gestionnaires de réseaux publics de distribution et les overleg met de beheerders van publieke distributienetten en de
gestionnaires des CDS raccordés au réseau de transport, surveille la beheerders van CDS’s aangesloten op het transmissienet, over de
qualité et la fiabilité de l’approvisionnement à l’aide de moyens et de kwaliteit en de betrouwbaarheid van de bevoorrading met passende
mesures appropriés et conformément aux dispositions du présent middelen en maatregelen en overeenkomstig de bepalingen van dit
arrêté et/ou de la législation applicable. Ce système permet de besluit en/of de toepasselijke wetgeving. Dit systeem maakt het
déterminer au moins les indices de qualité suivants : mogelijk om ten minste volgende kwaliteitsaanduidingen te bepalen:
1° la fréquence des interruptions ; 1° de frequentie van de onderbrekingen;
2° la durée moyenne des interruptions ; 2° de gemiddelde duur van de onderbrekingen;
3° la durée annuelle des coupures. 3° de jaarlijkse duur van de onderbrekingen.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-ea07b277132ad3a8901b7fd1 (context by lk-46b66feb-d522-49a6-a769-318bda223943, lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
56° ″ travée de raccordement ″ : ensemble de composants d’une 56° ″aansluitingsveld″: het geheel van componenten van een aanslui-
installation de raccordement destiné à assurer essentiellement les tingsinstallatie die in het bijzonder volgende functies waarborgen:
fonctions de :
a) mise sous tension d’installations de l’utilisateur du réseau de a) het onder spanning brengen van de installaties van de transmis-
transport au départ du réseau de transport ; sienetgebruiker vanuit het transmissienet;
b) déclenchement et/ou enclenchement de ces installations ; b) het uitschakelen en/of inschakelen van deze installaties;
c) sectionnement physique de ces installations du réseau de transport c) het fysiek scheiden van deze installaties van het transmissienet;
;
57° ″utilisateur de réseau ″ : toute personne physique ou morale qui 57° ″netgebruiker″: elke natuurlijke of rechtspersoon die elektriciteit
injecte de l’électricité à ou prélève de l’électricité du réseau de injecteert op of afneemt van een transmissienet, een publiek distribu-
transport, d’un réseau public de distribution, selon le cas, en qualité de tienet, naargelang het geval als eigenaar van een elektriciteitsproductie-
propriétaire d’une installation de production d’électricité, d’une instal- installatie, van een verbruiksinstallatie, van een asynchroon opslag-
lation de consommation, d’un parc non-synchrone de stockage, d’un park, van een gesloten industrieel net, van een gesloten distributienet,
réseau fermé industriel, d’un réseau fermé de distribution ou d’un of van een HVDC-systeem, met dien verstande dat louter voor de
système HVDC, étant entendu qu’est considérée comme propriétaire, toepassing van dit besluit en de Europese netwerkcodes en richtsnoe-
pour les seuls besoins du présent arrêté et des codes de réseau et lignes ren als eigenaar wordt beschouwd: de persoon die beschikt over het
directrices européens, la personne qui dispose du droit de propriété ou, eigendomsrecht of, indien een derde met dewelke deze persoon een
si un tiers avec lequel cette personne est en relation contractuelle contractuele relatie heeft, over het eigendomsrecht beschikt, over het
dispose du droit de propriété, du droit d’utilisation de cette installation, gebruiksrecht op deze installatie, dit net of dit systeem;
de ce réseau ou de ce système ;
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-ee8f6d2fef3e86134122d951 (context by lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 272. Le gestionnaire de réseau de transport et l’utilisateur du Art. 272. De transmissienetbeheerder en de transmissienetgebruiker
réseau de transport déterminent le responsable de l’installation des bepalen de verantwoordelijke voor de installatie van de meetuitrustin-
équipements de mesure. gen.
Titre 6. Scellés. Titel 6. Verzegeling
er
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-a7bd68ab7714d7b3a915f15d (cited by lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 273. § 1 . Le gestionnaire de réseau de transport détermine les Art. 273. § 1. De transmissienetbeheerder bepaalt de in artikel 267, §
équipements de mesure visés à l’article 267, § 1er, qui doivent être 1, bedoelde meetuitrustingen die verzegeld moeten worden en voert de
scellés et procède ou fait procéder à la mise en place des scellés. plaatsing van de verzegeling uit of laat die uitvoeren.
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-df48f5eb87da8e75fb82cfe9 (cited by lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
§ 2. Les scellés visés au paragraphe 1er ne peuvent pas être rompus § 2. De verzegeling bedoeld in paragraaf 1 mag niet verbroken
sans le consentement écrit préalable du gestionnaire de réseau de worden zonder voorafgaandelijke schriftelijke toestemming van de
transport. transmissienetbeheerder.
Si les scellés venaient à être rompus sans son consentement, le Indien de verzegeling zonder de toestemming van de transmissie-
gestionnaire de réseau de transport se réserve le droit de rétablir les netbeheerder wordt verbroken, behoudt hij zich het recht voor de
scellés aux frais de l’utilisateur du réseau de transport et de remplacer verzegeling op kosten van de transmissienetgebruiker te laten herstel-
les données de comptage suspectes par les données qu’il jugera len en de verdachte gegevens door de door hem als gelijkwaardig
équivalentes conformément aux modalités décrites à l’article 306. beschouwde gegevens te vervangen, overeenkomstig de nadere regels
van artikel 306.
Titre 7. Enregistrement des équipements de mesure Titel 7. Registratie van de meetuitrustingen
dans le registre des équipements de mesure. in het register der meetuitrustingen
```

### federal-grid-code-royal-decree-2019-04-22-gazette p-5408469b8d888fd42e73b78b (context by lk-a3bc7754-f0c9-4b74-967b-60dcf1ee12ed)

```text
Art. 274. Sans préjudice du livre 3 de la partie 9, le gestionnaire de Art. 274. Onverminderd boek 3 van deel 9, schrijft de transmissie-
réseau de transport inscrit les équipements de mesure visés à l’arti- netbeheerder de in artikel 267 bedoelde meetuitrustingen en hun
cle 267, et leurs spécificités techniques dans le « registre des équipe- technische karakteristieken in het ″register der meetuitrustingen″ in,
ments de mesure » lorsque les équipements de mesure utilisés pour les wanneer de meetuitrustingen, gebruikt voor de metingen bedoeld in
mesures visées au présent livre sont conformes au présent arrêté et/ou dit boek, overeenkomstig dit besluit en/of de toepasselijke wetgeving
à la législation applicable. zijn.
Cette inscription atteste, jusqu’à preuve du contraire, de la confor- Deze inschrijving bevestigt, tot bewijs van het tegendeel, de confor-
mité des équipements de mesure au présent arrêté et/ou à la législation miteit van de meetuitrustingen met dit besluit en/of de toepasselijke
applicable au moment de l’inscription. wetgeving op het ogenblik van de inschrijving.
Le gestionnaire de réseau de transport retire du registre des De transmissienetbeheerder verwijdert uit het register der meetuit-
équipements de mesures les équipements de mesure qui ne sont plus rustingen de meetuitrustingen die niet meer in artikel 267 bedoeld zijn.
visés par l’article 267.
Livre 2. Critères techniques et procédures générales relatifs aux Boek 2. Technische criteria en algemene procedures
équipements de mesure. met betrekking tot de meetuitrustingen
Titre 1er. Critères techniques. Titel 1. Technische criteria
```

### flemish-accessibility-decree-2009 p-ed61e8530f5bd640a702a7b3 (context by lk-2c74577e-8554-41ef-8ab8-23a873f0923b)

```text
Afdeling VIII. Bepalingen met betrekking tot afwijkingen en advisering (... - ...)
```

### flemish-accessibility-decree-2009 p-528942333adef8319336b019 (cited by lk-2c74577e-8554-41ef-8ab8-23a873f0923b)

```text
Artikel 33. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 28.
Inhoud
De vergunningverlenende overheid kan, op gemotiveerd verzoek van de aanvrager, afwijkingen toestaan op de verplichtingen van dit besluit als de plaatselijke omstandigheden of specifieke eisen van technische aard een andere bouwwijze vereisen of als bijzondere nieuwe technieken een evenwaardige toegankelijkheid garanderen. Ze kan hierbij het advies inwinnen van een door de Vlaamse Regering erkende instantie over de toegankelijkheid van de handelingen. De adviezen worden uitgebracht binnen een termijn van 30 dagen, ingaand de dag na deze van ontvangst van de adviesvraag. Indien deze termijn wordt overschreden, kan aan de adviesvereiste voorbij worden gegaan.
```

### flemish-accessibility-decree-2009 p-dc6a97c320549ac3bd86f9b6 (context by lk-2c74577e-8554-41ef-8ab8-23a873f0923b)

```text
Artikel 34. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 29.
Inhoud
```

### flemish-accessibility-decree-2009 p-cbd373351fd8d13f27949709 (cited by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 2. ( 01/04/2017 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 04/12/2009 Besluit van de Vlaamse Regering houdende wijziging van de benaming van het agentschap Ruimtelijke Ordening en Onroerend Erfgoed in het agentschap Ruimte en Erfgoed 50.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 2.
Gewijzigd bij 10/06/2011 Besluit van de Vlaamse Regering houdende wijziging van diverse besluiten wat betreft de wijziging van de benaming van het Agentschap Ruimte en Erfgoed in het Agentschap Ruimtelijke Ordening en bijkomende taken voor het Vlaams Instituut voor het Onroerend Erfgoed 58.
Gewijzigd bij 16/05/2014 Besluit van de Vlaamse Regering betreffende de uitvoering van het Onroerenderfgoeddecreet van 12 juli 2013 (citeeropschrift: "het Onroerenderfgoedbesluit van 16 mei 2014") 13.1.47.
Gewijzigd bij 24/02/2017 Besluit van de Vlaamse Regering tot wijziging van diverse besluiten, wat betreft het beleidsdomein Omgeving 160.
Inhoud
```

### flemish-accessibility-decree-2009 p-fb69e360f1cb58c8f68f65ec (cited by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
§ 1. Dit besluit is van toepassing op het bouwen, herbouwen, verbouwen of uitbreiden van constructies, of delen ervan, die publiek toegankelijk zijn en waarvoor een stedenbouwkundige vergunning vereist is of een meldingsplicht geldt.
```

### flemish-accessibility-decree-2009 p-6dc293202e1f5e21f8f553d0 (cited by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
§ 2. Dit besluit is niet van toepassing op :
1. technische handelingen zoals opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect;
2. vergunningsplichtige handelingen die beperkt blijven tot onderdelen van een constructie waarvoor in dit besluit geen normen worden opgelegd;
3. onverminderd de toepassing van artikel 35, vergunningsplichtige handelingen die worden geadviseerd door de gewestelijke erfgoedambtenaar van het agentschap van het beleidsdomein Omgeving dat belast is met het uitvoeren van het beleid inzake onroerend erfgoed op grond van een decretale of reglementaire adviesverplichting voor aanvragen met betrekking tot voorlopig of definitief beschermde monumenten of archeologische sites of voor aanvragen met betrekking tot percelen die gelegen zijn in voorlopig of definitief beschermde stads- en dorpsgezichten,cultuurhistorisch landschappen of voor aanvragen met betrekking tot het varend erfgoed.
```

### flemish-accessibility-decree-2009 p-3a3f6534a82398851bd1e4ce (cited by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 3. ( 21/09/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 3.
Inhoud
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale publiek toegankelijke oppervlakte groter is dan 400m2, op alle nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies.
Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5 is dit besluit van toepassing bij handelingen waarbij de totale voor het publiek toegankelijke oppervlakte kleiner is dan of gelijk is aan 400m2, op :
1° de gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies;
2° de niet-gelijkvloerse nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden publiek toegankelijke delen van één of meerdere constructies, tenzij een vertrek op een andere verdieping of buiteninfrastructuur eenzelfde functie vervult en voldoet aan de bepalingen van dit besluit.
Dit besluit is niet van toepassing op handelingen aan gebouwen, waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150 m2. Met uitzondering van handelingen aan gebouwen, als vermeld in artikel 4 en 5, zijn de bepalingen van artikel 10, § 1, artikel 12 tot en met 14, artikelen 16, 18, 19, artikel 22 tot en met 25 en artikel 33 wel van toepassing op de toegang tot die gebouwen. Die verplichting geldt niet bij verbouwingswerken als de normen alleen gehaald kunnen worden door werkzaamheden die constructief niet in verhouding staan tot de gevraagde verbouwing.
```

### flemish-accessibility-decree-2009 p-551ae266cc159814a4e1040d (context by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 4. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 4.
Inhoud
```

### flemish-accessibility-decree-2009 p-138719c2af8462ff183336c1 (context by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 37/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 32.
Inhoud
De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-decree-2009 p-80f9a4d1c9a860251b31466c (cited by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 38. ( 01/03/2010 - ... )
Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010.
```

### flemish-accessibility-decree-2009 p-431c2981957dfc02b77c7e86 (context by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 39. ( 01/03/2010 - ... )
De Vlaamse minister bevoegd voor gelijke kansen bepaalt de voorwaarden en procedure van de erkenning van de instanties die adviezen kunnen uitbrengen conform artikel 34. Artikel 34 en artikel 36 treden in werking op de eerste dag van de derde maand nadat de instanties in kwestie erkend werden.
```

### flemish-accessibility-decree-2009 p-da6db485e37da0a5fae38768 (context by lk-2c74577e-8554-41ef-8ab8-23a873f0923b, lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
HOOFDSTUK II. Toepassingsgebied (... - ...)
```

### flemish-accessibility-decree-2009 p-33e366962c0bd5812b3a10fa (context by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Afdeling I. Algemene bepalingen (... - ...)
```

### flemish-accessibility-decree-2009 p-82fa4e06d601d5d004ae96de (cited by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 11. ( 01/03/2010 - ... )
Indien een aanvraag valt onder het toepassingsgebied van deze stedenbouwkundige verordening, dan wordt in de stedenbouwkundige vergunning opgelegd dat de normbepalingen van hoofdstuk III dienen te worden nageleefd.
```

### flemish-accessibility-decree-2009 p-dd2b2a01e9c6829db9a980cc (context by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 12. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 10.
Inhoud
```

### flemish-accessibility-decree-2009 p-4003d8a71cf9c55aaa752a69 (context by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
- gemeenschappelijke ruimtes in internaten, studentenhuizen of studentengemeenschapshuizen;
- strafinrichtingen;
- verblijfsaccommodatie, met inbegrip van kampeerterreinen, gegroepeerde chalets, kampeerverblijfparken en weekendverblijfparken;
- gemeenschappelijke ruimtes in meergezinswoningen;
- gemeenschappelijke ruimtes in sociale woningbouw;
- gebouwen met geldautomaten, elektronische zelfbedieningsautomaten of publieke telefoons.
Verder worden in artikel 1 een aantal specifieke gebouwen gedefinieerd, zoals « studentengemeenschapshuizen », « kamerwoningen », « gezondheidsinstellingen », « welzijnsinstellingen, ... De omschrijvingen zijn meestal ontleend aan andere regelgeving, zoals het zogenaamde « Kamerdecreet » of het Besluit van de Vlaamse Regering van 20 april 2007 betreffende de invoering van het energieprestatiecertificaat,...
Wat groepswoningbouw betreft dient erop gewezen dat volgens de rechtspraak van de Raad van State er drie cumulatieve criteria zijn om te kunnen besluiten dat een vergunningsaanvraag betrekking heeft op groepswoningbouw : 1) het moet gaan om het gelijktijdig oprichten van meerdere gebouwen, 2) het moet gaan om gebouwen bestemd voor bewoning en 3) die gebouwen moeten één samenhangend geheel vormen. In het arrest Nijs heeft de Raad van State het begrip immers gedefinieerd als volgt : « Overwegende dat onder 'groepswoningbouw' (... ) dient te worden verstaan het gelijktijdig oprichten van meerdere gebouwen voor bewoning die één samenhangend geheel vormen » (1).
Niet elke zgn. « collectieve bouwvergunning » voor woningen is dus te beschouwen als groepswoningbouw, het moet bovendien gaan om een samenhangend geheel.
De Raad van State heeft in het arrest Kluisbergen geoordeeld dat sprake was van groepswoningbouw, nu het ging om het gemeenschappelijk oprichten van woongelegenheden die een gemeenschappelijke werf hebben en met elkaar verbonden zijn (2). Die verbondenheid kan materieel zijn. Er kan ook sprake zijn van een stedenbouwkundig geheel (3). Een verkavelingsaanvraag met 16 loten, bestemd voor « eengezinswoningen, diensten en detailhandel », waarbij wordt bepaald dat voor de inplanting van de constructies een « vrije zijkavelstrook » van 3 meter in acht dient te worden genomen, kan in dat licht « bezwaarlijk » als groepswoningbouw worden beschouwd (4).
Tenslotte worden enkele termen, die courant gebruikt worden binnen de toegankelijkheidssector of binnen de bouwsector, verder omschreven, zoals « vrije en vlakke draairuimte », « tussenbordes »,...
```

### flemish-accessibility-decree-2009 p-ff68d69b0d4402effab9eab1 (cited by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f; excerpt; retrieve the complete passage with source.passages)

```text
[... 834 characters before]
toepassing wanneer geen stedenbouwkundige vergunning vereist is. Dit impliceert bijvoorbeeld dat het niet van toepassing is bij instandhoudings- of onderhoudswerken die geen betrekking hebben op de stabiliteit (art. 99 § 1 1° in fine). Het is ook niet van toepassing bij niet vergunningsplichtige functiewijzigingen (art. 99 § 1 6°). Van zodra deze werken echter gepaard gaan met bijvoorbeeld verbouwingswerken, vallen ze uiteraard wel onder het besluit, aangezien art. 99 § 1 1° dan ook van toepassing is.
Aangezien voorliggende gewestelijke stedenbouwkundige verordening uitvoering geeft aan artikel 54 van het decreet van 18 mei 1999 houdende de organisatie van de ruimtelijke ordening (DRO), moeten de in deze verordening gehanteerde begrippen gelezen worden in de zin die dat decreet eraan geeft.
Dat betekent inzonderheid dat de vaak op diverse wijzen geïnterpreteerde begrippen « herbouwen » en « verbouwen » uitgelegd moeten worden als volgt :
- « herbouwen » : een constructie volledig afbreken, of méér dan veertig procent van de buitenmuren van een constructie afbreken, en binnen het bestaande bouwvolume van de geheel of gedeeltelijk afgebroken constructie een nieuwe constructie bouwen
- « verbouwen » : aanpassingswerken doorvoeren binnen het bestaande bouwvolume van een constructie waarvan de buitenmuren voor ten minste zestig procent behouden worden.
Wanneer aan de twee voorwaarden is voldaan en enkel dan, zijn de normbepalingen van hoofdstuk III van dit besluit van toepassing. Of met andere woorden, enkel de werken die het voorwerp zijn van de vergunningsaanvraag moeten aan de normbepalingen voldoen en niet de werken die reeds in het verleden vergund werden.
In de tweede paragraaf van artikel 2 van het besluit wordt bovendien een uitzondering op het toepassingsgebied voorzien in een aantal gevallen.
1) Wanneer de werken beperkt blijven tot technische werken. Technische werken zijn de werken opgesomd in artikel 3, 2° tot 14° van het Besluit van de Vlaamse Regering van 23 mei 2003 tot bepaling van de werking en handelingen die vrijgesteld zijn van de medewerking van de architect. Deze werken hebben uit hun aard in principe geen weerslag op de toegankelijkheid van een constructie. De werken vernoemd in artikel 3, 1° zijn niet vrijgesteld van de toepassing van dit besluit ofschoon het ook technische werken betreft. Het gaat hier om het aanleggen of wijzigen van verhardingen, wegen, parkeerplaatsen, pleinen.
2) Wanneer de vergunningsplichtige werken beperkt blijven tot onderdelen van een constructie waarvoor in het besluit geen normen worden opgelegd. Ook deze werken hebben in principe geen enkele impact op de toegankelijkheid van het gebouw.
Voorbeeld : Hoewel een stedenbouwkundige vergunning vereist is voor werken aan de ramen van een gebouw waarbij het uitzicht van de gevel gewijzigd wordt, valt een dergelijke verbouwing niet onder het toepassingsgebied van dit besluit aangezien het geen bepalingen bevat m.b.t. ramen.
3) Wanneer het om werken aan onroerend erfgoed gaat. Toegankelijkheid vormt in deze context een bijzondere uitdaging. Daarom worden werken aan gebouwen die tot het onroerend erfgoed behoren van het toepassingsgebied van deze verordening uitgesloten, maar wordt de toegankelijkheid van onroerend erfgoed nagestreefd doordat - krachtens artikel 35 van deze verordening - de gewestelijke erfgoedambtenaar van het agentschap RO-Vlaanderen van het Vlaams Ministerie van Ruimtelijke Ordening, Woonbeleid en Onroerend Erfgoed, in zijn/haar advies een afweging maakt tussen de normen inzake toegankelijkheid en de te behouden erfgoedwaarden.
4) Wanneer het om zeer kleine gebouwen gaat, met name gebouwen waarbij de totale publiek toegankelijke oppervlakte kleiner is dan 150m2. In dit geval dienen wel de bepalingen met betrekking tot de toegangsdeur tot deze gebouwen nageleefd te worden.
Uit artikel 4, § 2 volgt dat ook wanneer vergunningsplichtige werken gebeuren aan gebouwen bestemd voor toerisme of verblijfsaccommodatie en er na de werken maximaal twee accommodaties beschikbaar zijn of één slaapruimte van maximaal 60m2 beschikbaar is, de verordening niet van toepassing is. De toeristische functie blijft in deze gevallen zo beperkt dat het een onevenredige belasting zou vormen om de toegankelijkheidsnormen ook in deze context op te leggen.
De wet van 17 juli 1975 was van toepassing wanneer een bouwvergunning of een 'vergunning voor belangrijke verbouwingswerken' vereist was. Artikel 2 van d
[... 701 characters after]
```

### flemish-accessibility-decree-2009 p-4acfc68a42718bb063bed191 (context by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
Artikel 3 tot en met artikel 8
Deze artikelen bakenen het toepassingsgebied van het besluit verder af naargelang het soort constructie dat aan de orde is.
```

### flemish-architect-exemption-decree-2003-05-23 p-4759d5c5de3c9c595d81c420 (context by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
De medewerking van een architect is niet verplicht voor de handelingen waarvoor de gemeentelijke stedenbouwkundige verordening een vergunning voorschrijft terwijl de decreten en besluiten met betrekking tot de ruimtelijke ordening een dergelijke vergunning niet vereisen.
```

### flemish-architect-exemption-decree-2003-05-23 p-8dde0d7dcf9d689ff15a5b86 (cited by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
De medewerking van een architect is niet verplicht voor de hiernavolgende handelingen, in casu de opgesomde technische werken met hun aanhorigheden, voor zover het geen gebouwen betreft:
1° het aanleggen of wijzigen van verhardingen, wegen, parkeerplaatsen, pleinen;
2° het bouwen of verbouwen van bruggen, tunnels, viaducten of aquaducten;
3° de werken ten behoeve van het vervoer zoals tram- of spoorwegen of metrolijnen en ieder vervoer met vaste steunpunten zoals zweef- of kabelspoorwegen, ...; de aanleg of wijziging van luchtvaartterreinen en start- of landingsbanen voor vliegtuigen;
4° het bouwen of wijzigen van industriële installaties voor de productie, het transport, de omzetting en de verdeling van elektriciteit, voor de productie en het transport van gas, stoom, warm water, en in het algemeen energie of grondstoffen; installaties voor de opslag van aardgas, gasvormige brandstoffen, fossiele brandstoffen, omvormings- of drukstations;
5° het aanleggen of wijzigen van transportleidingen voor energie of grondstoffen, zoals elektriciteitsleidingen, gas-, olie-, chemicaliën- en andere pijpleidingen, televerbindingen, ...;
6° het bouwen van masten en antennes;
7° de waterbeheersings- of waterbouwkundige werken, zoals de bouw of wijziging van constructies voor het stuwen of voor langere termijn opslaan van water of ten behoeve van de scheepvaart; de bouw of wijziging van waterwegen, kanalen, havens, sluizen of dijken; de bouw van aanlegsteigers, kaaimuren of haveninstallaties; dijkverhogings- en dijkverstevigingswerken; het inrichten of wijzigen van overstromingsgebieden; het inrichten of wijzigen van vispassages;
8° kustverdedigingswerken, zoals de aanleg of wijziging van dijken, pieren, havenhoofden, zand- en grindsuppleties, strandsuppleties, golfbrekers...;
9° de werken ten behoeve van de waterproductie, -distributie en -zuivering, zoals stuwdammen, spaarbekkens, wachtkommen, waterzuiveringsinstallaties, installaties voor het onttrekken of kunstmatig aanvullen van grondwater,...;
10° het aanleggen of wijzigen van collectoren, riolen en rioolwaterzuiveringsinstallaties;
11° de werken ten behoeve van de afvalverwijdering of -verwerking, zoals stortterreinen, containerparken of verwerkingsinstallaties, ...;
12° andere cultuurtechnische werken, zoals afwaterings- of bemalingswerken, drainagewerken, grondverbete-ringswerken, ruilverkavelingswerken, ...;
13° het bouwen of wijzigen van andere technische installaties, zoals raffinaderijen, installaties voor chemie en petrochemie, overslaginstallaties, installaties voor groeven, dagbouwmijnen of ondergrondse mijnbouw, installaties voor de winning van windenergie voor de energieproductie, installaties voor de behandeling en de opslag van radioactief afval, technische installaties van benzinestations of geluidwerende installaties, ...;
14° het slopen of verwijderen van zaken die vallen onder de overige bepalingen van dit artikel.
```

### flemish-architect-exemption-decree-2003-05-23 p-b9187d9a8f45d342ee9151c8 (context by lk-9ad63b64-a1fb-40f3-8a6c-dc2016cdf78f)

```text
De medewerking van een architect is niet verplicht voor de volgende handelingen:
1° ontbossen in de zin van het bosdecreet van 13 juni 1990 van alle met bomen begroeide oppervlakten bedoeld in artikel 3, § 1 en § 2 van dat decreet;
2° hoogstammige bomen vellen, alleenstaand, in groeps- of lijnverband, voorzover ze geen deel uitmaken van met bomen begroeide oppervlakten in de zin van artikel 3, § 1 en § 2, van het bosdecreet van 13 juni 1990;
3° het reliëf van de bodem aanmerkelijk wijzigen;
4° een grond gewoonlijk gebruiken, aanleggen of inrichten voor:
a) het opslaan van gebruikte of afgedankte voertuigen, van allerhande materialen, materieel of afval;
b) het parkeren van voertuigen, wagens of aanhangwagens;
c) het plaatsen van één of meer verplaatsbare inrichtingen die voor bewoning kunnen worden gebruikt, zoals woonwagens, kampeerwagens, afgedankte voertuigen, tenten;
d) het plaatsen van één of meer verplaatsbare inrichtingen of rollend materieel die hoofdzakelijk voor publicitaire doeleinden worden gebruikt;
5° het geheel of gedeeltelijk wijzigen van de hoofdfunctie van een onroerend bebouwd goed met het oog op een nieuwe functie, voorzover deze functiewijziging voorkomt op een door de Vlaamse regering op te stellen lijst van de vergunningsplichtige functiewijzigingen, en voorzover deze functiewijziging noch de oplossing van een constructieprobleem met zich meebrengt, noch de stabiliteit van het gebouw wijzigt;
6° in een gebouw het aantal woongelegenheden wijzigen die bestemd zijn voor de huisvesting van een gezin of een alleenstaande, ongeacht of het gaat om een eensgezinswoning, een etagewoning, een flatgebouw, een studio of een al dan niet gemeubileerde kamer, voorzover deze wijziging noch de oplossing van een constructieprobleem met zich meebrengt, noch de stabiliteit van het gebouw wijzigt;
7° publiciteitsinrichtingen of uithangborden plaatsen of wijzigen;
8° recreatieve terreinen aanleggen of wijzigen, waaronder een golfterrein, een voetbalterrein, een tennisveld, voorzover het geen gebouwen betreft.
```

### flemish-dabm-decree-1995 p-2aeab44d362956af6b767e0a (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4)

```text
§2. De Vlaamse Regering kan nadere eisen stellen voor de modaliteiten van de aanstelling of vervanging, de opleiding, de beroepservaring en de overige voorwaarden waaraan de milieucoördinator moet voldoen en ter controle ervan.
De Vlaamse Regering kan overgangsmaatregelen treffen of afwijkingen voorzien met betrekking tot die voorwaarden, indien nodig, voor degenen die de taken van milieucoördinator, in de hoedanigheid van werknemer van de exploitant, al uitoefenen voor de inwerkingtreding van het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie.
```

### flemish-dabm-decree-1995 p-723e563840c82edfcbc68c3e (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
ART. 3.2.4. (vanaf 2026-11-03)
De exploitant doet het nodige opdat de milieucoördinator zijn taak naar behoren kan vervullen.
```

### flemish-dabm-decree-1995 p-56aa42b25869311391ff474b (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
ART. 3.2.5. (vanaf 2026-11-03)
De milieucoördinator mag geen nadeel ondervinden omwille van de taak die hij als milieucoördinator vervult.
```

### flemish-dabm-decree-1995 p-499ac9397219a75b8466f424 (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
ART. 3.2.1. (vanaf 2026-11-03)
```

### flemish-dabm-decree-1995 p-b9009d272fb4fd9b48083387 (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
```

### flemish-dabm-decree-1995 p-673d574fc6a45ed59149b7e0 (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4)

```text
§2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
```

### flemish-dabm-amendment-decree-2026-07-10 p-ed5d33457c8a4da5b98b54c7 (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Art. 22. In artikel 2, eerste lid, 1°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de zinsnede "die zich voor milieubescherming inzetten," vervangen door de zinsnede "die zich inzetten voor de bescherming van de menselijke gezondheid of milieubescherming,".
HOOFDSTUK 4. - Slotbepaling
```

### flemish-dabm-amendment-decree-2026-07-10 p-4b8541450932728292c2c06f (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1617ea96699932cd15cd39db (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Parlementaire werkzaamheden
Zitting 2025-2026 Documenten: - Ontwerp van decreet : 876 - Nr. 1 - Amendementen : 876 - Nr. 2 - Verslag : 876 - Nr. 3 - Tekst aangenomen door de plenaire vergadering : 876 - Nr. 4 Handelingen - Bespreking en aanneming: Vergadering van 8 juli 2026.
```

### flemish-dabm-amendment-decree-2026-07-10 p-b03b1fd714e1b5e4a69bbc08 (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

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
Dossiernummer : 2026071013
Naar boven
Naar boven
```

### flemish-dabm-amendment-decree-2026-07-10 p-2eb49c51635a1563937dfca9 (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Titel
2026006084
10 JULI 2026. - Decreet tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie
Bron: Vlaamse Overheid
Publicatie: 13 augustus 2026
Nummer: 2026006084
bladzijde: 43798
Dossiernummer: 2026-07-10/13
Inwerkingtreding : 3 november 2026
Deze tekst heeft de volgende teksten gewijzigd:
1995035716 2014036510
1 uitvoeringbesluit
```

### flemish-dabm-amendment-decree-2026-07-10 p-2073aaaddb336c361efe1d0b (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### flemish-dabm-amendment-decree-2026-07-10 p-7cbcb75faf86b2fb50ec5da6 (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4)

```text
Art. 7. Artikel 3.2.3 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:
"Art. 3.2.3. § 1. Als milieucoördinator kan alleen een persoon worden aangesteld die over de vereiste kwalificaties en competenties beschikt om de opdrachten en doelstellingen, vermeld in artikel 3.2.2, eerste lid, naar behoren te vervullen.
§ 2. De Vlaamse Regering kan nadere eisen stellen voor de modaliteiten van de aanstelling of vervanging, de opleiding, de beroepservaring en de overige voorwaarden waaraan de milieucoördinator moet voldoen en ter controle ervan.
De Vlaamse Regering kan overgangsmaatregelen treffen of afwijkingen voorzien met betrekking tot die voorwaarden, indien nodig, voor degenen die de taken van milieucoördinator, in de hoedanigheid van werknemer van de exploitant, al uitoefenen voor de inwerkingtreding van het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-2b622b2ab110673c3513fff6 (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Art. 8. In artikel 3.2.4 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995, worden de volgende wijzigingen aangebracht:
1° de woorden "is gehouden het nodige te doen" worden vervangen door de woorden "doet het nodige";
2° de zin "Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist." wordt opgeheven.
```

### flemish-dabm-amendment-decree-2026-07-10 p-8fa11bc8dae3ce2778ed97b2 (cited by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Art. 9. In artikel 3.2.5 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij het decreet van 23 december 2010, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede "die een werknemer is van de exploitant," opgeheven;
2° het tweede lid wordt opgeheven.
```

### flemish-dabm-decree-1995 p-6a702f06902d2b58e7f37fa6 (context by lk-237e0aea-dd0a-4a86-af47-f9514ba536e4, lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
ART. 3.1.2. (vanaf 2026-11-03)
De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9°;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1°;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8°;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4°;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.
```

### flemish-dabm-decree-1995 p-5660294d95f21fc58fe34cb4 (context by lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
ART. 3.2.6. (vanaf 2026-11-03)
De Vlaamse Regering bepaalt de informatie die in het kader van de toepassing van het decreet van 25 april 2014 betreffende de omgevingsvergunning en van titel V van dit decreet ter beschikking wordt gesteld door de vergunningverlenende overheid, de exploitant of de milieucoördinator aan het Comité voor preventie en bescherming op het werk, of bij afwezigheid daarvan aan de vakbondsafvaardiging of eventueel bij afwezigheid daarvan aan de werknemers.
De Vlaamse Regering kan nadere regels bepalen met het oog op het overleg over de bedrijfsinterne milieuzorg in de onderneming.
```

### flemish-dabm-decree-1995 p-8396367cbb4965c960513e53 (context by lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
§3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de
milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
```

### flemish-dabm-decree-1995 p-7f75a1dcf9d75403cb114c4e (cited by lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-dabm-decree-1995 p-41c7498fd8f9f15c46b534e6 (context by lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
§5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1d8f21de685001205e680053 (context by lk-2416242c-e4aa-4986-bc77-60236e74cf18)

```text
Art. 10. Artikel 3.2.6 van hetzelfde decreet, ingevoegd bij het decreet van 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.2.6. De Vlaamse Regering bepaalt de informatie die in het kader van de toepassing van het decreet van 25 april 2014 betreffende de omgevingsvergunning en van titel V van dit decreet ter beschikking wordt gesteld door de vergunningverlenende overheid, de exploitant of de milieucoördinator aan het Comité voor preventie en bescherming op het werk, of bij afwezigheid daarvan aan de vakbondsafvaardiging of eventueel bij afwezigheid daarvan aan de werknemers.
De Vlaamse Regering kan nadere regels bepalen met het oog op het overleg over de bedrijfsinterne milieuzorg in de onderneming.".
```

### flemish-dabm-decree-1995 p-93ad8555336ac0ef889b6e32 (cited by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
ART. 16.6.3quater (vanaf 2018-07-12)
Wie opzettelijk, in strijd met de milieuvoorschriften, betekenisvolle schade toebrengt aan een habitat van bijlage I, een habitat van een soort van bijlage II of III, of het leefgebied van een soort van bijlage IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu binnen de perimeter van een definitief vastgestelde speciale beschermingszone afgebakend op grond van artikel 36bis van hetzelfde decreet wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 tot 500.000 euro of met één van die straffen alleen.
Wie door gebrek aan voorzorg of voorzichtigheid in strijd met de milieuvoorschriften betekenisvolle schade toebrengt aan een habitat van bijlage I, een habitat van een soort van bijlage II of III, of het leefgebied van een soort van bijlage IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu binnen de perimeter van een definitief vastgestelde speciale beschermingszone afgebakend op grond van artikel 36bis van hetzelfde decreet, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen alleen.
Wie opzettelijk de milieuvoorschriften van artikel 25, § 3, 2°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu niet naleeft, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met één van die straffen alleen.
Wie door gebrek aan voorzorg of voorzichtigheid, de milieuvoorschriften van artikel 25, § 3, 2°, van het decreet van 21 oktober 1997 betreffende het natuurbehoud niet naleeft, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 euro tot 350.000 euro of met één van die straffen alleen.
```

### flemish-dabm-decree-1995 p-204f9c963b228cb7009ace00 (cited by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
ART. 16.6.3quinquies (vanaf 2018-07-12)
Wie opzettelijk, in strijd met de milieuvoorschriften, handelingen stelt waardoor een met bomen begroeide oppervlakte als vermeld in artikel 3, § 1 en § 2, van het Bosdecreet van 13 juni 1990, geheel of gedeeltelijk verdwijnt en er aan de grond een andere bestemming of gebruik wordt gegeven, wordt gestraft met een gevangenisstraf van een maand tot vijf jaar en met een geldboete van 100 euro tot 500.000 euro of met één van die straffen.
Wie door gebrek aan voorzorg of voorzichtigheid, in strijd met de milieuvoorschriften, handelingen stelt waardoor een met bomen begroeide oppervlakte als vermeld in artikel 3, § 1 en § 2, van het Bosdecreet van 13 juni 1990, geheel of gedeeltelijk verdwijnt en er aan de grond een andere bestemming of gebruik wordt gegeven, wordt gestraft met een gevangenisstraf van een maand tot drie jaar en met een geldboete van 100 tot 350.000 euro of met één van die straffen.
```

### flemish-dabm-decree-1995 p-2937b15b29773974deedcfc4 (context by lk-2787c4a1-8685-4f65-8790-c384e9dded92)

```text
ART. 16.6.3sexies. (vanaf 2018-07-12)
...
BIJLAGE V (vanaf 2018-07-12)
...
```

### flemish-dabm-decree-1995 p-902f0ae6dbff0e427b1b9c47 (context by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
§2. De volgende personen worden bestraft met een gevangenisstraf van een maand tot een jaar en met een geldboete van 100 euro tot 100.000 euro of met een van die straffen:
1° personen die opzettelijk niet vervallen en niet opgeheven bestuurlijke maatregelen, gerechtelijke herstelmaatregelen of veiligheidsmaatregelen die regelmatig zijn opgelegd conform deze titel vóór de datum van de in-werking¬treding van artikel 19, 5°, van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, niet uitvoeren, niet betalen of ne-geren;
2° personen die een bevel als vermeld in artikel 61, §6, van het Mestdecreet van 22 december 2006, niet uitvoeren of negeren.
```

### flemish-dabm-decree-1995 p-398a6f479c714e7d4c575513 (cited by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
ART. 16.6.5. (vanaf 2026-04-01)
De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro.
```

### flemish-dabm-decree-1995 p-61aac7361927a334ecbfbb49 (context by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
ART. 16.6.6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-5f817d48803f735081ed02fe (context by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
16.4.64.
16.4.64. (22/07/2011 - ...)
16.4.65.
16.4.65. (01/01/2015 - ...)
HOOFDSTUK V ...
16.5.1.
16.5.1. (01/04/2026 - ...)
16.5.2.
16.5.2. (01/04/2026 - ...)
16.5.2bis.
16.5.2bis. (01/04/2026 - ...)
16.5.3.
16.5.3. (01/04/2026 - ...)
16.5.4.
16.5.4. (01/04/2026 - ...)
HOOFDSTUK Vbis ...
16.5.5.
16.5.5. (01/04/2026 - ...)
16.5.6.
16.5.6. (01/04/2026 - ...)
```

### flemish-dabm-decree-1995 p-700550a09a3e6982f338896b (cited by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
16.5.7.
16.5.7. (01/04/2026 - ...)
16.5.8.
16.5.8. (01/04/2026 - ...)
16.5.9.
16.5.9. (01/04/2026 - ...)
16.5.10.
16.5.10. (01/04/2026 - ...)
16.5.11.
16.5.11. (01/04/2026 - ...)
16.5.12.
16.5.12. (01/04/2026 - ...)
HOOFDSTUK VI MISDRIJVEN EN INBREUKEN
AFDELING I MISDRIJVEN
16.6.1.
16.6.1. (01/04/2026 - ...)
16.6.2.
16.6.2. (12/07/2018 - ...)
16.6.3.
16.6.3. (12/07/2018 - ...)
```

### flemish-dabm-decree-1995 p-acf7b4fc243fe828eb0d9b4c (context by lk-2787c4a1-8685-4f65-8790-c384e9dded92, lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
16.6.3bis.
16.6.3bis. (12/07/2018 - ...)
16.6.3ter.
16.6.3ter. (12/07/2018 - ...)
16.6.3.quater.
16.6.3quater (12/07/2018 - ...)
16.6.3quinquies.
16.6.3quinquies (12/07/2018 - ...)
16.6.3sexies.
16.6.3sexies. (12/07/2018 - ...)
16.6.3septies.
16.6.3septies. (31/01/2014 - ...)
16.6.4.
16.6.4. (01/06/2012 - ...)
16.6.5.
16.6.5. (01/04/2026 - ...)
AFDELING II INBREUKEN
16.6.6.
16.6.6. (01/04/2026 - ...)
16.6.7.
```

### flemish-dabm-decree-1995 p-d059c3ee5c305f964402c1ff (context by lk-804d6d04-3f89-47a6-abfe-30f900f8a162)

```text
ART. 16.6.3bis. (vanaf 2018-07-12)
...
```

