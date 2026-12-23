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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at b72ed3a9a15093da467170d1e1f64851c7fd3bba"
 }
]
```

## lk-48e61984-8539-44f2-91e3-7ae86901cda1

- inputSha256: `794dd595687cf603c57109c87e0ef385d8798c9bb9947d5cced585e8a9a9a8e6`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (cited), eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (cited), eu-reach-regulation-1907-2006/p-e0c5f9bc216588c34d9805d1 (cited), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context), eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-48e61984-8539-44f2-91e3-7ae86901cda1","kind":"threshold","title":"REACH Annex XVII entry 23(1): mixtures and articles made from the listed plastics may not be placed on the market with 0.01% cadmium or more","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8b1124ad98d59d291e7a6e33","quote":"1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]\n— polyurethaan (PUR) [3909 50]\n— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]\n— celluloseacetaat (CA) [3912 11]\n— celluloseacetaatbutyraat (CAB) [3912 11]\n— epoxyharsen [3907 30]\n— melamineformaldehydeharsen (MF) [3909 20]\n— ureumformaldehydeharsen (UF) [3909 10]\n— onverzadigde polyesters (UP) [3907 91]\n— polyethyleentereftalaat (pet) [3907 60]\n— polybutyleentereftalaat (PBT)\n— kristallijn/standaard polystyreen [3903 11]\n— acrylonitril-methylmethacrylaat (AMMA)\n— vernet polyethyleen (VPE)\n— slag-/schokvast polystyreen\n— polypropyleen (PP) [3902 10]"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"4. De tweede alinea van punt 1 is echter niet van toepassing op:\n— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),\n— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:"},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a39340826c54d108933b61c5","quote":"De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten."}],"actor":{"text":"Anyone placing on the market mixtures or articles made from the plastics listed in point 1.","evidenceIds":["e1","e4"]},"action":{"text":"May not place mixtures or articles made from the listed plastics on the market when their cadmium concentration is 0.01% or more by weight of the plastic.","evidenceIds":["e1"]},"conditions":[{"text":"The mixture or article is made from one of the plastics listed in point 1: PVC and its copolymers, polyurethane, low-density polyethylene (LDPE), cellulose acetate, cellulose acetate butyrate, epoxy resins, melamine-formaldehyde resins, urea-formaldehyde resins, unsaturated polyesters, PET, PBT, crystal/standard polystyrene, acrylonitrile methyl methacrylate, cross-linked polyethylene (VPE), high-impact polystyrene or polypropylene. LDPE used to produce coloured masterbatch is not in the list. Other plastics are outside point 1.","evidenceIds":["e3","e4"]},{"text":"The concentration is expressed as cadmium metal and measured against the weight of the plastic.","evidenceIds":["e1"]},{"text":"The rule applies without prejudice to Directive 94/62/EC and the decisions based on it.","evidenceIds":["e7"]}],"exceptions":[{"text":"The marketing ban of the second paragraph does not apply to articles placed on the market before 10 December 2011. The text does not extend this exception to the ban on use in the first paragraph.","evidenceIds":["e2","e3"]},{"text":"Point 3: points 1 and 2 do not apply to articles coloured with mixtures containing cadmium for safety reasons.","evidenceIds":["e5"]},{"text":"Point 4: the marketing ban of the second paragraph does not apply to mixtures produced from PVC waste (recovered PVC), nor to mixtures and articles containing recovered PVC with at most 0.1% cadmium by weight of the plastic in the listed rigid PVC applications.","evidenceIds":["e6"]}],"quantities":[{"text":"0.01% or more by weight of the plastic, expressed as cadmium metal: marketing prohibited.","evidenceIds":["e1"]}],"limitations":["Entry 23 point 1, second paragraph (placing on the market). The first paragraph separately says that cadmium may not be used in mixtures and articles made from the same plastics and states no concentration there; this record does not state that rule on use. Point 4 is set out in record lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2. Not a restriction on all polymers. The tariff codes in the list were not checked against the current customs tariff.","Directive 94/62/EC and the measures based on it were not read. Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d

- inputSha256: `7f657016722343d0168c166e14157a83b09976ac898c0c923bed09cf3638c612`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (context), eu-reach-regulation-1907-2006/p-e0c5f9bc216588c34d9805d1 (cited), eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d","kind":"threshold","title":"REACH Annex XVII entry 23(2): cadmium limits for paints of codes 3208 and 3209 and for painted articles placed on the market","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd."}],"actor":{"text":"Anyone using or placing on the market paints of codes 3208 and 3209, and anyone placing painted articles on the market.","evidenceIds":["e1","e3"]},"action":{"text":"May not use cadmium in paints of codes 3208 and 3209, or place such paints on the market, at or above the limit for the paint; may not place painted articles on the market at or above the limit for the paint on the article.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Paint limb: the paint falls under code 3208 or 3209. Which limit applies depends on the zinc content of the paint.","evidenceIds":["e1","e2"]},{"text":"Painted-article limb: covers placing painted articles on the market. This paragraph does not mention use, and it states no separate limit by zinc content.","evidenceIds":["e3"]}],"exceptions":[{"text":"Point 3: points 1 and 2 do not apply to articles coloured with mixtures containing cadmium for safety reasons. The exception is worded for articles.","evidenceIds":["e4"]}],"quantities":[{"text":"Paint of codes 3208 and 3209 with a zinc content of 10% or less by weight of the paint: a cadmium concentration of 0.01% or more by weight, expressed as cadmium metal, is prohibited.","evidenceIds":["e1","e2"]},{"text":"Paint of codes 3208 and 3209 with a zinc content of more than 10% by weight of the paint: the cadmium concentration, expressed as cadmium metal, may not be 0.1% or more by weight.","evidenceIds":["e2"]},{"text":"Painted articles placed on the market: a cadmium concentration, expressed as cadmium metal, of 0.1% or more by weight of the paint on the painted article is prohibited.","evidenceIds":["e3"]}],"limitations":["Entry 23 points 2 and 3. The three limits are kept in one record because they are the tiers of one point of the entry; no other record on entry 23 paints was found. The content of codes 3208 and 3209 was not checked against the current customs tariff. The text does not define 'for safety reasons'.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35

- inputSha256: `6b2f3d600ad913eb857b8be4ac4869c0a76cbd441d9d514008ace3fe2623b273`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-249dd8ba05132840531114dc (context), eu-reach-regulation-1907-2006/p-7ef7e4bc8a2a7ad4d2eb612c (cited), eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (cited), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35","kind":"prohibition","title":"REACH Annex XVII entry 19(3)-(4): arsenic compounds may not be used to preserve wood, except type C CCA treatment under strict conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"Mogen niet worden gebruikt voor de verduurzaming van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"b) hout dat overeenkomstig punt a) met CCA-oplossingen is behandeld, mag voor professionele en industriële toepassingen in de handel worden gebracht, indien de structurele integriteit van het hout vereist is voor de veiligheid van mensen of vee en het onwaarschijnlijk is dat mensen er gedurende de levensduur van dit hout mee in aanraking komen:\n— voor de utiliteitsbouw;\n— voor bruggen;\n— als constructiehout in zoetwatergebieden en in brak water, bv. voor aanlegsteigers en bruggen;\n— voor geluidsbarrières;\n— voor lawineweringen;\n— voor veiligheidshekken en vangrails langs snelwegen;\n— als afrasteringspalen van rond naaldhout zonder bast, voor de veeteelt;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"— voor steunmuren;\n— voor telefoon- en elektriciteitspalen;\n— als ondergrondse dwarsliggers;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:\n— voor de woningbouw, ongeacht het doel;\n— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;\n— in zee;\n— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);\n— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:\n— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;\n— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden."},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht."}],"actor":{"text":"Anyone using arsenic compounds to preserve wood, and anyone placing wood treated in that way on the market.","evidenceIds":["e1"]},"action":{"text":"May not use arsenic compounds to preserve wood and may not place wood treated in that way on the market, unless a derogation in points 4 to 7 applies.","evidenceIds":["e1"]},"exceptions":[{"text":"Point 4(a), treatment: substances and mixtures may be used only in industrial installations that impregnate wood by vacuum or pressure, only if they are solutions of inorganic copper, chromium and arsenic compounds (CCA) of type C, and only if authorised under Article 5(1) of Directive 98/8/EC. The treated wood may not be placed on the market before the preservative is completely fixed.","evidenceIds":["e2"]},{"text":"Point 4(b), marketing: wood treated under point 4(a) may be placed on the market for professional and industrial use only if the structural integrity of the wood is required for the safety of people or livestock AND contact with people during its service life is unlikely.","evidenceIds":["e3"]},{"text":"Point 4(b) lists the applications: non-residential buildings (utiliteitsbouw); bridges; structural timber in fresh water areas and brackish water such as jetties and bridges; noise barriers; avalanche control; highway safety fencing and barriers; debarked round conifer livestock fence posts; retaining walls; electric power and telephone poles; underground railway sleepers.","evidenceIds":["e3","e4"]},{"text":"Point 4(c): before placing on the market, suppliers must ensure that all the treated wood carries the text on professional and industrial use only and arsenic content; wood placed on the market must also carry a label on gloves, dust mask, eye protection and disposal as hazardous waste by an authorised undertaking.","evidenceIds":["e5"]},{"text":"Point 4(d): the wood treated under point 4(a) may not be used in housing whatever the purpose, where there is a risk of repeated skin contact, in the sea, for agricultural purposes other than livestock fence posts or the buildings of point 4(b), or where it may come into contact with intermediate or finished products for human or animal consumption.","evidenceIds":["e6"]},{"text":"Point 5: wood treated with arsenic compounds that was in use in the Community before 30 September 2007, or was placed on the market under point 4, may stay in place and continue to be used until the end of its service life.","evidenceIds":["e7"]},{"text":"Point 6: type C CCA-treated wood that was in use in the Community before 30 September 2007, or was placed on the market under point 4, may be used, reused or placed on the market only under the conditions of point 4(b), (c) and (d).","evidenceIds":["e8"]},{"text":"Point 7: for wood treated with other types of CCA solution that was in use in the Community before 30 September 2007, Member States may allow use, reuse or marketing under the conditions of point 4(b), (c) and (d). Without such permission point 7 gives no derogation.","evidenceIds":["e9"]}],"timing":[{"text":"30 September 2007 is the reference date for wood already in use under points 5, 6 and 7.","evidenceIds":["e7","e8","e9"]}],"limitations":["Entry 19 points 3 to 7. The archive holds neither Directive 98/8/EC nor Regulation (EU) No 528/2012 on biocidal products, so the current authorisation regime and whether any type C CCA product is authorised are unknown. Whether Belgium gave a permission under point 7 is unknown. The housing ban of point 4(d) is set out in record lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168. Points 1 and 2 (fouling and industrial water) are not covered.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6

- inputSha256: `51aa36a5d50efdff11cd5d78c60bc2eef24b188d4911b930d3cb74ff70e9a955`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context), eu-reach-regulation-1907-2006/p-7b8d314d041f986dbffa4555 (cited), eu-reach-regulation-1907-2006/p-bed4ea6bff2eabf9d0d47c4e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6","kind":"prohibition","title":"REACH Annex XVII entry 23(8): brazing fillers may not contain, or be placed on the market with, 0.01% cadmium or more","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Mag niet worden gebruikt in hardsoldeer in concentraties van 0,01 gewichtsprocent of meer."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Het is verboden hardsoldeer met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer in de handel te brengen."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Voor de toepassing van dit punt wordt onder hardsolderen een verbindingstechniek verstaan waarbij legeringen worden gebruikt en die bij temperaturen van meer dan 450 °C wordt uitgevoerd."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7b8d314d041f986dbffa4555","quote":"Punt 8 is echter niet van toepassing op hardsoldeer dat voor defensie- en lucht- en ruimtevaarttoepassingen wordt gebruikt, of op hardsoldeer dat om veiligheidsredenen wordt gebruikt."}],"actor":{"text":"Anyone using cadmium in brazing fillers, and anyone placing brazing fillers on the market.","evidenceIds":["e1","e2"]},"action":{"text":"May not use cadmium in brazing fillers at 0.01% or more by weight, and may not place brazing fillers with a cadmium concentration of 0.01% or more by weight on the market.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For this point brazing is a joining technique that uses alloys and is carried out at temperatures above 450 °C.","evidenceIds":["e3"]}],"exceptions":[{"text":"Point 9: point 8 does not apply to brazing fillers used in defence and aerospace applications, nor to brazing fillers used for safety reasons.","evidenceIds":["e4"]}],"quantities":[{"text":"Use of cadmium in brazing fillers: concentrations of 0.01% or more by weight are prohibited.","evidenceIds":["e1"]},{"text":"Placing brazing fillers on the market: a cadmium concentration of 0.01% or more by weight, expressed as cadmium metal, is prohibited.","evidenceIds":["e2"]}],"limitations":["Entry 23 points 8 and 9. The first sentence concerns cadmium used in the filler and the second concerns marketing the filler. The entry has no separate sentence on a worker or contractor who brazes with a filler already bought; whether the first sentence reaches that use is not settled here and stays unknown. The text does not define 'for safety reasons'.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-a31fb8f7-d62e-474d-b332-058875cce97e

- inputSha256: `63bbf8c42473a395ccafa357153ca9a823573467134e03b192788c81a57045a8`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-56721f2f6e8cffef9b854e03 (context), eu-reach-regulation-1907-2006/p-0f0f6b65c52d6a87c784c69e (cited), eu-reach-regulation-1907-2006/p-144381ed03410f5cc6d27142 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a31fb8f7-d62e-474d-b332-058875cce97e","kind":"prohibition","title":"REACH Annex XVII entry 16: the two listed lead carbonates may not be placed on the market or used when intended for use as paint","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"Loodcarbonaten:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"a) neutraal watervrij loodcarbonaat (PbCO3)\nCAS-nr. 598-63-0\nEG-nr. 209-943-4\nb) triloodbis(carbonaat)dihydroxide 2Pb CO3-Pb(OH)2\nCAS-nr. 1319-46-6\nEG-nr. 215-290-6"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0f0f6b65c52d6a87c784c69e","quote":"De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis."}],"actor":{"text":"Anyone placing on the market or using the two lead carbonates listed in entry 16.","evidenceIds":["e1","e2","e4"]},"action":{"text":"May not place the listed lead carbonates on the market or use them, as substances or in mixtures, where the substance or mixture is intended for use as paint.","evidenceIds":["e2"]},"conditions":[{"text":"The substance is one of the two listed: (a) neutral anhydrous lead carbonate (PbCO3), CAS 598-63-0, EC 209-943-4; or (b) trilead bis(carbonate) dihydroxide (2PbCO3-Pb(OH)2), CAS 1319-46-6, EC 215-290-6.","evidenceIds":["e1","e4"]},{"text":"The substance or mixture is intended for use as paint. The entry states no minimum concentration.","evidenceIds":["e2"]}],"exceptions":[{"text":"A Member State may, in accordance with ILO Convention No 13, permit on its territory the use of the substance or mixture for restoring and maintaining works of art and historic buildings and their interiors, and the placing on the market for such use. A Member State that uses this derogation informs the Commission. Heritage work is therefore not exempt without a national permission.","evidenceIds":["e3","e5"]}],"limitations":["Entry 16. Whether Belgium has given and notified such a permission is unknown: no Belgian measure under this derogation was found in the archive, and ILO Convention No 13 is not archived. Other lead compounds are outside entry 16; entry 17 covers lead sulphates.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41

- inputSha256: `9d19b4a3e3b9232d4ec33fd1c6c9faef35b310360dd04fe54651f9dbd053ab55`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0af1664dffb62965cb24ed4f (cited), eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (cited), eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-25c2ae73cf1bf74c7f0de471 (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41","kind":"threshold","title":"REACH Annex XVII Appendix 7(1)(a): a required asbestos label must be at least 5 cm high and 2.5 cm wide","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11d6848d4380a24be99c45ca","quote":"het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0af1664dffb62965cb24ed4f","quote":"Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."}],"actor":{"text":"Suppliers of articles containing asbestos fibres where a derogation of entry 6 allows the placing on the market.","evidenceIds":["e3"]},"action":{"text":"Where the Appendix 7 label is required, the label must follow the model and be at least 5 cm high and 2.5 cm wide.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Entry 6 point 3: placing on the market and use of articles containing these fibres under the entry 6 exceptions may be allowed only if suppliers ensure, before placing on the market, that the articles are labelled in accordance with Appendix 7.","evidenceIds":["e3"]},{"text":"The label is affixed to the article containing asbestos or to its packaging.","evidenceIds":["e2"]}],"exceptions":[{"text":"Point 2(b): where an article has asbestos-based parts, a label on those parts is enough. No label is required if the small size or unsuitable packaging makes it impossible to affix a label to the part.","evidenceIds":["e4"]},{"text":"Point 4, unpackaged articles: where a label, tag or direct print cannot reasonably be applied, for example because of the limited size of the article, the point 3.1 information is given in an accompanying notice instead.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum height 5 cm and minimum width 2.5 cm.","evidenceIds":["e1"]}],"limitations":["Appendix 7 point 1(a) only, read with entry 6 point 3. The other requirements of Appendix 7 (colours, warning text, crocidolite wording, placement, packaging, language and additional safety advice) are not stated here. A label gives no permission to market, use or reuse asbestos; entry 6 point 1 prohibits this apart from its exceptions. Whether Belgium allows any such marketing was not verified.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2

- inputSha256: `73e99825543f6e98a4eddb20612ff99b3c99d9ba53d1f203e6dd0bdf5429aae0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a39340826c54d108933b61c5 (context), eu-reach-regulation-1907-2006/p-e0c5f9bc216588c34d9805d1 (cited), eu-reach-regulation-1907-2006/p-17708bf335fdf3487c05527b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2","kind":"exception","title":"REACH Annex XVII entry 23(4): the cadmium marketing ban for listed plastics does not apply to mixtures from PVC waste or, up to 0.1% cadmium, to recovered PVC in five rigid PVC applications","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"profielen en stijve platen voor bouwtoepassingen,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding:"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"4. De tweede alinea van punt 1 is echter niet van toepassing op:\n— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"c) dekken en terrassen,\nd) kabelgoten,\ne) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"„Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:"},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e0c5f9bc216588c34d9805d1","quote":"zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien"}],"actor":{"text":"Suppliers of mixtures produced from PVC waste and of mixtures and articles containing recovered PVC.","evidenceIds":["e5","e1","e4"]},"action":{"text":"May place these products on the market despite the 0.01% cadmium limit of point 1, second paragraph, when they fall within one of the two branches of point 4.","evidenceIds":["e5","e1"]},"conditions":[{"text":"Branch 1: mixtures produced from PVC waste, which the entry calls recovered PVC. This indent states no cadmium ceiling and no application.","evidenceIds":["e5"]},{"text":"Branch 2: mixtures and articles containing recovered PVC, if the cadmium concentration (as cadmium metal) does not exceed 0.1% by weight of the plastic AND the rigid PVC application is one of (a) to (e).","evidenceIds":["e1"]},{"text":"Applications: (a) profiles and rigid sheets for building applications; (b) doors, windows, shutters, walls, blinds, fences and roof gutters; (c) decks and terraces; (d) cable ducts; (e) pipes for non-drinking water.","evidenceIds":["e2","e3","e6"]},{"text":"Application (e) applies only if the recovered PVC is used in the middle layer of a multilayer pipe and is entirely covered with a layer of newly produced PVC that complies with point 1.","evidenceIds":["e6"]},{"text":"Separate supplier duty: before mixtures and articles containing recovered PVC are first placed on the market, suppliers must ensure that they are visibly, legibly and indelibly marked with the text 'Bevat nuttig toegepast pvc' or with the pictogram of point 4.","evidenceIds":["e4","e7"]}],"timing":[{"text":"The marking must be in place before the first placing on the market.","evidenceIds":["e4"]},{"text":"Point 4 says the derogation would be reviewed before 31 December 2017. The archived consolidation still contains the derogation with the 0.1% limit.","evidenceIds":["e8","e1"]}],"quantities":[{"text":"Branch 2: at most 0.1% cadmium by weight of the plastic, expressed as cadmium metal.","evidenceIds":["e1"]}],"limitations":["Entry 23 point 4. It derogates only from the second paragraph of point 1 (placing on the market), not from the first paragraph on use and not from restrictions on other substances. The lead limits, derogations and marking for PVC are separate rules in entry 63 (records lk-de6e7c01-88e1-4e27-9f7d-245fd188bc8b, lk-93cd9fdc-3c88-4194-94a9-49968c8e5098 and lk-39007810-0ec8-49e0-8d74-79bdc1754754). The text does not say what happens to the derogation if the marking is missing. The pictogram is an image that was not checked. The outcome of the announced review was not read.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b

