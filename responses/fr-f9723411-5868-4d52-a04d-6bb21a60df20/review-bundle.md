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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d

- inputSha256: `c6a106ce1521264ba8658c36711af59ff228cfcfd605c31f6ae2212190a5b585`
- dependencyDigests: `{"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "e71bd125620d1d698b92b794fee12e8033b430fdfa0d737043051a0753aeccda"}`
- passages: eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-eb099de30b055b5ccf975f9e (cited), eu-f-gas-regulation-2024-573/p-390bfea214050a4fa659cf79 (context), eu-f-gas-regulation-2024-573/p-6975987d39b50a9d12797e28 (cited), eu-f-gas-regulation-2024-573/p-d7c1328bc6c06cbbe632c931 (cited), eu-f-gas-regulation-2024-573/p-4ca3b8d70386e4cece29d0cb (cited), eu-f-gas-regulation-2024-573/p-7cd27c8d5630b49354d15a64 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d","kind":"deadline","title":"Post-repair F-gas leak check by a certified person (Article 4(5))","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-eb099de30b055b5ccf975f9e","quote":"Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd, zorgen de exploitanten van de apparatuur ervoor dat, wanneer een lek in de apparatuur is gerepareerd, de apparatuur op z’n vroegst nadat een bedrijfstijd van 24 uur is verstreken maar in elk geval binnen één maand na de reparatie door een overeenkomstig artikel 10 gecertificeerde natuurlijke persoon wordt gecontroleerd om na te gaan of de reparatie doeltreffend is geweest."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-eb099de30b055b5ccf975f9e","quote":"Voor mobiele apparatuur zoals bedoeld in artikel 5, lid 3, punten a), b) en c), kan direct na een reparatie een lekcontrole worden uitgevoerd."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Exploitanten en fabrikanten van apparatuur die 5 ton of meer CO2-equivalent van de in bijlage I vermelde gefluoreerde broeikasgassen bevat, of 1 kg of meer van de in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen, die niet in schuimen zijn opgenomen, zorgen ervoor dat de apparatuur op lekkage wordt gecontroleerd."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Tot 12 maart 2027 zijn de leden 1 en 6 niet van toepassing op exploitanten van mobiele apparatuur uit hoofde van lid 3, punten b) en c)."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"koeleenheden van lichte koelvoertuigen, van gekoelde intermodale containers met inbegrip van reefers, en van gekoelde treinwagons;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d7c1328bc6c06cbbe632c931","quote":"klimaatregelingsapparatuur en warmtepompen in zware voertuigen, bestelwagens, niet voor de weg bestemde mobiele machines die worden gebruikt voor landbouw-, mijnbouw- en bouwactiviteiten, treinen, metro’s, trams en vliegtuigen."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-4ca3b8d70386e4cece29d0cb","quote":"Wat betreft de in lid 3, punt c), genoemde mobiele apparatuur worden de controles verricht door natuurlijke personen die houder zijn van minimaal een opleidingsattest overeenkomstig artikel 10, lid 1, tweede alinea."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Hermetisch gesloten apparatuur wordt niet op lekken gecontroleerd, mits die is geëtiketteerd als hermetisch gesloten apparatuur en aan een van de volgende voorwaarden voldoet:"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-6975987d39b50a9d12797e28","quote":"Een elektrische schakelinrichting wordt niet op lekken gecontroleerd mits die voldoet aan een van de volgende voorwaarden:"}],"actor":{"text":"Operator of equipment that must be checked for leaks under Article 5(1)","evidenceIds":["e1"]},"action":{"text":"When a leak in the equipment has been repaired, ensure that a natural person certified in accordance with Article 10 checks the equipment to verify that the repair has been effective.","evidenceIds":["e1"]},"conditions":[{"text":"The equipment must be subject to leak checks under Article 5(1): equipment containing 5 tonnes CO2-equivalent or more of Annex I F-gases, or 1 kg or more of Annex II part 1 gases, not contained in foams, of the stationary and mobile types listed in Article 5(2) and (3), and not exempted by the Article 5(1) rules for labelled hermetically sealed equipment and electrical switchgear (stated in lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e); and a leak in it has been repaired.","evidenceIds":["e1","e3","e8","e9"]},{"text":"Transition: until 12 March 2027, Article 5(1) and (6) do not apply to operators of the mobile equipment of Article 5(3)(b) (refrigeration units of light refrigerated vehicles, refrigerated intermodal containers including reefers and refrigerated rail wagons) and Article 5(3)(c) (air conditioning and heat pumps in heavy vehicles, vans, non-road mobile machinery used for agriculture, mining and construction, trains, metros, trams and aircraft); for those operators the Article 4(5) post-repair check, which applies where Article 5(1) requires leak checks, does not arise before that date.","evidenceIds":["e4","e5","e6","e1"]},{"text":"Qualification: Article 4(5) requires a natural person certified in accordance with Article 10. For Article 5(3)(c) mobile equipment, Article 5(4) lets the ordinary Article 5(1) checks be carried out by persons holding at least a training attestation under Article 10(1), second subparagraph; whether that attestation also suffices for the Article 4(5) post-repair check is not settled by the archived text and stays unknown. This record keeps the Article 4(5) wording.","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"For the mobile equipment of Article 5(3)(a), (b) and (c), the leak check may be carried out immediately after the repair instead of after 24 operating hours.","evidenceIds":["e2"]}],"timing":[{"text":"At the earliest after 24 operating hours, and in any case within one month after the repair (Article 5(3)(a) to (c) mobile equipment: may be checked immediately after the repair).","evidenceIds":["e1","e2"]}],"limitations":["The duty to repair a detected leak without undue delay (Article 4(5), first subparagraph) and the Article 5(7) deemed-compliance rule for mobile air conditioning in a regular inspection scheme are not stated in this record; their effect on the post-repair check is not assessed.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; the authentic Official Journal text, later amendments and implementing or national rules are not archived and stay unknown. Check gas annex classification, equipment category and role before use.","Research draft from archived passages. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: bound the Article 5(1) trigger with its thresholds and exemptions, added the Article 5(5) transition to 12 March 2027 for Article 5(3)(b) and (c) mobile equipment with those categories, separated the immediate-check exception from the timing, and recorded the open Article 4(5)/5(4) qualification question; DEPENDS_ON link to the Article 5(1) trigger record."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e1","e3"],"note":"Article 4(5) applies only 'Indien apparatuur uit hoofde van artikel 5, lid 1, op lekken moet worden gecontroleerd', the leak-check trigger recorded in the target."}]}
```

## lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007

- inputSha256: `6c26059180c656f85cce299957d2a1a4dd52d0bf9e815e1944fc35918ec7c9fc`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-aa659c85502089811022d3b2 (cited), eu-f-gas-regulation-2024-573/p-0544b893f398c4d415cb59fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007","kind":"prohibition","title":"SF6 for maintenance or servicing of electrical switchgear must be reclaimed or recycled from 2035 (Article 13(7))","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Met ingang van 1 januari 2035 is het gebruik van SF6 voor het onderhoud of de service van elektrische schakelapparatuur verboden tenzij die zijn geregenereerd of gerecycled, behalve als wordt aangetoond dat geregenereerd of gerecycled SF6:"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"om technische redenen niet kunnen worden gebruikt, of"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"niet beschikbaar zijn in geval van een noodreparatie."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"Dit lid is niet van toepassing op militaire apparatuur."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aa659c85502089811022d3b2","quote":"In dergelijke gevallen verstrekt de gebruiker de bevoegde autoriteit van de betrokken lidstaat of de Commissie op verzoek bewijsmateriaal ter rechtvaardiging van het gebruik."}],"actor":{"text":"User of SF6 for the maintenance or servicing of electrical switchgear","evidenceIds":["e1","e5"]},"action":{"text":"From 1 January 2035, do not use SF6 for the maintenance or servicing of electrical switchgear unless the SF6 has been reclaimed or recycled.","evidenceIds":["e1"]},"exceptions":[{"text":"SF6 that is not reclaimed or recycled may be used where it is shown that reclaimed or recycled SF6 (a) cannot be used for technical reasons, or (b) is not available in the case of an emergency repair. In those cases the user provides, on request, evidence justifying the use to the competent authority of the Member State concerned or to the Commission.","evidenceIds":["e1","e2","e3","e5"]},{"text":"Article 13(7) does not apply to military equipment.","evidenceIds":["e4"]}],"timing":[{"text":"From 1 January 2035; not in force on 23 December 2026.","evidenceIds":["e1"]}],"limitations":["Check the Article 3 definitions of reclaimed and recycled gases, equipment classification, applicable implementing acts and Belgian implementation. The Article 13(6) Commission exemption route covers only Article 13(4) and (5), not paragraph 7.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; the authentic Official Journal text and later amendments are not archived and stay unknown. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: replaced 'virgin SF6' by the Article 13(7) test (SF6 not reclaimed or recycled), quoted the on-request evidence duty of the user and separated the military-equipment exclusion."]}
```

## lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005

- inputSha256: `6ea57ac5f068256e19f0d4b9289a0ffddbe5979b02a2b9ab61320e4de5fc51fc`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005","kind":"prohibition","title":"Placing on the market of air-to-water split systems up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2027"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"}],"actor":{"text":"Undertaking placing the air-to-water split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2027, air-to-water split systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(b)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(b), under the point 9 heading for split air-conditioning equipment and heat pumps, covers air-to-water split systems with a rated capacity up to and including 12 kW and a GWP of 150 or more (inclusive).","evidenceIds":["e15","e1","e13"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9).","evidenceIds":["e14"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)). Commission Implementing Regulation (EU) 2026/2486 (indoor-installed monoblock heat pumps) is listed in the project's acquisition list and reported by a GPT-6.2 review as an exemption touching point 9(b) for certain indoor double-ducted air-to-water monoblock heat pumps; it is not archived, so its existence, Annex IV point, scope, conditions, period and labelling stay unknown, and it is not a general derogation for air-to-water split systems.","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2027 (not yet reached on 23 December 2026). From 1 January 2035, point 9(d) prohibits split systems up to and including 12 kW containing any F-gas (lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(b) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the unarchived Implementing Regulation (EU) 2026/2486 as unknown and the separate Article 13(19) commissioning rule."]}
```

## lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007

- inputSha256: `9dc1be44397493fbd50111ebdcbc29682dfab55bd3759c5bf162571cf930dfe3`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007","kind":"prohibition","title":"Placing on the market of split systems up to 12 kW containing any F-gas prohibited from 2035","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2035"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"}],"actor":{"text":"Undertaking placing the split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2035, split air-conditioning and heat-pump systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases, whatever their GWP (Article 11(1) with Annex IV point 9(d)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(d), under the point 9 heading for split air-conditioning equipment and heat pumps, covers split systems with a rated capacity up to and including 12 kW containing or relying on any fluorinated greenhouse gas; it sets no GWP threshold.","evidenceIds":["e15","e1","e13"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9).","evidenceIds":["e14"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(d) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2035. Earlier GWP-specific steps for the same capacity class are separate records: point 9(b) (air-to-water, GWP 150 or more, from 1 January 2027, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005) and point 9(c) (air-to-air, GWP 150 or more, from 1 January 2029, lk-e24c7a19-a37b-4ce2-9d81-b6c21f3a0006).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(d) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the earlier 9(b) and 9(c) steps and the separate Article 13(19) commissioning rule."]}
```

## lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003

- inputSha256: `68b187450294617fb316d23df43f8806867de90de596e04e67a40c074da0b757`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-429321872cd9df13cd0e37d3 (context), eu-cyber-resilience-act-2024-2847/p-eaa4f3e5c048ef61db54fb1c (cited), eu-cyber-resilience-act-2024-2847/p-d445853fecedb4d36358a8b3 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003","kind":"obligation","title":"CRA importer or distributor treated as manufacturer","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-eaa4f3e5c048ef61db54fb1c","quote":"Een importeur of distributeur wordt voor de toepassing van deze verordening als een fabrikant beschouwd en moet aan de artikelen 13 en 14 voldoen wanneer die importeur of distributeur een product met digitale elementen onder zijn naam of merk in de handel brengt of een ingrijpende wijziging uitvoert aan een reeds in de handel gebrachte product met digitale elementen."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;"},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;"}],"actor":{"text":"Importer or distributor as defined in CRA Article 3(16)-(17).","evidenceIds":["e1","e6","e7"]},"action":{"text":"Be considered a manufacturer and be subject to Articles 13 and 14 in accordance with Article 21.","evidenceIds":["e1"]},"conditions":[{"text":"The importer or distributor places a covered product with digital elements on the market under its own name or trademark, or substantially modifies such a product already placed on the market.","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"General application from 11 December 2027; Article 14 reporting applies from 11 September 2026 and Chapter IV from 11 June 2026. Article 69(2)-(3) separately addresses products placed on the market before 11 December 2027.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Conditional relevance for Belgian construction and maintenance undertakings that actually market, import, distribute, repair or modify covered connected equipment, for example building automation or smart controls. Mere use of Flie or a connected device does not establish an economic operator role. Verify transaction, product scope and the applicable legal date; do not treat the future general duties as current on 13 December 2026.","Research only: CRA Regulation (EU) 2024/2847, https://eur-lex.europa.eu/eli/reg/2024/2847/oj. Check Article 2 exclusions, Article 3 definitions, Articles 69 and 71 and any current amendments or sector-specific legislation. Independent final-digest review required.","Article 21 itself applies under the general application date. Do not infer that it independently accelerates manufacturer status before that date; assess any independently applicable Article 14 duty and actual manufacturer status separately. Article 22 addresses other persons who substantially modify a product; routine repair is not automatically substantial modification."]}
```

## lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000

- inputSha256: `326cf2ad21937ee4642928f2da3433739bec2258f092a41596012960f9dfc7e5`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-dcd18c1a05c3cdc7011bbb5b (context), eu-cyber-resilience-act-2024-2847/p-06e14e157108e240e7387bd8 (cited), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000","kind":"exception","title":"CRA identical replacement spare parts","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-06e14e157108e240e7387bd8","quote":"Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."}],"actor":{"text":"Economic operator making qualifying replacement spare parts available on the market.","evidenceIds":["e1"]},"action":{"text":"The CRA excludes spare parts made available to replace identical components in products with digital elements when manufactured to the same specifications as the components being replaced.","evidenceIds":["e1"]},"conditions":[{"text":"Both identity of the replaced component and identical manufacturing specifications must be established; a functionally similar but differently specified component is not established to satisfy this exclusion.","evidenceIds":["e1"]}],"timing":[{"text":"General application from 11 December 2027; Article 14 reporting applies from 11 September 2026 and Chapter IV from 11 June 2026. Article 69(2)-(3) separately addresses products placed on the market before 11 December 2027.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Conditional relevance for Belgian construction and maintenance undertakings that actually market, import, distribute, repair or modify covered connected equipment, for example building automation or smart controls. Mere use of Flie or a connected device does not establish an economic operator role. Verify transaction, product scope and the applicable legal date; do not treat the future general duties as current on 13 December 2026.","Research only: CRA Regulation (EU) 2024/2847, https://eur-lex.europa.eu/eli/reg/2024/2847/oj. Check Article 2 exclusions, Article 3 definitions, Articles 69 and 71 and any current amendments or sector-specific legislation. Independent final-digest review required.","This is an exception to CRA product scope, not a repair authorization, warranty determination or exemption from other EU or Belgian product-safety law. The older-product transition does not override the requirement that the spare part be within the scope of Article 2(6)."]}
```

