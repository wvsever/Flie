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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 }
]
```

## lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33

- inputSha256: `5cecc7569718867233d2062ba749fea808079a9bd542f6df075160f1c2cd4d98`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (cited), flemish-vlarebo-2007/p-e3a53afd7249bb400305329b (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33","kind":"prohibition","title":"VLAREBO art. 160: mixing batches of excavated soil to obtain an otherwise disallowed use prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-66cf8286c6f6643e76f6267d","versionId":"1356531","versionStart":"2019-04-01","quote":"Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"}],"actor":{"text":"Any person who mixes batches of excavated soil (art. 160 is impersonal)","evidenceIds":["e1"]},"action":{"text":"Do not mix several batches of excavated soil of different environmental quality, during or after their excavation, with the intention of making a use method available to the mixed soil, through the lower concentration of one or more substances, that is not allowed for the unmixed excavated soil.","evidenceIds":["e1"]},"conditions":[{"text":"All elements are required: several batches of excavated soil, of different environmental quality, mixed during or after excavation, with the purpose of qualifying the mixture, through lower concentrations, for a use method not allowed for the unmixed soil. Mixing without that purpose is not covered by art. 160; whether a mixing operation has that purpose is a question of fact.","evidenceIds":["e1"]},{"text":"Art. 160 belongs to the VLAREBO chapter that governs the traceability and use of soil materials in three applications: as soil, for structural soil use and in a form-stable product (art. 159, scope).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidated text (open data, not the authentic Belgian Official Gazette publication). It lists art. 160 and art. 159 only in versions 1356531 and 1356530 from 1 April 2019 with no end date, and contains other article versions up to 23 January 2025; the Codex table of contents notes that the section was replaced by the Flemish Government decree of 21 September 2018 with effect from 1 April 2019 (annotation, not verified against the Gazette). Later amendments not in the archive stay unknown.","The use conditions themselves (art. 161 and following, Annex V values) and the enabling Bodemdecreet provisions are separate records and are not stated here. No penalty is stated. Check the particular actor and site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-23: stated the art. 159 chapter scope, made all elements of the purpose-specific prohibition explicit, recorded the archived version status and the open temporal limits."]}
```

## lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a

- inputSha256: `2950535eefa6afd48e8e629dd0d4a5959ec521fc1541467e3bde40c4b867b606`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "faadd40d3606390895a5b8486f92368a07bbb505475f0a8a69e38734502a0499", "lk-8a600daa-36c3-4f97-9be4-e180f6b4565d": "3d35efa3772ae134a27736399c18fa041a451a16c013ab83dda470e8948610b6"}`
- passages: flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (cited), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a","kind":"exception","title":"VLAREBO art. 173/1, § 2: no transport notification under § 1 for vehicles below 3.5 tonnes maximum authorised mass","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b8f6596f4517a004d3865321","versionId":"1356547","versionStart":"2019-04-01","quote":"Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."}],"actor":{"text":"Works contractor (uitvoerder van de werken) whose soil-material transport would otherwise have to be notified under art. 173/1, § 1 (art. 173/1 is impersonal; art. 200 names the works contractor as the notifier for the § 1, second paragraph route).","evidenceIds":["e1","e4"]},"action":{"text":"By derogation from art. 173/1, § 1, transport with vehicles or vehicle combinations with a maximum authorised mass of less than 3.5 tonnes need not be notified to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"The derogated duty is the § 1 transport notification in its two situations: works for which a technical report is required but drawn up only after the works at an intermediate storage site, soil-cleaning centre or installation for dredged and cleared material (procedure of art. 190, § 2, first paragraph), and works for which no technical report is required (procedure of art. 200).","evidenceIds":["e1","e2","e3"]},{"text":"The threshold is the maximum authorised mass of the vehicle or vehicle combination (strictly less than 3.5 tonnes), not the actual load.","evidenceIds":["e1"]},{"text":"Scope of the derogation: Section 2 lifts only the § 1 transport notification. It does not lift the registration of the works contractor and the carrier with a recognised soil management organisation (art. 174/1), the technical-report regime or the building owner's declaration that no technical report is needed (art. 173/1, § 1, second paragraph). Whether it also covers the report of the quantity of soil materials delivered after the works (art. 200, second paragraph, version from 23 January 2025) is not settled by the archived text and stays unknown.","evidenceIds":["e1","e6","e7","e5"]}],"quantities":[{"text":"Maximum authorised mass less than 3.5 tonnes.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidated text (open data, not the authentic Belgian Official Gazette publication); art. 173/1 is archived only in version 1356545 from 1 April 2019 with no end date, art. 200 in version 1520657 from 23 January 2025. Later amendments not in the archive stay unknown. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-23: named the works contractor as actor, stated the two § 1 situations and the maximum-authorised-mass test, delimited the derogation against art. 174/1 registration, the building owner's declaration and the open art. 200 quantity report, and added EXCEPTION_TO links to the two § 1 records."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","evidenceIds":["e1","e2"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, first paragraph transport notification under art. 190, § 2 for vehicles below 3.5 tonnes."},{"type":"EXCEPTION_TO","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e1","e3","e4"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, second paragraph transport notification under art. 200 for vehicles below 3.5 tonnes."}]}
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

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (cited by lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-e3a53afd7249bb400305329b (context by lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33)

```text
§ 1. Bodemmaterialen die concentraties van stoffen bevatten die lager zijn dan of gelijk zijn aan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, kunnen vrij als bodem worden gebruikt.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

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