- inputSha256: `ecf8b7f575b486fc319b8059f8b0af5abce2c7fd8d8d246694ddd2dda1c4bd6d`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-68ce7d4b9541d89bf537a728 (context), eu-reach-regulation-1907-2006/p-8cca7611dc25f0337878d39b (cited), eu-reach-regulation-1907-2006/p-060a4a4a72f8f00eeb732569 (context), eu-reach-regulation-1907-2006/p-b1c7a86816d1cc0ee740a034 (context), eu-reach-regulation-1907-2006/p-065d8ed642552929bcfaf6f0 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b","kind":"exception","title":"REACH Annex XVII appendices, note N: a substance carrying note N need not be classified as carcinogenic if its full refining history is known and it was produced from a non-carcinogenic substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8cca7611dc25f0337878d39b","quote":"De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-065d8ed642552929bcfaf6f0","quote":"De volledige tekst van de noten is te vinden in deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht."}],"actor":{"text":"Whoever classifies a substance to which note N is assigned.","evidenceIds":["e1","e3"]},"action":{"text":"Need not classify the substance as carcinogenic when both conditions of note N are shown to be met.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Note N is assigned to the substance in the notes column of its table entry.","evidenceIds":["e4","e2"]},{"text":"The full refining history is known AND it can be shown that the substance was produced from a substance that is not carcinogenic. Both are required.","evidenceIds":["e1","e3"]},{"text":"If this is not shown, the harmonised classification as carcinogenic applies.","evidenceIds":["e3"]},{"text":"If it is shown, the substance must still be classified for that hazard class under Title II of Regulation (EC) No 1272/2008.","evidenceIds":["e3"]}],"limitations":["Preamble to Appendices 1 to 6 of Annex XVII, note N, read with the full note in Part 1 of Annex VI to Regulation (EC) No 1272/2008 (archived Dutch consolidation of 1 July 2026, version 031.001, also without legal force). It is a classification rule and not a duty of a contractor, who normally meets it only through the supplier's label and safety data sheet. No particular table entry was checked, and nothing here shows that any product qualifies.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-dae56257-38df-4e84-a29b-b8e484ffa029

