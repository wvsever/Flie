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

## lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007

- inputSha256: `cd91a8025bff32766489dad6fe59b099637ca78e13ca587d4f89a06cbb2a140c`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007","kind":"prohibition","title":"Placing on the market of stationary split systems up to 12 kW containing any F-gas prohibited from 2035","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2035"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e21","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2032"}],"actor":{"text":"Undertaking placing the split systems on the Union market (Article 3(6)), including an undertaking that releases them for free circulation in the Union or uses manufactured equipment for its own purposes. Import as such is a wider notion (Article 3(7) also counts temporary storage and special customs procedures).","evidenceIds":["e3","e11","e19"]},"action":{"text":"Do not place on the market, from 1 January 2035, stationary split air-conditioning and heat-pump systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases, whatever their GWP (Article 11(1) with Annex IV point 9(d)).","evidenceIds":["e1","e2","e3","e13","e16"]},"conditions":[{"text":"Only stationary equipment is covered: the point stands in Annex IV under the heading 'STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN', and 'stationary' means normally not in motion during operation (Article 3(20); it also covers air conditioning for buildings that can be moved from one room to another). Mobile equipment, normally in motion during operation (Article 3(21)), is outside this point.","evidenceIds":["e16","e17","e18"]},{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(d), under the point 9 heading for split air-conditioning equipment and heat pumps, covers split systems with a rated capacity up to and including 12 kW containing or relying on any fluorinated greenhouse gas; it sets no GWP threshold.","evidenceIds":["e15","e1","e13"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. The words 'met twee luchtkanalen' (with two air ducts) can qualify only the air-conditioning equipment or also the heat pumps. The archived context points to the second reading (double-duct heat pumps and double-duct air conditioners): point 8, under the heading for stationary equipment, separately lists self-contained heat pumps, which would be left without object if every fixed heat pump were split. The exact reach stays unknown on the archived Dutch text alone. The classification changes the date: self-contained air-conditioning equipment and heat pumps up to and including 12 kW fall under point 8(c), which prohibits any F-gas from 1 January 2032, not 2035, with its own safety exception.","evidenceIds":["e14","e13","e16","e20","e21"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(d) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2035. Earlier GWP-specific steps for the same capacity class are separate records: point 9(b) (air-to-water, GWP 150 or more, from 1 January 2027, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005) and point 9(c) (air-to-air, GWP 150 or more, from 1 January 2029, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(d) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Annex IV footnote (1) was read against the archived Dutch text only; no other language version is archived, so whether 'met twee luchtkanalen' also qualifies the heat pumps stays unknown (same open question in lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the earlier 9(b) and 9(c) steps and the separate Article 13(19) commissioning rule.","LR5 improvement 2026-12-23 (second correction): limited to stationary equipment, footnote 1 stated as an open reading instead of covering all fixed heat pumps, point 8(c) and its earlier date added for self-contained equipment, import narrowed to release for free circulation."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2035-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 9(d) that is 1 January 2035. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d

- inputSha256: `e0077bf65ad39f81ba3c6a0d118c5145d2d722e1a5a364b8af06933b65d6ca9d`
- dependencyDigests: `{"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f": "57f8f345fb5f93cef2bc13c5a8c68cebd403c3cbb0da81b17c8ba0b4761187d6", "lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a"}`
- passages: eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d","kind":"obligation","title":"F-gas servicing undertaking retention of records for equipment requiring Article 5(1) leak checks","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking conducting Article 7(1)(e) activities for operators of equipment required to undergo Article 5(1) leak checks.","evidenceIds":["e1","e3"]},"action":{"text":"Keep a copy of the Article 7(1) equipment records for at least five years, subject to the competent-authority database exception.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Equipment is subject to Article 5(1) leak checks and the undertaking carries out Article 7(1)(e) activities for its operator.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"The rule does not apply where the Article 7(1) records are entered in a database set up by the competent authorities.","evidenceIds":["e2"]}],"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["This particular retention obligation does not follow solely from servicing equipment outside Article 5(1). Assess other recordkeeping requirements separately; verify whether the Article 7(1) records are actually entered in a competent-authority database. Belgian regional enforcement and any other retention duties are not settled here.","Research proposition, not an executable compliance rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f","evidenceIds":["e1","e3"],"note":"Article 7(2)(b) retains a copy of the register records defined by Article 7(1). Distinguish the service undertaking from the operator."},{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e3"],"note":"Article 7(1) applies to equipment required to undergo Article 5(1) leak checks."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e4","e5","e6"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 7 is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007

- inputSha256: `37a145baa93953ffcac8be17a750b2dac6e32f5990a891a2d48bdd041d923f81`
- dependencyDigests: `{"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005": "7b19847897bd785a333f5a5e22d30a6ac1bf25144c18beb4e1b05bda7b87af9f"}`
- passages: eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-b108ad28af82be5833c0044f (cited), eu-f-gas-regulation-2024-573/p-47831c3dfbd6377bff4ab8d6 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007","kind":"obligation","title":"F-gas refillable container import documentation","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b108ad28af82be5833c0044f","quote":"Importeurs van de in bijlage I en deel 1 van bijlage II vermelde gefluoreerde broeikasgassen in navulbare houders verstrekken op het moment dat de douaneaangifte voor het in het vrije verkeer brengen wordt ingediend een conformiteitsverklaring zoals bedoeld in artikel 11, lid 4, aan de douaneautoriteiten, inclusief bewijsstukken waaruit blijkt welke regelingen gelden voor het terugzenden van de houder voor navulling."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Importer of Annex I or Annex II Part 1 gases in refillable containers","evidenceIds":["e1"]},"action":{"text":"Provide Article 11(4) declaration of conformity and documentary evidence of return arrangements for refilling to customs when submitting release for free circulation declaration.","evidenceIds":["e1"]},"conditions":[{"text":"Actual importer of Annex I or Annex II section 1 F-gases in refillable containers; declaration for release for free circulation.","evidenceIds":["e1"]}],"timing":[{"text":"When the customs declaration for release for free circulation is submitted.","evidenceIds":["e1"]}],"limitations":["Conditional relevance only: the actual activity of a Belgian construction or HVAC undertaking determines whether it is an importer, exporter or supplier. Ordinary installation or intra-EU purchase does not automatically make it an importer/exporter. Check the actual transaction, product and gas classification, current legislation and applicable implementing acts. Research only; independent review required.","Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.","Distinguish importing gas in refillable containers from importing pre-charged equipment; Article 23(8) governs the separate Article 19 documentation. Check the applicable declaration format and customs requirements."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2afc098e-a8d1-42b7-9c3e-ace8f13b0005","evidenceIds":["e1"],"note":"Article 23(6) refers to the declaration and binding refill return arrangements under Article 11(4)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 23(6) is not among the provisions that Art. 38 lets apply later. Art. 38 defers only Art. 23(5) of that article. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007

- inputSha256: `61be7937535f32425254fc02b23b0d1e261bb6ffee4f24a88f6947a58d357700`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (cited), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-4c80839fd87006e9be3cee09 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007","kind":"prohibition","title":"Placing on the market of chillers above 12 kW with F-gases of GWP 750 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2027"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"Chillers die het volgende bevatten of nodig hebben voor hun werking:"}],"actor":{"text":"Undertaking placing the chillers on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2027, chillers with a rated capacity of more than 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 750 or more (Article 11(1) with Annex IV point 7(d)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"Annex IV point 7 covers chillers containing or relying on the listed gases; point 7(d) applies to rated capacity strictly above 12 kW and GWP of 750 or more (inclusive). Point 7(d) is quoted as corrected by corrigendum C3 in the archived consolidated text.","evidenceIds":["e1","e13"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 7(d) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2027.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity more than 12 kW.","evidenceIds":["e1"]},{"text":"GWP 750 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Reviewer-reported implementing act, not archived: a GPT-6.2 review reports Commission Implementing Regulation (EU) 2026/286 granting an Article 11(5) exemption from point 7(d) for stationary chillers above 12 kW with GWP 750 or more operating below -50 °C for semiconductor manufacturing, labelled under Article 12(2), from 1 January 2027 to 31 December 2029. Its text is not in the saved sources, so its existence, scope and dates are unverified here and stay unknown; it would not concern ordinary construction applications.","Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any further Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) definition; added the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) safety-requirements definition and the reported but unarchived Implementing Regulation (EU) 2026/286 as unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 7(d) that is 1 January 2027. Implementing Regulation (EU) 2026/286, which the record reports as an exemption for some chillers, is not archived. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009

- inputSha256: `59609f6992505aaa78bc17f706da3e7cfda33a8be261c647ca3b8e504af8ed5b`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009","kind":"prohibition","title":"Placing on the market of split systems above 12 kW with F-gases of GWP 150 or more prohibited from 2033","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2033"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"}],"actor":{"text":"Undertaking placing the split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2033, split air-conditioning and heat-pump systems with a rated capacity of more than 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(f)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(f) applies to rated capacity strictly above 12 kW and GWP of 150 or more (inclusive).","evidenceIds":["e15","e1"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9).","evidenceIds":["e14"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(f) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2033. Before then, point 9(e) already prohibits split systems above 12 kW with GWP 750 or more from 1 January 2029 (lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity more than 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(f) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions; added the footnote 1 split classification, the Article 11 exemptions and supply rules, Article 12(2) and 12(15) labelling, the Article 3(42) definition, the 9(e) predecessor step and the separate Article 13(19) commissioning rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2033-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 9(f) that is 1 January 2033. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e

- inputSha256: `7afc7a69f30f61b73bf94a0d20daffc4d737f898197d4042f66469b127249320`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (context), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (cited), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (cited), eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (context), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (cited), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e","kind":"prohibition","title":"High-GWP air conditioning and heat pump service restriction","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-56118404186f6e72f43aa26b","quote":"Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-56118404186f6e72f43aa26b","quote":"Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-56118404186f6e72f43aa26b","quote":"in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b417e7a7994f83a2f9fc73a9","quote":"alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend"}],"actor":{"text":"Undertaking servicing air conditioning equipment or heat pumps","evidenceIds":["e1"]},"action":{"text":"Do not use Annex I F-gases with GWP at least 2500 for service or maintenance from 1 January 2026, subject to exceptions.","evidenceIds":["e1"]},"conditions":[{"text":"'Maintenance or servicing' covers activities that open circuits containing F-gases, add gas, remove or reassemble circuit parts or repair leaks, excluding recovery under Article 8 and leak checks (Article 3(18)).","evidenceIds":["e7"]}],"exceptions":[{"text":"Until 1 January 2032 the ban does not apply to reclaimed Annex I gases with GWP 2500 or more used to service existing air conditioning equipment and heat pumps, if their containers are labelled under Article 12(7), nor to recycled such gases recovered from such equipment, which only the undertaking that recovered them, or the undertaking for which the recovery was done, may use. This reclaimed/recycled exception ends on 1 January 2032; the Article 13(6) mechanism is a separate, contingent one.","evidenceIds":["e2","e3","e4"]},{"text":"Article 13(6), as corrected: on a substantiated request of a Member State competent authority the Commission assesses the availability of reclaimed and recycled gases; only where it finds a shortage may it, exceptionally and by implementing act, exempt from the paragraph 4 prohibition for at most four years and only to the extent needed to address the shortage. No such implementing act is in the saved sources and none is assumed; there is no automatic exemption.","evidenceIds":["e5","e6"]}],"timing":[{"text":"From 1 January 2026; recycled and reclaimed exception until 1 January 2032.","evidenceIds":["e1","e2"]}],"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: added the Article 13(6) shortage exemption with its conditions (substantiated request, Commission shortage finding, implementing act, at most four years, extent needed) as a contingent exception, replacing the short limitation, and the Article 3(18) definition of maintenance or servicing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Art. 13(4) of Regulation (EU) 2024/573 bans this use from 1 January 2026. The exception for reclaimed and recycled gases lasts until 1 January 2032, as the record says; the ban itself then continues without it. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009

- inputSha256: `21678f80573325d9c1b9b6928be7595bf34b5d458844b2045ec09068c0ea060e`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (cited), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009","kind":"obligation","title":"F-gas product manuals and advertising information","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."}],"actor":{"text":"Undertaking responsible for the relevant product/equipment manuals or advertising descriptions; potentially a supplier or manufacturer, including a contractor marketing covered products.","evidenceIds":["e1","e2"]},"action":{"text":"Include the Article 12(3) and (5) information in relevant manuals and, when the GWP threshold applies, in advertising descriptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The manual information is the Article 12(3) label information: that the product or equipment contains or relies on F-gases; the industry-accepted name of the gases or, failing that, the chemical name; the quantity in weight and CO2-equivalent (or the quantity the equipment is designed for) and the GWP; and, where applicable, that the gases are in hermetically sealed equipment or that switchgear has a tested leakage rate below 0.1 % per year.","evidenceIds":["e1","e3","e4","e5","e6","e7"]},{"text":"For foams and pre-blended polyols, it is the Article 12(5) information: the industry-accepted or chemical name of the F-gases and a clear statement that the foam or polyol contains F-gases.","evidenceIds":["e1","e8","e9"]},{"text":"The advertising requirement applies only to products and equipment containing Annex I or II F-gases with a GWP of 150 or more (inclusive).","evidenceIds":["e2"]}],"timing":[{"text":"Article 12 of Regulation (EU) 2024/573 applies from 1 January 2025; until 31 December 2024 Article 12 of Regulation (EU) No 517/2014 as applicable on 10 March 2024 continued to apply (not archived, earlier facts only).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"GWP 150 or more triggers inclusion in advertising descriptions.","evidenceIds":["e2"]}],"limitations":["Conditional relevance: a contractor offering or advertising covered products may be affected. Article 12(16) states a product-information requirement rather than assigning a specific actor in this paragraph; establish the actual supply and advertising role. Mere servicing without marketing is not enough. This is not a general requirement for every construction advertisement.","Primary source: Regulation (EU) 2024/573, https://eur-lex.europa.eu/eli/reg/2024/573/oj. Commission guidance (not binding): https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations_en.","LR5 improvement 2026-12-16: added the Article 38 application date (1 January 2025) and the Article 37(2) transition, and quoted the Article 12(3) and 12(5) information that manuals and advertising must contain instead of only cross-referring to it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e11"],"note":"Art. 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38). Until 31 December 2024 Art. 12 of Regulation (EU) No 517/2014 continued to apply (Art. 37(2)); it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008