## lk-ea564b13-e25a-4b13-8c40-8df9b31c0004

- inputSha256: `7cec91c339ac4253c83ba542229cce09b6829f919ccf9b4f540a8abc7d2b306f`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-163ade5495d7e55935bb6611 (context), eu-cyber-resilience-act-2024-2847/p-6b5a9e609d737f4bb54f81cb (cited), eu-cyber-resilience-act-2024-2847/p-66230cc8552216358194c877 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea564b13-e25a-4b13-8c40-8df9b31c0004","kind":"prohibition","title":"CRA importer nonconformity hold","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-6b5a9e609d737f4bb54f81cb","quote":"Wanneer een importeur van mening is of redenen heeft om aan te nemen dat een product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met deze verordening, brengt de importeur het product niet in de handel voordat dat product of de door de fabrikant ingestelde processen in overeenstemming zijn gebracht met deze verordening."},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;"}],"actor":{"text":"EU-established importer as defined in Article 3(16) of a covered product bearing the name or trademark of a person established outside the EU.","evidenceIds":["e1","e6"]},"action":{"text":"Do not place the product on the market until the product or manufacturer's processes are brought into conformity.","evidenceIds":["e1"]},"conditions":[{"text":"The importer considers or has reason to believe the covered product or manufacturer's processes do not comply with the CRA; assess before placing on the market.","evidenceIds":["e1","e6"]}],"timing":[{"text":"General application from 11 December 2027; Article 14 reporting applies from 11 September 2026 and Chapter IV from 11 June 2026. Article 69(2)-(3) separately addresses products placed on the market before 11 December 2027.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Conditional relevance for Belgian construction and maintenance undertakings that actually market, import, distribute, repair or modify covered connected equipment, for example building automation or smart controls. Mere use of Flie or a connected device does not establish an economic operator role. Verify transaction, product scope and the applicable legal date; do not treat the future general duties as current on 13 December 2026.","Research only: CRA Regulation (EU) 2024/2847, https://eur-lex.europa.eu/eli/reg/2024/2847/oj. Check Article 2 exclusions, Article 3 definitions, Articles 69 and 71 and any current amendments or sector-specific legislation. Independent final-digest review required.","Article 19(3) separately requires notification for significant cybersecurity risk; this proposition covers the nonconformity hold only. Ordinary purchase of a product already placed on the EU market is not itself first placement by an importer."]}
```

## lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006

- inputSha256: `fb318b7d1aca83cdd3276ece800fa268491619322a60a0807cfed0375c618373`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (cited), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-4c80839fd87006e9be3cee09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006","kind":"prohibition","title":"Placing on the market of chillers up to 12 kW containing any F-gas prohibited from 2032","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2032"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e8c5f27562e6df05f06534a0","quote":"Chillers die het volgende bevatten of nodig hebben voor hun werking:"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden"}],"actor":{"text":"Undertaking placing the chillers on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2032, chillers with a rated capacity of at most 12 kW that contain or rely for their functioning on fluorinated greenhouse gases, whatever their GWP (Article 11(1) with Annex IV point 7(c)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A chiller is a separate system whose main function is to cool a heat-transfer fluid (such as water, glycol, brine or CO2) for refrigeration, process, storage or comfort purposes (Article 3). Annex IV point 7 covers chillers containing or relying on the listed gases; point 7(c) applies to rated capacity of at most 12 kW (inclusive) and to any fluorinated greenhouse gas, with no GWP threshold.","evidenceIds":["e14","e13","e1"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 7(c) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2032. Before then, point 7(b) separately prohibits chillers of at most 12 kW with F-gases of GWP 150 or more from 1 January 2027 (not stated in this record); the 2032 step is not in force on 23 December 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity at most 12 kW.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 7(c) is in the saved sources; none is assumed. Implementing Regulation (EU) 2026/286 (semiconductor-manufacturing chillers) is listed in the project's acquisition list for points 7(b) and 7(d), not 7(c); it is not archived and stays unknown. Servicing existing chillers is not prohibited by this point.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and chiller definitions and the point 7 heading; added the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the earlier 7(b) step and the separate Article 13(19) commissioning rule."]}
```

## lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b

- inputSha256: `a31147968ddf9c5d811f4bacd240c3d5ff432122637129dbd7170639f4af3b81`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b","kind":"prohibition","title":"Placing on the market of other self-contained air conditioning and heat pumps (not chillers, not points 8(a) to 8(d)) with F-gases of GWP 150 or more prohibited from 2030","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2030"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verhoging van de capaciteit van het product of de apparatuur;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas."},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW"}],"actor":{"text":"Person placing covered equipment on market","evidenceIds":["e1","e4"]},"action":{"text":"Article 11(1) prohibits, from the date in Annex IV, placing on the market the products and equipment listed there; Annex IV point 8(e) lists other self-contained air-conditioning equipment and heat pumps, other than chillers and other than equipment covered by points 8(a) to 8(d), containing F-gases with GWP of 150 or more.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"Point 8 covers self-contained air-conditioning equipment and heat pumps excluding chillers. Point 8(e) ('andere ...') is read as the residual category of point 8: equipment covered by points 8(a) (movable plug-in room air conditioning), 8(b) and 8(c) (up to 12 kW) and 8(d) (above 12 kW but not above 50 kW) follows those points and their own dates.","evidenceIds":["e7","e1","e14","e15","e16"]},{"text":"Classification: Annex IV footnote (1) treats fixed heat pumps and double-duct air-conditioning equipment as \"split\" (point 9) and subjects them to the same requirements, so such equipment falls under point 9 rather than point 8(e).","evidenceIds":["e8"]}],"exceptions":[{"text":"Safety exception: where safety requirements on site preclude F-gases with GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market, provided the repair or service does not lead to (a) an increase in the capacity of the product or equipment, (b) an increase in the quantity of F-gas in it, or (c) a change of F-gas type that increases the GWP of the gas used (Article 11(1), second subparagraph).","evidenceIds":["e5","e11","e12","e13"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements.","evidenceIds":["e6"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)). No implementing act exempting point 8(e) is in the saved sources; none is assumed.","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 1 January 2030.","evidenceIds":["e3","e4"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Verify the equipment category against points 8(a) to 8(d) and point 9, and subsequent amendments and corrigenda (not archived; unknown).","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: quoted the point 8 heading (chillers excluded) and stated the residual 8(e) scope against points 8(a) to 8(d); added Annex IV footnote (1), the Article 11(1) points a to c for repair parts, the Article 11(5) implementing-act route with Article 12(2) labelling and the separate Article 13(19) commissioning rule."]}
```

## lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005

- inputSha256: `fda0c1e2594bb671ea60c94820de4d1762884fccd0736268dc564d19ef220a68`
- dependencyDigests: `{"lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004": "cd40f8921abb5072f9adc0d5477407df4c77a9778b92f034bb2d5a7689a986db"}`
- passages: eu-f-gas-regulation-2024-573/p-2071a4eeb35607c0ab541495 (context), eu-f-gas-regulation-2024-573/p-d69e94f822684243af53b00b (cited), eu-f-gas-regulation-2024-573/p-0296d85f93483ea16f598fb3 (context), eu-f-gas-regulation-2024-573/p-b60938ae851225d69f19cce3 (cited), eu-f-gas-regulation-2024-573/p-379dcb4c6dcc4cfd904b424d (cited), eu-f-gas-regulation-2024-573/p-d683eef18976729a43ce29ed (context), eu-f-gas-regulation-2024-573/p-b108ad28af82be5833c0044f (context), eu-f-gas-regulation-2024-573/p-47831c3dfbd6377bff4ab8d6 (cited), eu-f-gas-regulation-2024-573/p-497598a68edaaeee9122ed45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005","kind":"obligation","title":"F-gas import and export: valid licence (F-gas Portal registration) required by customs (Article 22(1))","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Voor de in- en uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, is op grond van artikel 20, leden 4 en 5, de overlegging van een door de Commissie afgegeven geldige vergunning aan de douaneautoriteiten vereist, behalve in het geval van tijdelijke opslag."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d69e94f822684243af53b00b","quote":"Dit lid is niet van toepassing op producten en apparatuur die persoonlijke bezittingen zijn."},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"Een geldige registratie in het F-gasportaal op het moment van invoer of uitvoer vormt een uit hoofde van artikel 22 vereiste vergunning."},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-379dcb4c6dcc4cfd904b424d","quote":"De registratie in het F-gasportaal is pas geldig zodra zij door de Commissie is gevalideerd en zolang zij niet door de Commissie is geschorst of ingetrokken of door de onderneming is ingetrokken."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b60938ae851225d69f19cce3","quote":"de in- of uitvoer van gefluoreerde broeikasgassen en van producten en apparatuur die gefluoreerde broeikasgassen bevatten, behalve in het geval van tijdelijke opslag zoals gedefinieerd in artikel 5, punt 17), van Verordening (EU) nr. 952/2013;"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-47831c3dfbd6377bff4ab8d6","quote":"De importeur of, indien die niet beschikbaar is, de aangever, of de exporteur, naargelang het geval, verstrekt overeenkomstig artikel 15 van Verordening (EU) nr. 952/2013 tijdens de controles de vergunning aan de douaneautoriteiten."}],"actor":{"text":"Importer or exporter of F-gases or of products and equipment containing them; during customs controls, the importer or, where the importer is not available, the declarant, or the exporter, as the case may be, provides the licence (Article 23(10)).","evidenceIds":["e1","e6"]},"action":{"text":"Present a valid licence issued by the Commission to the customs authorities for the import or export of F-gases or of products and equipment containing them (Article 22(1)); under Article 20(5), a valid F-gas Portal registration at the time of import or export constitutes that licence.","evidenceIds":["e1","e3"]},"conditions":[{"text":"A registration in the F-gas Portal is valid only once validated by the Commission and as long as it has not been suspended or withdrawn by the Commission or withdrawn by the undertaking; it must be held before the import or export (Article 20(4)(a), stated in lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004).","evidenceIds":["e4","e5","e3"]}],"exceptions":[{"text":"Temporary storage: Article 22(1) does not require the licence in the case of temporary storage; Article 20(4)(a) refers to temporary storage as defined in Article 5, point 17, of Regulation (EU) No 952/2013 (not archived).","evidenceIds":["e1","e5"]},{"text":"Personal belongings: Article 22(1) does not apply to products and equipment that are personal belongings; the exclusion does not cover bulk F-gases.","evidenceIds":["e2","e1"]}],"limitations":["Separate obligations not stated here: quota requirements for placing hydrofluorocarbons on the market, the Article 22(3) export prohibition and the Article 23 customs data. The archived Dutch Article 22(1) names products and equipment 'die gefluoreerde broeikasgassen bevatten'; other language versions are not archived and are not compared.","The project's acquisition list records a final amending regulation under procedure 2025/0130(COD) changing Article 20(4)(a); it is not archived, so its content, publication and application dates stay unknown. Implementing Regulation (EU) 2024/2473 on the Portal registration procedure is also not archived.","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024; the authentic Official Journal text and later amendments are not archived and stay unknown. Check product classification, gas annex and role before use. Empty arrays do not assert absence of conditions or exceptions.","LR5 improvement 2026-12-23: identified the licence as a valid, Commission-validated F-gas Portal registration (Article 20(4)(a) and (5)), added the Article 23(10) declarant fallback, limited the personal-belongings exclusion to products and equipment, separated temporary storage and added a DEPENDS_ON link to the registration record."],"relationships":[{"type":"DEPENDS_ON","target":"lk-a20c8b7e-a72c-4bd9-8e61-dc39a7b20004","evidenceIds":["e1","e3"],"note":"Article 22(1) requires the licence 'op grond van artikel 20, leden 4 en 5'; Article 20(5) makes valid Portal registration, the duty recorded in the target, that licence."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Insluiting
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

### eu-f-gas-regulation-2024-573 p-390bfea214050a4fa659cf79 (context by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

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

### eu-f-gas-regulation-2024-573 p-6975987d39b50a9d12797e28 (cited by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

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

### eu-f-gas-regulation-2024-573 p-d7c1328bc6c06cbbe632c931 (cited by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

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

### eu-f-gas-regulation-2024-573 p-4ca3b8d70386e4cece29d0cb (cited by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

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

### eu-f-gas-regulation-2024-573 p-7cd27c8d5630b49354d15a64 (context by lk-a96d3721-a39d-4c72-9b56-8e21d4f9a00d)

```text
De Commissie kan door middel van uitvoeringshandelingen vereisten vaststellen voor de controles op lekken die overeenkomstig lid 1 voor elk type apparatuur zoals bedoeld in de leden 2 en 3 moeten worden uitgevoerd, en de apparatuuronderdelen identificeren die het meest waarschijnlijk zullen lekken. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-ab9128cd-a8d1-42b7-9c3e-ace8f13b0007, lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006)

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

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f4c7a61d-e31c-46a9-8db7-d31a6f2c0006, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005, lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007, lk-f8b2e61c-e31c-46a9-8db7-d31a6f2c000b)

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

### eu-cyber-resilience-act-2024-2847 p-429321872cd9df13cd0e37d3 (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003)

```text
Artikel 20
Verplichtingen van distributeurs
1.
Distributeurs die een product met digitale elementen op de markt aanbieden, betrachten de nodige zorgvuldigheid in verband met de vereisten van deze verordening.
2.
Alvorens een product met digitale elementen op de markt aan te bieden, gaan distributeurs na of:
a)
het product met digitale elementen is voorzien van de CE-markering;
b)
de fabrikant en de importeur hebben voldaan aan de verplichtingen van artikel 13, leden 15, 16, 18, 19 en 20, en artikel 19, lid 4, en alle nodige documenten hebben verstrekt aan de distributeur.
3.
Wanneer een distributeur, op grond van informatie in zijn bezit, van mening is of redenen heeft om aan te nemen dat een product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met de essentiële cyberbeveiligingsvereisten van bijlage I, mag de distributeur het product met digitale elementen niet op de markt aanbieden voordat dat product of de door de fabrikant ingestelde processen in overeenstemming zijn gebracht met deze verordening. Bovendien brengt de distributeur, indien het product met digitale elementen een significant cyberbeveiligingsrisico inhoudt, de fabrikant en de markttoezichtautoriteiten daarvan zonder onnodige vertraging op de hoogte.
4.
Distributeurs die, op grond van informatie in hun bezit, weten of redenen hebben om aan te nemen dat een door hen op de markt aangeboden product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming is/zijn met deze verordening, zorgen ervoor dat de nodige corrigerende maatregelen worden genomen om het product met digitale elementen of de door de fabrikant ingestelde processen in overeenstemming te brengen, of om het product zo nodig uit de handel te nemen of terug te roepen.
Wanneer distributeurs kennis krijgen van een kwetsbaarheid in het product met digitale elementen, stellen zij de fabrikant zonder onnodige vertraging in kennis van die kwetsbaarheid. Bovendien brengen distributeurs, indien het product met digitale elementen een significant cyberbeveiligingsrisico inhoudt, de markttoezichtautoriteiten van de lidstaten waar zij het product met digitale elementen op de markt hebben aangeboden daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
5.
Distributeurs verstrekken op een met redenen omkleed verzoek van een markttoezichtautoriteit aan die autoriteit alle benodigde informatie en documentatie, schriftelijk of in elektronische vorm, om de conformiteit van het product met digitale elementen en van de processen die de fabrikant heeft ingesteld met deze verordening aan te tonen, in een voor die autoriteit gemakkelijk te begrijpen taal. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die zijn genomen om de cyberbeveiligingsrisico’s van een product met digitale elementen dat zij op de markt hebben aangeboden, weg te nemen.
6.
Wanneer de distributeur van een product met digitale elementen, op grond van informatie in zijn bezit, er kennis van neemt dat de fabrikant van dat product zijn activiteiten heeft stopgezet en daardoor niet in staat is aan de verplichtingen van deze verordening te voldoen, stelt de distributeur de betrokken markttoezichtautoriteiten zonder onnodige vertraging in kennis van die situatie, alsook, met alle beschikbare middelen en voor zover mogelijk, de gebruikers van de producten met digitale elementen die in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-eaa4f3e5c048ef61db54fb1c (cited by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003)

```text
Artikel 21
Gevallen waarin de verplichtingen van fabrikanten van toepassing zijn op importeurs en distributeurs
Een importeur of distributeur wordt voor de toepassing van deze verordening als een fabrikant beschouwd en moet aan de artikelen 13 en 14 voldoen wanneer die importeur of distributeur een product met digitale elementen onder zijn naam of merk in de handel brengt of een ingrijpende wijziging uitvoert aan een reeds in de handel gebrachte product met digitale elementen.
```

### eu-cyber-resilience-act-2024-2847 p-d445853fecedb4d36358a8b3 (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003)

```text
Artikel 22
Andere gevallen waarin de verplichtingen van fabrikanten van toepassing zijn
1.
Een andere natuurlijke of rechtspersoon dan de fabrikant, de importeur of de distributeur die een ingrijpende wijziging uitvoert aan een product met digitale elementen en het op de markt aanbiedt, wordt voor de toepassing van deze verordening als fabrikant beschouwd.
2.
De in lid 1 van dit artikel bedoelde persoon moet aan de in de artikelen 13 en 14, vermelde verplichtingen voldoen voor het deel van het product met digitale elementen waarop de ingrijpende wijziging betrekking heeft of, indien de ingrijpende wijziging gevolgen heeft voor de cyberbeveiliging van het product met digitale elementen als geheel, voor het gehele product.
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product met digitale elementen”: een software- of hardwareproduct en zijn oplossingen voor gegevensverwerking op afstand, met inbegrip van software- of hardwarecomponenten die afzonderlijk in de handel worden gebracht;
2)
“gegevensverwerking op afstand”: gegevensverwerking vanop een afstand waarvoor de software is ontworpen en ontwikkeld door de fabrikant of onder de verantwoordelijkheid van de fabrikant, en bij gebreke waarvan het product met digitale elementen een van zijn functies niet zou kunnen vervullen;
3)
“cyberbeveiliging”: cyberbeveiliging zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/881;
4)
“software”: het deel van een elektronisch informatiesysteem dat uit computercode bestaat;
5)
“hardware”: een fysiek elektronisch informatiesysteem, of delen daarvan, dat digitale gegevens kan verwerken, opslaan of verzenden;
6)
“component”: software of hardware die bedoeld is om in een elektronisch informatiesysteem te worden geïntegreerd;
7)
“elektronisch informatiesysteem”: een systeem, met inbegrip van elektrische of elektronische apparatuur, dat digitale gegevens kan verwerken, opslaan of verzenden;
8)
“logische verbinding”: een virtuele weergave van een gegevensverbinding die wordt geïmplementeerd via een software-interface;
9)
```

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
“fysieke verbinding”: een verbinding tussen elektronische informatiesystemen of componenten die met behulp van fysieke middelen tot stand wordt gebracht, onder meer via elektrische, optische of mechanische interfaces, draden of radiogolven;
10)
“indirecte verbinding”: een verbinding met een apparaat of netwerk die niet direct plaatsvindt, maar eerder als onderdeel van een groter systeem dat een directe verbinding kan maken met dat apparaat of netwerk;
11)
“endpoint”: een apparaat dat op een netwerk is aangesloten en als toegangspunt tot dat netwerk fungeert;
12)
“marktdeelnemer”: de fabrikant, de gemachtigde vertegenwoordiger, de importeur, de distributeur of een andere natuurlijke of rechtspersoon op wie overeenkomstig deze verordening verplichtingen van toepassing zijn ten aanzien van de vervaardiging van producten met digitale elementen of het op de markt aanbieden van producten met digitale elementen;
13)
“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;
14)
“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;
15)
“gemachtigde vertegenwoordiger”: een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem specifieke taken te vervullen;
16)
“importeur”: een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;
17)
“distributeur”: een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;
18)
“consument”: een natuurlijke persoon die handelt met doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
19)
```

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (context by lk-e90c43ab-a8d1-42b7-9c3e-ace8f13b0003, lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
“micro-ondernemingen”, “kleine ondernemingen” en “middelgrote ondernemingen”: respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;
20)
“ondersteuningsperiode”: de periode gedurende welke een fabrikant ervoor moet zorgen dat kwetsbaarheden van een product met digitale elementen doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt;
21)
“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;
22)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;
23)
“beoogde doel”: het gebruik waarvoor een product met digitale elementen door de fabrikant is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
24)
“redelijkerwijs voorzienbaar gebruik”: gebruik dat niet noodzakelijk het beoogde doel is dat door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt, maar dat waarschijnlijk voortvloeit uit redelijkerwijs voorzienbaar menselijk gedrag of redelijkerwijs voorzienbare technische handelingen of interacties;
25)
“redelijkerwijs voorzienbaar verkeerd gebruik”: het gebruik van een product met digitale elementen op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of de redelijkerwijs voorzienbare interactie met andere systemen;
26)
“aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en aanmelding van de conformiteitsbeoordelingsinstanties en de monitoring daarvan;
27)
“conformiteitsbeoordeling”: het proces waarbij wordt nagegaan of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan;
28)
“conformiteitsbeoordelingsinstantie”: een conformiteitsbeoordelingsinstantie zoals gedefinieerd in artikel 2, punt 13, van Verordening (EG) nr. 765/2008;
29)
```

### eu-cyber-resilience-act-2024-2847 p-dcd18c1a05c3cdc7011bbb5b (context by lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op op de markt aangeboden producten met digitale elementen waarvan het beoogde doel of het redelijkerwijs voorzienbaar gebruik een directe of indirecte logische of fysieke gegevensverbinding met een apparaat of netwerk omvat.
2.
Deze verordening is niet van toepassing op producten met digitale elementen waarop de volgende rechtshandelingen van de Unie van toepassing zijn:
a)
Verordening (EU) 2017/745;
b)
Verordening (EU) 2017/746;
c)
Verordening (EU) 2019/2144.
3.
Deze verordening is niet van toepassing op producten met digitale elementen die zijn gecertificeerd overeenkomstig Verordening (EU) 2018/1139.
4.
Deze verordening is niet van toepassing op uitrusting die binnen het toepassingsgebied van Richtlijn 2014/90/EU van het Europees Parlement en de Raad ( 1 ) valt.
5.
De toepassing van deze verordening op producten met digitale elementen die vallen onder andere voorschriften van de Unie tot vaststelling van vereisten die betrekking hebben op alle of een deel van de risico’s die door de essentiële cyberbeveiligingsvereisten van bijlage I worden bestreken, kan worden beperkt of uitgesloten indien:
a)
een dergelijke beperking of uitsluiting strookt met het algemene regelgevingskader dat op die producten van toepassing is, en
```