- inputSha256: `20fc8281a09b0cc46462b97b51231b26430efe62f0e8c117a74216fbd380e434`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6ec2dc71fcd97e1bf8642e87 (cited), eu-reach-regulation-1907-2006/p-824673088abcc42e390eb13c (cited), eu-reach-regulation-1907-2006/p-849977615451b4d27b3eb68d (context), eu-reach-regulation-1907-2006/p-cd16825060481468011b4882 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dae56257-38df-4e84-a29b-b8e484ffa029","kind":"prohibition","title":"REACH Annex XVII entries 32 and 34–38: six chlorinated solvents may not be supplied to the general public or used where they can be released","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6ec2dc71fcd97e1bf8642e87","quote":"32. Chloroform\nCAS-nr. 67-66-3\nEG-nr. 200-663-8\n34. 1,1,2-Trichloorethaan\nCAS-nr. 79-00-5\nEG-nr. 201-166-9\n35. 1,1,2,2-Tetrachloorethaan\nCAS-nr. 79-34-5\nEG-nr. 201-197-8\n36. 1,1,1,2-Tetrachloorethaan\nCAS-nr. 630-20-6\n37. Pentachloorethaan\nCAS-nr. 76-01-7\nEG-nr. 200-925-1\n38. 1,1-Dichlooretheen\nCAS-nr. 75-35-4\nEG-nr. 200-864-0"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-824673088abcc42e390eb13c","quote":"1. Mogen niet in de handel worden gebracht of worden gebruikt:\n— als stof,\n— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,\nindien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel."}],"actor":{"text":"Anyone placing on the market or using one of the six listed substances.","evidenceIds":["e1","e2","e5"]},"action":{"text":"May not place the substance on the market or use it, on its own or as a constituent at 0.1% or more, when it is intended for supply to the general public and/or for applications in which it can be released.","evidenceIds":["e6"]},"conditions":[{"text":"The substance is one of: chloroform (entry 32, CAS 67-66-3); 1,1,2-trichloroethane (entry 34, CAS 79-00-5); 1,1,2,2-tetrachloroethane (entry 35, CAS 79-34-5); 1,1,1,2-tetrachloroethane (entry 36, CAS 630-20-6); pentachloroethane (entry 37, CAS 76-01-7); 1,1-dichloroethene (entry 38, CAS 75-35-4). The consolidated text lists no entry 33.","evidenceIds":["e5"]},{"text":"Form: the substance on its own, OR a constituent of other substances or of mixtures at 0.1% or more by weight.","evidenceIds":["e6"]},{"text":"AND destination: supply to the general public and/or applications in which the substances can be released, such as surface cleaning and cleaning of textiles.","evidenceIds":["e4"]}],"quantities":[{"text":"0.1% or more by weight, for the constituent or mixture form only. No threshold is stated for the substance on its own.","evidenceIds":["e3","e6"]}],"limitations":["Point 1 of the common provisions for entries 32 to 38. Point 2 is a separate rule: suppliers must mark the packaging of these substances, and of mixtures with 0.1% or more, 'Uitsluitend bestemd voor gebruik in industriële installaties'; its exceptions for medicinal and cosmetic products belong to point 2 and not to this ban. Other entries of Annex XVII may also apply. This is not a ban on all solvents.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168

- inputSha256: `22897ab5f7a53e38566523c6882134d77d45ed7ff941cbc0c5648bb482461ea4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7ef7e4bc8a2a7ad4d2eb612c (cited), eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (cited), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (context), eu-reach-regulation-1907-2006/p-249dd8ba05132840531114dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168","kind":"prohibition","title":"REACH Annex XVII entry 19(4)(d): wood treated with type C CCA may not be used in housing, whatever the purpose","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"het in punt a) bedoelde behandelde hout mag niet worden gebruikt:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"voor de woningbouw, ongeacht het doel;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7ef7e4bc8a2a7ad4d2eb612c","quote":"a) stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:\n— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;\n— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden."},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f4cac420ae39a5a34e8d4111","quote":"7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;\n— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht."}],"actor":{"text":"Anyone using wood treated as described in point 4(a): impregnated in an industrial vacuum or pressure installation with a type C solution of inorganic copper, chromium and arsenic compounds (CCA).","evidenceIds":["e1","e4"]},"action":{"text":"May not use this treated wood in housing, whatever the purpose.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The wood was treated with type C CCA under point 4(a).","evidenceIds":["e1","e4"]},{"text":"The ban also applies when type C CCA-treated wood that was in use in the Community before 30 September 2007, or was placed on the market under point 4, is used or reused: point 6 allows this only under the conditions of point 4(b), (c) and (d).","evidenceIds":["e5"]},{"text":"Wood treated with other CCA types and in use before 30 September 2007: use or reuse needs a Member State permission and is then subject to the same point 4(d) ban.","evidenceIds":["e6"]}],"exceptions":[{"text":"Point 5: wood treated with arsenic compounds that was in use in the Community before 30 September 2007, or was placed on the market under point 4, may stay in place and continue to be used until the end of its service life. This covers wood that stays where it is, not reuse elsewhere.","evidenceIds":["e3","e5"]}],"timing":[{"text":"30 September 2007 is the reference date for wood already in use.","evidenceIds":["e3","e5"]}],"limitations":["Entry 19 point 4(d), first indent, with points 5 to 7. For wood treated with other types of CCA solution, Member States may allow use or reuse under the conditions of point 4(b), (c) and (d), which include this housing ban; whether Belgium gave that permission is unknown. The entry does not define housing (woningbouw). The general ban and the point 4 conditions are set out in record lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35. Other wood preservatives are not covered.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

### eu-reach-regulation-1907-2006 p-a39340826c54d108933b61c5 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d, lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
— polyvinylchloride en copolymeren daarvan (pvc) [3904 10] [3904 21]
— polyurethaan (PUR) [3909 50]
— polyethyleen met lage dichtheid (LDPE), met uitzondering van polyethyleen met lage dichtheid dat wordt gebruikt voor de vervaardiging van gekleurde basispolymeren [3901 10]
— celluloseacetaat (CA) [3912 11]
— celluloseacetaatbutyraat (CAB) [3912 11]
— epoxyharsen [3907 30]
— melamineformaldehydeharsen (MF) [3909 20]
— ureumformaldehydeharsen (UF) [3909 10]
— onverzadigde polyesters (UP) [3907 91]
— polyethyleentereftalaat (pet) [3907 60]
— polybutyleentereftalaat (PBT)
— kristallijn/standaard polystyreen [3903 11]
— acrylonitril-methylmethacrylaat (AMMA)
— vernet polyethyleen (VPE)
— slag-/schokvast polystyreen
— polypropyleen (PP) [3902 10]
Het is verboden uit de bovengenoemde kunststoffen vervaardigde mengsels en voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer van de kunststof.
De tweede alinea is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht.
De eerste en tweede alinea zijn van toepassing onverminderd Richtlijn 94/62/EG (*13) en op grond daarvan vastgestelde besluiten.
Uiterlijk op 19 november 2012 zal de Commissie het Europees Agentschap voor chemische stoffen overeenkomstig artikel 69 verzoeken een dossier overeenkomstig de voorschriften van bijlage XV samen te stellen om te beoordelen of het gebruik van cadmium en cadmiumverbindingen in andere kunststoffen dan die welke in punt 1 zijn vermeld, moet worden beperkt. ►M35
```

### eu-reach-regulation-1907-2006 p-e0c5f9bc216588c34d9805d1 (cited by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d, lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
2. Mogen in verf met de codes [3208 ] [3209 ] niet worden gebruikt of in de handel worden gebracht in een concentratie (uitgedrukt in Cd metaal) van 0,01 gewichtsprocent of meer.
Voor verf met de codes [3208 ] [3209 ] met een zinkgehalte van meer dan 10 gewichtsprocent van de verf mag de cadmiumconcentratie (uitgedrukt in Cd metaal) geen 0,1 gewichtsprocent of meer bedragen.
Het is verboden geverfde voorwerpen in de handel te brengen met een cadmiumconcentratie (uitgedrukt in Cd metaal) van 0,1 gewichtsprocent of meer van de verf op het geverfde voorwerp. ◄
3. De punten 1 en 2 zijn echter niet van toepassing op voorwerpen die om veiligheidsredenen met cadmiumhoudende mengsels zijn gekleurd.
4. De tweede alinea van punt 1 is echter niet van toepassing op:
— uit pvc-afval vervaardigde mengsels (hierna „nuttig toegepast pvc” te noemen),
— mengsels en voorwerpen die nuttig toegepast pvc bevatten, indien de cadmiumconcentratie ervan (uitgedrukt als Cd metaal) niet hoger is dan 0,1 gewichtsprocent van de kunststof voor de volgende toepassingen van hard pvc:
—
a) profielen en stijve platen voor bouwtoepassingen,
b) deuren, ramen, luiken, muren, jaloezieën, hekken en dakgoten,
c) dekken en terrassen,
d) kabelgoten,
e) leidingen voor water dat geen drinkwater is, indien het nuttige toegepaste pvc in de middelste laag van een meerlagige leiding wordt gebruikt en geheel wordt bedekt door een laag van nieuw geproduceerd pvc dat aan de bepalingen van punt 1 voldoet.
Alvorens mengsels en voorwerpen die nuttig toegepast pvc bevatten voor het eerst in de handel te brengen, zorgen leveranciers ervoor dat zij voorzien zijn van de volgende zichtbare, leesbare en onuitwisbare vermelding: „Bevat nuttig toegepast pvc”, dan wel van het volgende pictogram:
Overeenkomstig artikel 69 van deze richtlijn zal de in punt 4 genoemde uitzondering vóór 31 december 2017 worden herzien, met name om de grenswaarde voor cadmium te verlagen en de uitzondering voor de onder a) tot en met e) genoemde toepassingen opnieuw te beoordelen. ◄
5. Voor de toepassing van deze vermelding wordt onder „cadmeren” verstaan het aanbrengen van lagen of bekledingen van metallisch cadmium op een metaaloppervlak.
Mogen niet worden gebruikt voor het cadmeren van metalen voorwerpen of onderdelen van voorwerpen die in de hierna genoemde sectoren/toepassingen worden gebruikt:
a) apparatuur en machines voor
— de voedingsindustrie [8210] [8417 20] [8419 81] [8421 11] [8421 22] [8422] [8435] [8437] [8438] [8476 11]
— de landbouw [8419 31] [8424 81] [8432] [8433] [8434] [8436]
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (context by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

### eu-reach-regulation-1907-2006 p-17708bf335fdf3487c05527b (context by lk-48e61984-8539-44f2-91e3-7ae86901cda1, lk-4bfe8bb7-4e31-4c79-8f8b-62911c4d2f3d, lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6, lk-c0b9a146-f577-4c24-97f4-4c6a9c2c50a2)

```text
— koelen en invriezen [8418]
— drukkerijen en boekbinderijen [8440] [8442] [8443]
b) apparatuur en machines voor de fabricage van
— huishoudapparaten [7321] [8421 12] [8450] [8509] [8516]
— meubilair [8465] [8466] [9401] [9402] [9403] [9404]
— toiletartikelen en sanitaire artikelen [7324]
— centrale verwarming en klimaatregeling [7322] [8403] [8404] [8415]
Ongeacht gebruik of eindbestemming is het in alle gevallen verboden gecadmeerde voorwerpen of componenten van die voorwerpen die in de onder a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de onder b) genoemde sectoren worden vervaardigd, in de handel te brengen.
6. Punt 5 is ook van toepassing op gecadmeerde voorwerpen en componenten van die voorwerpen die in de hierna onder de punten a) en b) genoemde sectoren/toepassingen worden gebruikt en voorwerpen die in de hierna onder b) genoemde sectoren worden vervaardigd:
a) apparatuur en machines voor de fabricage van
— papier en karton [8419 32] [8439] [8441] textiel en kleding [8444] [8445] [8447] [8448] [8449] [8451] [8452];
b) apparatuur en machines voor de fabricage van
— verladingsmaterieel [8425] [8426] [8427] [8428] [8429] [8430] [8431]
— weg- en landbouwvoertuigen [hoofdstuk 87]
— treinen [hoofdstuk 86]
— schepen [hoofdstuk 89].
7. De beperkingen in de punten 5 en 6 zijn echter niet van toepassing op:
— voorwerpen en componenten van voorwerpen die worden gebruikt in lucht- en ruimtevaart, mijnbouw, „offshore” en de nucleaire sector waarbij van de toepassingen een hoog veiligheidsniveau wordt geëist, en tevens op veiligheidsvoorzieningen in weg- en landbouwvoertuigen, treinen en schepen;
— elektrische contacten, ongeacht de sector waarin zij worden toegepast, indien dat nodig is voor de betrouwbaarheid van de toestellen waarin zij worden geïnstalleerd.
►M13
```

### eu-reach-regulation-1907-2006 p-249dd8ba05132840531114dc (context by lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168)

```text
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud waren;
b) barometers (met uitzondering van onder a) bedoelde barometers) tot en met 3 oktober 2009. ►M19 ◄ ►M19
5. De volgende kwikhoudende meettoestellen voor industrieel en professioneel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) barometers;
b) hygrometers;
c) manometers;
d) sfygmomanometers;
e) rekstrookjes voor gebruik bij plethysmografen;
f) tensiometers;
g) thermometers en andere niet-elektrische thermometrische toepassingen.
Deze beperking is eveneens van toepassing op onder a) tot en met g) genoemde meettoestellen die leeg in de handel worden gebracht, indien het de bedoeling is dat zij met kwik worden gevuld.
6. De beperking in punt 5 is niet van toepassing op:
a) sfygmomanometers bedoeld voor:
i) epidemiologische studies die al lopen op 10 oktober 2012,
ii) gebruik als referentiestandaard voor klinische valideringsstudies van kwikvrije sfygmomanometers;
b) thermometers die uitsluitend bedoeld zijn om proeven uit te voeren volgens normen die het gebruik van kwikthermometers vereisen tot 10 oktober 2017;
c) kwikhoudende tripelpuntcellen voor kalibratie van platinaweerstandsthermometers.
7. De volgende kwikgebruikende meettoestellen voor professioneel en industrieel gebruik worden niet meer in de handel gebracht na 10 april 2014:
a) kwikhoudende pyknometers;
b) kwikhoudende meetinrichtingen voor het bepalen van het verwekingspunt.
```

### eu-reach-regulation-1907-2006 p-7ef7e4bc8a2a7ad4d2eb612c (cited by lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168)

```text
8. De beperkingen in de punten 5 en 7 zijn niet van toepassing op:
a) meettoestellen die op 3 oktober 2007 meer dan 50 jaar oud zijn;
b) meettoestellen die om culturele en historische redenen op openbare tentoonstellingen worden geëxposeerd. ◄
19. Arseenverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water, ongeacht het gebruik daarvan.
3. Mogen niet worden gebruikt voor de verduurzaming van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
4. In afwijking van punt 3 geldt het volgende:
a) stoffen en mengsels voor de verduurzaming van hout mogen alleen worden gebruikt in industriële installaties die van vacuüm- of druktechnologie gebruikmaken om hout te impregneren, als het oplossingen van anorganische verbindingen van koper, chroom en arseen (CCA) van type C zijn en als zij toegelaten zijn overeenkomstig artikel 5, lid 1, van Richtlijn 98/8/EG. Aldus behandeld hout mag niet in de handel worden gebracht voordat het verduurzamingsmiddel volledig is gefixeerd;
b) hout dat overeenkomstig punt a) met CCA-oplossingen is behandeld, mag voor professionele en industriële toepassingen in de handel worden gebracht, indien de structurele integriteit van het hout vereist is voor de veiligheid van mensen of vee en het onwaarschijnlijk is dat mensen er gedurende de levensduur van dit hout mee in aanraking komen:
— voor de utiliteitsbouw;
— voor bruggen;
— als constructiehout in zoetwatergebieden en in brak water, bv. voor aanlegsteigers en bruggen;
— voor geluidsbarrières;
— voor lawineweringen;
— voor veiligheidshekken en vangrails langs snelwegen;
— als afrasteringspalen van rond naaldhout zonder bast, voor de veeteelt;
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (cited by lk-59b040c6-11c0-4b9e-8ef2-e02a3b8c5a35, lk-dbb8f91a-426d-4ed8-b2a3-eb6d6223f168)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-7b8d314d041f986dbffa4555 (cited by lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

```text
8. Mag niet worden gebruikt in hardsoldeer in concentraties van 0,01 gewichtsprocent of meer.
Het is verboden hardsoldeer met een cadmiumconcentratie (uitgedrukt als Cd metaal) van 0,01 gewichtsprocent of meer in de handel te brengen.
Voor de toepassing van dit punt wordt onder hardsolderen een verbindingstechniek verstaan waarbij legeringen worden gebruikt en die bij temperaturen van meer dan 450 °C wordt uitgevoerd.
9. Punt 8 is echter niet van toepassing op hardsoldeer dat voor defensie- en lucht- en ruimtevaarttoepassingen wordt gebruikt, of op hardsoldeer dat om veiligheidsredenen wordt gebruikt.
10. Mag niet worden gebruikt of in de handel worden gebracht in een concentratie van 0,01 gewichtsprocent of meer van het metaal in:
i) metalen kralen en andere metalen onderdelen voor de vervaardiging van juwelen,
ii) metalen delen van juwelen, namaakjuwelen en haaraccessoires, met inbegrip van:
— armbanden, kettingen en ringen,
— piercingsieraden,
— polshorloges en polssieraden,
— broches en manchetknopen.
►C5
11. Punt 10 is echter niet van toepassing op voorwerpen die vóór 10 december 2011 in de handel zijn gebracht, of op juwelen die op 10 december 2011 meer dan 50 jaar oud zijn. ◄ ◄
24. Monomethyltetrachloordifenylmethaan
Handelsnaam: Ugilec 141
CAS-nr. 76253-60-6
1. Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
2. Punt 1 is echter niet van toepassing op:
a) installaties en apparaten die op 18 juni 1994 reeds in bedrijf waren, tot de afdanking van deze installaties en apparaten;
```

### eu-reach-regulation-1907-2006 p-bed4ea6bff2eabf9d0d47c4e (context by lk-5ff9bf6c-cb05-4432-a581-e6e9972ec9a6)

```text
b) het onderhoud van installaties en apparaten die op 18 juni 1994 reeds in een lidstaat in bedrijf waren.
Voor de toepassing van punt a) mogen de lidstaten ter wille van de bescherming van de gezondheid en het milieu het gebruik op hun grondgebied van deze installaties of apparaten vóór hun afdanking verbieden.
25. Monomethyldichloordifenylmethaan
Handelsnaam: Ugilec 121
Ugilec 21
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
26. Monomethyldibroomdifenylmethaan, broombenzylbroomtolueen, mengsel van isomeren
Handelsnaam: DBBT
CAS-nr. 99688-47-8
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels.
Voorwerpen die deze stof bevatten, mogen niet in de handel worden gebracht.
27. Nikkel
CAS-nr. 7440-02-0
EG-nr. 231-111-4 en nikkelverbindingen
1. Mogen niet worden gebruikt:
a) in staafjes die in gaatjes in de oren en in andere delen van het menselijke lichaam worden geplaatst, tenzij de hoeveelheid nikkel die uit dergelijke staafjes vrijkomt, niet groter is dan 0,2 μg/cm2/week (migratielimiet);
b) in voorwerpen bestemd om in direct en langdurig contact met de huid te komen, zoals:
— oorbellen,
— halskettingen, armbanden en kettingen, enkelringen en vingerringen,
```

### eu-reach-regulation-1907-2006 p-56721f2f6e8cffef9b854e03 (context by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
b) ethylbroomacetaat
CAS-nr. 105-36-2
EG-nr. 203-290-9
c) propylbroomacetaat
CAS-nr. 35223-80-4
d) butylbroomacetaat
CAS-nr. 18991-98-5
EG-nr. 242-729-9
1. Mogen niet worden gebruikt in fop- en schertsartikelen of in mengsels of voorwerpen die bestemd zijn om als zodanig te worden gebruikt, bijvoorbeeld als bestanddeel van niespoeder en stinkbommen.
2. Fop- en schertsartikelen en mengsels of voorwerpen die bestemd zijn om als zodanig te worden gebruikt, en die niet met punt 1 in overeenstemming zijn, mogen niet in de handel gebracht worden.
3. De punten 1 en 2 zijn echter niet van toepassing op stinkbommen die niet meer dan 1,5 ml vloeistof bevatten.
12. 2-Naftylamine
CAS-nr. 91-59-8
EG-nr. 202-080-4 en zouten daarvan
13. Benzidine
CAS-nr. 92-87-5
EG-nr. 202-199-1 en zouten daarvan
14. 4-Nitrobifenyl
CAS-nr. 92-93-3
Einecs EG-nr. 202-204-7
```