- inputSha256: `2fe97733bbe350ea906f1f59e0fa6560a54d38530fd4f13b0ac8ebcffd5a56db`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008","kind":"prohibition","title":"Placing on the market of self-contained air conditioning and heat pumps up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2027"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."}],"actor":{"text":"Undertaking placing the equipment on the Union market (Article 3(6)), including an undertaking that imports it or uses manufactured equipment for its own purposes.","evidenceIds":["e4","e12"]},"action":{"text":"Do not place on the market, from 1 January 2027, plug-in room air conditioning for buildings, monoblock and other self-contained air conditioning equipment and self-contained heat pumps with a rated capacity of up to and including 12 kW that contain fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 8(b)).","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Point 8 covers self-contained ('autonoom opererend') air conditioning and heat pumps and excludes chillers; point 8(b) applies to rated capacity up to and including 12 kW and GWP of 150 or more (inclusive).","evidenceIds":["e14","e1"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (Annex IV category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9), so they fall under point 9, not point 8(b).","evidenceIds":["e15"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e12","e6"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e7"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 8(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e13","e11"]}],"exceptions":[{"text":"Where safety requirements at the site do not allow F-gases with a GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e5"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e8"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 1 January 2027.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more; 750 or more where the site-safety fallback applies.","evidenceIds":["e1","e2"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Reviewer-reported implementing act, not archived: a GPT-6.2 review reports Commission Implementing Regulation (EU) 2026/1975 granting an Article 11(5) exemption from point 8(b) for specified stationary self-contained equipment up to and including 12 kW with GWP 150 or more used as compressed-air refrigerated dryers, labelled under Article 12(2), from 1 January 2027 to 31 December 2030. Its text is not in the saved sources, so its existence, scope and dates are unverified here and stay unknown; it would not be a general heat-pump exemption.","Point 8(c) (all F-gases, from 1 January 2032) is a later, separate step. Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any further Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) definition; added the point 8 chiller exclusion and the footnote 1 split classification of fixed heat pumps and double-duct units, the Article 11 exemptions and supply rules, Article 12(2) and 12(15) labelling, the Article 3(42) definition and the reported but unarchived Implementing Regulation (EU) 2026/1975 as unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 8(b) that is 1 January 2027. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007

- inputSha256: `27f39e7f990ba19ba78cfa3f2c1ba910673a480aaaf98884de465707129ae486`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-f035e43d85fcbd96c49bcc2c (context), eu-f-gas-regulation-2024-573/p-007e898595e952ff18898ec2 (cited), eu-f-gas-regulation-2024-573/p-b30ff9f2b5c225d8d4686577 (cited), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-8c2bac1253f4d81602d970e0 (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (cited), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007","kind":"deadline","title":"Annual F-gas reporting for products and equipment","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-007e898595e952ff18898ec2","quote":"Uiterlijk op 31 maart 2025 en vervolgens elk jaar rapporteert elke onderneming die tijdens het voorgaande kalenderjaar 10 ton CO2-equivalent of meer fluorkoolwaterstoffen of 100 ton CO2-equivalent of meer gefluoreerde broeikasgassen in producten of apparatuur in de handel heeft gebracht, aan de Commissie de in bijlage IX beschreven gegevens over elk van die stoffen voor het betrokken kalenderjaar."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b30ff9f2b5c225d8d4686577","quote":"De in dit artikel bedoelde rapportage en verificatie gebeuren via het F-gasportaal."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-16d9ceef39b619d073b25fd1","quote":"Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023."}],"actor":{"text":"Undertaking placing covered products or equipment on market","evidenceIds":["e1"]},"action":{"text":"Report to the Commission, through the F-gas portal, the Annex IX data on each of the substances concerned for the preceding calendar year.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The undertaking placed on the Union market during the preceding calendar year, contained in products or equipment, 10 tonnes CO2-equivalent or more of hydrofluorocarbons (HFCs), OR 100 tonnes CO2-equivalent or more of fluorinated greenhouse gases, as worded in the archived Dutch Article 26(4); both thresholds are inclusive. 'Placing on the market' includes first supply in the Union, release for free circulation and use for own purposes of manufactured equipment (Article 3(6)).","evidenceIds":["e1","e2"]}],"timing":[{"text":"By 31 March 2025 and every year thereafter, for the preceding calendar year. For the 2023 reporting period, Article 19 of Regulation (EU) No 517/2014 as applicable on 10 March 2024 continued to apply (Article 37(3)).","evidenceIds":["e1","e4"]}],"quantities":[{"text":"10 tonnes CO2-equivalent or more of HFCs in products or equipment placed on the market (inclusive).","evidenceIds":["e1"]},{"text":"100 tonnes CO2-equivalent or more of fluorinated greenhouse gases in products or equipment placed on the market (inclusive; see the language-version limitation).","evidenceIds":["e1"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","Language versions: only the Dutch text is archived, and it reads '100 ton CO2-equivalent of meer gefluoreerde broeikasgassen' without 'andere'. Reviewers report that the English and French versions refer to 'other' fluorinated greenhouse gases for the second threshold (so HFCs would not count towards it) and differ on the yearly repetition; those versions are not archived and the reading is unverified. Where the difference changes whether an undertaking must report, the company decides on advice (D-047877e9); Flie states no default beyond the archived Dutch wording. This is Article 26(4), distinct from bulk-gas reporting in Article 26(1).","The reporting format may be set by implementing act (Article 26(9)); reviewers cite Implementing Regulation (EU) 2024/2195, which is not archived, so its content is unknown here. Commission guidance pages are not binding.","LR5 improvement 2026-12-16: stated the operative condition on the archived Dutch wording only, moved the unarchived English/French 'other F-gases' reading and Implementing Regulation (EU) 2024/2195 to limitations as unverified, and added the F-gas portal (Article 26(9)) and the Article 37(3) transition for the 2023 period."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-31","evidenceIds":["e1"],"note":"Art. 26(4) of Regulation (EU) 2024/573 sets the first report under this rule for 31 March 2025 at the latest, then every year. This is the first deadline, not the entry into force of the Regulation (11 March 2024); a report could be made before it. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008

- inputSha256: `0b436baf991dcc185b8be0d035bd1c2ee7e210882b02ea9ceb6a07d2bea39c57`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008","kind":"definition","title":"F-gas stationary equipment definition","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Person classifying equipment","evidenceIds":["e1"]},"action":{"text":"Stationary means ordinarily not moving during operation and includes building air-conditioning equipment movable between rooms.","evidenceIds":["e1"]},"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and subsequent amendments.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e2","e3","e4"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. The definition in Art. 3(20) is not among the provisions that Art. 38 lets apply later. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d84a91e0-a39d-4c72-9b56-8e21d4f9a010

- inputSha256: `16d6d53101e253a89e2858022ec85025d833e8b585d684468028d6a2cfb27ee6`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (cited), eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d84a91e0-a39d-4c72-9b56-8e21d4f9a010","kind":"prohibition","title":"Stationary refrigeration service GWP restriction in 2032","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer voor het onderhoud of de service van stationaire koelingapparatuur, met uitzondering van chillers, is met ingang van 1 januari 2032 verboden."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Het in de eerste alinea bedoelde verbod geldt niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C, of voor apparatuur die bedoeld is voor toepassingen die ontworpen zijn om kerncentrales te koelen."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Het in de eerste alinea bedoelde verbod is niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 750 of meer die worden gebruikt voor het onderhoud of de service van bestaande stationaire koelingapparatuur, met uitzondering van chillers, mits die gassen uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening, beoordeelt de Commissie de beschikbaarheid van geregenereerde en gerecyclede gefluoreerde broeikasgassen die binnen het toepassingsgebied van de leden 4 en 5 vallen."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Wanneer uit de beoordeling van de Commissie blijkt dat er een tekort aan geregenereerde en gerecyclede gefluoreerde broeikasgassen wordt geconstateerd, kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van de in de lid 4 of 5 vastgestelde verbodsbepalingen toestaan van maximaal vier jaar, voor zover dat nodig is om het vastgestelde tekort aan te pakken."}],"actor":{"text":"Service undertaking","evidenceIds":["e1"]},"action":{"text":"Do not use Annex I F-gases of GWP at least 750 for stationary refrigeration service, excluding chillers, from 1 January 2032.","evidenceIds":["e1"]},"exceptions":[{"text":"Not applicable to military equipment, equipment for applications designed to cool products below -50 °C, or equipment for applications designed to cool nuclear power plants.","evidenceIds":["e2"]},{"text":"Not applicable to reclaimed Annex I gases with GWP 750 or more used to service existing stationary refrigeration equipment (not chillers) if their containers are labelled under Article 12(7), nor to recycled such gases recovered from such equipment, which only the undertaking that recovered them, or the undertaking for which the recovery was done, may use. Unlike Article 13(4), this exception has no end date in the saved text.","evidenceIds":["e3","e4","e5"]},{"text":"Article 13(6), as corrected: on a substantiated request of a Member State competent authority the Commission assesses the availability of reclaimed and recycled gases; only where it finds a shortage may it, exceptionally and by implementing act, exempt from the paragraph 5 prohibition for at most four years and only to the extent needed to address the shortage. No such implementing act is in the saved sources and none is assumed; there is no automatic exemption.","evidenceIds":["e6","e7"]}],"timing":[{"text":"From 1 January 2032; GWP 750 or more.","evidenceIds":["e1"]}],"limitations":["Check gas annex classification, equipment category, role, exemptions and implementing/national rules. https://eur-lex.europa.eu/eli/reg/2024/573/oj","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-16: added the Article 13(6) shortage exemption with its conditions (substantiated request, Commission shortage finding, implementing act, at most four years, extent needed) as a contingent exception, distinct from the undated reclaimed/recycled exception of Article 13(5)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2032-01-01","evidenceIds":["e1"],"note":"Art. 13(5) of Regulation (EU) 2024/573 sets this start date itself. The rule does not apply before it. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b

- inputSha256: `137e5566387e48fe9e2c3bee20b983306435d94a0b6f184dff56586ac5a8cf88`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (context), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (cited), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b","kind":"prohibition","title":"F-gas labelling of foams and pre-blended polyols","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c435cb474bc7423307c85687","quote":"Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."}],"actor":{"text":"Undertaking placing on the market, offering or supplying foam or pre-blended polyols containing Annex I or II F-gases.","evidenceIds":["e1","e4","e2"]},"action":{"text":"Do not place on the market, offer or supply foams or pre-blended polyols containing Annex I or II F-gases unless a label names the F-gases by their industry-accepted name or, failing that, their chemical name, and clearly states that the foam or pre-blended polyol contains fluorinated greenhouse gases; for foam panels and laminated boards that information must appear clearly and indelibly on the panels or boards.","evidenceIds":["e1","e4","e2"]},"conditions":[{"text":"Actual placing, offering or supplying the specified foam or pre-blended polyol; not mere removal or handling of existing foam during renovation.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Article 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Article 38).","evidenceIds":["e5"]},{"text":"Transitional rule: Article 12 of the repealed Regulation (EU) No 517/2014, as applicable on 10 March 2024, continued to apply until 31 December 2024 (Article 37(2)); facts before 1 January 2025 are governed by that earlier article, whose content is not stated in this record (517/2014 not archived).","evidenceIds":["e6"]}],"limitations":["Conditional relevance: contractors that also offer or supply covered insulation materials can be in scope. Mere removal/handling of existing foam is governed separately, including Article 8. Do not equate every installation service with supply; verify the contractual transaction.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","LR5 improvement 2026-12-16: added the Article 12(5) second-sentence requirement (label clearly states that the foam or polyol contains F-gases), which is in archived passage p-c435cb474bc7423307c85687; the earlier limitation saying it could not be quoted was stale and is removed.","LR5 improvement 2026-12-16: added the Article 38 application date of Article 12 (1 January 2025) and the Article 37(2) transitional rule for Regulation (EU) No 517/2014.","Related obligations stated separately: Article 12(16) requires the Article 12(5) information also in product manuals and, for GWP 150 or more, in advertising descriptions (lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009). The label form is set by Commission Implementing Regulation (EU) 2024/2174 (archived as eu-fgas-implementing-regulation-2024-2174, e.g. its Article 1(6) for pre-blended polyols also labelled under Regulation (EC) No 1272/2008); not assessed in this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e5","e6"],"note":"Art. 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38). Until 31 December 2024 Art. 12 of Regulation (EU) No 517/2014 continued to apply (Art. 37(2)); it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a