### eu-cyber-resilience-act-2024-2847 p-06e14e157108e240e7387bd8 (cited by lk-e9d1c731-73d2-48b6-9fa1-fc7ab2e10000)

```text
b)
de sectorale voorschriften hetzelfde of een hoger beschermingsniveau bieden als deze verordening.
De Commissie is bevoegd om overeenkomstig artikel 61 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door nader te bepalen of een dergelijke beperking of uitsluiting noodzakelijk is, welke producten en regels daarbij betrokken zijn en, voor zover relevant, wat het toepassingsgebied van de beperking is.
6.
Deze verordening is niet van toepassing op reserveonderdelen die op de markt worden aangeboden ter vervanging van identieke componenten in producten door digitale elementen en die zijn vervaardigd volgens dezelfde specificaties als de componenten die zij beogen te vervangen.
7.
Deze verordening is niet van toepassing op producten met digitale elementen die uitsluitend voor doeleinden van nationale veiligheid of voor defensiedoeleinden zijn ontwikkeld of gewijzigd, noch op producten die specifiek zijn ontworpen voor de verwerking van gerubriceerde informatie.
8.
De in deze verordening vastgelegde verplichtingen omvatten niet de verstrekking van informatie waarvan de bekendmaking strijdig zou zijn met de wezenlijke belangen van de lidstaten inzake nationale veiligheid, openbare veiligheid of defensie.
```