### eu-reach-regulation-1907-2006 p-0f0f6b65c52d6a87c784c69e (cited by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
15. 4-Aminobifenyl, xenylamine
CAS-nr. 92-67-1
EG-nr. 202-177-1 en zouten daarvan
Voor de vermeldingen 12 tot en met 15 geldt:
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent.
16. Loodcarbonaten:
a) neutraal watervrij loodcarbonaat (PbCO3)
CAS-nr. 598-63-0
EG-nr. 209-943-4
b) triloodbis(carbonaat)dihydroxide 2Pb CO3-Pb(OH)2
CAS-nr. 1319-46-6
EG-nr. 215-290-6
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
17. Loodsulfaten:
a) PbSO4
CAS-nr. 7446-14-2
EG-nr. 231-198-9
b) Pbx SO4
CAS-nr. 15739-80-7
```

### eu-reach-regulation-1907-2006 p-144381ed03410f5cc6d27142 (context by lk-a31fb8f7-d62e-474d-b332-058875cce97e)

```text
EG-nr. 239-831-0
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om als verf te worden gebruikt. ►M21
De lidstaten mogen echter overeenkomstig de bepalingen van IAO-Verdrag nr. 13 het gebruik van de stof of het mengsel op hun grondgebied toestaan voor de restauratie en het onderhoud van kunstwerken en van historische gebouwen en hun interieurs, alsook het in de handel brengen voor dergelijk gebruik. De lidstaten die van deze afwijking gebruikmaken, stellen de Commissie daarvan in kennis. ◄
18. Kwikverbindingen
Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt:
a) ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
— scheepsrompen;
— fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
— alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
b) voor de verduurzaming van hout;
c) voor de impregnatie van zware industriële textielproducten en garens bestemd voor de fabricage daarvan;
d) bij de behandeling van industrieel water, ongeacht het gebruik daarvan.
18bis. Kwik
CAS-nr. 7439-97-6
EG-nr. 231-106-7
1. Mag niet in de handel worden gebracht:
a) in koortsthermometers;
b) in andere meettoestellen bedoeld voor verkoop aan het grote publiek (zoals manometers, barometers, sfygmomanometers, andere thermometers dan koortsthermometers).
2. De beperkingen in punt 1 zijn niet van toepassing op meettoestellen die vóór 3 april 2009 in de Gemeenschap in gebruik waren. De lidstaten mogen echter het in de handel brengen van dergelijke meettoestellen beperken of verbieden.
3. De beperking in punt 1, onder b), is niet van toepassing op:
```

### eu-reach-regulation-1907-2006 p-0af1664dffb62965cb24ed4f (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
(Het residu dat wordt verkregen bij de destillatie van bij hoge temperatuur verkregen koolteer. Een zwarte vaste stof met een verwekingstraject van bij benadering 30 °C tot 180 °C. Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie of meer gecondenseerde ringen.)
648-055-00-5
266-028-2
65996-93-2
▼M49
Cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol
650-032-00-X
—
94361-06-5
▼M61
dibutylbis(pentaan-2,4-dionato-O,O’)tin
650-056-00-0
245-152-0
22673-19-4
▼C1
Aanhangsel 7
Bijzondere bepalingen betreffende de etikettering van voorwerpen die asbest bevatten
1.
Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:
a)
```

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-25c2ae73cf1bf74c7f0de471 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
(R)-1-(ethylcarbamoyl)ethyl-carbanilaat; (2R)-1-(ethylamino)-1-oxopropaan-2-yl fenylcarbamaat
616-223-00-7
240-286-6
16118-49-3
▼M73
N-(2-nitrofenyl)fosforzuurtriamide
616-238-00-9
477-690-9
874819-71-3
Reactiemassa van 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9RS)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide en 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9SR)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide [> 78 % syn-isomeer < 15 % anti-isomeer relatief gehalte]; isopyrazam
616-240-00-X
—
881685-58-1
▼M69
Bis(α,α-dimethylbenzyl)peroxide
617-006-00-X
201-279-3
80-43-3
▼M26
Pek, koolteer, hoge temperatuur;
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-reach-regulation-1907-2006 p-68ce7d4b9541d89bf537a728 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Noot A
Onverminderd artikel 17, lid 2, van Verordening (EG) nr. 1272/2008 moet op het etiket als naam van de stof een van de benamingen uit deel 3 van bijlage VI bij die verordening worden gebruikt.
In dat deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier die de stof in de handel brengt, op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4 van bijlage VI bij Verordening (EG) nr. 1272/2008.
▼M14
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
▼M5
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren in de handel worden gebracht.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm in de handel gebracht. In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier die een dergelijke stof in de handel brengt, op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
Noot J
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot K
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent buta-1,3-dieen (EG-nr. 203-450-8) bevat.
Noot L:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 3 % DMSO-extract bevat, gemeten volgens IP 346.
Noot M:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,005 gewichtsprocent benzo[a]pyreen (EG-nr. 200-028-5) bevat.
```

### eu-reach-regulation-1907-2006 p-8cca7611dc25f0337878d39b (cited by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Noot N:
De stof hoeft niet als kankerverwekkend te worden ingedeeld als volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is.
Noot P:
De stof hoeft niet als kankerverwekkend of mutageen te worden ingedeeld als kan worden aangetoond dat zij minder dan 0,1 gewichtsprocent benzeen (EG-nr. 200-753-7) bevat.
Noot R:
Indeling als kankerverwekkend is niet noodzakelijk voor vezels waarvan de naar de lengte gewogen meetkundig gemiddelde diameter, minus tweemaal de standaardfout, groter is dan 6 μm.
▼C1
Aanhangsel 1
▼M61
Vermelding 28 — Kankerverwekkende stoffen: categorie 1A
▼C1
Stoffen
Catalogus-nummer
EG-nummer
CAS-nummer
Nota’s
Chroom (VI) trioxide
024-001-00-0
215-607-8
1333-82-0
```