- inputSha256: `111ba09cb395e268f684382142512ba104dbe65c321bf06c8fe5852189bd9f8d`
- dependencyDigests: `{"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e": "c983bffad4e88c3033a775801a51576c3e429f66513e6c7d45feed1ef0dce002"}`
- passages: eu-f-gas-regulation-2024-573/p-dc213f520dbafc20b312bb1a (context), eu-f-gas-regulation-2024-573/p-0510d2333c24008666f55ff0 (cited), eu-f-gas-regulation-2024-573/p-68c90cf2a98151712327a058 (context), eu-f-gas-regulation-2024-573/p-f3487d3d62031ab0afd03a52 (context), eu-f-gas-regulation-2024-573/p-e1bd7d07dba2dcd75fae0e50 (cited), eu-f-gas-regulation-2024-573/p-5e52f37ed1fa5b543d73083d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a","kind":"obligation","title":"Regulation (EU) 2024/573, Art. 8(8), second sentence: if F-gases are recovered when foam panels are removed during building works, only natural persons with appropriate qualifications may carry out the recovery","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Indien die gassen worden teruggewonnen, mag de terugwinning enkel worden uitgevoerd door natuurlijke personen die over passende kwalificaties beschikken."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Vanaf 1 januari 2025 zorgen eigenaren van gebouwen en aannemers ervoor dat emissies zo veel mogelijk worden vermeden tijdens renovatie-, opknap- of sloopwerkzaamheden die gepaard gaan met de verwijdering van schuimpanelen die schuimen met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen bevatten, door ervoor te zorgen dat die gassen bij het hanteren van de schuimen of de gassen worden vernietigd."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e1bd7d07dba2dcd75fae0e50","quote":"terugwinning uit de in artikel 8, lid 2, en in Artikel 8, lid 3, punt a), vermelde apparatuur."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e1bd7d07dba2dcd75fae0e50","quote":"terugwinning van gefluoreerde broeikasgassen uit de in artikel 8, lid 3, punten b) en c), en in artikel 8, lid 10, tweede alinea, vermelde apparatuur;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-0510d2333c24008666f55ff0","quote":"Exploitanten van producten en apparatuur die niet in lid 2, 3, 8 of 9 zijn opgenomen"}],"actor":{"text":"The natural person who recovers the gases","evidenceIds":["e1"]},"action":{"text":"May carry out the recovery only with appropriate qualifications.","evidenceIds":["e1"]},"conditions":[{"text":"The gases are recovered. The rule does not require every building owner or contractor to hold a qualification, and it does not itself require recovery.","evidenceIds":["e1"]},{"text":"The gases are the fluorinated greenhouse gases listed in Annex I or section 1 of Annex II in the foam of foam panels removed during renovation, refurbishment or demolition works (Art. 8(8), first sentence).","evidenceIds":["e1","e2"]},{"text":"Art. 8(8) does not say which qualification is appropriate. The activities for which Art. 10(1) requires a certificate or training attestation include recovery from the equipment of Art. 8(2), 8(3) and 8(10); recovery from the foam panels of Art. 8(8) is not named, and Art. 8(10) covers only products and equipment outside Art. 8(8). The required qualification is UNKNOWN on the archived text.","evidenceIds":["e1","e3","e4","e5"]}],"timing":[{"text":"Art. 8(8) sets its start date, 1 January 2025, in the first sentence; the second sentence has no date of its own.","evidenceIds":["e1","e2"]}],"limitations":["UNKNOWN: which certificate, training attestation or other proof counts as an appropriate qualification for recovering gas from foam panels. Do not assume that a refrigeration certificate under Art. 10 is sufficient or required. Belgian and regional rules on this point were not checked.","The same sentence stands in Art. 8(9) for foam in laminated boards; that rule is not covered by this record.","Read in the archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda; Art. 8(8) carries the marker C1); the English wording is a translation. Other language versions, the authentic Official Journal text, later amendments and Belgian or regional implementation were not checked.","Research proposition, not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bc8d274-a16b-46c8-8d3f-7c9e24b10004","evidenceIds":["e1"],"note":"Art. 8(8), second sentence, split from the composite record."},{"type":"DEPENDS_ON","target":"lk-1fb258ce-9db7-4d54-a9d9-b15f1ac30f9e","evidenceIds":["e1","e2"],"note":"'Those gases' and the works are defined by the first sentence of Art. 8(8)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e1"],"note":"Art. 8(8), first sentence, of Regulation (EU) 2024/573 starts on 1 January 2025. The second sentence, on the qualification, has no date of its own and is read with the first, because it concerns the gases recovered in the same works. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009