### eu-cyber-resilience-act-2024-2847 p-163ade5495d7e55935bb6611 (context by lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 18
Gemachtigde vertegenwoordigers
1.
Een fabrikant kan door middel van een schriftelijk mandaat een gemachtigde vertegenwoordiger aanwijzen.
2.
De verplichtingen uit hoofde van artikel 13, leden 1 tot en met 11, artikel 13, lid 12, eerste alinea, en artikel 13, lid 14, maken geen deel uit van het mandaat van de gemachtigde vertegenwoordiger.
3.
Een gemachtigde vertegenwoordiger voert de taken uit die gespecificeerd zijn in het mandaat dat hij van de fabrikant heeft ontvangen. De gemachtigde vertegenwoordiger legt op verzoek een kopie van het mandaat over aan de markttoezichtautoriteiten. Het mandaat stelt de gemachtigde vertegenwoordiger in staat ten minste het volgende te doen:
a)
hij houdt de EU-conformiteitsverklaring als bedoeld in artikel 28 en de technische documentatie als bedoeld in artikel 31 gedurende een periode van ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de markttoezichtautoriteiten;
b)
hij verstrekt een markttoezichtautoriteit, wanneer die autoriteit daartoe een met redenen omkleed verzoek indient, alle benodigde informatie en documentatie om de conformiteit van het product met digitale elementen aan te tonen;
c)
hij verleent op verzoek van de markttoezichtautoriteiten medewerking aan alle genomen maatregelen om de risico’s van een product met digitale elementen die onder het mandaat van de gemachtigde vertegenwoordiger vallen, weg te nemen.
```

### eu-cyber-resilience-act-2024-2847 p-6b5a9e609d737f4bb54f81cb (cited by lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
Artikel 19
Verplichtingen van importeurs
1.
Importeurs brengen uitsluitend producten met digitale elementen in de handel die voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I, en indien de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I.
2.
Alvorens een product met digitale elementen in de handel te brengen, zorgen importeurs ervoor dat:
a)
de fabrikant de juiste in artikel 32 bedoelde conformiteitsbeoordelingsprocedures heeft uitgevoerd;
b)
de fabrikant de technische documentatie heeft opgesteld;
c)
het product met digitale elementen is voorzien van de in artikel 30 bedoelde CE-markering en vergezeld gaat van de in artikel 13, lid 20, bedoelde EU-conformiteitsverklaring en de in bijlage II vastgestelde informatie en instructies voor de gebruiker, in een taal die gebruikers en markttoezichtautoriteiten gemakkelijk kunnen begrijpen;
d)
de fabrikant aan de vereisten van artikel 13, leden 15, 16 en 19, heeft voldaan.
Voor de toepassing van dit lid moeten importeurs de nodige documenten kunnen verstrekken waaruit blijkt dat aan de vereisten van dit artikel is voldaan.
3.
Wanneer een importeur van mening is of redenen heeft om aan te nemen dat een product met digitale elementen of de door de fabrikant ingestelde processen niet in overeenstemming zijn met deze verordening, brengt de importeur het product niet in de handel voordat dat product of de door de fabrikant ingestelde processen in overeenstemming zijn gebracht met deze verordening. Bovendien brengt de importeur, indien het product met digitale elementen een significant cyberbeveiligingsrisico inhoudt, de fabrikant en de markttoezichtautoriteiten daarvan op de hoogte.
Wanneer een importeur redenen heeft om aan te nemen dat een product met digitale elementen in het licht van niet-technische risicofactoren een significant cyberbeveiligingsrisico kan inhouden, stelt de importeur de markttoezichtautoriteiten daarvan op de hoogte. Na ontvangst van die informatie volgen de markttoezichtautoriteiten de in artikel 54, lid 2, bedoelde procedures.
4.
Importeurs vermelden hun naam, geregistreerde handelsnaam of geregistreerde merk, het postadres, het e-mailadres of een ander digitaal communicatiemiddel, alsook, in voorkomend geval, de website waarop met hen contact kan worden opgenomen, op het product met digitale elementen, op de verpakking ervan of in een bij het product met digitale elementen gevoegd document. De contactgegevens worden gesteld in een voor de gebruikers en de markttoezichtautoriteiten gemakkelijk te begrijpen taal.
```