### eu-reach-regulation-1907-2006 p-060a4a4a72f8f00eeb732569 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
►M5 — ◄
Zinkchromaat met inbegrip van zinkkaliumchromaat
024-007-00-3
▼M14
Nikkelmonoxide; [1]
028-003-00-2
215-215-7 [1]
1313-99-1 [1]
Nikkeloxide; [2]
234-323-5 [2]
11099-02-8 [2]
Bunseniet; [3]
- [3]
34492-97-2 [3]
Nikkeldioxide
028-004-00-8
234-823-3
12035-36-8
Dinikkeltrioxide
028-005-00-3
```

### eu-reach-regulation-1907-2006 p-b1c7a86816d1cc0ee740a034 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
(*26)
Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad van 16 december 2008 inzake levensmiddelenadditieven (PB L 354 van 31.12.2008, blz. 16).
(*27)
Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176).
(*28)
Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
(*29)
Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad (PB L 309 van 24.11.2009, blz. 1).
(*30)
Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad van 30 november 2009 betreffende cosmetische producten (herschikking) (PB L 342 van 22.12.2009, blz. 59).
(*31)
Richtlijn 2012/18/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, houdende wijziging en vervolgens intrekking van Richtlijn 96/82/EG van de Raad (PB L 197 van 24.7.2012, blz. 1, ELI: http://data.europa.eu/eli/dir/2012/18/oj).
(*32)
Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45, ELI: http://data.europa.eu/eli/reg/2019/1021/oj).
(*33)
Verordening (EU) 2025/2509 van het Europees Parlement en de Raad van 26 november 2025 betreffende de veiligheid van speelgoed en tot intrekking van Richtlijn 2009/48/EG (PB L, 2025/2509, 12.12.2025, ELI: http://data.europa.eu/eli/reg/2025/2509/oj).
(*34)
Verordening (EU) 2018/858 van het Europees Parlement en de Raad van 30 mei 2018 betreffende de goedkeuring van en het markttoezicht op motorvoertuigen en aanhangwagens daarvan en systemen, onderdelen en technische eenheden die voor dergelijke voertuigen zijn bestemd, tot wijziging van Verordeningen (EG) nr. 715/2007 en (EG) nr. 595/2009 en tot intrekking van Richtlijn 2007/46/EG (PB L 151 van 14.6.2018, blz. 1, ELI: http://data.europa.eu/eli/reg/2018/858/oj).
▼C1
Aanhangsels 1 tot en met 6
```