- inputSha256: `f9c4dd2775a4d5a44e080cc948b84c182f74c9c5a7141b7bc9d5070d7e2dc5ab`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (cited), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (context), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (cited), eu-f-gas-regulation-2024-573/p-f6681088731e18249f2fa385 (context), eu-f-gas-regulation-2024-573/p-bb6ddc02ae00df48cda1a69b (context), eu-f-gas-regulation-2024-573/p-aede859d3e3f2c056252a737 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009","kind":"obligation","title":"F-gas relabelling of products and equipment after retrofit with a changed gas","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-5f7515f155a04f1275352373","quote":"Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a4b0924c5eed93d4a4666145","quote":"Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aede859d3e3f2c056252a737","quote":"Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024."}],"actor":{"text":"Not named: the sentence is passive and does not say who must relabel. It concerns products and equipment of the categories in Article 12(1) that must carry the Article 12(1) label; who is responsible depends on the transaction and is not allocated by this text.","evidenceIds":["e1","e2"]},"action":{"text":"When such products or equipment have been retrofitted and their fluorinated greenhouse gases changed, relabel them with updated information as referred to in Article 12(3): that they contain or rely on F-gases, the industry-accepted or chemical name of the gases, the quantity of F-gases (weight and CO2 equivalent, or the design quantity) and their GWP, and where applicable that the gases are in hermetically sealed equipment or the switchgear leakage rate statement.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Both triggers must be met: the product or equipment has been retrofitted and the F-gases have been changed. Other repairs or servicing without a change of gas are not covered by this sentence.","evidenceIds":["e1"]},{"text":"The product or equipment is of a category listed in Article 12(1) (refrigeration, air-conditioning, heat pumps, fire protection, electrical switchgear, aerosols, containers, solvents, organic Rankine cycles).","evidenceIds":["e2"]}],"timing":[{"text":"Article 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Article 38).","evidenceIds":["e6"]},{"text":"Transitional rule: Article 12 of the repealed Regulation (EU) No 517/2014, as applicable on 10 March 2024, continued to apply until 31 December 2024 (Article 37(2)); facts before 1 January 2025 are governed by that earlier article, whose content is not stated in this record (517/2014 not archived). The quantity item in Article 12(3)(c) itself carries the date 1 January 2017.","evidenceIds":["e7"]}],"limitations":["Label form (e.g. the text 'bevat gefluoreerde broeikasgassen', units of weight and CO2 equivalent) is set by Commission Implementing Regulation (EU) 2024/2174, archived as eu-fgas-implementing-regulation-2024-2174; not assessed in this record.","Exemptions and labelling for exempted products (Article 12(2)), relabelling of refilled containers (Article 12(6)) and the manuals and advertising requirement (Article 12(16)) are separate provisions not stated here.","LR5 improvement 2026-12-16: actor restated as not named by the text instead of the product; added the Article 12(1) scope condition, the Article 12(3) content of the updated information the Article 38 application date and the Article 37(2) transitional rule; previous review cleared because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e7"],"note":"Art. 12 of Regulation (EU) 2024/573 applies from 1 January 2025 (Art. 38). Until 31 December 2024 Art. 12 of Regulation (EU) No 517/2014 continued to apply (Art. 37(2)); it is not archived. The date 1 January 2017 in Art. 12(3)(c) comes from the older rule and is not the start of this wording. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b