### eu-cyber-resilience-act-2024-2847 p-66230cc8552216358194c877 (context by lk-ea564b13-e25a-4b13-8c40-8df9b31c0004)

```text
5.
Importeurs die weten of redenen hebben om aan te nemen dat een door hen in de handel gebracht product met digitale elementen niet in overeenstemming is met deze verordening, nemen onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat het product met digitale elementen in overeenstemming wordt gebracht met deze verordening, of om het product zo nodig uit de handel te nemen of terug te roepen.
Wanneer importeurs kennis krijgen van een kwetsbaarheid in het product met digitale elementen, stellen zij de fabrikant zonder onnodige vertraging in kennis van die kwetsbaarheid. Bovendien brengen importeurs, indien het product met digitale elementen een significant cyberbeveiligingsrisico inhoudt, de markttoezichtautoriteiten van de lidstaten waar zij het product met digitale elementen op de markt hebben aangeboden, daarvan onmiddellijk op de hoogte, waarbij zij in het bijzonder de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig beschrijven.
6.
Importeurs houden gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, een exemplaar van de EU-conformiteitsverklaring ter beschikking van de markttoezichtautoriteiten en zorgen ervoor dat de technische documentatie op verzoek aan die autoriteiten kan worden verstrekt.
7.
Importeurs verstrekken op een met redenen omkleed verzoek van een markttoezichtautoriteit aan die autoriteit alle benodigde informatie en documentatie, schriftelijk of in elektronische vorm, om de conformiteit van het product met digitale elementen met de essentiële cyberbeveiligingsvereisten van deel I van bijlage I, en van de processen die de fabrikant heeft ingesteld met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, aan te tonen, in een voor die autoriteit gemakkelijk te begrijpen taal. Op verzoek van die autoriteit verlenen zij medewerking aan alle maatregelen die zijn genomen om de cyberbeveiligingsrisico’s van een product met digitale elementen dat zij in de handel hebben gebracht, weg te nemen.
8.
Wanneer de importeur van een product met digitale elementen er kennis van neemt dat de fabrikant van dat product zijn activiteiten heeft stopgezet en daardoor niet in staat is aan de verplichtingen van deze verordening te voldoen, stelt de importeur de betrokken markttoezichtautoriteiten in kennis van die situatie, alsook, met alle beschikbare middelen en voor zover mogelijk, de gebruikers van de producten met digitale elementen die in de handel zijn gebracht.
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

### eu-f-gas-regulation-2024-573 p-497598a68edaaeee9122ed45 (context by lk-fa91d5c3-a72c-4bd9-8e61-dc39a7b20005)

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