### eu-reach-regulation-1907-2006 p-065d8ed642552929bcfaf6f0 (cited by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
▼M5
VOORWOORD
Toelichting bij de hoofdjes van de kolommen
Naam van de stof:
De naam komt overeen met de internationale chemische identificatie in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006.
Stoffen zijn zo veel mogelijk onder hun Iupac-naam opgenomen. Stoffen die in Einecs (Europese inventaris van bestaande chemische handelsstoffen), Elincs (Europese lijst van stoffen waarvan kennisgeving is gedaan) of de lijst van „no-longer polymers” staan, zijn onder de in de desbetreffende lijst gebruikte naam opgenomen. Soms zijn andere namen, zoals gangbare of triviale namen, vermeld. Gewasbeschermingsmiddelen en biociden zijn zo veel mogelijk onder hun ISO-naam opgenomen.
Groepsvermeldingen:
In deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn een aantal groepsvermeldingen opgenomen. In dat geval gelden de indelingsvoorschriften voor alle stoffen die onder de beschrijving vallen.
In sommige gevallen zijn er indelingsvoorschriften voor specifieke stoffen die onder de groepsvermelding zouden vallen. In dat geval wordt de stof afzonderlijk in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 opgenomen en wordt in de groepsvermelding de volgende zin toegevoegd: „met uitzondering van stoffen die elders in bijlage VI bij Verordening (EG) nr. 1272/2008 vermeld zijn.”.
In sommige gevallen kunnen bepaalde stoffen onder meer dan één groepsvermelding vallen. In dat geval moet de indeling van de stof voldoen aan de indelingsvoorschriften voor beide groepsvermeldingen. Indien voor hetzelfde gevaar verschillende indelingen zijn gegeven, geldt de strengste indeling.
Catalogusnummer:
Het catalogusnummer is de in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 gebruikte identificatiecode. In het aanhangsel worden de stoffen volgens dit catalogusnummer gerangschikt.
EG-nummers:
Het EG-nummer (d.w.z. het Einecs-, Elincs- of NLP-nummer) is het officiële nummer van de stof in de Europese Unie. Het Einecs-nummer is te vinden in de Europese inventaris van bestaande chemische handelsstoffen (Einecs). Het Elincs-nummer is te vinden in de Europese lijst van stoffen waarvan kennisgeving is gedaan. Het NLP-nummer is te vinden in de lijst van „no-longer-polymers”. Deze lijsten worden door het Bureau voor officiële publicaties der Europese Gemeenschappen uitgebracht.
Het EG-nummer bestaat uit zeven cijfers in het formaat XXX-XXX-X, met als eerste nummer 200-001-8 (Einecs), 400-010-9 (Elincs) respectievelijk 500-001-0 (NLP). Het staat vermeld in de kolom „EG-nummer”.
CAS-nummer:
Het CAS-nummer (het nummer van de Chemical Abstracts Service) wordt vermeld om identificatie van de stof te vergemakkelijken.
Noten
De volledige tekst van de noten is te vinden in deel 1 van bijlage VI bij Verordening (EG) nr. 1272/2008.
De voor deze verordening van toepassing zijnde noten zijn:
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm op de markt gebracht. In deel 3 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
▼M15 —————
▼B
Noot F
Deze stof kan een stabilisator bevatten. Indien de gevaarlijke eigenschappen van de stof, zoals vermeld bij de indeling in deel 3, door de toevoeging van deze stabilisator veranderen, moeten voor de indeling en etikettering de voorschriften voor de indeling en etikettering van gevaarlijke mengsels worden gevolgd.
Noot G
Deze stof kan in een ontplofbare vorm op de markt worden gebracht, in welk geval zij met behulp van de onderzoekmethoden daarvoor moet worden beoordeeld. Uit de indeling blijkt het ontploffingsgevaar en op het etiket wordt dit gevaar vermeld.
▼M2 —————
▼M27
Noot J
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot K
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403.
Noot L
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot M
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (cited by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Noot N
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot P
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P260-P262-P301 + P310-P331.
Noot Q
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:
— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of
— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40
dagen hebben, of
— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of
— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn.
Noot R
De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 ).
▼M15
Noot S
Voor deze stof is eventueel geen etiket overeenkomstig artikel 17 vereist (zie punt 1.3 van bijlage I) (tabel 3).
▼B
Noot T
Deze stof mag in de handel worden gebracht in een vorm die niet de fysische gevaren heeft die overeenkomen met de indeling in deel 3. Als uit de resultaten van de desbetreffende methode(n) overeenkomstig deel 2 van Bijlage I bij deze verordening blijkt dat de specifieke vorm waarin de stof in de handel gebracht wordt, deze fysische eigenschap of dit fysisch gevaar niet vertoont, wordt de stof ingedeeld aan de hand van de uitkomst van deze test(s). In het veiligheidsinformatieblad worden hierover gegevens verstrekt, waaronder een verwijzing naar de testmethode(n).
```

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
▼M15
Noot U (tabel 3)
▼M12
Als zij in de handel worden gebracht, moeten gassen worden ingedeeld als „gassen onder druk”, in een van de groepen samengeperst gas, vloeibaar gas, sterk gekoeld vloeibaar gas of opgelost gas. De groep hangt af van de fysische toestand waarin het gas is verpakt en moet daarom per geval worden toegewezen. De volgende codes worden toegekend:
Press. Gas (Comp.)
Press. Gas (Liq.)
Press. Gas (Ref. Liq.)
Press. Gas (Diss.)
Aerosolen worden niet als gassen onder druk ingedeeld (zie bijlage I, deel 2, punt 2.3.2.1, noot 2).
▼M22
Noot V
Als de stof in de handel wordt gebracht in de vorm van vezels (met diameter < 3 μm, lengte > 5 μm en dimensieverhouding ≥ 3:1), in de vorm van deeltjes van de stof die aan de vezelcriteria van de WHO voldoen, in de vorm van deeltjes met gemodificeerde oppervlaktechemie, moeten hun gevaarlijke eigenschappen worden geëvalueerd overeenkomstig titel II van deze verordening om te beoordelen of een hogere categorie (kankerverwekkendheid categorie 1B of 1A) en/of aanvullende blootstellingsroutes (oraal of via de huid) moeten worden toegepast.
Noot W
Er is vastgesteld dat de kankerverwekkendheid van deze stof ontstaat wanneer inhaleerbaar stof wordt ingeademd in hoeveelheden die leiden tot een aanzienlijke aantasting van de mechanismen in de longen die verantwoordelijk zijn voor het verwijderen van deeltjes.
Deze noot is bedoeld om de specifieke toxiciteit van de stof te beschrijven en vormt geen criterium voor indeling in de zin van deze verordening.
▼M33
Noot X
De indeling voor de gevarenklasse(n) in deze vermelding is uitsluitend gebaseerd op de gevaarlijke eigenschappen van het deel van de stof dat alle stoffen in de vermelding gemeen hebben. De gevaarlijke eigenschappen van stoffen in de vermelding hangen ook af van de eigenschappen van het deel van de stof dat niet in alle stoffen in de groep voorkomt. Dit laatste moet worden geëvalueerd om te beoordelen of voor de gevarenklasse(n) in de vermelding (een) strengere indeling(en) (d.w.z. een hogere categorie) of een bredere indeling (aanvullende onderverdeling, doelorganen en/of gevarenaanduidingen) gerechtvaardigd is.
▼B
1.1.3.2. Noten betreffende de indeling en etikettering van mengsels
```

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
Gevaarlijk voor de ozonlaag | ►M2 ►C3 Ozone 1 ◄ ◄
(*1) Zie noot U in 1.1.3.
▼B
1.1.2.1.2. Codes voor gevarenaanduidingen
▼M4
De gevarenaanduidingen die overeenkomstig artikel 13, onder b), zijn toegekend, zijn aangegeven overeenkomstig bijlage III. Voor bepaalde gevarenaanduidingen zijn bovendien aan de driecijferige gevarenaanduidingcodes letters toegevoegd. De volgende aanvullende codes worden gebruikt:
▼B
H350i | Kan kanker veroorzaken bij inademing.
H360F | Kan de vruchtbaarheid schaden.
H360D | Kan het ongeboren kind schaden.
H361f | Wordt ervan verdacht de vruchtbaarheid te schaden.
H361d | Wordt ervan verdacht het ongeboren kind te schaden.
H360FD | Kan de vruchtbaarheid schaden. Kan het ongeboren kind schaden.
H361fd | Wordt ervan verdacht de vruchtbaarheid te schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Fd | Kan de vruchtbaarheid schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Df | Kan het ongeboren kind schaden. Wordt ervan verdacht de vruchtbaarheid te schaden.
1.1.2.2. Etiketteringscodes
In de kolom voor de etikettering zijn de volgende elementen aangegeven:
i) de gevarenpictogramcodes zoals beschreven in bijlage V, overeenkomstig de voorrangsregels in artikel 26;
ii) de signaalwoordcode „Gvr” voor „Gevaar” of „Wrschwng” voor „Waarschuwing”, overeenkomstig de voorrangsregel in artikel 20, lid 3;
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-d82348fa-c3a5-47bc-a82a-2116a7ce538b)