- inputSha256: `657e1d8e0c4488965c0f263276301ad6e6445ebe1d4e207b72fe03bfe7fd312d`
- dependencyDigests: `{"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005": "b910bbe1afcef46ab3459a7f3780ee40198874b4b63d2ac227f8e118d0402f5a"}`
- passages: eu-f-gas-regulation-2024-573/p-d02b3ed320151f62d82ea898 (context), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (cited), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b","kind":"exception","title":"Precharged equipment Article 19 de minimis exemption","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d683eef18976729a43ce29ed","quote":"Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking marketing products or equipment within Article 19(1)","evidenceIds":["e1"]},"action":{"text":"Article 19 does not apply to undertakings placing less than 10 tonnes CO2-equivalent of HFCs in covered products or equipment on market per year.","evidenceIds":["e1"]},"conditions":[{"text":"Annual aggregate is less than 10 tonnes CO2-equivalent of HFCs placed on the market in the products/equipment described in Article 19(1); exactly 10 tonnes is outside this exemption.","evidenceIds":["e1","e2"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","A contractor below the threshold may still need F-gas portal registration and other declarations or restrictions under distinct provisions; this is not a general exemption."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-a13f7e82-e16a-4db8-9ac3-d0a3b7c10005","evidenceIds":["e1"],"note":"Article 19(6) limits Article 19 applicability, not the general Regulation."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e3","e4","e5"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 19(6) is not among the provisions that Art. 38 lets apply later. For metered dose inhalers the ban of Art. 19(1), from which this exempts, starts on 1 January 2025. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006

- inputSha256: `3ec7f802d9679df5beecc8d48f780ad09e85e2306d3756b1599633ba55d8d91f`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited), eu-f-gas-regulation-2024-573/p-ef8ef78537b4c0dc2cbb41c4 (context), eu-f-gas-regulation-2024-573/p-84e47be6a96f0374bd860480 (cited), eu-f-gas-regulation-2024-573/p-7fe7a9b03eb815628f1e1989 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006","kind":"prohibition","title":"Placing on the market of stationary air-to-air split systems up to 12 kW with F-gases of GWP 150 or more prohibited from 2029","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2029"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"Het is verboden in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 17, c), en punt 19, b), van bijlage IV vermelde apparatuur in bedrijf te stellen, of de daarin vermelde producten te gebruiken, na de respectieve verbodsdatum die in die punten is vermeld, tenzij de exploitant kan aantonen dat:"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"het volgens de relevante veiligheidseisen op de specifieke locatie niet is toegestaan apparatuur te installeren of producten te gebruiken die gefluoreerde broeikasgassen gebruiken met een lager aardopwarmingsvermogen dan overeenkomstig de respectieve bepalingen verboden is, of"},{"id":"e21","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"de apparatuur of het product in de handel is gebracht vóór de relevante verbodsdatum als vermeld in bijlage IV."},{"id":"e22","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-84e47be6a96f0374bd860480","quote":"De exploitant bewaart gedurende ten minste vijf jaar de in lid 19 bedoelde documentatie ter staving"},{"id":"e23","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e24","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e25","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2035"}],"actor":{"text":"Anyone who places the systems on the Union market (Article 3(6)): release for free circulation, first supply or making available to another person in the Union, or use of manufactured equipment for own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Must not place on the market, from 1 January 2029, stationary air-to-air split systems with a rated capacity of up to and including 12 kW that contain, or rely for their functioning on, fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(c)).","evidenceIds":["e1","e2","e3","e13","e16"]},"conditions":[{"text":"Only stationary equipment is covered: point 9 stands under the Annex IV heading for stationary air conditioning and stationary heat pumps. 'Stationary' means normally not in motion during operation (Article 3(20)); mobile equipment (Article 3(21)) is outside this point.","evidenceIds":["e13","e16","e17","e18"]},{"text":"A split system consists of refrigerant-pipe units that form a separate but interconnected unit, with parts of the refrigerant circuit installed and connected at the place of use (Article 3(39)).","evidenceIds":["e15"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. Fixed double-duct air conditioners are covered. Whether 'met twee luchtkanalen' (with two air ducts) also limits the fixed heat pumps is UNKNOWN on the archived Dutch text; point 8 separately lists self-contained heat pumps, which speaks against reading every fixed heat pump as split.","evidenceIds":["e14","e13","e23"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"Equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union, nor exported (Article 11(1), third subparagraph).","evidenceIds":["e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"Commissioning is a separate act with its own rule. Article 13(19) prohibits commissioning equipment of point 9(b) to (f) after the prohibition date, unless the operator can show that safety requirements at the specific location do not allow equipment with a lower-GWP gas, or that the equipment was placed on the market before that date. The operator keeps the supporting documents for at least five years (Article 13(20); lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009).","evidenceIds":["e19","e20","e21","e22"]}],"exceptions":[{"text":"Where necessary to meet safety requirements at the site. 'Safety requirements' are rules on the safe use of F-gases or natural refrigerants, or of equipment with them, that prohibit certain F-gases or their alternatives (Article 3(42)). The label must then state that the equipment may be used only where safety requirements or national safety standards require it (Article 12(15)).","evidenceIds":["e1","e10","e12"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment for which it has been established, under ecodesign requirements adopted under Directive 2009/125/EC, that its life-cycle CO2-equivalent emissions are lower than those of equivalent equipment that meets those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)). It exists only once such an act is adopted; exempted equipment is labelled with the end date of the exemption (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2029.","evidenceIds":["e2","e3"]},{"text":"From 1 January 2035, point 9(d) prohibits placing on the market split systems up to and including 12 kW with any fluorinated greenhouse gas, whatever its GWP, with the same safety exception (lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007).","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW; GWP of 150 or more.","evidenceIds":["e1"]}],"limitations":["This record does not state a ban on installing, using or servicing systems lawfully placed on the market before the date. The Article 13 rules on commissioning and servicing are separate.","No implementing act under Article 11(5) that exempts point 9(c) is in the saved sources. Whether one exists is UNKNOWN. Point 9(a), which already applies from 1 January 2025 to certain single split systems with less than 3 kg of gas and a GWP of 750 or more, is not worked out here.","Source: archived Dutch consolidation of Regulation (EU) 2024/573 (with corrigenda); the English wording is a translation. Other language versions, the authentic Official Journal text and later amendments were not checked. Belgian implementation was not checked.","Research proposition, not an executable compliance rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 9(c) that is 1 January 2029. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b

- inputSha256: `d90171430049f232de1ad23a37649db47b2d2072a01f8a921fbd0468ee71cfc3`
- dependencyDigests: `{"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a"}`
- passages: eu-f-gas-regulation-2024-573/p-d7c1328bc6c06cbbe632c931 (cited), eu-f-gas-regulation-2024-573/p-4ca3b8d70386e4cece29d0cb (cited), eu-f-gas-regulation-2024-573/p-7cd27c8d5630b49354d15a64 (context), eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context), eu-f-gas-regulation-2024-573/p-6975987d39b50a9d12797e28 (cited), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b","kind":"deadline","title":"F-gas leak check interval for middle covered tier","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"bij apparatuur die 50 ton CO2-equivalent of meer, maar minder dan 500 ton CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 10 kg of meer, maar minder dan 100 kg van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"ten minste om de zes maanden of, wanneer in zulke apparatuur een lekkagedetectiesysteem is geïnstalleerd, ten minste om de twaalf maanden;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c)."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"De controles op lekken zoals bedoeld in lid 1 worden uitgevoerd met de volgende frequentie:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Aan de verplichtingen van lid 1 voor mobiele klimaatregelingsapparatuur en warmtepompen, zoals bedoeld in lid 3, punt c), wordt geacht te zijn voldaan indien de mobiele klimaatregelingsapparatuur en de warmtepompen onderworpen worden aan een regelmatige keuringsregeling die lekcontroles omvat."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"er worden inspecties uitgevoerd volgens een regime dat voldoet aan ISO-norm 14520- of EN 15004, en"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"de brandbeveiligingsapparatuur wordt zo vaak als uit hoofde van lid 6 vereist is, geïnspecteerd."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen."},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"Wat betreft de in de punten a) tot en met e) van lid 2 en in de punten a) en b) van dit lid genoemde apparatuur worden de controles verricht door natuurlijke personen die gecertificeerd zijn overeenkomstig artikel 10."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Wat betreft de in lid 3, punt c), genoemde mobiele apparatuur worden de controles verricht door natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Operators and manufacturers of equipment subject to Article 5(1), within the applicable equipment and actor scope of Article 5(2)–(5).","evidenceIds":["e3","e4","e5"]},"action":{"text":"Ensure that leak checks are carried out at least every 6 months, or at least every 12 months if a leakage detection system is installed.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"50 to below 500 tonnes CO2-equivalent Annex I or 10 to below 100 kg Annex II section 1. Article 5(1) must require checks; assess the equipment categories in Article 5(2) and (3), threshold and exemptions before using the interval.","evidenceIds":["e1","e3","e5"]},{"text":"The operator or manufacturer ensures checks; the checks themselves are performed by the certified natural persons for equipment covered by Article 5(3), final subparagraph, or by natural persons with at least the training attestation for Article 5(3)(c) equipment, as Article 5(4) specifies.","evidenceIds":["e3","e10","e11"]}],"exceptions":[{"text":"Until 12 March 2027, Article 5(1) and (6) do not apply to operators of the mobile equipment in Article 5(3)(b) and (c), including qualifying air-conditioning and heat pumps in vans and non-road construction machinery. This operator derogation does not automatically exempt manufacturers.","evidenceIds":["e4","e9","e12"]},{"text":"Article 5(7) deems the Article 5(1) duty satisfied for covered fire-protection equipment if the inspection regime complies with ISO 14520 or EN 15004 and the Article 5(6) frequency is met; for Article 5(3)(c) mobile air conditioning and heat pumps, a regular inspection regime including leak checks satisfies Article 5(1).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"At least every 6 months, or at least every 12 months with an installed leakage detection system, subject to the operator transition in Article 5(5).","evidenceIds":["e2","e4"]}],"limitations":["Article 5(1) includes special exemptions for labelled hermetically sealed equipment and electrical switchgear; check full original criteria, not only the linked trigger summary. Equipment subject to mandatory detector installation under Article 6 cannot omit it merely because Article 5(6) lists an interval without a detector.","Check gas annex classification, mixtures, equipment type, actor, current EU implementing measures and Belgian regional requirements. Research proposition, not an executable compliance rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e3","e5"],"note":"Article 5(6) frequency applies only to checks required by Article 5(1); assess the Article 5 trigger and full exemptions, including the operator transition, before use."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e13","e14","e15"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 5 is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008

- inputSha256: `78e411af759a549ea75499ffb089eda6472007320d18a3be264425a3ba208bf1`
- dependencyDigests: `{"lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007": "3d46a6ef0cbd78732d1b7c17cdb16e8090b9f0f0524a7e0b0f190edd4db74ad4"}`
- passages: eu-f-gas-regulation-2024-573/p-f035e43d85fcbd96c49bcc2c (context), eu-f-gas-regulation-2024-573/p-007e898595e952ff18898ec2 (cited), eu-f-gas-regulation-2024-573/p-b30ff9f2b5c225d8d4686577 (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008","kind":"deadline","title":"Precharged equipment verification report submission threshold","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-007e898595e952ff18898ec2","quote":"Uiterlijk op 30 april 2025 en vervolgens elk jaar dient elke importeur van apparatuur die de in artikel 19 bedoelde voorgevulde apparatuur met ten minste 1 000 ton CO2-equivalent aan fluorkoolwaterstoffen in de handel heeft gebracht, en waarbij die fluorkoolwaterstoffen niet vóór het vullen van de apparatuur in de handel zijn gebracht, bij de Commissie een op grond van artikel 19, lid 3, opgesteld verificatieverslag in."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"}],"actor":{"text":"Importer of Article 19 precharged equipment","evidenceIds":["e1"]},"action":{"text":"Submit Article 19(3) verification report to Commission where threshold and prior-market conditions apply.","evidenceIds":["e1"]},"conditions":[{"text":"Importer places Article 19 precharged equipment containing at least 1,000 tonnes CO2-equivalent of HFCs on the market and those HFCs were not previously placed on the market before filling; both conditions must be satisfied.","evidenceIds":["e1","e2"]}],"timing":[{"text":"30 April 2025 and annually thereafter.","evidenceIds":["e1"]}],"limitations":["Conditional relevance: an HVAC/construction undertaking may itself be the relevant importer, manufacturer, first placer or supplier; its business sector alone does not establish that role. Ordinary installation of equipment already lawfully placed on the EU market does not by itself trigger first-placement/import obligations. Verify the actual transaction, product and operator role; no default legal compliance determination.","Source basis: Regulation (EU) 2024/573, archived Dutch text; official EUR-Lex https://eur-lex.europa.eu/eli/reg/2024/573/oj and Commission stakeholder guidance https://climate.ec.europa.eu/areas-action/fluorinated-greenhouse-gases/stakeholder-obligations/f-gases-equipment-and-products_en. Research only; independent review and any subsequent amendments remain to be checked.","Archived Dutch Article 26(7) says annually after 30 April 2025; the official English text states 30 April 2025 without repeating the annual phrase in this paragraph. Article 19(3) expressly requires annual verification. Do not infer the final recurring submission rule from one language alone; check current corrigenda and Commission reporting guidance before application."],"relationships":[{"type":"DEPENDS_ON","target":"lk-09b3e1a7-e16a-4db8-9ac3-d0a3b7c10007","evidenceIds":["e1"],"note":"The report is the verification report issued pursuant to Article 19(3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-30","evidenceIds":["e1"],"note":"Art. 26(7) of Regulation (EU) 2024/573 sets the first verification report for 30 April 2025 at the latest, then every year. This is the first deadline, not the entry into force of the Regulation (11 March 2024); a report could be made before it. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e731b69a-e25a-4b13-8c40-8df9b31c000f

- inputSha256: `59765ecbbc089ad69be490e83296c4a78a9f6bc940edba93a08b9c802c5529d9`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e731b69a-e25a-4b13-8c40-8df9b31c000f","kind":"exception","title":"Repair parts for existing restricted F-gas equipment","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verhoging van de capaciteit van het product of de apparatuur;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking placing repair or service parts on market","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May place necessary repair/service parts for existing Annex IV equipment on market if repair does not increase capacity, gas charge or GWP.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Existing Annex IV equipment; necessary repair or servicing parts; no increase of specified parameters.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Check equipment classification, gas annex, role, exemptions, applicable implementing acts and Belgian implementation.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e5","e6","e7"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 11(1), second subparagraph, is not among the provisions that Art. 38 lets apply later. The exception has effect for each product group from the date of its ban in Annex IV. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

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

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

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

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d84a91e0-a39d-4c72-9b56-8e21d4f9a010, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006, lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006, lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008)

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

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006, lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008)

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

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (cited by lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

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

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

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

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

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

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d, lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007, lk-d73c1a8e-c7b1-48d3-9a2e-b7c1d9a30008, lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b, lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b, lk-e731b69a-e25a-4b13-8c40-8df9b31c000f)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### eu-f-gas-regulation-2024-573 p-0296d85f93483ea16f598fb3 (context by lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007)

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

### eu-f-gas-regulation-2024-573 p-b108ad28af82be5833c0044f (cited by lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007)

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

### eu-f-gas-regulation-2024-573 p-47831c3dfbd6377bff4ab8d6 (context by lk-c4b8e3d1-e4b7-4a2d-9f31-c1b8d7a20007)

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

### eu-f-gas-regulation-2024-573 p-4c80839fd87006e9be3cee09 (context by lk-c71e2a9b-e31c-46a9-8db7-d31a6f2c0007)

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

### eu-f-gas-regulation-2024-573 p-aa659c85502089811022d3b2 (cited by lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-d84a91e0-a39d-4c72-9b56-8e21d4f9a010)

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

### eu-f-gas-regulation-2024-573 p-0544b893f398c4d415cb59fa (context by lk-c91d4e08-e25a-4b13-8c40-8df9b31c000e, lk-d84a91e0-a39d-4c72-9b56-8e21d4f9a010)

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

### eu-f-gas-regulation-2024-573 p-f6681088731e18249f2fa385 (context by lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009)

```text
Artikel 20, lid 2, artikel 20, lid 3, en artikel 23, lid 5, zijn van toepassing met ingang van 3 maart 2025 voor het in het vrije verkeer brengen zoals bedoeld in artikel 201 van Verordening (EU) nr. 952/2013 en voor alle andere invoerprocedures en voor uitvoer.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
GEFLUOREERDE BROEIKASGASSEN ZOALS BEDOELD IN ARTIKEL 2, PUNT A) ( 8 ) — FLUORKOOLWATERSTOFFEN, PERFLUORKOOLWATERSTOFFEN EN ANDERE GEFLUOREERDE VERBINDINGEN
Stof
GWP (1)
GWP over 20 jaar (2)enkel voor informatiedoeleinden
Industriële benaming
Chemische naam
(triviale naam)
Molecuulformule
Deel 1: fluorkoolwaterstoffen (HFK’s)
HFC-23
trifluormethaan (fluoroform)
CHF3
14 800
12 400
HFK-32
difluormethaan
CH2F2
```

### eu-f-gas-regulation-2024-573 p-bb6ddc02ae00df48cda1a69b (context by lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009)

```text
Artikel 37
Intrekking en overgangsbepalingen
1.
Verordening (EU) nr. 517/2014 wordt ingetrokken.
2.
```

### eu-f-gas-regulation-2024-573 p-aede859d3e3f2c056252a737 (cited by lk-cf8a1d52-a16b-46c8-8d3f-7c9e24b10009, lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-d9283f61-0c9d-4ad2-91b5-ade8b4e1000b, lk-e0982a4d-0c9d-4ad2-91b5-ade8b4e10009)

```text
Artikel 12 van Verordening (EU) nr. 517/2014 zoals van toepassing op 10 maart 2024 blijft van toepassing tot en met 31 december 2024.
3.
```

### eu-f-gas-regulation-2024-573 p-f035e43d85fcbd96c49bcc2c (context by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008)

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

### eu-f-gas-regulation-2024-573 p-007e898595e952ff18898ec2 (cited by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008)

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

### eu-f-gas-regulation-2024-573 p-b30ff9f2b5c225d8d4686577 (cited by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007, lk-e71f8a2c-a72c-4bd9-8e61-dc39a7b20008)

```text
a)
op grond van Richtlijn 2003/87/EG, of
b)
overeenkomstig de wetgeving van de betrokken lidstaat om financiële staten te verifiëren.
De in artikel 16, lid 2, punt c), bedoelde transacties worden geverifieerd ongeacht de hoeveelheden in kwestie.
De Commissie kan een onderneming verzoeken om de waarheidsgetrouwheid van haar rapportage, met een redelijke mate van zekerheid, te laten bevestigen door een onafhankelijke auditor, ongeacht de hoeveelheden in kwestie, indien dat nodig is om te bevestigen dat die onderneming voldoet aan de voorschriften van deze verordening.
De Commissie kan door middel van uitvoeringshandelingen de nadere gegevens van de verificatie van rapporten en van de accreditatie van auditors specificeren. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
9.
De in dit artikel bedoelde rapportage en verificatie gebeuren via het F-gasportaal.
De Commissie kan door middel van uitvoeringshandelingen de vorm voor het indienen van de in dit artikel bedoelde verslagen vaststellen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-8c2bac1253f4d81602d970e0 (context by lk-d4c2b9f1-a72c-4bd9-8e61-dc39a7b20007)

```text
Artikel 27
Verzameling van emissiegegevens
De lidstaten stellen rapportagesystemen voor de in deze verordening bedoelde relevante sectoren in, met als doel gegevens over emissies te verzamelen.
De lidstaten maken, waar passend, de registratie van de overeenkomstig artikel 7 verzamelde informatie via een gecentraliseerd elektronisch systeem mogelijk.
De Commissie kan richtsnoeren verstrekken voor het ontwerp van het gecentraliseerde elektronische systeem door de lidstaten.
HOOFDSTUK VII
Handhaving
```

### eu-f-gas-regulation-2024-573 p-dc213f520dbafc20b312bb1a (context by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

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

### eu-f-gas-regulation-2024-573 p-0510d2333c24008666f55ff0 (cited by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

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

### eu-f-gas-regulation-2024-573 p-68c90cf2a98151712327a058 (context by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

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

### eu-f-gas-regulation-2024-573 p-f3487d3d62031ab0afd03a52 (context by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
Artikel 9
Regelingen voor uitgebreide producentenverantwoordelijkheid
Onverminderd bestaande regelingen voor uitgebreide producentenverantwoordelijkheid zorgen de lidstaten ervoor dat de financieringsverplichtingen voor afgedankte elektrische en elektronische apparatuur zoals bedoeld in de artikelen 12 en 13 van Richtlijn 2012/19/EU uiterlijk op 31 december 2027 de financiering van de terugwinning omvatten, en de recycling, regeneratie of vernietiging, van de in de bijlagen I en II bij deze verordening vermelde gefluoreerde broeikasgassen uit producten en apparatuur die die gassen bevatten, die elektrische en elektronische apparatuur zijn in de zin van Richtlijn 2012/19/EU en die vanaf 11 maart 2024 in de handel zijn gebracht.
De lidstaten informeren de Commissie over de genomen maatregelen.
```

### eu-f-gas-regulation-2024-573 p-e1bd7d07dba2dcd75fae0e50 (cited by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
Artikel 10
Certificering en opleiding
1.
▼C2
Natuurlijke personen worden gecertificeerd voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, lid 1, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
installatie, onderhoud of service, reparatie of buitengebruikstelling van de in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), bedoelde apparatuur;
b)
controles op lekken van de apparatuur bedoeld in artikel 5, lid 2, punten a) tot en met e), en in artikel 5, lid 3, punten a) en b);
c)
terugwinning uit de in artikel 8, lid 2, en in Artikel 8, lid 3, punt a), vermelde apparatuur.
▼C2
Natuurlijke personen zijn ten minste houder van een opleidingsattest voor het uitvoeren van de volgende activiteiten waarbij gefluoreerde broeikasgassen in de zin van artikel 4, lid 7, artikel 5, lid 1, en artikel 8, leden 1 en 10, die de daarin gespecificeerde gefluoreerde broeikasgassen bestrijken, of waarbij relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn:
▼B
a)
onderhoud of service dan wel reparatie van klimaatregelingsapparatuur in motorvoertuigen die binnen het toepassingsgebied van Richtlijn 2006/40/EG valt, en terugwinning van gefluoreerde broeikasgassen uit dergelijke apparatuur;
b)
terugwinning van gefluoreerde broeikasgassen uit de in artikel 8, lid 3, punten b) en c), en in artikel 8, lid 10, tweede alinea, vermelde apparatuur;
c)
```

### eu-f-gas-regulation-2024-573 p-5e52f37ed1fa5b543d73083d (context by lk-dbd04af8-35d7-4267-9245-3ef7dd3a459a)

```text
onderhoud of service, reparatie en controles op lekken van de in artikel 5, lid 3, punt c), vermelde apparatuur.
2.
Rechtspersonen worden gecertificeerd in de zin van artikel 4, lid 7, dat de daarin gespecificeerde gefluoreerde broeikasgassen bestrijkt, voor de installatie, het onderhoud of de service, de reparatie of de buitengebruikstelling van de in artikel 5, lid 2, punten a) tot en met e), en in artikel 5, lid 3, punten a) en b), vermelde apparatuur waarbij gefluoreerde broeikasgassen of relevante alternatieven voor gefluoreerde broeikasgassen, met inbegrip van natuurlijke koelmiddelen, indien relevant, betrokken zijn.
3.
Binnen één jaar na de inwerkingtreding van de in lid 8 bedoelde uitvoeringshandeling stellen de lidstaten certificeringsprogramma’s, met inbegrip van evaluatieprocedures, vast of passen zij die aan en zorgen zij ervoor dat er opleidingen over praktische vaardigheden en theoretische kennis beschikbaar zijn voor natuurlijke personen die de in lid bedoelde activiteiten uitvoeren. De lidstaten zorgen er ook voor dat er opleidingsprogramma’s voor het verkrijgen van opleidingsattesten overeenkomstig lid 1, tweede alinea, beschikbaar zijn.
4.
Binnen één jaar na de inwerkingtreding van de in lid 8 bedoelde uitvoeringshandeling stellen de lidstaten certificeringsprogramma’s voor de in lid 2 bedoelde rechtspersonen vast of passen zij die aan.
5.
De in lid 3 bedoelde certificeringsprogramma’s en opleidingen over praktische vaardigheden en theoretische kennis hebben betrekking op het volgende:
a)
geldende voorschriften en technische normen;
b)
emissiepreventie;
c)
terugwinning van in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen;
d)
veilig omgaan met apparatuur van het type en de omvang waarvoor het certificaat geldt;
e)
veilig omgaan met apparatuur die ontvlambare of giftige gassen bevat of onder hoge druk ’werkt, of andere relevante risico’s met zich meebrengt;
f)
```

### eu-f-gas-regulation-2024-573 p-d02b3ed320151f62d82ea898 (context by lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b)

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

### eu-f-gas-regulation-2024-573 p-d683eef18976729a43ce29ed (cited by lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b)

```text
6.
Dit artikel is niet van toepassing op ondernemingen die per jaar minder dan 10 ton CO2-equivalent aan fluorkoolwaterstoffen in de in lid 1 vermelde producten of apparatuur in de handel brengen.
```

### eu-f-gas-regulation-2024-573 p-b60938ae851225d69f19cce3 (context by lk-e1d7a3b8-c7b1-48d3-9a2e-b7c1d9a3000b)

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

### eu-f-gas-regulation-2024-573 p-ef8ef78537b4c0dc2cbb41c4 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-84e47be6a96f0374bd860480 (cited by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-7fe7a9b03eb815628f1e1989 (context by lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006)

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

### eu-f-gas-regulation-2024-573 p-d7c1328bc6c06cbbe632c931 (cited by lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b)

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

### eu-f-gas-regulation-2024-573 p-4ca3b8d70386e4cece29d0cb (cited by lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b)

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

### eu-f-gas-regulation-2024-573 p-7cd27c8d5630b49354d15a64 (context by lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b)

```text
De Commissie kan door middel van uitvoeringshandelingen vereisten vaststellen voor de controles op lekken die overeenkomstig lid 1 voor elk type apparatuur zoals bedoeld in de leden 2 en 3 moeten worden uitgevoerd, en de apparatuuronderdelen identificeren die het meest waarschijnlijk zullen lekken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-390bfea214050a4fa659cf79 (context by lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b)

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

### eu-f-gas-regulation-2024-573 p-6975987d39b50a9d12797e28 (cited by lk-e4b2f6d1-e25a-4b13-8c40-8df9b31c000b)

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