```text
iii) de gevarenaanduidingscodes zoals beschreven in bijlage III, overeenkomstig de indeling;
iv) de codes voor de bijkomende aanduidingen die zijn toegewezen overeenkomstig artikel 25, lid 1, en de regels beschreven in bijlage II, deel 1.
▼M15
1.1.2.3. Specifieke concentratiegrenzen, M-factoren en acute toxiciteitsschattingen (ATE's)
Indien er voor een bepaalde categorie specifieke concentratiegrenzen zijn die verschillen van de algemene concentratiegrenzen in bijlage I, zijn deze in een aparte kolom aangegeven, met de bijbehorende indeling; hiervoor zijn dezelfde codes gebruikt als in sectie 1.1.2.1.1. In diezelfde kolom van tabel 3 worden ook geharmoniseerde ATE's weergegeven. De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat. Wanneer een ATE wordt gebruikt, moet de in punt 3.1.3.6 van bijlage I omschreven somformule worden toegepast. Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels. Wanneer geen geharmoniseerde ATE's beschikbaar zijn, wordt de correcte waarde vastgesteld aan de hand van de beschikbare gegevens.
Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel.
Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I.
▼B
1.1.3. Noten
De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht.
1.1.3.1. Noten betreffende de identificatie, indeling en etikettering van stoffen
Noot A
Onverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.
In deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4.
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
Wanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.
In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage.
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht.
```

### eu-reach-regulation-1907-2006 p-6ec2dc71fcd97e1bf8642e87 (cited by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
— kweekbakken;
— verpakkingen die in aanraking kunnen komen met voor menselijke en/of dierlijke voeding bestemde onbewerkte producten, tussenproducten of eindproducten;
— ander materiaal dat de hierboven genoemde voorwerpen kan verontreinigen.
32. Chloroform
CAS-nr. 67-66-3
EG-nr. 200-663-8
34. 1,1,2-Trichloorethaan
CAS-nr. 79-00-5
EG-nr. 201-166-9
35. 1,1,2,2-Tetrachloorethaan
CAS-nr. 79-34-5
EG-nr. 201-197-8
36. 1,1,1,2-Tetrachloorethaan
CAS-nr. 630-20-6
37. Pentachloorethaan
CAS-nr. 76-01-7
EG-nr. 200-925-1
38. 1,1-Dichlooretheen
CAS-nr. 75-35-4
EG-nr. 200-864-0
```

### eu-reach-regulation-1907-2006 p-824673088abcc42e390eb13c (cited by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
Onverminderd de andere delen van deze bijlage is het volgende op de vermeldingen 32 tot en met 38 van toepassing:
1. Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer,
indien de stof of het mengsel bestemd is voor levering aan het grote publiek en/of voor toepassingen waarbij de betrokken stoffen kunnen vrijkomen, zoals oppervlaktereiniging en het reinigen van textiel.
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van deze stoffen en van mengsels die deze stoffen in concentraties van 0,1 gewichtsprocent of meer bevatten, zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties”.
Dit geldt echter niet voor:
a) geneesmiddelen voor menselijk of diergeneeskundig gebruik in de zin van Richtlijn 2001/82/EG en Richtlijn 2001/83/EG;
b) cosmetische producten in de zin van Richtlijn 76/768/EEG.
►M3
40. Stoffen die zijn ingedeeld als ontvlambare gassen van categorie 1 of 2, ontvlambare vloeistoffen van categorie 1, 2 of 3, ontvlambare vaste stoffen van categorie 1 of 2, stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen van categorie 1, 2 of 3, pyrofore vloeistoffen van categorie 1 of pyrofore vaste stoffen van categorie 1, ongeacht of zij in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn opgenomen. ◄
1. Mogen niet als stof of in mengsels worden gebruikt in aerosolen die in de handel worden gebracht voor levering aan het grote publiek voor amusements- of decoratiedoeleinden, zoals:
— metaalglitter (hoofdzakelijk bedoeld als decoratieartikel);
— kunstsneeuw en -rijp (decoratieartikel);
— „scheetkussens” (fopartikel);
— „silly string” (schertsartikel);
— nepdrollen (fopartikel);
— feesttoeters (amusementsartikel);
— vlokken en schuim (decoratieartikel);
```

### eu-reach-regulation-1907-2006 p-849977615451b4d27b3eb68d (context by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
— imitatiespinnenwebben (fopartikel);
— stinkbommen (schertsartikel).
2. Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van de bovenbedoelde aerosolen zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor professionele gebruikers”.
3. De punten 1 en 2 gelden echter niet voor aerosolen als bedoeld in artikel 8, lid 1 bis, van Richtlijn 75/324/EEG van de Raad (*2).
4. De in de punten 1 en 2 bedoelde aerosolen mogen niet in de handel worden gebracht, tenzij zij voldoen aan de in die punten genoemde voorschriften.
41. Hexachloorethaan
CAS-nr. 67-72-1
EG-nr. 200-666-4
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt bij de fabricage of bewerking van non-ferrometalen.
▼M21 —————
▼M5
43. Azokleurstoffen
1. Azokleurstoffen die door reductieve splitsing van een of meer azogroepen een of meer van de in aanhangsel 8 genoemde amines kunnen afgeven in aantoonbare concentraties, d.w.z. hoger dan 30 mg/kg (0,003 gewichtsprocent) in het voorwerp of in de geverfde onderdelen daarvan, bepaald volgens de in aanhangsel 10 vermelde testmethoden, mogen niet worden gebruikt in voorwerpen van textiel en leder die langdurig rechtstreeks in aanraking kunnen komen met de menselijke huid of mondholte, zoals:
— kleding, beddengoed, handdoeken, haarstukjes, pruiken, hoeden, luiers en andere toiletartikelen, slaapzakken;
— schoeisel, handschoenen, horlogebandjes, handtassen, portemonnees en portefeuilles, aktetassen, stoelbekleding en nektasjes;
— speelgoed van textiel of leder en speelgoed met kledingstukken van textiel of leder;
— garen en weefsels bestemd voor de eindgebruiker.
2. Voorts mogen de in punt 1 bedoelde voorwerpen van textiel en leder uitsluitend in de handel worden gebracht indien zij aan de in dat punt genoemde eisen voldoen.
3. Azokleurstoffen, vermeld in aanhangsel 9, „Lijst van azokleurstoffen”, mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent, indien de stof of het mengsel bestemd is voor het verven van voorwerpen van textiel en leder.
```

### eu-reach-regulation-1907-2006 p-cd16825060481468011b4882 (context by lk-dae56257-38df-4e84-a29b-b8e484ffa029)

```text
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is om te worden gebruikt voor het behandelen van hout. Evenmin mag aldus behandeld hout in de handel worden gebracht.
2. In afwijking van punt 1:
a) mogen de genoemde stoffen en mengsels worden gebruikt voor de behandeling van hout in industriële installaties of door professionele gebruikers op wie de wetgeving van de Gemeenschap inzake de bescherming van werknemers van toepassing is, maar alleen voor herbehandeling in situ, indien zij
i) benzo[a]pyreen in een concentratie van minder dan 50 mg/kg (0,005 gewichtsprocent), en
ii) met water extraheerbare fenolen in een concentratie van minder dan 3 gewichtsprocent bevatten.
Deze stoffen en mengsels die voor de behandeling van hout in industriële installaties of door professionele gebruikers worden gebruikt,
— mogen uitsluitend in verpakkingen van 20 l of meer in de handel worden gebracht;
— mogen niet aan consumenten worden verkocht.
Onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op de verpakking van dergelijke stoffen en mengsels zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Uitsluitend bestemd voor gebruik in industriële installaties of voor behandeling door professionele gebruikers”;
b) mag hout dat overeenkomstig punt a) in industriële installaties of door professionele gebruikers is behandeld en dat voor het eerst in de handel wordt gebracht of in situ wordt herbehandeld, uitsluitend door professionele gebruikers en in industriële toepassingen worden gebruikt, bijvoorbeeld voor spoorwegen, bij de transmissie van elektriciteit en telecommunicatie, voor omheiningen, voor agrarische doeleinden (bv. palen ter ondersteuning van bomen) en in haveninstallaties en waterwegen;
c) is het verbod op het in de handel brengen van punt 1 niet van toepassing op hout dat vóór 31 december 2002 met de onder a) tot en met i) genoemde stoffen is behandeld, indien dit hout als tweedehands product voor hergebruik in de handel wordt gebracht.
3. Het in punt 2, onder b) en c), bedoelde behandelde hout mag echter niet worden gebruikt:
— binnen gebouwen, ongeacht de bestemming ervan;
— in speelgoed;
— op speelplaatsen;
— in parken, tuinen en andere voorzieningen voor recreatie en vrijetijdsbesteding buitenshuis, indien het gevaar bestaat dat dit hout regelmatig met de huid in aanraking komt;
— voor de vervaardiging van tuinmeubilair, zoals picknicktafels;
— voor de vervaardiging, het gebruik en de hernieuwde behandeling van:
—
```

