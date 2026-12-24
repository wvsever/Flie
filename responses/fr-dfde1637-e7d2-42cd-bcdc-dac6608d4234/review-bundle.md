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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-b92c750e-51e4-4a87-b6ca-0e319a72000e

- inputSha256: `cac0cafdaca0ce78ec3010a98cc963ba41d5144a36a9e4f6230800ef689708d7`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-50a340a5aef43ad3a94c07a0 (cited), fire-safety-royal-decree-1994/p-3998bfda8b1fc6a75578d037 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b92c750e-51e4-4a87-b6ca-0e319a72000e","kind":"reference","title":"Room lining reaction-to-fire requirements table","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-50a340a5aef43ad3a94c07a0","quote":"De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen, worden vermeld in tabel II."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Consult Table II for reaction-to-fire requirements for vertical wall, ceiling and floor lining products in rooms.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Not a design certificate.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b92c750e-51e4-4a87-b6ca-0e319a72000f

- inputSha256: `825d59960d1fe45233bf17b3977b43476a94868e725db90b89ed45812fea4df9`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (cited), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (cited), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (context), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b92c750e-51e4-4a87-b6ca-0e319a72000f","kind":"threshold","title":"Medium-high buildings, facade without continuous air cavity, type solution 2: minimum characteristics of the stone wool strip used as fire barrier (annex 5/1 point 6.1.2.2.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"De strook uit steenwol heeft ten minste de volgende kenmerken:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"Hoogte/Breedte: 20 cm"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"Zijdelingse oversteek (voor de typeoplossing b): 30 cm"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"Brandreactieklasse: A2-s3, d0"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"Densiteit: 60 kg/m3"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"Mechanisch bevestigd"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"6.1.2.2.2 Typeoplossing 2 voor gevel zonder doorlopende luchtspouw"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"De hieronder beschreven type-oplossingen maken het mogelijk om aan deze vereiste te voldoen:"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"b) Een onderbreking boven elke gevelopening door een horizontale strook uit steenwol;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d947975155735b1b0def7a2","quote":"6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend v"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De gevelbekledingen van de middelhoge en hoge gebouwen vertonen klasse B-s3, d1."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;\n- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e19","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."},{"id":"e20","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"a) Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol;"},{"id":"e21","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"c) Een omkadering (boven- en zijkanten) rond van elke gevelopening door een horizontale en verticale strook uit steenwol."},{"id":"e22","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e23","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"No duty-holder named; the values are conditions of an optional type solution that a facade designer may rely on, not a duty on any person.","evidenceIds":["e7","e9"]},"action":{"text":"Where the facade of a medium-high building without a continuous air cavity relies on type solution 2 of point 6.1.2.2.2 so that its essential components may be of class E, a stone wool strip used as fire barrier (solution a: across the full facade width; b: above each facade opening; c: framing each opening) has at least: height/width 20 cm; lateral overhang 30 cm (solution b only); reaction-to-fire class A2-s3, d0; density 60 kg/m3; and it is mechanically fixed.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e20","e21"]},"conditions":[{"text":"Only for medium-high buildings ('middelhoge gebouwen') whose facade has no continuous air cavity and that use type solution 2 of point 6.1.2.2.2 to have essential facade components of class E (point 6.1.2; Table V footnote (7)). The type solutions are optional means ('maken het mogelijk om aan deze vereiste te voldoen'); a facade that meets Table V of point 6.1.1 otherwise, or uses another type solution, does not need this strip. The strips of point 6.1.2.1 (facade with continuous air cavity) and point 6.1.3 (high buildings) have their own characteristics without the 30 cm overhang.","evidenceIds":["e7","e8","e9","e11"]},{"text":"Annex 5/1 applies to the buildings referred to in annexes 2/1, 3/1 and 4/1 (point 1), which are archived only as images, so their exact scope stays unknown; and only to new buildings and extensions limited to the extension, not to existing buildings (art. 1).","evidenceIds":["e15","e16","e17"]}],"exceptions":[{"text":"Point 6.1 (including this type solution) does not apply to a facade tested to one of the large-scale test standards listed in point 6.2 that met the performance criteria of the documents named there.","evidenceIds":["e12"]},{"text":"Points 6.1 to 6.3 do not apply to the facades of a building whose building application was filed before 1 July 2022 if its facade claddings meet the class of point 6.4 (medium-high and high buildings: B-s3, d1; at most 5 % of the visible facade area is not subject to this).","evidenceIds":["e13","e14","e19"]}],"timing":[{"text":"Point 6 of annex 5/1 (facades) in this wording was inserted by the royal decree of 20 May 2022 (art. 27), in force 1 July 2022 (Justel footnote (2) of annex 5/1); point 6.4 keeps the deviating rules for applications filed before 1 July 2022.","evidenceIds":["e18","e13"]}],"quantities":[{"text":"Stone wool strip minima: height/width 20 cm; lateral overhang 30 cm (solution b only); class A2-s3, d0; density 60 kg/m3; mechanically fixed.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Not a design certificate.","Verify the applicable type solution, figures and all facade requirements.","Plates 5.1-5.4 and the large-scale test table details are images or external documents not archived; annex 1 definitions ('wezenlijke onderdelen', 'middelhoog gebouw', 'doorlopende luchtspouw') are not archived as text. The spacing rules for the fire barriers in point 6.1.2.2.2 are a separate part of the type solution, not covered here.","LR5 improvement 2026-12-16 (run-lr5-opus-w12-0825-imp): after blind initial reviews run-lr5-opus-w12-0825-a (MODALITY and SCOPE, MAJOR) and -b (MODALITY, MAJOR), the record is restated as the minimum characteristics of the stone wool strip within the optional type solution 2 of point 6.1.2.2.2 (medium-high building, facade without continuous air cavity, essential components of class E), not as a general duty; the alternatives of point 6.1.1/Table V, point 6.2 (large-scale test) and point 6.4 (applications before 1 July 2022), the annex 5/1 scope, art. 1 and the 2022 text date are stated.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488

- inputSha256: `0bf00a0297455467e00a145e0196056047d3b44e52098086410da7d94d7ff892`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (context), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-ba7d4ae9cd7edc03748bf8ee (context), fire-safety-royal-decree-1994/p-319a66ef291578190b0e6c61 (cited), fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488","kind":"obligation","title":"Green roof substrate minimum thickness and organic content (BROOF relief condition)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"De substraatlaag is minimum 3 cm dik."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage)."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-319a66ef291578190b0e6c61","quote":"Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Duty-holder not stated in annex 7 point 5.3 (the green roof's designer and installer are inferred)","evidenceIds":["e2","e3"]},"action":{"text":"Provide a substrate layer at least 3 cm thick; where the substrate layer is at most 10 cm thick, the substrate contains at most 20% organic matter by mass.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Condition of a relief, not a stand-alone duty: a green roof that relies on the exemption from the BROOF (t1) roof-covering requirement in annex 5/1 point 8.1 or annex 6 point 6.6 must meet annex 7 point 5 (scope point 5.2). A roof covering that meets BROOF (t1) itself does not need this rule.","evidenceIds":["e1","e5","e6"]},{"text":"Building scope of the relief: annex 5/1 applies to the buildings of annexes 2/1, 3/1 and 4/1, which are archived only as images, so their scope and exclusions stay unknown; annex 6 applies to industrial buildings and extensions with a building application from 15 August 2009 within its point 1.2 (see lk-b92c750e-51e4-4a87-b6ca-0e319a720010). Existing buildings are outside the basic standards (art. 1).","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"A substrate layer that does not meet the 3 cm minimum or the 20% organic limit may still be used if the layer is class BROOF (t1) in a CEN/TS 1187 test at an angle of 15 degrees, dry and without vegetation.","evidenceIds":["e4"]}],"quantities":[{"text":"Thickness at least 3 cm; for a thickness of at most 10 cm, organic matter at most 20% by mass.","evidenceIds":["e2","e3"]}],"limitations":["Archived Dutch consolidated Royal Decree, annex 7 chapter 5 (green roofs), inserted by the royal decree of 20 May 2022 (in force 1 July 2022), as were the green-roof sentences of annex 5/1 point 8.1 and annex 6 point 6.6. That decree's own transitional articles are not archived, so whether chapter 5 can be relied on for a building whose application predates 1 July 2022 stays unknown beyond art. 2, second sentence (p-82402def7f88840bbc03af64: a building may rely on the corresponding specification for a later application of the same category). Plate 7.6 is archived only as an image. Not a design certificate.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-16: split from lk-1bcf66ef-c71f-4fa9-8a18-e949c67e63a6; the rule is stated as a condition of the green-roof relief from BROOF (t1), not as a duty for every green roof.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1bcf66ef-c71f-4fa9-8a18-e949c67e63a6","evidenceIds":["e2","e3"],"note":"Atomic successor: the first three paragraphs of annex 7 point 5.3 (minimum thickness, organic limit and the BROOF (t1) alternative)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e523f5ba-d876-4a45-8664-0a33e3c20bae

- inputSha256: `7f6f55c19c36885a2a955ea3e1efd5a0f7be20181a802ca1c5e53534c09dbde4`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-82254d01597b7b72bd945013 (context), national-register-act-1983/p-4ba614e5fb72acf6a03e0022 (cited), national-register-act-1983/p-454c1ec471d505503a300a2e (cited), national-register-act-1983/p-f7abdda0a01e8590ba4d95d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e523f5ba-d876-4a45-8664-0a33e3c20bae","kind":"exception","title":"No authorisation is needed for a recognised electronic-identification service of assurance level high or substantial, or a public user-and-access-management service with that legal task, to use the National Register number solely to identify and authenticate a person seeking remote access to an art. 8, § 3 application (National Register Act art. 8, § 5)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-4ba614e5fb72acf6a03e0022","quote":"Een machtiging om het Rijksregisternummer te gebruiken is niet vereist wanneer het Rijksregisternummer gebruikt wordt voor de identificatie van een natuurlijke persoon door een aanbieder van een dienst voor elektronische identificatie van het niveau hoog of substantieel"},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-4ba614e5fb72acf6a03e0022","quote":"die erkend is overeenkomstig het koninklijk besluit van 22 oktober 2017 tot vaststelling van de voorwaarden, de procedure en de gevolgen van de erkenning van diensten voor elektronische identificatie voor overheidstoepassingen"},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-4ba614e5fb72acf6a03e0022","quote":"of door een overheidsdienst die door of krachtens een wet, een decreet of een ordonnantie de opdracht heeft om een dienst voor gebruikers- en toegangsbeheer aan te bieden, uitsluitend voor de identificatie en authenticatie van een natuurlijke persoon die van op afstand toegang wenst te krijgen tot een informaticatoepassing van een aanbieder van een informaticatoepassing bedoeld in"},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-4ba614e5fb72acf6a03e0022","quote":"Er is geen machtiging vereist om het Rijksregisternummer te gebruiken wanneer dit gebruik uitdrukkelijk voorzien is door of krachtens een wet, een decreet of een ordonnantie."},{"id":"e5","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"Het Rijksregisternummer mag niet worden gebruikt zonder machtiging en voor andere doeleinden dan die waarvoor die machtiging is verleend."},{"id":"e6","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"(1)<W 2018-11-25/05, art. 14, 026; Inwerkingtreding : 23-12-2018>"},{"id":"e7","sourceId":"national-register-act-1983","passageId":"p-454c1ec471d505503a300a2e","quote":"<W 2024-05-16/87, art. 3, 032; Inwerkingtreding : 09-09-2024>"}],"actor":{"text":"A provider of an electronic-identification service of assurance level high or substantial within Regulation (EU) No 910/2014, recognised under the royal decree of 22 October 2017; or a public service that has the task, by or under a law, decree or ordinance, of offering a user-and-access-management service.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May use the National Register number without authorisation, solely to identify and authenticate a natural person who wants remote access to an IT application of a provider referred to in § 3.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Framework of art. 8: outside the exemptions, the number may not be used without an authorisation and only for the purposes for which it was granted (§ 8, second paragraph); no authorisation is needed where the use is expressly provided for by or under a law, decree or ordinance (§ 1, third paragraph), which is the route for uses that another law prescribes.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. 8 in its current wording was introduced by the Act of 25 November 2018, in force 23 December 2018; no transitional rule for existing applications was found in the passages read.","evidenceIds":["e6"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-4ba614e5fb72acf6a03e0022); § 8 and the amendment note are in p-454c1ec471d505503a300a2e.","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces the section sign, the degree sign and some accented letters with placeholders, so quotes stop before those characters.","Scope: art. 8 governs the use of the National Register number (art. 2, § 3 of the Act gives every registered person a number); it does not itself govern access to the other Register data, which is art. 5. The exemptions of §§ 6 to 6/2 (police, justice, Committees P and I, intelligence services) are institutional and not covered.","The royal decree of 22 October 2017 on the recognition of electronic-identification services and Regulation (EU) No 910/2014 were not read for this record; which services are recognised is unknown here.","For Flie: an identity provider used for sign-in is within this exemption only if it is such a recognised service or public user-and-access-management service; whether any provider a company chooses qualifies is not established.","LR5 improvement 2026-12-16: split from the compound record lk-52fb547c-0681-407b-aaca-1b4ffa3923fc, which a blind Opus initial review (run-lr5-opus-w8-dc41-a, package lp-dc417d32e8ba20dda8fbe83b) found joined three exemptions of art. 8 with different actors (§ 2 for anyone reading the number, § 3 for application providers, § 5 for electronic-identification services) and attributed § 2 to the application provider only; the second review (run-lr5-opus-w8-dc41-b) asked for § 5 to be separated or explained. This record states only the § 5 exemption for recognised electronic-identification services and public user-and-access-management services. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-52fb547c-0681-407b-aaca-1b4ffa3923fc","evidenceIds":["e1"],"note":"Atomic successor: art. 8, § 5 (recognised eID services of level high or substantial and public user-and-access-management services)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-09","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 8. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd

- inputSha256: `391ec9608724d0df7f0cdc2ac0594df2e353b3e312a2d1cd87954743039e793e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-50da9d75fd857cc05738c05e (context), fire-safety-royal-decree-1994/p-2f34daf29b79eeea15044877 (cited), fire-safety-royal-decree-1994/p-cc0fa5eed8ce0646df3db43c (context), fire-safety-royal-decree-1994/p-db365f71a2b12d78682f68e2 (context), fire-safety-royal-decree-1994/p-0d598006d532b120476fadf5 (cited), fire-safety-royal-decree-1994/p-5058ee12799d18401111187b (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd","kind":"threshold","title":"Parking box ventilation openings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"Elke parkeerbox moet uitgerust zijn met twee verluchtingsopeningen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"bovenaan, met een oppervlakte van minstens 500 cm2 en een hoogte van minstens 15 cm;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"- de andere onderaan, met een oppervlakte van minstens 200 cm2."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"Deze verluchtingsopeningen verbinden elke parkeerbox rechtstreeks met een circulatieweg van de parking."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2f34daf29b79eeea15044877","quote":"Deze verluchtingsopeningen mogen met een traliewerk tegen inbraak voorzien zijn."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d598006d532b120476fadf5","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; the requirement concerns the design of parking boxes in a parking within chapter 3 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Equip every parking box with two ventilation openings, one at the top of at least 500 cm2 and at least 15 cm high and the other at the bottom of at least 200 cm2, each connecting the box directly to a circulation route of the parking.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to the parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1 (low, medium-high and high buildings) (annex 7 point 3.2). Point 5.2.4 of those annexes is archived only as an image, so which parkings it covers stays unknown. Parkings of industrial buildings under annex 6 are not referred to by point 3.2.","evidenceIds":["e6"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"The ventilation openings may be fitted with an anti-burglary grille.","evidenceIds":["e5"]}],"timing":[{"text":"Chapter 3 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 51), in force from 1 July 2022. Chapter 3 itself contains no transitional provision; which buildings it governs by building application date depends on the transitional and entry-into-force rules of that decree and of annexes 2/1, 3/1 and 4/1, which are not archived, so applicability by date stays unknown.","evidenceIds":["e12"]}],"quantities":[{"text":"Top opening: area at least 500 cm2 and height at least 15 cm (inclusive minimums).","evidenceIds":["e2"]},{"text":"Bottom opening: area at least 200 cm2 (inclusive minimum).","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-98bdb417-219e-4e16-a98c-53cfbd27000e; passages: p-2f34daf29b79eeea15044877, p-0d598006d532b120476fadf5, p-cf0feb19503e93013f112731, p-3ef6aee48e5bf3bcc7717fc2.","Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing figures require authentic publication. Not a design certificate.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found that the record read as applying to every parking. Added the chapter scope of annex 7 point 3.2 (parkings referred to in point 5.2.4 of annexes 2/1, 3/1 and 4/1) and the art. 1 scope (new buildings and extensions; existing buildings excluded with their application-date cut-offs) as conditions, and the insertion of chapter 3 from 1 July 2022 as timing. Annexes 2/1, 3/1 and 4/1 are archived only as images and annex 1 (terminology) is not reproduced, so their content, the royal decree of 20 May 2022 (its own transitional rules) and any later annex version remain unknown. Under art. 2, second paragraph, a building meeting the matching specifications for a later application of the same category is presumed compliant. Regional rules may add requirements. Not a design certificate.","Point 3.6.2 also states that the walls separating parking boxes from each other or from the parking zones have no openings or ventilation openings, and that the walls and doors separating boxes from parking zones and circulation routes have no fire-resistance requirement while reaction-to-fire requirements still apply; these are separate rules not stated by this record.","LR5 improvement 2026-12-16: split from the compound record lk-98bdb417-219e-4e16-a98c-53cfbd27000e, which two blind Opus initial reviews (run-lr5-opus-w11-41e4-a and -b, package lp-41e47743ede97b41b0fdd216) found joined two independently amendable requirements of annex 7 point 3.6.2; this record states the two ventilation openings of a parking box (sizes and direct connection to a circulation route). Quotations re-checked against the archived text. The original keeps its text and history.","Proposed research; independent full-context review and applicability verification remain pending. Empty claim arrays are not proof that no conditions or exceptions exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-98bdb417-219e-4e16-a98c-53cfbd27000e","evidenceIds":["e1"],"note":"Atomic successor: annex 7 point 3.6.2, the two ventilation openings of a parking box."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e

- inputSha256: `6e260c65054a16fc0a858b6093a5004a6833d78678b59aeb6ded58aa7fd818d2`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e","kind":"obligation","title":"Flue duct fire resistance and shaft separation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"2. Hetzij worden ze in een eigen technische koker geplaatst;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Covered flue and combustion-air duct installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Use one of three alternatives: flue resistance matching the technical shaft requirement, a dedicated technical shaft, or a shared shaft separated from other services by an EI 30 wall. Follow applicable good workmanship and standards.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"For the dedicated or separated shaft alternatives, combustion-air ducts may share the same shaft or part of shaft as the flues.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"EI 30 wall for the shared shaft alternative.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Point 4.8; verify shaft requirements, applicable norms, fire-resistant penetration details and any other derogation.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755

- inputSha256: `d7a0f28503650aaa4d180f7cb5484eb503633bfecb75f8e23c3e76cc9dd01247`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context), posting-act-2002/p-f04b6fa963e2b9ea466e9cbf (context), posting-act-2002/p-8a32ba4b89e327101300a253 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755","kind":"exception","title":"Posting Act 2002 art. 4, 2°: the Act does not apply to a driver performing bilateral goods-transport activities, or to his employer","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"bilaterale vervoersactiviteit met betrekking tot goederenvervoer: een activiteit in de sector van het wegvervoer bestaande uit het vervoer van goederen op basis van een vervoersovereenkomst vertrekkende van het land van vestiging van de werkgever naar een ander land"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"of omgekeerd, van een land naar het land van vestiging van de werkgever;"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"<W 2022-06-19/01, art. 6, 006; Inwerkingtreding : 11-07-2022>"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"A driver performing bilateral goods-transport activities, and his employer.","evidenceIds":["e1","e2"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them, so its posting duties for road-transport drivers (declaration, documents) do not arise for that transport.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Bilateral goods transport activity' (art. 2, 6°): an activity in the road-transport sector consisting of the carriage of goods under a transport contract from the employer's country of establishment to another country, or from a country to the employer's country of establishment.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e5"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","Art. 7/1/1 § 1, last paragraph, of the same Act lets the designated inspectors, at a roadside check, demand only the proof of the transport in Belgium and the tachograph data to verify whether a driver is presumed to perform the transport of art. 4, 2° to 4°, 6° or 7°.","For Flie: relevant only to a construction company (PC 124) carrying goods for third parties across borders with drivers it posts to Belgium, or to a company receiving foreign drivers' transport; Flie does not model transport posting.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 2° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 2° of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e2"],"note":"The exclusion concerns drivers in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 2, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a

- inputSha256: `f6297eb00237e301cd6de271bb124a4b849aa8ed0e94e784a9c323dd0621ad9a`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (context), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (cited), fire-safety-royal-decree-1994/p-e99e147582f9239107ca3408 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a","kind":"obligation","title":"Industrial building within annex 6 scope: operator provides intervention-plan information on fire brigade request","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-d49c680e04eff7146a085b71","quote":"(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Operator (exploitant) of an industrial building within the scope of annex 6.","evidenceIds":["e1"]},"action":{"text":"When the territorially competent fire brigade so requests, make the necessary information available to the fire brigade for preparing an intervention plan for the industrial building (annex 6, point 8.3). The text does not specify the information, a form or a deadline.","evidenceIds":["e1"]},"conditions":[{"text":"Request from the territorially competent fire brigade.","evidenceIds":["e1"]},{"text":"Annex 6 scope (point 1.2.1): buildings to be erected and extensions of existing buildings for which the building application is filed from 15 August 2009, namely industrial buildings, extensions that are an industrial building once completed, and rooms or parts of industrial buildings with non-industrial activities of at most 500 (unit as archived) per compartment that meet all the conditions listed in point 1.2.1, 3.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the part that is extended; the basic standards do not apply to existing buildings.","evidenceIds":["e11","e12","e13"]}],"exceptions":[{"text":"Excluded from annex 6 (point 1.2.2): industrial buildings with only one storey and a total area of at most 100 (unit as archived); industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 (unit as archived), except the parts referred to in point 1.2.1, 3; and the rooms or parts of buildings referred to in point 3 of point 0.2.1 of annexes 2, 2/1, 3, 3/1, 4 and 4/1 (not archived as text, so what they cover is unknown).","evidenceIds":["e6","e7","e8","e9","e10"]}],"timing":[{"text":"Annex 6 was inserted by the royal decree of 1 March 2009 with effect from 15 August 2009; the archived text ending with point 8.3 carries marker (1), the royal decree of 7 December 2016 (art. 91), in force 1 April 2017. The wording in force before 1 April 2017 is not archived, so whether point 8.3 existed or differed for buildings applied for between 15 August 2009 and 1 April 2017 is unknown.","evidenceIds":["e14","e15"]}],"limitations":["Archived consolidated decree. Verify applicable annex, building classification, permit date, exclusions, amendments and competent authority interpretation before project use. Not a certification or executable safety rule.","The definition of industrial building (industriegebouw) is in annex 1 (terminology), archived only as an image, so what counts as an industrial building stays unknown. The area figures 500 and 100 appear without a unit in the archived text (the square-metre sign is lost); the unit is not inferred. Transitional provisions of the royal decree of 7 December 2016 are not separately archived.","LR5 improvement 2026-12-16 (run-lr5-opus-w12-16f7-imp): after blind initial reviews run-lr5-opus-w12-16f7-a and -b (SCOPE, MAJOR), the annex 6 scope (point 1.2.1, applications from 15 August 2009), its exclusions (point 1.2.2), the art. 1 limitation to new buildings and extensions and the 2017 replacement date are stated as conditions, exceptions and timing; the action now states that the text sets no content, form or deadline for the information.","Unreviewed research; no effective period or final applicability decision asserted.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f77164ce-01a4-4c8a-b8c7-1229f386296f

- inputSha256: `100c8673b51f9548351ed2138e659bbb80fdab1c71a498dbd9462f8873c42fd0`
- dependencyDigests: `{}`
- passages: limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (context), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (cited), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (cited), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f77164ce-01a4-4c8a-b8c7-1229f386296f","kind":"definition","title":"Limosa royal decree art. 3 (from 1 January 2019): risk sectors for posted self-employed are construction (VAT works on immovable property within listed joint-committee scopes including PC 124), meat processing and cleaning","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"De risicosectoren als bedoeld in artikel 137, 6"},{"id":"e2","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"bouwactiviteiten: de werkzaamheden vermeld in artikel 20, "},{"id":"e3","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van "},{"id":"e4","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e5","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e6","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"de activiteiten in de vleessector: de werken of diensten uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen"},{"id":"e7","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"schoonmaakactiviteiten: de werken of diensten vermeld in artikel 1, "},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"De activiteiten zoals in 2"},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"}],"actor":{"text":"Posted self-employed persons and Belgian clients, for the risk-sector notion of Programme Act art. 137, 6°.","evidenceIds":["e1"]},"action":{"text":"Risk sectors are: (1) construction activities: works listed in art. 20, § 2 of VAT royal decree no. 1 that also fall within the scope of listed joint-committee decrees (royal decree of 18 May 1973, woodworking; of 4 March 1975, construction (PC 124); of 5 July 1978 art. 1, § 1, 1); of 13 March 1985 art. 1, 1)); (2) listed meat-sector activities requiring FASFC approval; (3) cleaning activities under the royal decree of 9 February 1971.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Construction counts only when both the VAT works list and one of the joint-committee scopes apply.","evidenceIds":["e3"]}],"exceptions":[{"text":"Meat activities in establishments needing approval 1.1.3 (on-farm slaughter) are not covered.","evidenceIds":["e9"]}],"timing":[{"text":"Current wording in force 1 January 2019.","evidenceIds":["e8"]}],"limitations":["Research package rq-eb44a0b2f626bc4c2195038b43c335cb. Reading of the archived Justel consolidated royal decree of 20 March 2007 (Limosa), text updated to 10 November 2022; a royal decree executing the Programme Act (I) of 27 December 2006, generally binding. Amendments after 10 November 2022 and the current effective period are not verified.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for ë, é, °, §); quotes were chosen or cut so that they are exact extracted text.","The joint committees named by the 1978 and 1985 decrees (expected to include electricians and metal-related subcommittees) were not verified; the extraction damaged the § and ° characters around the VAT reference.","Related RSVZ guidance propositions lk-88bfb069-9fc6-4654-89cf-681963ecfae8 and lk-b5fd6e9b-9860-4351-823a-9b48f0683885 cite a different (non-legislative) source.","Related Programme Act propositions (e.g. lk-13331255-48a8-434a-a8c1-879138db2b42, lk-3c848726-9eb3-4028-9c32-4d22393f8743) cover the underlying duties; this proposition does not repeat them. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441ba

- inputSha256: `e5535d20c51206692a54d493480a75a4b0cee473ce93f580b2cb40057dcc4cd1`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-86271f54fa3c25359dce8730 (cited), fire-safety-royal-decree-1994/p-f9a8ad2f57d010c53215eb33 (cited), fire-safety-royal-decree-1994/p-4a78e8f2a68352b36815597f (cited), fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (cited), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (cited), fire-safety-royal-decree-1994/p-e9ccac870a2f02cfa3aa0b3b (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441ba","kind":"definition","title":"Fire barrier (brandwerend scherm) as defined in annex 5/1 point 6.1.3, type solution for high-building facades","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Een brandwerend scherm is een voorziening die het isolatiemateriaal en de eventuele luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Voor de hoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien alle wezenlijke onderdelen, met uitzondering van de buitenbekleding, volledig zijn beschermd ten opzichte van de brand (cf. punt (4) van de tabel V van de punt 6.1.1), en indien de gevel voldoet aan de volgende type-oplossing."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan één van de volgende type-oplossingen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"6.1.2 Typeoplossingen voor de middelhoge gebouwen"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8b7525834def6a781f70a824","quote":"Een brandwerend scherm is een voorziening die het isolatiemateriaal en de luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-86271f54fa3c25359dce8730","quote":"Een brandwerend scherm is een voorziening die het isolatiemateriaal onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d947975155735b1b0def7a2","quote":"Volledig beschermd ten opzichte van de brand (4) E indien type-oplossing(8)"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-f9a8ad2f57d010c53215eb33","quote":"Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens één van de volgende testnormen en die voldeed aan de prestatiecriteria gedefinieerd in de volgende documenten:"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022 als het voldoet aan de volgende voorwaarden."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De gevelbekledingen van de lage gebouwen vertonen klasse D-s3, d1."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"De gevelbekledingen van de middelhoge en hoge gebouwen vertonen klasse B-s3, d1."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4a78e8f2a68352b36815597f","quote":"Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e17","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e18","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e19","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Fire barrier (brandwerend scherm) within the meaning of annex 5/1 point 6.1.3 (type solution for high buildings).","evidenceIds":["e1","e2"]},"action":{"text":"For the type solution of point 6.1.3 (high buildings), a fire barrier is a provision that interrupts the insulation material and any air cavity, to limit the risk of fire spreading within the facade. Annex 5/1 words the definition differently in its type solutions for medium-high buildings: in point 6.1.2.1 (facade with a continuous air cavity) the barrier interrupts the insulation material and the air cavity; in point 6.1.2.2.2 (type solution 2 for a facade without a continuous air cavity) it interrupts only the insulation material. This record states the point 6.1.3 definition only and is not a general definition of a facade fire barrier.","evidenceIds":["e1","e3","e4","e5","e6"]},"conditions":[{"text":"Point 6.1.3 is an optional type solution, not a general duty: for high buildings, the essential facade components may show class E if all essential components except the external cladding are fully protected against fire (Table V note (4)) and the facade meets this type solution (Table V, 'E indien type-oplossing' with note (8) referring to point 6.1.3). The fire barrier definition matters only where that route is chosen.","evidenceIds":["e2","e7"]},{"text":"Annex 5/1 point 1: its fire-reaction and external-fire requirements apply to the buildings referred to in annexes 2/1, 3/1 and 4/1, which are archived only as images, so their scope and the building height classes stay unknown.","evidenceIds":["e13"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the extension; the basic standards do not apply to existing buildings.","evidenceIds":["e15","e16","e17"]}],"exceptions":[{"text":"Point 6.2: point 6.1 (including point 6.1.3) does not apply to a facade tested under one of the listed test standards that met the performance criteria of the listed documents (the table of standards is only partly legible in the archive).","evidenceIds":["e8"]},{"text":"Point 6.4: points 6.1 to 6.3 do not apply to the facades of a building whose building application was filed before 1 July 2022 if the facade cladding of low buildings shows class D-s3, d1 and that of medium-high and high buildings class B-s3, d1; at most 5 % of the visible facade area is not subject to that requirement.","evidenceIds":["e9","e10","e11","e12"]}],"timing":[{"text":"Facade section 6 of annex 5/1, including point 6.1.3, carries marker (2), the royal decree of 20 May 2022 (art. 27), in force 1 July 2022. Earlier wording is not archived.","evidenceIds":["e14"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, building classification, permit date, exclusions, design conditions and authority interpretation. Do not treat this proposition as a design certificate or a blanket requirement for all construction work.","Annex 1 (terminology, including essential and non-essential facade components and building heights) and annexes 2/1, 3/1 and 4/1 are archived only as images, so their content stays unknown. The plates 5.1 to 5.3 are not reproduced in the archive. Whether a fire-safety authority treats the type-solution definitions as defining the term elsewhere was not checked.","LR5 improvement 2026-12-16 (run-lr5-opus-w12-16f7-imp): after blind initial reviews run-lr5-opus-w12-16f7-a and -b (SCOPE, MAJOR), the definition is limited to the annex 5/1 point 6.1.3 type solution for high buildings, the differing wording of points 6.1.2.1 and 6.1.2.2.2 is stated, the type solution is stated as an optional route rather than a duty, and the annex 5/1 scope, art. 1, the point 6.2 test exception, the point 6.4 derogation for applications before 1 July 2022 and the 2022 version date are added.","Unreviewed research; no effective period established. Empty exception list is not proof of no exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441bb

- inputSha256: `01c151a77d91bc466eac52758f4309d101d765c87062b6dc2067584e8cce89c2`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-acb932ad25165e09fe3d178f (cited), fire-safety-royal-decree-1994/p-35038b3a021f7d4a09a86547 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441bb","kind":"obligation","title":"Annex 6 of the royal decree of 7 July 1994 (industrial buildings), point 3.4.1: in determining the fire resistance of compartment walls, the general stability of the building and the influence of structural elements, including fire-induced expansion and deformation, are taken into account (new industrial buildings and extensions applied for from 15 August 2009)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-acb932ad25165e09fe3d178f","quote":"Bij de bepaling van de brandweerstand van de compartimentwanden wordt rekening gehouden met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op de wand. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen en de wand ten gevolge van de blootstelling aan de brand."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; Annex 6 sets requirements that the design, construction and fitting-out of an industrial building within its scope must meet (point 1.1), so in practice the principal (bouwheer) and its designer and builder.","evidenceIds":["e12","e1"]},"action":{"text":"Determine fire resistance accounting for overall building stability and structural element influence, including fire-induced expansion and deformation.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Annex 6 point 1.2.1): a building to be erected or an extension of an existing building whose building application is filed on or after 15 August 2009, and that is an industrial building, an extension that becomes an industrial building after completion, or rooms or parts of an industrial building with non-industrial activities of at most 500 m2 per compartment that meet all the cumulative conditions of point 1.2.1, 3.","evidenceIds":["e2","e3","e4"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the part of the extension; they do not apply to existing buildings.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Excluded from Annex 6 (point 1.2.2): single-storey industrial buildings with a total area of at most 100 m2; industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 m2 (except the parts referred to in point 1.2.1, 3); and the rooms or parts of buildings referred to in point 0.2.1, 3 of Annexes 2, 2/1, 3, 3/1, 4 and 4/1 (archived only as images for 2/1, 3/1 and 4/1, so that exclusion stays unknown).","evidenceIds":["e5","e6","e7"]},{"text":"Royal decree art. 2, second paragraph: a building is deemed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later.","evidenceIds":["e10","e11"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, building classification, permit date, exclusions, design conditions and authority interpretation. Do not treat this proposition as a design certificate or a blanket requirement for all construction work.","Which annex version applies follows from the date of the building application (Annex 6 applies from applications filed on 15 August 2009; Annex 6 was amended by the royal decrees of 7 December 2016, in force 1 April 2017, and of 20 May 2022, in force 1 July 2022). The transitional rules of those amending decrees were not read and stay unknown. The extracted text loses superscripts, so '100 m' and '500 m' are read as m2. Negative scenario: a single-storey industrial building of 90 m2, or an existing industrial building that is not extended, is outside this rule.","Point 3.4.1 requires compartment walls to have at least the fire resistance of Table 3 ('Minimale brandweerstand van de compartimentwanden'); Table 3 is archived only as an image (B.S. 15 July 2009, p. 49392), so the minimum values are unknown here. This record states only the method sentence that follows the table.","Point 3.4.1 carries no amendment marker in the archived consolidation (amendments up to the royal decree of 20 May 2022).","LR5 improvement 2026-12-16: added the Annex 6 point 1.2.1 scope (applications from 15 August 2009), the point 1.2.2 exclusions, the art. 1 limit to new buildings and extensions and the art. 2 later-specification rule; named the duty-holder; stated that Table 3 values are unknown (image only) and that the amending decrees' transitional rules were not read. Raised by two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53); removed the stale 'unreviewed research' note. Formal review cleared for the new digest.","Research proposition, not validated; an empty array is not proof of no exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 2, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441bc

- inputSha256: `edac576185474d5b65af14ecb24653b3074de737d15878c290a4597408e636c6`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (cited), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441bc","kind":"threshold","title":"Annex 6 of the royal decree of 7 July 1994 (industrial buildings), point 7.3: doors and evacuation routes leading outside or to a safe place have a useful width of at least 0.8 m and at least the required useful width br calculated under Annex 1 (method not archived as text); only doors opening in the direction of escape count (new industrial buildings and extensions applied for from 15 August 2009)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte."},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e16","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; Annex 6 sets requirements that the design, construction and fitting-out of an industrial building within its scope must meet (point 1.1), so in practice the principal (bouwheer) and its designer and builder.","evidenceIds":["e12","e1"]},"action":{"text":"Give doors and evacuation routes that lead outside or to a safe place a useful width of at least 0.8 m and not less than the required useful width br calculated under Annex 1, taking into account the maximum number of persons normally present in the compartment.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Annex 6 point 1.2.1): a building to be erected or an extension of an existing building whose building application is filed on or after 15 August 2009, and that is an industrial building, an extension that becomes an industrial building after completion, or rooms or parts of an industrial building with non-industrial activities of at most 500 m2 per compartment that meet all the cumulative conditions of point 1.2.1, 3.","evidenceIds":["e2","e3","e4"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the part of the extension; they do not apply to existing buildings.","evidenceIds":["e8","e9"]},{"text":"Only doors that open in the direction of escape count towards the useful width.","evidenceIds":["e13"]}],"exceptions":[{"text":"Excluded from Annex 6 (point 1.2.2): single-storey industrial buildings with a total area of at most 100 m2; industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 m2 (except the parts referred to in point 1.2.1, 3); and the rooms or parts of buildings referred to in point 0.2.1, 3 of Annexes 2, 2/1, 3, 3/1, 4 and 4/1 (archived only as images for 2/1, 3/1 and 4/1, so that exclusion stays unknown).","evidenceIds":["e5","e6","e7"]},{"text":"Royal decree art. 2, second paragraph: a building is deemed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Minimum 0.8 m; and at least the required width br calculated under Annex 1 if greater (method unknown here).","evidenceIds":["e1"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, building classification, permit date, exclusions, design conditions and authority interpretation. Do not treat this proposition as a design certificate or a blanket requirement for all construction work.","Which annex version applies follows from the date of the building application (Annex 6 applies from applications filed on 15 August 2009; Annex 6 was amended by the royal decrees of 7 December 2016, in force 1 April 2017, and of 20 May 2022, in force 1 July 2022). The transitional rules of those amending decrees were not read and stay unknown. The extracted text loses superscripts, so '100 m' and '500 m' are read as m2. Negative scenario: a single-storey industrial building of 90 m2, or an existing industrial building that is not extended, is outside this rule.","The method for calculating the required useful width br is in Annex 1 (terminology), which is archived only as an image; br therefore cannot be determined from the archive and stays unknown. Only the 0.8 m floor is verified.","The door-swing rule of point 7.3 is also recorded in lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0017. Point 7.3 carries no amendment marker in the archived consolidation.","LR5 improvement 2026-12-16: added the Annex 6 point 1.2.1 scope, the point 1.2.2 exclusions, the art. 1 and art. 2 rules, the condition that only doors opening in the direction of escape count towards the useful width, and the statement that the Annex 1 calculation of br is unknown (image only). Raised by two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53); removed the stale 'unreviewed research' note. Formal review cleared for the new digest.","Research proposition, not validated; an empty array is not proof of no exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 2, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9011f22-d116-4de8-b33a-c13dc73441bd

- inputSha256: `de6690fd3df3009c57744e3d3784117f22767bacfe164f312d44d9181d922298`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-fa76fb3c5407806ed6242a6d (context), fire-safety-royal-decree-1994/p-27d6753db17f3229c5b9ca96 (cited), fire-safety-royal-decree-1994/p-d49c680e04eff7146a085b71 (context), fire-safety-royal-decree-1994/p-f0982cac7c39b2b9cf0c5204 (context), fire-safety-royal-decree-1994/p-0c0fb7880965a83132f48876 (cited), fire-safety-royal-decree-1994/p-fcc659e703cd72986f0939b7 (cited), fire-safety-royal-decree-1994/p-41c512336d42681b83131b97 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (cited), fire-safety-royal-decree-1994/p-611a2d01d1699e8ef3873114 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9011f22-d116-4de8-b33a-c13dc73441bd","kind":"obligation","title":"Annex 6 of the royal decree of 7 July 1994 (industrial buildings), point 7.5, first paragraph: all users are informed in time that there is a fire and that the building may have to be evacuated (new industrial buildings and extensions applied for from 15 August 2009)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"1. de industriegebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"2. uitbreidingen die na realisatie een industriegebouw zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fcc659e703cd72986f0939b7","quote":"4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0c0fb7880965a83132f48876","quote":"Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :"},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-82402def7f88840bbc03af64","quote":"<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>"},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"}],"actor":{"text":"Not named in the text; Annex 6 sets requirements that the design, construction and fitting-out of an industrial building within its scope must meet (point 1.1), so in practice the principal (bouwheer) and its designer and builder.","evidenceIds":["e12","e1"]},"action":{"text":"Ensure that all users of the industrial building are informed in time that there is a fire and that the building may have to be evacuated.","evidenceIds":["e1"]},"conditions":[{"text":"Scope (Annex 6 point 1.2.1): a building to be erected or an extension of an existing building whose building application is filed on or after 15 August 2009, and that is an industrial building, an extension that becomes an industrial building after completion, or rooms or parts of an industrial building with non-industrial activities of at most 500 m2 per compartment that meet all the cumulative conditions of point 1.2.1, 3.","evidenceIds":["e2","e3","e4"]},{"text":"Royal decree art. 1: the annexes apply to buildings to be erected and to extensions of existing buildings, limited to the part of the extension; they do not apply to existing buildings.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Excluded from Annex 6 (point 1.2.2): single-storey industrial buildings with a total area of at most 100 m2; industrial installations and activities not located in buildings; parts of industrial buildings without industrial activities whose total storey area per compartment exceeds 100 m2 (except the parts referred to in point 1.2.1, 3); and the rooms or parts of buildings referred to in point 0.2.1, 3 of Annexes 2, 2/1, 3, 3/1, 4 and 4/1 (archived only as images for 2/1, 3/1 and 4/1, so that exclusion stays unknown).","evidenceIds":["e5","e6","e7"]},{"text":"Royal decree art. 2, second paragraph: a building is deemed to meet a technical specification if it meets the corresponding specification that applies to any building of the same category whose building application was filed later.","evidenceIds":["e10","e11"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, building classification, permit date, exclusions, design conditions and authority interpretation. Do not treat this proposition as a design certificate or a blanket requirement for all construction work.","Which annex version applies follows from the date of the building application (Annex 6 applies from applications filed on 15 August 2009; Annex 6 was amended by the royal decrees of 7 December 2016, in force 1 April 2017, and of 20 May 2022, in force 1 July 2022). The transitional rules of those amending decrees were not read and stay unknown. The extracted text loses superscripts, so '100 m' and '500 m' are read as m2. Negative scenario: a single-storey industrial building of 90 m2, or an existing industrial building that is not extended, is outside this rule.","Point 7.5 continues with separate rules: industrial buildings of 500 m2 or more must have a suitable alarm installation for this purpose, and in case of fire users can warn the fire service in time and the fire service can contact a person responsible for the building. The alarm-installation rule is recorded in lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d; this record states only the general warning objective. Point 7.5 carries no amendment marker in the archived consolidation.","LR5 improvement 2026-12-16: added the Annex 6 point 1.2.1 scope, the point 1.2.2 exclusions, the art. 1 and art. 2 rules, a duty-holder reading and a pointer to the separate 500 m2 alarm-installation rule of point 7.5. Raised by two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53); removed the stale 'unreviewed research' note. Formal review cleared for the new digest.","Research proposition, not validated; an empty array is not proof of no exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-04-01","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 2, Art. 1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22

- inputSha256: `c751f717edfc1413e35b6318d973b7bcae538958254ddb2f191685054ddc24a2`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-8a32ba4b89e327101300a253 (cited), posting-act-2002/p-f924bced091e0bb5ced1ae54 (cited), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-1c695a281b5785ca6d174432 (context), posting-act-2002/p-f04b6fa963e2b9ea466e9cbf (cited), posting-act-2002/p-a16b264f5dc946b5dc2e8a82 (context), posting-act-2002/p-f249017e6f302403c854b228 (cited), posting-act-2002/p-963fa7e66d09dced1b8bf5f7 (context), posting-act-2002/p-0dce7d590b38522112e11886 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22","kind":"exception","title":"Posting Act 2002 art. 7/3: an employer established abroad employing a driver in road-transport activities in Belgium is exempt from drawing up work rules (Act of 8 April 1965, art. 4) and from the part-time monitoring rules of the Programme Act of 22 December 1989, Title II, chapter IV, section 2","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-f924bced091e0bb5ced1ae54","quote":"Deze wet is van toepassing op de werkgevers en op de"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-f04b6fa963e2b9ea466e9cbf","quote":"die tijdelijk arbeidsprestaties verrichten in Belgi"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-f04b6fa963e2b9ea466e9cbf","quote":"de natuurlijke personen of rechtspersonen die werknemers bedoeld in de bepaling onder 2"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-f04b6fa963e2b9ea466e9cbf","quote":"tewerkstellen en van wie de onderneming in een ander land dan Belgi"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-f249017e6f302403c854b228","quote":"De werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in Belgi"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-f249017e6f302403c854b228","quote":"is vrijgesteld van het opstellen van een arbeidsreglement zoals bedoeld in artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-f249017e6f302403c854b228","quote":"en van het naleven van de bepalingen onder titel II, hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989."},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;"},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever."},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-f249017e6f302403c854b228","quote":"(1)<Ingevoegd bij W 2022-06-19/01, art. 15, 006; Inwerkingtreding : 11-07-2022>"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-f249017e6f302403c854b228","quote":"<Ingevoegd bij W 2022-06-19/01, art. 15, 006; Inwerkingtreding : 11-07-2022>"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-f924bced091e0bb5ced1ae54","quote":"<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e16","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"<W 2016-12-11/03, art. 2, 004; Inwerkingtreding : 30-12-2016>"},{"id":"e17","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"The employer, being an employer within art. 2, 3° of the Act (a natural or legal person whose undertaking actually carries out substantial activities in a country other than Belgium) that employs a posted driver (art. 2, 2°: temporarily working in Belgium) in activities in the road-transport sector (art. 2, 5°).","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Is exempt from drawing up work rules under art. 4 of the Act of 8 April 1965 on work rules, and from complying with Title II, chapter IV, section 2 of the Programme Act of 22 December 1989.","evidenceIds":["e6","e7"]},"exceptions":[{"text":"The whole Act, and so this duty, does not apply to the drivers and employers excluded by art. 4, 2° to 8°: bilateral goods transport (also with one additional loading or unloading, or at most two on the return trip, under the conditions of 3° and 4°), the Belgian road leg of combined transport made of bilateral operations, bilateral passenger transport (also with one stop in a crossed country), and pure transit without loading, unloading or passengers. Some of these exclusions are limited to vehicles with connected smart tachographs from a date set under Regulation (EU) No 165/2014 (unknown here). Each exclusion is recorded separately in the successors of lk-12fa203e-d537-43c4-8766-c13eb69386a3.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"Inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e13"]}],"limitations":["Split in LR5 from lk-ab9a427d-16ac-467c-8019-c12e9df2997e; passages p-f249017e6f302403c854b228 (art. 7/3); scope from p-f04b6fa963e2b9ea466e9cbf, p-f924bced091e0bb5ced1ae54 and p-d82efe54064af5d9954df742.","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","Programme Act 1989 Title II chapter IV section 2 is archived as programme-act-1989-12-22; only its heading was read ('Toezicht op de prestaties van de deeltijdse werknemers', monitoring of part-time workers' hours), not its articles.","The general Limosa-linked exemption of art. 8 of the Act does not apply to an employer of a driver in road-transport activities (art. 8, last paragraph, passage p-963fa7e66d09dced1b8bf5f7); art. 7/3 applies instead. For drivers excluded by art. 4 the whole Act, including this exemption, does not apply; whether the work-rules duty then applies to them was not examined.","Relevance to Flie is limited to PC 124 companies performing cross-border third-party haulage with posted drivers. Flie does not file IMI declarations.","LR5 improvement 2026-12-16: split from the compound record lk-ab9a427d-16ac-467c-8019-c12e9df2997e after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53); this record states art. 7/3 only, with the scope of arts. 2, 3 and 4 added (employer established abroad, posted driver, road-transport sector; the art. 4 exclusions). Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ab9a427d-16ac-467c-8019-c12e9df2997e","evidenceIds":["e6"],"note":"Atomic successor: art. 7/3 of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e6"],"note":"The rule concerns drivers employed in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7/3, Art. 3, Art. 2, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f9ecfc32-820f-4c1c-9d68-bd4a3992f22f

- inputSha256: `d8c09d455f31ea2fe616a051e02dc9e7e13936c7eb9b87420c6fb64b9edba839`
- dependencyDigests: `{}`
- passages: national-register-act-1983/p-dda0818effcc4db74f98263e (context), national-register-act-1983/p-a84f88bcc03e22ab6639b672 (cited), national-register-act-1983/p-bcbe3bad8953a363be502f44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9ecfc32-820f-4c1c-9d68-bd4a3992f22f","kind":"definition","title":"The data the National Register records and keeps under art. 3, first and second paragraphs, count as proof until the contrary is shown and may lawfully be used instead of the data in the population, foreigners', waiting and consular registers (National Register Act art. 4, third paragraph, first and second sentences)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"De gegevens die het Rijksregister opneemt en bewaart krachtens artikel 3, eerste en tweede lid, gelden tot bewijs van het tegendeel."},{"id":"e2","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"Deze gegevens kunnen rechtsgeldig gebruikt worden ter vervanging van de informatie vervat in de in artikel 2 bedoelde registers."},{"id":"e3","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"<W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>"},{"id":"e4","sourceId":"national-register-act-1983","passageId":"p-a84f88bcc03e22ab6639b672","quote":"<W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>"}],"actor":{"text":"Anyone relying on data recorded and kept by the National Register under art. 3, first and second paragraphs (the provision states a legal effect and names no addressee).","evidenceIds":["e1"]},"action":{"text":"Those data count as proof until the contrary is shown, and may lawfully be used in place of the information in the registers referred to in art. 2.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The presumption yields to proof to the contrary; anyone who finds a difference between the Register and the art. 2 registers must report it (see the successor record on the reporting duty, split from the same original).","evidenceIds":["e1"]}],"timing":[{"text":"The third paragraph of art. 4 was inserted by the Act of 25 April 2007, in force 18 May 2007. No transitional rule was found in the passages read.","evidenceIds":["e3"]}],"limitations":["Research package rq-2ce39eca6478d1ab756f58d9da33437a (p-a84f88bcc03e22ab6639b672).","Archived Justel consolidated text of the Act of 8 August 1983 organising a National Register of natural persons (national-register-act-1983, LEGISLATION, registry VERIFIED; Justel header: published 21 April 1984, in force 1 May 1984, text updated to 3 April 2026). Later amendments and implementing royal decrees (321 listed) were not checked. The extraction replaces the section sign, the degree sign and some accented letters with placeholders, so quotes stop before those characters.","Context, not a claim of this record: art. 6, § 1 provides that the authorities, institutions and persons of art. 5 authorised to consult the Register may no longer ask the person or the municipality where the person resides for the same data again, and art. 6, § 2 that the person need not communicate a recorded datum directly to them (art. 6, passage p-a81cb54316900c8187af69f9, outside the research package). This was listed as a 'condition' in the original record; it is a separate rule of a different article and actor and is not part of the probative-value rule.","The Report to the King on the royal decree of 19 March 2008 (explanatory, not a normative provision) reads the rule as allowing use in any form, on paper or digitally (passage p-d669113b0f44ea34674328a3 of national-register-discrepancies-royal-decree-2008-03-19).","For Flie: the probative value matters only where a company has lawful access to Register data; Flie does not receive Register data.","LR5 improvement 2026-12-16: split from the compound record lk-0071098e-ff0b-40b7-a598-2c57e0caad04, which two blind Opus initial reviews (run-lr5-opus-w8-dc41-a and -b, package lp-dc417d32e8ba20dda8fbe83b) found joined separate rules with different actors; this record states only the probative value of Register data and their use in place of the art. 2 register data (art. 4, third paragraph, first and second sentences), which is a rule on legal effect, not an obligation. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of further conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0071098e-ff0b-40b7-a598-2c57e0caad04","evidenceIds":["e1"],"note":"Atomic successor: probative value of Register data and their use in place of the art. 2 registers (art. 4, third paragraph, first two sentences)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-05-18","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fafd84eb-d939-435e-84af-d1551e2fb517

- inputSha256: `cdd6ad7fa5c06cdd386357a2c96053c6de16950f00e73f437322cfe6c6138440`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fafd84eb-d939-435e-84af-d1551e2fb517","kind":"deadline","title":"PC 124 students employed on Saturday must complete basic safety training within 5 working days (art. 8bis CAO 12 May 2022, inserted 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"\"Artikel 8bis. Voor de studenten die op zaterdag"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"worden tewerkgesteld conform de regels bepaald"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"door artikel 53bis van de CAO van 22 december"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"basisveiligheidsopleiding gevolgd worden binnen"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"arbeidsregime van deze student, onverminderd"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de bepalingen van het 1<8 van 7 april 2023"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"}],"actor":{"text":"Student employed on Saturday in a PC 124 undertaking under art. 53bis of the working-time CAO of 22 December 2005.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Must follow the basic safety training (CAO of 12 May 2022 on basic safety training, chapter 3 on sector entrants).","evidenceIds":["e1","e5"]},"conditions":[{"text":"Without prejudice to the royal decree of 7 April 2023 on basic safety training for temporary or mobile construction sites.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Within 5 working days as determined by the student's work schedule.","evidenceIds":["e5","e6","e7"]},{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e6"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-e7ddbc5d0e4d0221750d8750). \"1<8\" is the OCR rendering of \"KB\" (royal decree).","Interplay with the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001) and with the general sector-entrant deadline (within the month after starting site work, CAO of 14 September 2023) was not resolved; the royal decree prevails as higher-ranking law.","For Flie, a Saturday student assignment could trigger a training-deadline reminder counted in the student's working days.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The archived copy contains no royal decree declaring it generally binding; whether and from when it was made generally binding (and therefore enforceable against non-signatory employers under sanctions) was not verified.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa

- inputSha256: `5a236640fce233cd47b24a79b308fae244cd47ba86fe5be226a3d7a5ef0b65b9`
- dependencyDigests: `{"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06": "44a45c3615c014e8a02ff1f663c6c0f863a6dbe931796e291a96b99a6f90666a"}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context), wellbeing-at-work-code-2017/p-e14b90b72250d85a6888a348 (context), wellbeing-at-work-code-2017/p-9731886e2fcce40d31195b68 (cited), wellbeing-at-work-code-2017/p-116dacb7c4db61b2bed3cfbe (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa","kind":"obligation","title":"Building without workplaces: the building manager keeps the test and leak-tightness reports of liquid fuel storage rooms available to inspectors (annex 7 point 4.6.2)","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"Voor brandstofopslagruimtes gelden de voorschriften van titel 5 \"Opslagplaatsen voor ontvlambare vloeistoffen\" van boek III van de codex over het welzijn op het werk."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9731886e2fcce40d31195b68","quote":"Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"<KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The manager of the building (beheerder van het gebouw); the term is not defined in the archived text.","evidenceIds":["e2"]},"action":{"text":"Keeps the reports of the tests and leak-tightness examinations available to the officials charged with supervision.","evidenceIds":["e2"]},"conditions":[{"text":"A liquid fuel storage room in a building where there are no workplaces, to which title 5 of Book III of the Codex applies through point 4.6.2 with modifications; this retention duty is one of those modifications.","evidenceIds":["e1","e3"]},{"text":"Chapter 4 of annex 7 applies to the heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (point 4.2); those annexes are archived only as images, so which heating departments are covered stays unknown.","evidenceIds":["e4"]},{"text":"Royal decree art. 1: the basic standards do not apply to existing buildings; they apply to buildings to be erected and to extensions, limited to the extension.","evidenceIds":["e7"]},{"text":"Title 5 applies only to storage places of extremely flammable, highly flammable, flammable and combustible liquids, within its own scope and exclusions (Codex art. III.5-1; see the reference record).","evidenceIds":["e9"]}],"exceptions":[{"text":"Point 4.9: for buildings whose building application was submitted before 1 July 2022, point 4.6.2, and with it this duty, does not apply.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52) with effect from 1 July 2022. The text sets no retention period.","evidenceIds":["e8"]}],"limitations":["Point 4.6.2, second sentence, second indent, and point 4.9 of annex 7 to the royal decree of 7 July 1994. Which tests and leak-tightness examinations title 5 requires, by whom and how often was not analysed; which officials supervise is not stated in this point.","LR5 improvement 2026-12-16 (Opus): split from the compound record lk-8c045b57-94f1-419e-8484-f4e25b2c3195, which two blind Opus initial reviews (run-lr5-opus-w11-763d-a and -b) found joined the reference to title 5 of Book III of the Codex with the separate retention duty of the building manager in buildings without workplaces; this record states the retention duty with the chapter 4 scope (point 4.2), art. 1, the point 4.9 derogation, the 1 July 2022 start and title 5's own scope (Codex art. III.5-1). The original keeps its text and history.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8c045b57-94f1-419e-8484-f4e25b2c3195","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived point 4.6.2."},{"type":"DEPENDS_ON","target":"lk-0d3844cb-7bf3-4bf3-8789-aab06356aa06","evidenceIds":["e1"],"note":"The duty is a modification of the application of title 5 to fuel storage rooms in buildings without workplaces."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10","e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 7, Art. 1, Art. III.5-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e, lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds A2-s3, d0** A2-s3, d0** A2-s3, d0**
Vloeren
Sols A2Fl-s2 [1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1 A2Fl-s2[1 BFL-s2* * **]1
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
Liftkooien
Cabines d'ascenseur Verticale wanden Parois verticales C-s2, d2 C-s2, d2 E-d2
Plafonds/Plafonds C-s2, d2 C-s2, d2 E-d2
Vloeren/Sols CFl-s2 CFl-s2 EFl
Keukens/Cuisines Verticale wanden Parois verticales
Plafonds/Plafonds
Vloeren/Sols A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
A2-s3, d0
BFl-s2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-50a340a5aef43ad3a94c07a0 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

```text
A2-s3, d0
BFl-s2
Thermische isolatie van de leidingen*
Isolation thermique des conduits* CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * * CL-s3, d2
C-s3, d2* * *
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
* behalve luchtkanalen
** d2 in lokalen <= 30 m2
* * * voor kanalen > 300 mm B.E. bâtiments élevés
B.M. bâtiments moyens
B.B. bâtiments bas
* sauf conduits d'air
** d2 dans locaux <= 30 m2
* * * pour conduits > 300 mm
(1)<KB 2022-05-20/16, art. 25, 010; Inwerkingtreding : 01-07-2022>
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen, worden vermeld in tabel II.
```

### fire-safety-royal-decree-1994 p-3998bfda8b1fc6a75578d037 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e)

```text
TABEL II : LOKALEN
type/type 1 2 en/et 3
H.G./B.E. M.G./B.M. L.G./B.B. H.G./B.E. M.G./B.M. L.G./B.B.
Zalen/Salles Verticale wanden/Parois verticales B-s1, d2 B-s1, d2 B-s1, d2 C-s2, d2 C-s2, d2 C-s2, d2
Plafonds en verlaagde plafonds
Plafonds et faux-plafonds B-s1, d0 B-s1, d0 B-s1, d0 C-s2, d0 C-s2, d0 C-s2, d0
Vloeren/Sols BFl-s1 BFl-s1 BFl-s1 CFl-s2 CFl-s2 CFl-s2
Verticale wanden
Parois verticales C-s2, d2 C-s2, d2 C-s2, d2 D-s3, d2 E-d2 E-d2
Alle overige lokalen
Tous les autres locaux Plafonds en verlaagde plafonds
Plafonds et faux-plafonds C-s2, d1 C-s2, d1 C-s2, d1 D-s3, d1** E** E**
Vloeren/Sols CFl-s1 CFl-s1 CFl-s1 DFl-s2 EFl EFl
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
** d2 in lokalen <= 30 m2 B.E. bâtiments élevés
B.M. bâtiments moyens
B.B. bâtiments bas
** d2 dans locaux <= 30 m2
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e, lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd, lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e, lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd, lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000e, lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd, lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### fire-safety-royal-decree-1994 p-8b7525834def6a781f70a824 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52252)
Een brandwerend scherm is een voorziening die het isolatiemateriaal en de luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossingen maken het mogelijk om aan deze vereiste te voldoen:
a) Een onderbreking over de volledige breedte van de gevel door een stalen slab, een houten horizontale lat, of een horizontale strook uit steenwol;
b) Een omkadering (boven- en zijkanten) rond van elke gevelopening door een stalen of houten omkadering, of een horizontale en verticale strook uit steenwol.
De stalen slab of omkadering heeft ten minste de volgende kenmerken:
- Dikte: 1 mm
- Mechanisch bevestigd
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
De houten lat of omkadering heeft ten minste de volgende kenmerken:
- Dikte: 25 mm
- Densiteit: 390 kg/m3
- Mechanisch bevestigd
Bovendien zijn verluchtingsopeningen toegestaan in de brandwerende schermen a rato van maximum 100 cm2 per lopende meter.
6.1.2.2 Typeoplossingen voor gevel zonder doorlopende luchtspouw
6.1.2.2.1 Typeoplossing 1 voor gevel zonder doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-86271f54fa3c25359dce8730 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
De isolatie mag niet van het type EPS (geëxpandeerd polystyreen) of XPS (geëxtrudeerd polystyreen) zijn.
6.1.2.2.2 Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Ter hoogte van de vloer tussen de gelijkvloers en de 1ste verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 4 m, moeten er om de 4 m één of meerdere brandwerende schermen worden toegevoegd. (plaat 5.2)
Ter hoogte van de vloer tussen de 2de verdieping en de 3de verdieping moet er een brandwerend scherm worden geplaatst. Indien de afstand tussen dit brandwerend scherm en het vorige brandwerend scherm groter is dan 8 m, moeten er om de 8 m één of meerdere brandwerend schermen worden toegevoegd.
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij boven of rondom elke opening.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52253)
Een brandwerend scherm is een voorziening die het isolatiemateriaal onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossingen maken het mogelijk om aan deze vereiste te voldoen:
a) Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol;
b) Een onderbreking boven elke gevelopening door een horizontale strook uit steenwol;
c) Een omkadering (boven- en zijkanten) rond van elke gevelopening door een horizontale en verticale strook uit steenwol.
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Zijdelingse oversteek (voor de typeoplossing b): 30 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
6.1.3 Typeoplossing voor de hoge gebouwen
```

### fire-safety-royal-decree-1994 p-f9a8ad2f57d010c53215eb33 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
Voor de hoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien alle wezenlijke onderdelen, met uitzondering van de buitenbekleding, volledig zijn beschermd ten opzichte van de brand (cf. punt (4) van de tabel V van de punt 6.1.1), en indien de gevel voldoet aan de volgende type-oplossing.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m één of meerdere brandwerende schermen worden toegevoegd. (plaat 5.3)
Na het vorige brandwerende scherm, moet een brandwerend scherm om de 2 bouwlagen worden geplaatst.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52254)
Een brandwerend scherm is een voorziening die het isolatiemateriaal en de eventuele luchtspouw onderbreekt, om het risico op verspreiding van de brand binnen de gevel te beperken.
De hieronder beschreven type-oplossing maakt het mogelijk om aan deze vereiste te voldoen:
- Een onderbreking over de volledige breedte van de gevel door een horizontale strook uit steenwol.
De strook uit steenwol heeft ten minste de volgende kenmerken:
- Hoogte/Breedte: 20 cm
- Brandreactieklasse: A2-s3, d0
- Densiteit: 60 kg/m3
- Mechanisch bevestigd
Bovendien zijn verluchtingsopeningen toegestaan in de brandwerende schermen a rato van maximum 100 cm2 per lopende meter.
6.2 Grootschalige proef
Het punt 6.1 is niet van toepassing op een gevel die werd getest volgens één van de volgende testnormen en die voldeed aan de prestatiecriteria gedefinieerd in de volgende documenten:
Testnorm Document waarin de prestatiecriteria worden vermeld
H.G. M.G. L.G.
BS 8414-1 LPS 1581 BRE 135
BS 8414-2 LPS 1582 BRE 135
DIN 4102-20 / Document HR 1882 van de Hoge Raad voor beveiliging tegen brand en ontploffing
```

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V.
TABEL V: GEVELS
type H.G. M.G. L.G.
1 2 en 3
Type van onderdelen van de gevel (5) Condities
Buitenbekleding (6) in uiteindelijke toepassings-voorwaarden (1) A2-s3, d0 B-s3, d1 C-s3, d1 D-s3, d1
Wezenlijke onderdelen (3) Alle, met uitzondering van de buitenbekleding en de stijlen van de draag-structuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A2-s3, d0 A2-s3, d0
OF
E indien type-oplossingen(7) E
Stijlen van de draagstructuur van de gevel Afzonderlijk beoordeeld (2)
Niet-volledig beschermd ten opzichte van de brand (4) A1 A1
OF
Hout /
Alle, met uitzondering van de buitenbekleding Afzonderlijk beoordeeld (2)
Volledig beschermd ten opzichte van de brand (4) E indien type-oplossing(8) E /
Niet-wezenlijke onderdelen (3) - / / /
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen /geen eisen
```

### fire-safety-royal-decree-1994 p-4f002fb0ff14e78f12f87843 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
(1) met andere woorden met inbegrip van de onderliggende lagen en de uitvoeringswijze (cf. punt 3.4 van de bijlage 1). De onderliggende lagen moeten echter niet beoordeeld worden bij de bepaling van de reactie bij brand van de buitenbekleding, als zij van buitenaf beschermd worden door een bouwelement met:
- een brandbeschermingsvermogen K2 30 of een brandwerendheid EI 30 (hoge gebouwen);
- een brandbeschermingsvermogen K2 10 of een brandwerendheid EI 15 (lage en middelhoge gebouwen).
(2) dit wil zeggen van het product zoals dit in de handel wordt gebracht, de invloed van onderliggende lagen wordt niet mee beoordeeld;
(3) cf. definities opgenomen in punt 3.1 van bijlage 1;
(4) volledig beschermd ten opzichte van de brand: de wezenlijke onderdelen zijn volledig beschermd (langs alle zijden, zowel ten opzichte van een brand zowel van binnenuit als van buitenaf) door een bouwelement met:
- een brandbeschermingsvermogen K2 30 of een brandwerendheid EI 30 (hoge gebouwen);
- een brandbeschermingsvermogen K2 10 of een brandwerendheid EI 15 (middelhoge gebouwen).
(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen.
(6) de deuren, de gevelversieringen, de voegen en de technische uitrustingen in de gevel, zoals uithangborden, verlichtingstoestellen, verluchtingsroosters, afvoergoten, plantenbakken en muurdoorvoeren van verwarmingsinstallaties, zijn niet onderworpen aan de eisen voor zover de totale zichtbare oppervlakte ervan kleiner is dan 5 % van de zichtbare oppervlakte van de desbetreffende gevel.
(7) cf. punt 6.1.2 Typeoplossingen voor de middelhoge gebouwen.
(8) cf. punt 6.1.3 Typeoplossing voor de hoge gebouwen.
6.1.2 Typeoplossingen voor de middelhoge gebouwen
Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan één van de volgende type-oplossingen.
6.1.2.1 Typeoplossing voor gevel met doorlopende luchtspouw
De isolatie mag niet van het type EPS (geëxpandeerd polystyreen) of XPS (geëxtrudeerd polystyreen) zijn.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m één of meerdere brandwerende schermen worden toegevoegd. (plaat 5.1)
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij rondom elke opening.
```

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
H.G./B.E. M.G./B.M.
type/type 1 2 en/et 3 2 3 2
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales B-s1, d2 B-s1, d2 C-s1, d2 C-s2, d2 C-s2, d2 D-s2, d2 C-s1, d2 D-s3, d2 D-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds B-s1, d0 B-s1, d0 C-s1, d0 C-s2, d0 C-s2, d0 D-s2, d0 C-s1, d0 D-s3, d0 D-s3, d0
Vloeren/Sols BFl-s1 BFl-s1 CFl-s1 CFl-s1 CFl-s1 DFl-s1 CFl-s1 DFl-s2 DFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontal vluchtwegen met uitzondering van die op het gelijkvloers
Vert. verticale vluchtwegen (d.w.z. : de trapzalen met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. bâtiments élevés B.M. bâtiments moyens B.B. bâtiments bas
Hor. Les chemins d`évacuation qui ne sont pas situés au niveau d`évacuation
Vert. les cages d`escalier, (c à d : les sas, les paliers et les escaliers) et le chemin d`évacuation au niveau d`évacuation, à partir des cages d`escalier jusqu`à l`extérieur du bâtiment.
4.3 In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde.
5. Vereisten met betrekking tot kleine oppervlakken
Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer.
6. [2 GEVELS
6.1 Gevels van het gebouw
```

### fire-safety-royal-decree-1994 p-4a78e8f2a68352b36815597f (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
LEPIR 2 Arrêté français du 10 septembre 1970 relatif à la classification des façades vitrées par rapport au danger d'incendie
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
6.3 Gebouwen met verschillende delen van verschillende hoogten
Voor de gebouwen die verschillende delen van verschillende hoogten bevatten is een verticale opdeling in functie van de conventionele hoogte van elk deel van het gebouw toegestaan.
De voorschriften van punten 6.1 en 6.2 die van toepassing zijn, zijn dan de voorschriften die overeenstemmen met de conventionele hoogte van het beschouwde deel, maar enkel vanaf een horizontale afstand van 5 m van de gevel die het beschouwde deel domineert. (plaat 5.4)
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52255)
6.4 Afwijkende bepalingen
De punten 6.1 tot 6.3 zijn niet van toepassing op de gevels van een gebouw waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022 als het voldoet aan de volgende voorwaarden.
De gevelbekledingen van de lage gebouwen vertonen klasse D-s3, d1.
De gevelbekledingen van de middelhoge en hoge gebouwen vertonen klasse B-s3, d1.
Een maximum van 5 % van de zichtbare oppervlakte van de gevels is niet onderworpen aan deze vereiste.]2
7. Verhoogde vloeren
In de evacuatiewegen vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse B-s1, d2.
In de lokalen die geen evacuatieweg zijn, vertonen de blootgestelde oppervlakken onder de verhoogde vloeren klasse C-s1, d2.
De in de twee eerste alinea's vermelde vereisten zijn niet van toepassing op de elektrische- en datakabels.
8. Daken
8.1. Daken van het gebouw
De producten voor de dakbekleding vertonen de kenmerken van de klasse BROOF (t1) of zijn dakbedekkingen bedoeld in punt 3bis3 van bijlage 1. [3 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]3
```

### fire-safety-royal-decree-1994 p-f0982cac7c39b2b9cf0c5204 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
8.2 Daken van bijgebouwen.
Indien de beglaasde gevels van een gebouw uitsteken boven bouwwerken, al dan niet met inbegrip van uitspringende daken, luifels, uitkragende delen of andere dergelijke toevoegingen, dan vertonen de eindlaagmaterialen van de dakbedekking van deze bouwwerken de reactie bij brand die bepaald is in punt 8.1 over een afstand, te tellen vanaf de voet van de gevels :
- voor de HG van ten minste 8 m;
- voor de MG en de LG van ten minste 6 m.
8.3 Balkons, galerijen, terrassen
De bekleding van de balkons, galerijen en terrassen vertoont de reactie bij brand die bepaald is in punt 8.1.
[4 Een houten terras op een plat dak wordt verondersteld aan de voorschriften vermeld onder de punt 8.1 te voldoen, met andere woorden aan de klasse BROOF (t1), op voorwaarde dat er aan de volgende voorwaarden voldaan wordt:
- houten terrasplanken: minimale densiteit van 750 kg/m3, dikte van 21 tot 40 mm, minimale breedte van 120 mm, mechanische bevestiging op een houten draagstructuur, evenwijdig met of loodrecht op de dakhelling
- breedte van de voegen tussen de planken: 4 tot 6 mm
- houten draagstructuur: houten onderliggers (minimale densiteit van 750 kg/m3, sectie van 60 x 40 mm), rechtstreeks op het dak geplaatst of met tussenplaatsing van polypropyleen terrasdragers (max. 6 per m2)
- daken onder het houten terras: alle platte daken (helling van 0 tot 20° ) die tot de klasse BROOF (t1) behoren.]4
8.4 [5 ...]5
9. De onderstaande tabel V geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem, die aanvaard kunnen worden voor alle bouwproducten met uitzondering van de vloerbekledingen, ten opzichte van de vereisten van de tabellen I, II, III en IV van de bijlage bij dit besluit. De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL V
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58557)
10. De onderstaande tabel VI geeft de klassen weer volgens het in bijlage 5 beschreven classificatiesysteem die aanvaard kunnen worden voor de vloerbekledingen, ten opzichte van de voorschriften van de tabellen I, II, III en IV van de bijlage bij dit besluit.
De producten worden beproefd in hun uiteindelijke toepassingsvoorwaarden.
TABEL VI
(Tabel niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58558)
----------
```

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
<KB 1996-12-18/31, art. 6; Inwerkingtreding : 31-12-1996, zie B.St. 31-12-1996, Ed. 2, p. 32400>
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 65 - 101>
<KB 2003-04-04/58, art. 13, 14, 15 en 16, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24032-24035>
<KB 2003-04-04/58, art. 17, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24035>
<KB 2012-07-12/38, art. 21, 008; Inwerkingtreding : 01-12-2012; B.S. 21-09-2012, p. 58483>
<KB 2016-12-07/20, art. 64-65, 009; Inwerkingtreding : 01-04-2017>
Art. N4/1.[1 Bijlage 4/1. Hoge gebouwen.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52275)
----------
(1)<KB 2022-05-20/16, art. 23, 010; Inwerkingtreding : 01-07-2022>
Art. N5.Bijlage 5. Reactie bij brand van de materialen. (Bijlage niet opgenomen wegens technische redenen, zie B.St. 26-04-1995, Bijvoegsel, folio 121 - 127).
Gewijzigd bij :
<KB 1997-12-19/40, art. 1, 004; Inwerkingtreding : 31-12-1997, zie B.St. 30-12-1997, bijvoegsel, folio 103 - 110>
<KB 2003-04-04/58, art. 18 en 19, Inwerkingtreding : 04-04-2003; B.S. 05-05-2003, p. 24036>
<KB 2016-12-07/20, art. 90, 009; Inwerkingtreding : 01-04-2017>
Art. N5/1. Bijlage 5/1. Reactie bij brand.
<Ingevoegd bij KB 2012-07-12/38, art. 23, 008; Inwerkingtreding : 01-12-2012>
GEDRAG BIJ EEN BRAND VANAF DE BUITENZIJDE
0. [1 0 PLATEN [De platen zijn opgenomen bij de betreffende tekst]
Plaat 5.1 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing voor gevel met doorlopende luchtspouw
```

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f9011f22-d116-4de8-b33a-c13dc73441ba)

```text
Plaat 5.2 - Typeoplossingen voor de middelhoge gebouwen - Typeoplossing 2 voor gevel zonder doorlopende luchtspouw
Plaat 5.3 - Typeoplossing voor de hoge gebouwen
Plaat 5.4 - Gebouwen met meerdere delen van verschillende hoogten]1
1. Voorwerp
De vereisten inzake de reactie bij brand en het gedrag bij een brand vanaf de buitenzijde die vermeld zijn in deze bijlage, zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
2. Indeling van de gebouwen in functie van het risico verbonden aan de bezetting
De gebouwen worden onderverdeeld in klassen, in functie van het afnemend risico verbonden met het type bezetting :
type 1 : niet zelfredzame bezetters;
type 2 : zelfredzame en slapende bezetters;
type 3 : zelfredzame en wakende bezetters.
Wanneer een gebouw bestaat uit verschillende compartimenten, kan de bezetting of het overeenstemmende type voor elk compartiment afzonderlijk bepaald worden; de desbetreffende voorschriften worden slechts toegepast op het betrokken compartiment.
Op de gemeenschappelijke trappenhuizen en evacuatiewegen worden de voorschriften horende bij het zwaarste risico verbonden met de bezetting toegepast.
De bouwheer of de uitbater bepaalt de typebezetting van het gebouw en/of compartiment en deelt dit mee aan de vergunningverlenende of de controlerende overheid respectievelijk op het moment van de vergunningsaanvraag of op het moment van de controle.
Bij gebrek aan deze informatie wordt het gebouw ingedeeld in de klasse " type 1 ".
3. Lokalen
De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van lokalen met een verhoogd brandrisico omwille van hun gebruik, worden vermeld in tabel I.
TABEL I : RUIMTEN MET VERHOOGD BRANDRISICO INGEVOLGE GEBRUIK
H.G./B.E. M.G./B.M. L.G./B.B.
Technische ruimten, [1 parkings]1, machinekamers, technische schachten [1 , schachten van de liften of goederenliften]1 Locaux techniques, parkings, salles des machines, gaines techniques Verticale wanden
Parois verticales A2-s3, d2 A2-s3, d2 A2-s3, d2
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-0c0fb7880965a83132f48876 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
(1)<KB 2022-05-20/16, art. 24, 010; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-05-20/16, art. 27, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 28, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 29, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 30, 010; Inwerkingtreding : 01-07-2022>
Art. N6. BIJLAGE 6. - Industriegebouwen
<Ingevoegd bij KB 2009-03-01/42, art. 7, 007; Inwerkingtreding : 15-08-2009>
1. ALGEMEENHEDEN
1.1 Doelstelling
Deze bijlage bepaalt de eisen waaraan het ontwerp, de bouw en de inrichting van industriegebouwen moeten voldoen om :
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
1.2 [1 Toepassingsgebied
1.2.1 Deze bijlage is van toepassing op de volgende op te richten gebouwen en de volgende uitbreidingen van bestaande gebouwen, waarvoor de aanvraag voor de bouw wordt ingediend vanaf 15 augustus 2009 :
1. de industriegebouwen;
2. uitbreidingen die na realisatie een industriegebouw zijn;
3. de lokalen of delen van industriegebouwen waarin niet-industriële activiteiten plaatsvinden en waarvan de totale oppervlakte per compartiment kleiner is dan of gelijk aan 500 m, onder volgende voorwaarden :
- in het compartiment hoofdzakelijk industriële activiteiten plaats vinden; de totale oppervlakte van de lokalen voor industriële activiteit is groter dan de overblijvende oppervlakte van het compartiment;
- de niet-industriële activiteiten in deze lokalen de industriële activiteiten in hetzelfde gebouw ondersteunen;
```

### fire-safety-royal-decree-1994 p-fcc659e703cd72986f0939b7 (cited by lk-b92c750e-51e4-4a87-b6ca-0e319a72000f, lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441ba, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
- deze lokalen zich niet onder het evacuatieniveau bevinden;
- het compartiment waarin niet-industriële activiteiten plaats vinden, is niet bestemd voor nachtbezetting;
- het gebouw uitgerust is met een automatische branddetectie-installatie van het type [3 totale]3 bewaking en een alarminstallatie;
- de lokalen waarin niet-industriële activiteiten plaatsvinden, voldoen aan dezelfde voorschriften als diegene die voortvloeien uit de industriële activiteiten in hetzelfde compartiment, met uitzondering van in voorkomend geval de rook- en warmteafvoerinstallatie.
- de evacuatie van die lokalen met niet-industriële activiteiten gebeurt overeenkomstig punt 7.2.2.
1.2.2 Uitgesloten van het toepassingsgebied van deze bijlage zijn echter :
1. de industriegebouwen met slechts één bouwlaag, waarvan de totale oppervlakte kleiner dan of gelijk aan 100 m is;
2. de industriële installaties en industriële activiteiten die niet in gebouwen gelegen zijn;
3. de delen van industriegebouwen, waarin geen industriële activiteiten plaats vinden en waarvan de totale oppervlakte van de bouwlagen per compartiment groter is dan 100 m, behalve de delen van industriegebouwen bedoeld in punt 3 van het voormelde punt 1.2.1;
4. de lokalen of delen van gebouwen bedoeld in punt 3 van het punt 0.2.1 van de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1.]1
2. INDELING VAN DE INDUSTRIEGEBOUWEN
De industriegebouwen of delen daarvan kunnen in functie van de maatgevende brandbelasting qfi,d, ingedeeld worden in de volgende klassen :
Klasse Aqfi,d = 350 MJ/m2
Klasse B 350 MJ/m2 < qfi,d = 900 MJ/m2
Klasse C 900 MJ/m2 < qfi,d
Een industriegebouw of delen daarvan, opgericht voor een bepaalde maatgevende brandbelasting of klasse, mag enkel gebruikt worden voor activiteiten met dezelfde of een lagere maatgevende brandbelasting of voor activiteiten die leiden tot de indeling in dezelfde klasse of een klasse met een lagere maatgevende brandbelasting.
Als een industriegebouw uit meerdere compartimenten bestaat, kan voor ieder compartiment afzonderlijk de overeenstemmende maatgevende brandbelasting of klasse worden bepaald en blijven de bijhorende voorschriften beperkt tot het desbetreffende compartiment.
De bouwheer bepaalt de klasse en eventueel de maatgevende brandbelasting waarin het industriegebouw of delen ervan met betrekking tot de brandbelasting worden ingedeeld.
Bij ontstentenis hiervan, wordt automatisch verondersteld dat het gebouw niet uitsluitend voor opslag wordt gebruikt en tot klasse C behoort.
3. STRUCTURELE ELEMENTEN EN GROOTTE VAN HET COMPARTIMENT
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-ba7d4ae9cd7edc03748bf8ee (context by lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488)

```text
2. een industriegebouw of compartiment dat in klasse B is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 500 m2;
3. compartimenten voorzien van een [7 automatische watermist-, schuim- of gasblusinstallatie]7 of een ESFR-sprinklerinstallatie.
5.3.1 Uitvoering van de RWA-installatie
De RWA-installatie voldoet aan de voorwaarden vastgelegd in de norm NBN S 21-208-1, behoudens punten 18 en 19 van deze norm.
Voor compartimenten waarvan de [8 totale]8 vloeroppervlakte kleiner is dan of gelijk is aan 2 000 m2 wordt evenwel de [8 geometrische]8 oppervlakte van de RWA-verluchters en de luchttoevoer berekend à rato van ten minste [8 3 %]8 van de [8 totale vloeroppervlakte]8, dit op voorwaarde dat de hoogte van de gestapelde goederen en de hoogte van de bovenkant van de luchttoevoeropeningen maximaal 70 % van de hoogte tot de RWA-verluchters bedragen.
5.3.2 Bediening van de RWA-installatie
De RWA-installatie wordt bediend door de automatische branddetectie-installatie, met uitzondering van die gevallen waarin het compartiment uitgerust is met een automatische blusinstallatie van het type sprinkler of ruimtebeveiliging. Ze moet eveneens handmatig kunnen worden bediend.
Indien een compartiment uitgerust is met een sprinklerinstallatie, wordt de RWA-installatie, in afwijking van NBN S 21-208-1, automatisch bediend door de alarmklep van de sprinklerinstallatie.
5.4 Automatische blusinstallatie
Wanneer een industriegebouw of een compartiment uitgerust is met een algemene automatische blusinstallatie, beantwoordt deze aan de volgende voorwaarden.
1° De automatische blusinstallatie voldoet aan de regels van goed vakmanschap.
2° De installatie wordt gecontroleerd bij de indienststelling en vervolgens jaarlijks. Voor sprinklerinstallaties gebeurt de controle zesmaandelijks. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [9 erkenningsprocedure]9 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.5 Doormelding van de brand
Elk begin van brand wordt aan de territoriaal bevoegde brandweer gemeld. Daartoe staan de signalen van de branddetectiecentrale en van automatische blusinstallaties doorlopend onder toezicht van een of meerdere bekwame personen en dit lokaal, op afstand of een combinatie van beide.
Bij de aankomst op de interventieplaats moet de brandweer in contact kunnen treden met een verantwoordelijke van het industriegebouw.
5.6 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties van het gebouw gebeuren vanuit een centrale controle- en bedieningspost. De wanden die dit lokaal scheiden van de rest van het gebouw hebben minstens EI 60.
De ligging van het lokaal wordt bepaald in overleg met de territoriaal bevoegde brandweer, zodat de maximale loopafstand van buiten tot het lokaal 15 m bedraagt. Het lokaal is van buiten toegankelijk ofwel rechtstreeks ofwel via een gang met wanden die minstens EI 60 hebben en deuren die minstens EI1 30 hebben.
Het lokaal is uitgerust met veiligheidsverlichting.
6. AFSTAND TUSSEN GEBOUWEN
```

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (cited by lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488)

```text
6.1 Algemeenheden
Om te vermijden dat een brand tussen twee tegenoverstaande gebouwen kan overslaan, mag de straling van een brand op de tegenoverstaande gebouwen niet meer dan 15 kW/m2 bedragen.
Een industriegebouw wordt verondersteld hieraan te voldoen als de afstand ten opzichte van tegenoverstaande gebouwen - in functie van de brandweerstand van de gevel en van de openingen in de gevel - groter is dan of gelijk aan de afstand zoals bepaald in tabel 4.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49395)
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, wordt de afstand bepaald in functie van de gevel met de hoogste brandwerendheid.
Als de tegenoverstaande gebouwen op hetzelfde perceel zijn gelegen, volstaat voor beide gevels E60 als de tussenafstand tussen beide gevels groter is dan of gelijk is aan de hoogte van de hoogste gevel.
6.2 Spiegelsymmetrie ten opzichte van de perceelsgrens
Bij de bepaling van de tussenafstand ten opzichte van gebouwen op naburige percelen dient de afstand tot aan de perceelsgrens groter of gelijk te zijn aan de helft van de minimale tussenafstand.
6.3 Brandbare gestapelde goederen
Opslag van brandbare goederen is enkel toegelaten indien deze goederen op een afstand van tegenoverstaande gebouwen liggen die minstens gelijk is aan de afstand zoals respectievelijk bepaald in punt 6.1 resp. punt 6.2.
6.4 Gebouwen uitgerust met een automatische blusinstallatie
De minimale tussenafstand bepaald in tabel 4 wordt voor de gevels van gebouwen uitgerust met een sprinklerinstallatie gehalveerd.
Indien gebouwen bovendien op hetzelfde perceel gelegen zijn en beide gebouwen uitgerust zijn met een automatische blusinstallatie, is er geen minimale tussenafstand vereist.
6.5 Gemeenschappelijke wanden
De gemeenschappelijke wanden van belendende gebouwen moeten voldoen aan de voorschriften van compartimentwanden, zoals bepaald in 3.4.
6.6 Brandgedrag van daken
De dakbedekking van het industriegebouw behoort tot klasse BROOF (t1).
[10 Deze vereiste is niet van toepassing op groendaken die beantwoorden aan de bepalingen van punt 5 van bijlage 7.]10
7. EVACUATIE
7.1 Aantal uitgangen
```

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (context by lk-c8e81afb-a02a-4aed-ba8d-9f7eec77a488, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts één uitgang
Eén uitgang is slechts noodzakelijk :
- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;
- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2.
7.1.3 Meer dan twee uitgangen
Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
7.2 Af te leggen weg tot een uitgang
[2 7.2.1]2 De af te leggen weg tot een uitgang wordt beperkt tot de afstand vermeld in Tabel 6.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49396)
De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken.
Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken.
[2 7.2.2 In de lokalen en delen van gebouwen bedoeld in punt 3 van het punt 1.2.1 is de afstand die in geval van evacuatie dient afgelegd te worden niet hoger dan :
- 30 m tot aan een uitgang naar een veilige plaats;
- 45 m tot aan een uitgang naar een veilige plaats wanneer de toegang naar die uitgang via een evacuatieweg of een trappenhuis geschiedt en op voorwaarde dat er niet meer dan 30 m hoeft afgelegd te worden tot aan die evacuatieweg of dat trappenhuis.
Bovendien hebben de wanden van die evacuatieweg en van het trappenhuis een brandweerstand EI 60 en zijn ze uitgerust met brandwerende deuren EI1 30.]2
7.3 Breedte van de uitgangen en ontruimingswegen
```

### national-register-act-1983 p-82254d01597b7b72bd945013 (context by lk-e523f5ba-d876-4a45-8664-0a33e3c20bae)

```text
Art. 7. De mededeling van de informatiegegevens door de lokale overheden en de verrichtingen van het Rijksregister kunnen aanleiding geven tot vergoedingen vastgesteld door de Koning.
(Wanneer de houder van een identiteitskaart de rechten bedoeld in artikel 6, § 3, tweede lid, van de wet van 19 juli 1991 betreffende (de bevolkingsregisters, de identiteitskaarten, de vreemdelingenkaarten en de verblijfsdocumenten) en tot wijziging van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, uitoefent in een instelling of organisatie die dit als dienstverlening aanbiedt in het kader van niet overheidstoepassingen, bepaalt de Koning eveneens de retributies aan te rekenen aan die instelling of organisatie.) <L 2003-12-22/42, art. 400, 014 ; Inwerkingtreding : 10-01-2004> <W 2007-05-15/42, art. 4, 020; Inwerkingtreding : 18-06-2007>
```

### national-register-act-1983 p-4ba614e5fb72acf6a03e0022 (cited by lk-e523f5ba-d876-4a45-8664-0a33e3c20bae; excerpt; retrieve the complete passage with source.passages)

```text
Art. 8.[1 § 1. De machtiging om het Rijksregisternummer te gebruiken, wordt door de minister bevoegd voor Binnenlandse Zaken toegekend aan de overheden, instellingen en personen, bedoeld in artikel 5, § 1, wanneer dit gebruik noodzakelijk is voor de uitvoering van taken van algemeen belang.
De machtiging om het Rijksregisternummer te gebruiken houdt de verplichting in dit Rijksregisternummer eveneens te gebruiken in de contacten met het Rijksregister van de natuurlijke personen.
Er is geen machtiging vereist om het Rijksregisternummer te gebruiken wanneer dit gebruik uitdrukkelijk voorzien is door of krachtens een wet, een decreet of een ordonnantie.
§ 2. Bij het lezen van een elektronische identiteitskaart voor Belgen of een vreemdelingenkaart of bij de ontvangst van een elektronisch handtekeningcertificaat of een elektronisch authenticatiecertificaat, wordt de kennisneming van het Rijksregisternummer op zich niet beschouwd als een gebruik van het nummer waarvoor een voorafgaande machtiging vereist is.
§ 3. Een machtiging tot gebruik van het Rijksregisternummer is niet vereist indien het Rijksregisternummer uitsluitend gebruikt wordt met het oog op de identificatie en authenticatie van een natuurlijk persoon in het kader van een informaticatoepassing aangeboden door een private of openbare instelling van Belgisch recht of door de overheden, instellingen en personen, bedoeld in artikel 5, § 1.
Een machtiging tot gebruik van het Rijksregisternummer is niet vereist indien het Rijksregisternummer uitsluitend gebruikt wordt met het oog op de identificatie en authenticatie van een natuurlijke persoon in het kader van een informaticatoepassing aangeboden door een buitenlandse onderneming indien het gebruik voor dit doeleinde is gemachtigd door of krachtens een wet, een decreet of een ordonnantie, door de minister bevoegd voor Binnenlandse Zaken of door een andere bevoegde instantie.
De aanbieder van een informaticatoepassing mag het Rijksregisternummer niet gebruiken voor andere doeleinden, tenzij hij hiertoe gemachtigd is door of krachtens een wet, een decreet of een ordonnantie, door de minister bevoegd voor Binnenlandse Zak
[... 145 characters]
waard worden zolang het nodig is om het bewijs te leveren van de elektronische handtekening of van de authenticatie.
De aanbieder van een informaticatoepassing zoals bedoeld in het eerste en het tweede lid legt in een geëncrypteerd conversiebestand een link tussen het Rijksregisternummer en een identificatienummer eigen aan de aanbieder. De informatie uit dat conversiebestand mag enkel gebruikt worden voor het terugvinden van het identificatienummer eigen aan de aanbieder van de natuurlijke persoon die toegang wenst te krijgen tot de informaticatoepassing van de aanbieder van de informaticatoepassing of waarvan de gegevens worden uitgewisseld met een andere aanbieder van een informaticatoepassing.
§ 4. De instellingen bedoeld in artikel 5ter, zijn gemachtigd om het Rijksregisternummer van de betrokken natuurlijke personen te verzamelen en intern te registreren, uitsluitend in het kader van de relaties met de diensten van het Rijksregister met het oog op de mededeling van de gegevenswijzigingen van het Rijksregister. De instelling verwijdert het Rijksregisternummer van een natuurlijke persoon vanaf het moment dat deze persoon zijn/haar instemming betreffende de mededeling van de gegevenswijzigingen intrekt.
Deze instellingen leggen in een geëncrypteerd conversiebestand een link tussen het Rijksregisternummer en een voor hen specifiek identificatienummer. De in dit conversiebestand opgenomen informatie mag enkel gebruikt worden om een natuurlijke persoon te identificeren.
§ 5. Een machtiging om het Rijksregisternummer te gebruiken is niet vereist wanneer het Rijksregisternummer gebruikt wordt voor de identificatie van een natuurlijke persoon door een aanbieder van een dienst voor elektronische identificatie van het niveau hoog of substantieel zoals bedoeld in de Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/ EG, die erkend is overeenkomstig het koninklijk besluit van 22 oktober 2017 tot vaststelling van de voorwaarden, de procedure en de gevolgen van de erkenning van diensten voor elektronische identificatie voor overheidstoepassingen of door een overheidsdienst die door of krachtens een wet, een decreet of een ordonnantie de opdracht heeft om een dienst voor gebruikers- en toegangsbeheer aan te bieden, uitsluitend voor de identificatie en authenticatie van een natuurlijke persoon die van op afstand toegang wenst te krijgen tot een informaticatoepassing van een aanbieder van een informaticatoepassing bedoeld in § 3.
§ 6. De politiediensten zoals gedefinieerd in artikel 2, 2°, van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus, zijn bij de uitoefening van hun opdrachten van bestuurlijke en gerechtelijke politie vrijgesteld van een voorafgaande machtiging.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de politiediensten dat, in overtreding met de vertrouwelijkheidsverplichting, het Rijksregisternummer meedeelt aan personen die niet gemachtigd zijn om dat nummer te ontvangen of dat het nummer gebruikt voor andere doeleinden dan voor de uitoefening van opdrachten van bestuurlijke en gerechtelijke politie zoals bedoeld in de artikelen 14 en 15 van de wet van 5 augustus 1992 op het politieambt.
[2 De rechters van de hoven en rechtbanken, de magistraten van het openbaar ministerie, de onderzoeksrechters, de schriftelijk bij naam aangewezen ambtenaren van niveau 1 van de administratieve overheden belast met de tenuitvoerlegging van beslissingen in strafzaken en van maatregelen ter bescherming van de maatschappij, de hoofdgriffiers, de griffiers-hoofden van de griffie en de griffiers-hoofden van dienst van de hoven en rechtbanken van de rechterlijke orde zijn bij de uitoefening van hun respectievelijke opdrachten vrijgesteld van een voorafgaande machtiging [3 ...]3.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van de justitiediensten dat, in overtreding met de vertrouwe
[... 1948 characters after]
```

### national-register-act-1983 p-454c1ec471d505503a300a2e (cited by lk-e523f5ba-d876-4a45-8664-0a33e3c20bae)

```text
§ 6/2. De leden van het Vast Comité I, van de Dienst Enquêtes voor de inlichtingendiensten en van het administratief personeel van het Vast Comité I die een kennisbehoefte hebben en die voorafgaandelijk en bij naam worden aangewezen door de voorzitter van het Vast Comité I,
zijn bij de uitvoering van hun wettelijke opdrachten vrijgesteld van een voorafgaande machtiging van de minister bevoegd voor Binnenlandse Zaken.
Wordt gestraft met de sanctie bedoeld in artikel 13, eerste lid, elk lid van het Vast Comité I, van de Dienst Enquêtes voor de inlichtingendiensten en van het administratief personeel van het Vast Comité I dat, in overtreding met de vertrouwelijkheidsverplichting, het Rijksregisternummer meedeelt aan personen die niet gemachtigd zijn om dat nummer te ontvangen, of die dat nummer gebruikt voor andere doeleinden dan voor de uitvoering van zijn wettelijke opdrachten.]5
§ 7. De netwerkverbindingen die voortvloeien uit het gebruik van het Rijksregisternummer, worden specifiek vermeld in de aanvraag, ingediend om deze machtiging te krijgen, teneinde de diensten van het Rijksregister de mogelijkheid te bieden het kadaster van de netwerkverbindingen te publiceren. Onder netwerkverbinding wordt verstaan de automatische mededeling van persoonsgegevens aan derden via de onderlinge koppeling van informatiesystemen waarbij het Rijksregisternummer van de betrokkenen als primaire sleutel wordt gebruikt.
Elke wijziging van de netwerkverbindingen voortvloeiend uit het gebruik van het Rijksregisternummer moet vooraf ter goedkeuring voorgelegd worden aan de minister bevoegd voor Binnenlandse Zaken. De Koning bepaalt, in een besluit vastgesteld na overleg in de Ministerraad en na advies van de Gegevensbeschermingsautoriteit, de gevallen waarin een machtiging niet vereist is.
Het vorige lid is niet van toepassing op netwerkverbindingen en mededelingen van persoonsgegevens waarvoor een machtiging is verleend door een andere bevoegde overheid.
§ 8. Bij machtiging tot het gebruik van het Rijksregisternummer worden de bepalingen van artikel 10 nageleefd.
Het Rijksregisternummer mag niet worden gebruikt zonder machtiging en voor andere doeleinden dan die waarvoor die machtiging is verleend.]1
----------
(1)<W 2018-11-25/05, art. 14, 026; Inwerkingtreding : 23-12-2018>
(2)<W 2019-05-05/19, art. 134, 028; Inwerkingtreding : 29-06-2019>
(3)<W 2022-12-06/02, art. 44, 029; Inwerkingtreding : 31-12-2022>
(4)<W 2022-08-13/07, art. 3, 030; Inwerkingtreding : 05-02-2023>
(5)<W 2024-05-16/87, art. 3, 032; Inwerkingtreding : 09-09-2024>
```

### national-register-act-1983 p-f7abdda0a01e8590ba4d95d9 (context by lk-e523f5ba-d876-4a45-8664-0a33e3c20bae)

```text
Art. 8bis.
<Opgeheven bij W 2006-03-22/46, art. 40, 023; Inwerkingtreding : 24-06-2014>
```

### fire-safety-royal-decree-1994 p-50da9d75fd857cc05738c05e (context by lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd)

```text
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid);
- manueel via een bediening bestemd voor de brandweer.
3.3.7 Open parkeerbouwlagen
Dit beveiligingstype is slechts van toepassing op een open parkeerbouwlaag (cf. punt 7.4 van de bijlage 1).
Het principe bestaat erin dat deze parkeerbouwlaag voldoende verlucht wordt, waardoor er bij brand een vlotte afvoer van rook en warmte en aanvoer van verse lucht is, en dat actieve beschermingsmaatregelen in deze bouwlaag niet nodig zijn.
3.3.8 Centrale controle- en bedieningspost
Het toezicht op de werking en de bediening van de verschillende actieve brandbeveiligingsinstallaties gebeuren vanuit een centrale controle- en bedieningspost.
De centrale controle- en bedieningspost heeft een synoptisch bord waarop de brand kan gelokaliseerd worden, waarmee de verschillende voorziene beschermingsmiddelen kunnen worden vastgesteld en waarmee hun activering kan worden gecontroleerd.
De ligging van de centrale controle- en bedieningspost wordt bepaald in overleg met de territoriaal bevoegde brandweer.
De centrale controle- en bedieningspost wordt aangegeven met een signalisatie die duidelijk zichtbaar en herkenbaar is door de brandweer, en is uitgerust met veiligheidsverlichting.
3.4 Blusmiddelen
In afwijking van het punt 6.8.5.3 van de bijlagen 2/1, 3/1 en 4/1 is voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie geen enkele muurhaspel vereist. De specifieke eisen voor muurhydranten blijven van toepassing.
3.5 In het compartiment aanwezige lokalen
In het parkeercompartiment mogen de volgende lokalen worden opgenomen:
- niet voor verblijf bestemde lokalen (bijvoorbeeld: technische lokalen, transformatorlokalen, bergingen, archieflokalen, lokalen voor vuilnisopslag, tellerlokalen, verwarmingslokalen,...);
- de lokalen die rechtstreeks dienen voor de uitbating van de parking (betaalposten, bewakingslokalen, sanitair, kantoren, werkplaatsen,...).
Het is niet toegelaten om in het parkeercompartiment bijkomende activiteiten uit te voeren zoals automatische carwash-stations, laadkades, tankstations of vulstations voor brandstof.
3.5.1 Binnenwanden en -deuren
De binnenwanden van de in het compartiment aanwezige lokalen hebben dezelfde brandweerstand als de wanden van het parkeercompartiment en:
- ofwel geschiedt de toegang door een sas met wanden die dezelfde brandweerstand hebben als de wanden van het parkeercompartiment en zelfsluitende of bij brand zelfsluitende deuren EI1 30;
```

### fire-safety-royal-decree-1994 p-2f34daf29b79eeea15044877 (cited by lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd)

```text
- ofwel geschiedt de toegang tot elk lokaal door een zelfsluitende of bij brand zelfsluitende deur EI1 60.
Deze vereiste is niet van toepassing op de betaalposten, de bewakingslokalen, het sanitair en de kantoren die rechtstreeks dienen voor de uitbating van de parking.
3.5.2 Specifieke lokalen
De specifieke voorschriften betreffende de stookafdelingen, de transformatorlokalen en de lokalen voor vuilnisopslag blijven van toepassing (cf. respectievelijk de punten 5.1.2, 5.1.3 en 5.1.4 van de bijlagen 2/1, 3/1 en 4/1).
3.6 Uitrusting
3.6.1 Autoliften
De specifieke voorschriften betreffende de liften blijven van toepassing (cf. punten 6.1 van de bijlagen 2/1, 3/1 en 4/1), met toepassing van de volgende afwijkingsbepalingen:
- het punt 6.1.4.1 van de bijlagen 2/1, 3/1 en 4/1 is niet van toepassing;
- bij branddetectie worden de kooien van de autoliften naar het aangeduide bordes gebracht zodat de passagiers kunnen uitstappen, vervolgens worden ze uit normale dienst gehaald, behalve bij storing van de stroomvoorziening;
- bij storing van de stroomvoorziening worden de kooien van de liften naar het eerste bordes gebracht dat technisch mogelijk is, zodat de passagiers kunnen uitstappen, vervolgens worden ze uit normale dienst gehaald. Hiertoe beschikt elke autolift over een autonome stroombron met een toereikende capaciteit en vermogen.
3.6.2 Parkeerbox
De parkeerboxen maken deel uit van de parkeerzones en hun hoofdactiviteit moet het parkeren van voertuigen blijven.
De oppervlakte van een parkeerbox is beperkt tot maximaal twee parkeerplaatsen.
De wanden en deuren die de parkeerboxen scheiden van de parkeerzones voor voertuigen en de circulatiewegen, zijn niet onderworpen aan een vereiste inzake brandweerstand. De vereisten inzake reactie bij brand blijven van toepassing.
Elke parkeerbox moet uitgerust zijn met twee verluchtingsopeningen:
- één bovenaan, met een oppervlakte van minstens 500 cm2 en een hoogte van minstens 15 cm;
- de andere onderaan, met een oppervlakte van minstens 200 cm2.
Deze verluchtingsopeningen verbinden elke parkeerbox rechtstreeks met een circulatieweg van de parking.
Deze verluchtingsopeningen mogen met een traliewerk tegen inbraak voorzien zijn.
De wanden die de parkeerboxen van elkaar of van de parkeerzones voor voertuigen scheiden hebben geen openingen of verluchtingsopeningen.
```

### fire-safety-royal-decree-1994 p-cc0fa5eed8ce0646df3db43c (context by lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd)

```text
3.6.3 Gasleidingen
De aanwezigheid van gasleidingen in de parking is toegelaten op voorwaarde:
- dat deze gasleidingen uit staal zijn en gelast;
- dat de leidingonderdelen en de toestellen van deze gasleidingen van het type RHT zijn, zoals bepaald in de normen NBN D 51-003 en NBN D 51-004;
- dat deze gasleidingen beschermd zijn tegen eventuele schokken afkomstig van voertuigen;
- dat deze gasleidingen boven de circulatiewegen worden geplaatst.
Wanneer de positie van de binnenkomende of van de verticale aansluiting zich evenwel boven een parkeerplaats bevindt, dan is een verbindingsleiding naar de leidingen boven de circulatiewegen toegestaan;
- en dat een afsluitklep voor de gasvoorziening wordt voorzien aan de buitenzijde van het parkeercompartiment, die door de brandweer kan worden gebruikt.
3.7 Evacuatie
3.7.1 Aantal uitgangen
Elke parkeerbouwlaag beschikt over minstens twee uitgangen.
De uitgangen van een parking voldoen aan het eerste lid van punt 4.4.1.2 van de bijlagen 2/1, 3/1 en 4/1, met de volgende aanpassingen:
- de verbinding met een trappenhuis mag geschieden door bij brand zelfsluitende deuren;
- de verbinding met een evacuatieweg uit het parkeercompartiment moet geschieden door een verbinding conform het punt 5.2.2 van de bijlagen 2/1, 3/1 en 4/1.
De uitgangen bevinden zich in de tegenovergestelde zones van de parkeerbouwlagen en moeten toegankelijk blijven in geval van activering van eventuele rookschermen voor de RWA-installatie en van eventuele afsluitingen van de deelcompartimentering.
De te openen deuren tot de uitgangen mogen geen vergrendeling hebben die het openen in de vluchtrichting verhindert.
3.7.2 Af te leggen afstand
Geen enkel punt van de parking mag zich bevinden op een afstand van meer dan:
- 45 m van de toegang tot een evacuatieweg die naar een uitgang leidt, behalve voor de open parkeerbouwlagen;
- 60 m van de toegang tot een uitgang.
```

### fire-safety-royal-decree-1994 p-db365f71a2b12d78682f68e2 (context by lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd)

```text
De leidingen moeten opgehangen en bevestigd worden zoals voorzien in punt 1.5.6.
1.8 Typeoplossing C - Rechtstreekse aansluiting op een hangtoilet
De aansluiting op een hangtoilet beïnvloedt de vereiste brandweerstand niet nadelig, indien voldaan aan volgende voorwaarden :
- de diameter van de leiding bedraagt maximaal 110 mm;
- de afdichting met mortel of met steenwol voldoet aan punt 1.6.3 of 1.6.4;
- het toilet wordt tegen een bouwelement in metselwerk of beton bevestigd;
- de maximale vereiste tijdsduur is gelijk aan 30 minuten.
[1 2 DE SASSEN
2.1 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op sassen vereist door de bijlagen 2, 2/1, 3, 3/1, 4 en 4/1 van dit besluit.
2.2 Uitrusting
Alleen de volgende voorwerpen zijn toegelaten in de sassen :
- detectiemiddelen;
- blusmiddelen;
- signalisatietoestellen;
- verlichtingstoestellen;
- verwarmingstoestellen;
- ventilatieinrichtingen;
- ontrokingsinrichtingen.
De elektrische leidingen, de verluchtingskokers en de ontrokingskokers zijn alleen toegelaten :
```

### fire-safety-royal-decree-1994 p-0d598006d532b120476fadf5 (cited by lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd)

```text
- als zij slechts dienen voor de werking van de voornoemde voorwerpen die in de sas geïnstalleerd zijn,
- of als de sas slechts uitgeeft op niet voor verblijf bestemde lokalen (bijvoorbeeld : technische ruimten, transformatorlokalen, bergingen, archieflokalen, lokalen voor de opslag van het huisvuil, lokalen voor tellers, verwarmingslokalen,...) of [3 parkings]3.
Waterleidingen zijn toegelaten in de sassen.
Elke andere leiding is verboden in de sassen.]1
[4 3 DE PARKINGS
3.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de parkings moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
3.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de parkings bedoeld in het punt 5.2.4 van de bijlagen 2/1, 3/1 et 4/1 van dit besluit.
3.3 Brandbeveiliging
Het ontwerp, de uitvoering, het gebruik en het nazicht van de brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
De specifieke voorschriften betreffende de elektrische leidingen voor bediening en voeding van de actieve brandbeveiligingsinstallaties blijven van toepassing.
3.3.1 Beveiligingstype
Er worden verschillende beveiligingstypes geïdentificeerd op basis van het toegepaste brandbeveiligingsconcept:
- RWA & Sprinkler
```

### fire-safety-royal-decree-1994 p-5058ee12799d18401111187b (context by lk-e5847c6e-4c02-4fb3-ad0b-2eeca2d0accd)

```text
- RWA
- Sprinkler
- Ventilatieopening
- Open
In de parkings met een totale oppervlakte groter dan 250 m2 (*), moet één van deze beveiligingstypes worden toegepast op iedere parkeerbouwlaag, zoals aangegeven in onderstaande tabel:
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52259)
(*) Voor de parkings zonder autolift, wordt deze grens verhoogd tot 625 m2 op voorwaarde dat geen enkel punt van de parking zich verder dan 45 m van de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1) bevindt.
RWA# = RWA type #
Sprinkler# = Sprinkler type #
Alle ondergrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Alle bovengrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Het beveiligingstype van de bovengrondse bouwlagen mag wel verschillen van dat van de ondergrondse bouwlagen.
3.3.2 Branddetectie- en alarminstallatie
De parkeerbouwlagen zijn uitgerust met een automatische branddetectie- en alarminstallatie die de hele parking bewaakt (met inbegrip van de in het compartiment aanwezige lokalen).
Deze vereiste is niet van toepassing op:
a) de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1 waarboven één van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;
b) de parkings van uitsluitend type "Ventilatieopening" of "Open", op voorwaarde:
- dat er geen deelcompartimenten zijn;
- dat, behalve bij brand zelfsluitende deuren, er geen andere uitrusting aanwezig is waarvoor de bediening door de branddetectie vereist is;
- en dat ze geen autolift heeft.
3.3.2.1 Uitvoering van de branddetectie-installatie
De automatische branddetectie-installatie is ontworpen en uitgevoerd volgens de norm NBN S 21-100-1. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (context by lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e, lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### posting-act-2002 p-f924bced091e0bb5ced1ae54 (cited by lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755, lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 3.§ 1. Deze wet is van toepassing op de werkgevers en op de [1 gedetacheerde]1 werknemers.
§ 2. De Koning kan de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot andere personen die arbeidsprestaties verrichten onder het gezag van een ander persoon.
----------
(1)<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-d82efe54064af5d9954df742 (cited by lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755, lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (context by lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755, lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-f04b6fa963e2b9ea466e9cbf (cited by lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755, lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 2.[1 Voor de toepassing van deze wet moet worden begrepen onder :
1° werknemers : de personen die, op basis van een overeenkomst, arbeidsprestaties verrichten tegen loon en onder het gezag van een andere persoon;
2° gedetacheerde werknemers : de personen bedoeld in de bepaling onder 1° die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.
Om te bepalen of deze personen tijdelijk arbeidsprestaties verrichten in België, moeten alle feitelijke elementen die hun werk en situatie kenmerken, worden onderzocht. Deze feitelijke elementen kunnen met name omvatten :
a) het werk dat voor een bepaalde periode wordt verricht in België;
b) de datum waarop de detachering begint;
c) de situatie voor de werknemer die wordt tewerkgesteld in België en die op die manier wordt gedetacheerd in een ander land dan die waar of van waaruit hij gewoonlijk zijn arbeid verricht in de zin van Verordening (EG) nr. 593/2008 (Rome I) en/of de wet van 14 juli 1987 houdende goedkeuring van het Verdrag inzake het recht dat van toepassing is op verbintenissen uit overeenkomst, van het Protocol en van twee Gemeenschappelijke Verklaringen, opgemaakt te Rome op 19 juni 1980;
d) het feit dat de werknemer die op die manier wordt tewerkgesteld in België, na de beëindiging van de werkzaamheden of de dienstverrichting waarvoor hij was gedetacheerd naar België, terugkeert of geacht wordt zijn activiteit te hernemen in het land van waaruit hij werd gedetacheerd;
e) de aard van de activiteiten;
f) de werkgever die de werknemer detacheert, zorgt voor het vervoer, de kost en inwoon of accommodatie of dat deze door hem wordt terugbetaald en waar dit het geval is, op welke wijze hierin is voorzien of op welke manier dit wordt terugbetaald;
g) alle eerdere tijdvakken waarin dezelfde of een andere gedetacheerde werknemer de betrokken werkzaamheden heeft verricht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de lijst van feitelijke elementen bepaald in 2° aanvullen;
3° werkgevers : de natuurlijke personen of rechtspersonen die werknemers bedoeld in de bepaling onder 2° tewerkstellen en van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten.
Om vast te stellen of deze onderneming daadwerkelijk substantiële activiteiten verricht, wordt een algemene beoordeling uitgevoerd van alle feitelijke elementen die, gedurende een langere periode, kenmerkend zijn voor de activiteiten die deze onderneming verricht in de lidstaat waar zij is gevestigd en, zo nodig, in België. Deze elementen kunnen met name omvatten :
a) de plaats waar de onderneming haar statutaire zetel heeft en haar administratie wordt verricht, waar zij kantoren heeft, belastingen en socialezekerheidspremies betaalt, en waar zij, indien van toepassing, overeenkomstig het nationale recht een vergunning voor de uitoefening van een beroep heeft of is ingeschreven bij kamers van koophandel of beroepsorganisaties;
b) de plaats waar gedetacheerde werknemers worden aangeworven en van waaruit ze worden gedetacheerd;
c) het recht dat van toepassing is op de overeenkomsten van de onderneming met haar werknemers, enerzijds, en haar klanten, anderzijds;
d) de plaats waar de onderneming haar belangrijkste ondernemingsactiviteiten ontplooit en waar zij administratief personeel heeft;
e) het aantal uitgevoerde overeenkomsten en/of de grootte van de omzet in het land van vestiging, rekening houdend met onder andere de specifieke situatie van nieuwe ondernemingen en kleine en middelgrote ondernemingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de lijst van feitelijke elementen bepaald in 3° aanvullen.
```

### posting-act-2002 p-8a32ba4b89e327101300a253 (cited by lk-ed1c9b85-b13e-49f1-bfdc-9b9409afd755, lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
4° verbindingspersoon : natuurlijke persoon die wordt aangewezen door de werkgever om, voor rekening van deze laatste, het contact te verzekeren met de ambtenaren aangewezen door de Koning en met wie contact kan worden opgenomen door deze laatsten om elk document of advies te bezorgen of in ontvangst te nemen dat betrekking heeft op de tewerkstelling van de werknemers gedetacheerd in België zoals bijvoorbeeld de documenten bepaald bij of krachtens artikel 7/1, §§ 1 en 2, in artikel 6quinquies en 6sexies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten en in artikel 15bis, §§ 2 en 3, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;]1
[2 5° [3 activiteiten in de sector van het wegvervoer : activiteiten van wegvervoer voor rekening van derden die onder de bevoegdheid vallen van :
- het Paritair Comité voor de petroleumnijverheid en -handel;
- het Paritair Comité voor het bouwbedrijf;
- het Paritair Comité voor de handel in brandstoffen;
- het Paritair Comité voor het vervoer en de logistiek; en
- het Paritair Comité voor de bewakings- en/of toezichtsdiensten.
De Koning kan de lijst van paritaire comités bedoeld in de bepaling onder 5° aanpassen, na advies van de Nationale Arbeidsraad;]3]2
[3 6° bilaterale vervoersactiviteit met betrekking tot goederenvervoer: een activiteit in de sector van het wegvervoer bestaande uit het vervoer van goederen op basis van een vervoersovereenkomst vertrekkende van het land van vestiging van de werkgever naar een ander land of omgekeerd, van een land naar het land van vestiging van de werkgever;]3
[3 7° gecombineerd vervoer: het goederenvervoer tussen landen waarbij de vrachtwagen, de aanhangwagen, de oplegger met of zonder trekker, de wissellaadbak of de container van twintig voet en meer gebruik maken van de weg voor het eerste of het laatste gedeelte in het traject, en voor het andere gedeelte, van het spoor of de binnenwateren, of van een zeetraject wanneer dat traject meer bedraagt dan 100 kilometer hemelsbreed gemeten, en het begin- of eindvervoer over de weg verrichten :
- hetzij tussen de laadplaats van de goederen en het dichtstbij gelegen geschikte station van inlading, voor wat het beginvervoer betreft, en tussen het dichtstbij gelegen geschikte station van uitlading en de losplaats van de goederen, voor wat het eindvervoer betreft;
- hetzij binnen een afstand van ten hoogste 150 kilometer hemelsbreed gemeten, vanaf de rivier- of zeehaven van in- of van uitlading.]3
----------
(1)<W 2016-12-11/03, art. 2, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2020-06-12/05, art. 4, 005; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 6, 006; Inwerkingtreding : 11-07-2022>
```

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (cited by lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
De nuttige breedte van de deuren en ontruimingswegen die uitgeven naar buiten of naar een veilige plaats is minstens gelijk aan 0,8 m. Ze is groter of gelijk aan de vereiste nuttige breedte br berekend volgens bijlage 1, rekening houdende met het maximaal aantal personen die zich in normale omstandigheden in het compartiment bevinden.
Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte.
7.4 Veiligheidssignalering en -verlichting
De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting.
Het volgnummer van elke bouwlaag is duidelijk aangebracht op de overlopen en in ontruimingswegen ter hoogte van trappen en liften.
7.5 Alarm en melding
Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden.
De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie.
In geval van brand, kunnen de gebruikers de brandweer tijdig verwittigen en kan de brandweer in contact treden met een verantwoordelijke van het industriegebouw.
8 VEILIGHEID VAN DE HULPPLOEGEN
8.1 Bereikbaarheid en toegankelijkheid
8.1.1 Algemeenheden
In de nabijheid van het industriegebouw zijn één of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1° de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2° ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3° alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4° het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (cited by lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
De volgende voorwaarden worden nageleefd :
1° het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2° minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
8.2 Blusmiddelen en bluswatervoorziening
8.2.1 Blusmiddelen
In het industriegebouw zijn voldoende aangepaste blusmiddelen aanwezig. De aard en de hoeveelheid worden in overleg met de territoriaal bevoegde brandweer bepaald door de exploitant in functie van de aard en de omvang van het brandrisico.
8.2.2 Bluswatervoorziening
In de onmiddellijke nabijheid van het industriegebouw beschikt de brandweer over een primaire bluswatervoorziening die snel door de brandweer kan gebruikt worden.
Deze primaire bluswatervoorziening kan, in overleg met de brandweer, aangevuld worden met een secundaire en eventueel tertiaire bluswatervoorziening.
8.3 Monodisciplinaire interventieplannen
Indien de territoriaal bevoegde brandweer daarom verzoekt, dient de exploitant van het industriegebouw de nodige informatie ter beschikking te stellen van de brandweer voor de opmaak van een interventieplan voor het industriegebouw.]1
----------
(1)<KB 2016-12-07/20, art. 91, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2016-12-07/20, art. 92, 009; Inwerkingtreding : 01-04-2017>
(3)<KB 2022-05-20/16, art. 31, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 35, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 36, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 37, 010; Inwerkingtreding : 01-07-2022>
(7)<KB 2022-05-20/16, art. 38, 010; Inwerkingtreding : 01-07-2022>
(8)<KB 2022-05-20/16, art. 39, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-e99e147582f9239107ca3408 (context by lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a)

```text
(9)<KB 2022-05-20/16, art. 40, 010; Inwerkingtreding : 01-07-2022>
(10)<KB 2022-05-20/16, art. 42, 010; Inwerkingtreding : 01-07-2022>
(11)<KB 2022-05-20/16, art. 48, 010; Inwerkingtreding : 01-07-2022>
Art. N7. Bijlage 7. Gemeenschappelijke bepalingen.
<Ingevoegd bij KB 2012-07-12/38, art. 24, 008; Inwerkingtreding : 01-12-2012>
0 ALGEMEEN
0.1 Toepassingsgebied
Deze bijlage bevat voorschriften die van toepassing zijn op de lage, middelhoge en hoge gebouwen en op industriegebouwen.
0.2 Platen
Platen 7.1a en 7.1b - Doorvoeringen van bouwelementen
Plaat 7.2 - Doorvoeringen van bouwelementen
Plaat 7.3 - Doorvoeringen van bouwelementen
Plaat 7.4 - Doorvoeringen van bouwelementen
[2 Plaat 7.5 - Relatieve positie van luchtinlaten en luchtuitlaten (principeschema's)
Plaat 7.6 - Groendaken]2
(Figuren niet opgenomen om technische redenen, zie B.St. van 21-09-2012, p. 58559)
1 DE DOORVOERINGEN VAN BOUWELEMENTEN
1.1 Toepassingsgebied
De bepalingen van het huidige hoofdstuk zijn van toepassing op de doorvoeringen doorheen bouwelementen van leidingen voor fluïda, vaste stoffen, elektriciteit of elektromagnetische golven, die de vereiste weerstand tegen brand van deze elementen niet nadelig mogen beïnvloeden.
Deze bepalingen zijn niet van toepassing op de luchtkanalen, verluchtingskokers, rookkanalen en brandwerende kleppen.
```

### fire-safety-royal-decree-1994 p-41c512336d42681b83131b97 (context by lk-f2c8a9e3-7d54-4b16-b093-61e7c2d85f4a, lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
3.1 Stabiliteit bij brand van de structurele elementen
Bij de bepaling van de stabiliteit bij brand van de structurele elementen houdt men rekening met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op elkaar. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen ten gevolge van de blootstelling aan de brand.
De minimale brandweerstand van de structurele elementen type I is :
1° voor een gebouw of deel ervan van klasse A : R 60;
2° voor een gebouw of deel ervan van klasse B of C : R 120.
De structurele elementen type II mogen bij een blootstelling aan de standaard temperatuur-tijdkromme, bepaald in NBN EN 1363-1, niet bezwijken binnen een tijdspanne gelijk aan de equivalente tijdsduur te,d, bepaald op basis van de norm NBN EN 1991-1-2:2003, waarbij deltaq1 bepaald is op basis van een aanvaardbare faalkans van instorting gelijk aan 10-3 per jaar.
De brandweerstand van tussenvloeren en hun draagstructuur is ten minste gelijk aan R 30.
3.2 Grootte van de compartimenten
De oppervlakte van een industriegebouw of van een compartiment daarvan wordt beperkt zodat de totale brandbelasting per compartiment kleiner is dan of gelijk aan 5700 GJ. Indien dit gebouw gesprinklerd is bedraagt deze 34 200 GJ.
De maximaal toelaatbare oppervlakte wordt bepaald door deling van bovenvermelde energiewaarden door de maatgevende brandbelasting.
Indien in het compartiment meerdere tussenvloeren zijn, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1a.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49391)
Tabel 1a - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment in functie van het aantal tussenvloeren in het compartiment
Indien het gebouw of bouwdeel uit meerdere boven elkaar gelegen compartimenten bestaat, wordt de maximaal toelaatbare oppervlakte van een compartiment verminderd door vermenigvuldiging met de waarden uit tabel 1b.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 1b - Reductiefactoren voor de toelaatbare oppervlakte van een compartiment
3.3 Typeoplossingen
Een industriegebouw met slechts één bouwlaag, of de compartimenten van dat gebouw, wordt (worden) verondersteld aan de voorschriften vermeld onder de punten 3.1 en 3.2 te voldoen als de oppervlakte ervan kleiner is dan of gelijk aan de maximaal toelaatbare oppervlakte zoals bepaald in tabel 2. Deze oppervlakte is functie van de klasse, de brandweerstand van de structurele elementen en het al dan niet aanwezig zijn van een sprinklerinstallatie.
De brandweerstand van de structurele elementen is deze van het structureel element met de laagste brandweerstand.
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (context by lk-f77164ce-01a4-4c8a-b8c7-1229f386296f)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-92e2747bcaa214842902fd28 (cited by lk-f77164ce-01a4-4c8a-b8c7-1229f386296f)

```text
Art. 3.[1 De risicosectoren als bedoeld in artikel 137, 6° van de programmawet (I) van 27 december 2006, zijn:
1° bouwactiviteiten: de werkzaamheden vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen valt:
a) artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
b) artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
c) artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
d) artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine-en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
2° de activiteiten in de vleessector: de werken of diensten uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen van vleesproducten en die te dien einde een erkenning moeten bekomen van het Federaal Agentschap voor de veiligheid van de voedselketen, en die betrekking hebben op:
a) Wat de uitsnijderijen betreft:
a.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
a.2) Primaire opslag;
a.3) Productie;
a.4) Finale opslag;
a.5) Verpakken en etiketteren van het eindproduct;
a.6) Opslag (gekoeld)en distributie (logistiek).
b) Wat de vleesbereidingen en vleesproducten betreft:
b.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b.2) Primaire opslag;
b.3) Grondstofvoorbereiding;
b.4) Productie van (verse) vleesbereidingen;
b.5) Productie van vleesproducten;
```

### limosa-royal-decree-2007-03-20 p-b0ee9b76d7ce79af5da1b7fa (cited by lk-f77164ce-01a4-4c8a-b8c7-1229f386296f)

```text
b.6) Finale opslag;
b.7) Verpakken en etiketteren van het eindproduct;
b.8) Opslag(gekoeld) en distributie(logistiek).
c) Wat het slachten van hoefdieren, gevogelte en konijnen betreft:
c.1) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
c.2) Primaire opslag, wassen en ontsmetting van veewagens en kisten;
c.3) Slachtproces (onreine deel);
c.4) Afwerking van het slachtproces (reine deel);
c.5) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
c.6) Opslag (gekoeld) en distributie (logistiek);
De activiteiten zoals in 2° vermeld onder a) tot en met c) worden niet beoogd indien deze activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap voor de veiligheid van de voedselketen.
3° schoonmaakactiviteiten: de werken of diensten vermeld in artikel 1, § 1, vijfde lid van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid.]1
----------
(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-15e0a93c2735a945a8df770a (context by lk-f77164ce-01a4-4c8a-b8c7-1229f386296f)

```text
Art. 4.§ 1. [3 Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorieën gegevens :
1° Identificatiegegevens van de werknemer, waaronder het nationaal identificatienummer in het land van oorsprong, indien dit bestaat. Indien de werknemer beschikt over een identificatienummer van het Rijksregister of het nummer van de Kruispuntbank bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, volstaat dit nummer;
2° De identificatiegegevens betreffende de werkgever en zijn lasthebber indien deze laatste de melding van detachering doet. In het geval dat de werkgever en zijn lasthebber reeds beschikken over een ondernemingsnummer of een identificatienummer bij de sociale zekerheid, ingeval het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van een onderneming in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, tot modernisering van het handelsregister, tot oprichting van erkende ondernemingsloketten en houdende diverse bepalingen, volstaat dit nummer;
3° De identificatiegegevens van de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
4° De voorziene begin- en einddatum van de detachering in België;
5° De aard van de diensten verricht in het kader van de detachering in België;
6° Ingeval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendbureau, wanneer deze erkenning voorgeschreven is;
7° Wanneer de arbeid betrekking heeft op ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf nr. 124, de vermelding of de arbeider, voor de periode van de tewerkstelling in België, in toepassing van de regelingen waaraan zijn werkgever in het land van vestiging is onderworpen, al dan niet voordelen geniet die vergelijkbaar zijn met de voordelen bedoeld bij de collectieve arbeidsovereenkomst van 12 september 2013 gesloten in het Paritair Comité voor het bouwbedrijf, geregistreerd onder het nummer 11735/CO/124 en algemeen verbindend verklaard bij koninklijk besluit van 28 april 2014;
8° De plaats waar, in België, de arbeidsprestaties worden geleverd;
9° Het werkrooster;
10° De identificatiegegevens en de contactgegevens van de verbindingspersoon [4 bedoeld in artikel 7/2, § 1, eerste lid,]4 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, waaronder :
- zijn naam, voornamen en geboortedatum. In het geval dat de verbindingspersoon beschikt over een Belgisch identificatienummer bij de sociale zekerheid, volstaat dit nummer;
- de hoedanigheid waarin deze verbindingspersoon optreedt;
- zijn fysieke en elektronische adressen alsook een telefoonnummer waarop hij kan worden gecontacteerd.]3
§ 2. [1 Voor de gedetacheerde zelfstandigen bevat de melding bedoeld in artikel 154 van voornoemde programmawet van 27 december 2006 de volgende gegevens :
1° Identificatiegegevens van de zelfstandige, waaronder zijn nationaal identificatienummer of btw-nummer in het land van oorsprong, indien dit bestaat. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
2° Identificatiegegevens betreffende de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer;
3° De voorziene begin- en einddatum van de detachering in België;
4° De plaats waar in België de arbeidsprestaties worden geleverd;
5° De vermelding of de zelfstandige in het kader van de detachering al dan niet activiteiten verricht in de bouwsector.]1
```

### fire-safety-royal-decree-1994 p-acb932ad25165e09fe3d178f (cited by lk-f9011f22-d116-4de8-b33a-c13dc73441bb)

```text
Tabel 2 - toelaatbare oppervlakte in m2 voor industriegebouwen met slechts één bouwlaag of voor de compartimenten daarvan.
De in tabel 2 met een asterisk aangeduide oppervlakten, mogen met 60 % vermeerderd worden als de compartimenten beschikken over een verbeterde bereikbaarheid overeenkomstig de bepalingen van punt 8.1.2.
3.4 Compartimentwand
3.4.1 De compartimentwanden, zowel horizontale als verticale, hebben een brandweerstand die ten minste gelijk is aan de brandweerstand vermeld in tabel 3 :
(Beeld niet opgenomen om technische redenen, zie B.St. van 15-07-2009, p. 49392)
Tabel 3 - Minimale brandweerstand van de compartimentwanden
Bij de bepaling van de brandweerstand van de compartimentwanden wordt rekening gehouden met de algemene stabiliteit van het gebouw en de invloed van de structurele elementen op de wand. Daarbij houdt men rekening met de uitzettingen en vervormingen van de structurele elementen en de wand ten gevolge van de blootstelling aan de brand.
3.4.2 De openingen in de compartimentwanden die noodzakelijk zijn voor de doorgang van gebruikers en voertuigen zijn afgesloten met zelfsluitende of bij brand zelfsluitende deuren met een brandweerstand EI1 60.
Doorvoeringen doorheen wanden van leidingen voor fluïda of voor elektriciteit en de uitzetvoegen mogen de vereiste weerstand tegen brand van de bouwelementen niet nadelig beïnvloeden.
3.4.3 De aansluiting van de compartimentwand met het dak of gevel is zo ontworpen en uitgevoerd dat in geval van brand het risico van verspreiding van brand en rook naar het aanpalend compartiment beperkt wordt.
Voor het dak kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 1 m boven het dakoppervlak uitsteken;
- ofwel de compartimentwand aansluiten met het dak dat [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 4 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van het dak, met uitzondering van de dakafdichting, is opgebouwd uit materialen [4 A1 en/of A2-s1, d0]4.
Voor de gevel kan men dit op twee mogelijke manieren realiseren :
- ofwel de compartimentwand ten minste 0.5 m uit het gevelvlak steken;
- ofwel de compartimentwand aansluiten met de gevel die [4 ...]4 [4 plaatselijke]4 over een [4 ...]4 afstand van ten minste [4 2 m (horizontale afstand gemeten loodrecht op de compartimentwand)]4 een brandweerstand E 60 of E 120 heeft (afhankelijk van de vereiste brandweerstand van de wand). Dit gedeelte van de gevel is opgebouwd uit [4 A1 en/of A2-s1, d0]4 materialen.
De plaats van de compartimentwanden wordt op de gevels aangeduid.
3.5 Stabiliteit bij brand van buiten- en compartimentswanden
De buiten- en compartimentswanden zijn zo ontworpen en uitgevoerd dat in geval van brand het risico dat de wanden van het geteisterde compartiment naar buiten toe bezwijken beperkt is.
4. INDUSTRIEGEBOUW MET VERSCHILLENDE DELEN
```

### fire-safety-royal-decree-1994 p-35038b3a021f7d4a09a86547 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441bb)

```text
4.1 Een industriegebouw dat opgedeeld is in verschillende delen met het oog op verschillende industriële activiteiten, is zo ontworpen en uitgevoerd dat de verschillende delen afzonderlijke compartimenten vormen.
Deze delen mogen samen een compartiment vormen, op voorwaarde dat :
- de gezamenlijke oppervlakte van het compartiment kleiner is dan of gelijk aan 2 000 m2;
- en de wanden tussen de verschillende delen doorlopen tot het dak en een brandweerstand EI 60 hebben.
4.2 Als de compartimentering tussen voormelde delen van het industriegebouw over verschillende bouwlagen loopt, maken de verticale compartimentwanden deel uit van hetzelfde verticale vlak.
5 ACTIEVE BRANDBEVEILIGING
5.1 Algemeenheden
Het ontwerp, de uitvoering, het gebruik en het nazicht van de actieve brandbeveiligingsinstallaties voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De actieve brandbeveiligingsinstallaties zijn daarbij zo uitgevoerd dat de verschillende componenten onderling compatibel zijn. Zij werken in synergie zodat de werking of het defect van een component, de werking van de andere installaties en componenten niet in het gedrang brengt.
De actieve brandbeveiligingsinstallaties worden op regelmatige tijdstippen nagekeken en onderhouden door een ter zake bevoegd organisme of persoon.
5.2 Branddetectie, waarschuwing, melding
Industriegebouwen zijn uitgerust met een passende automatische branddetectie-installatie van het type [5 totale]5 bewaking. Voor de industriegebouwen van de klasse A met een oppervlakte kleiner dan of gelijk aan 2 000 m2 volstaat een branddetectie-installatie met handbediende brandmelders.
5.2.1 Uitvoering van de branddetectie-installatie
De automatische [6 branddetectie-installatie]6 is ontworpen en uitgevoerd volgens de regels van goed vakmanschap. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
De [6 branddetectie-installatie]6 geeft automatisch een aanduiding van de brandmelding en de plaats ervan.
Deze installatie wordt bij de indienststelling en om de drie jaar gecontroleerd. Die controle wordt uitgevoerd door een controle-instelling geaccrediteerd overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling of volgens een gelijkwaardige [6 erkenningsprocedure]6 van een andere Lidstaat van de Europese Gemeenschap of van Turkije of uit een E.V.A.-land dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte.
5.3 Rook- en warmteafvoerinstallatie
Om de ontwikkeling en de verspreiding van brand en rook in het getroffen compartiment te beperken, is het industriegebouw uitgerust met een rook- en warmteafvoerinstallatie (RWA-installatie).
Dit voorschrift geldt niet voor :
1. een industriegebouw of compartiment dat in klasse A is ingedeeld en waarvan de totale vloeroppervlakte kleiner is dan of gelijk is aan 10 000 m2;
```

### fire-safety-royal-decree-1994 p-611a2d01d1699e8ef3873114 (context by lk-f9011f22-d116-4de8-b33a-c13dc73441bb, lk-f9011f22-d116-4de8-b33a-c13dc73441bc, lk-f9011f22-d116-4de8-b33a-c13dc73441bd)

```text
Art. 3.De test- en klasseringsmethoden bedoeld in de bijlagen bij dit besluit zijn van toepassing zolang zij niet zijn vervangen door technische specificaties geconcretiseerd ter uitvoering [1 van de Verordening (EU) nr. 305/2011, van het Europees parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad]1.
Wanneer, gedurende diezelfde periode, met de nodige dokumenten wordt bewezen dat een produkt voldoet aan de eisen van onderhavig besluit, overeenkomstig met gelijkwaardige test- en klasseringsmethodes in een andere Lid-Staat van de E.E.G., wordt dit produkt geacht te voldoen aan de technische specificaties vastgesteld in dit besluit.
----------
(1)<KB 2016-12-07/20, art. 3, 009; Inwerkingtreding : 01-04-2017>
```

### posting-act-2002 p-1c695a281b5785ca6d174432 (context by lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 1/1.[1 Deze wet is de omzetting van :
1° de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten;
2° de richtlijn 2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake de handhaving van Richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot wijziging van Verordening (EU) nr. 1024/2012 betreffende de administratieve samenwerking via het informatiesysteem interne markt ("de IMI-verordening");]1
[2 3° de richtlijn (EU) 2018/957 van het Europees Parlement en de Raad van 28 juni 2018 tot wijziging van richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten;]2
[3 4° de Richtlijn (EU) 2020/1057 van het Europees Parlement en de Raad van 15 juli 2020 tot vaststelling van specifieke regels met betrekking tot Richtlijn 96/71/EG en Richtlijn 2014/67/EU wat betreft de detachering van bestuurders in de wegvervoersector en tot wijziging van Richtlijn 2006/22/EG wat betreft de handhavingsvoorschriften en Verordening (EU) nr. 1024/2012.]3
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 6, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2020-06-12/05, art. 3, 005; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 5, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-a16b264f5dc946b5dc2e8a82 (context by lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 7/2.[1 § 1. Voorafgaandelijk aan de tewerkstelling van de in België gedetacheerde werknemers, moet de werkgever een verbindingspersoon aanwijzen en, volgens de nadere regels bepaald door de Koning, deze aanwijzing meedelen aan de door de Koning aangewezen ambtenaren.
Deze paragraaf is niet van toepassing op de werkgever die een bestuurder in België tewerkstelt in het kader van activiteiten in de sector van het wegvervoer.
§ 2. Voorafgaand aan de tewerkstelling in België van een bestuurder in het kader van activiteiten in de sector van het wegvervoer, moet de werkgever een vervoersmanager of een andere contactpersoon aanduiden in het land van vestiging van de werkgever, die voor rekening van de werkgever optreedt als tussenpersoon met de door de Koning aangewezen ambtenaren en met wie documenten of berichten kunnen worden uitgewisseld.
De werkgever deelt via de detacheringsverklaring, zoals bedoeld naargelang het geval, in paragraaf 1 of paragraaf 2 van artikel 7/1/2, de contactgegevens mee van deze vervoersmanager of deze andere contactpersoon aan de door de Koning aangewezen ambtenaren.]1
----------
(1)<W 2022-06-19/01, art. 14, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-f249017e6f302403c854b228 (cited by lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 7/3. [1 De werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, is vrijgesteld van het opstellen van een arbeidsreglement zoals bedoeld in artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, en van het naleven van de bepalingen onder titel II, hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 15, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-963fa7e66d09dced1b8bf5f7 (context by lk-f9d8ee39-e608-4512-9bfe-f4fab9f8ee22)

```text
Art. 8.<W 2006-12-27/30, art. 142, 002; Inwerkingtreding : 01-04-2007> De werkgever die de voorafgaande melding, bedoeld bij het artikel 139 van de programmawet (I) van 27 december 2006, heeft verricht, en de werkgever die ervan vrijgesteld is krachtens artikel 138, tweede lid, van dezelfde wet, zijn niet gehouden gedurende een door de Koning vastgestelde periode tot het opstellen van het arbeidsreglement bedoeld bij artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Onder dezelfde voorwaarden zijn zij er niet toe gehouden de bepalingen opgenomen onder Titel II, Hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989 na te leven.
[1 ...]1
[2 Het huidige artikel is niet van toepassing op de werkgever die een bestuurder tewerkstelt in België in het kader van activiteiten in de sector van het wegvervoer.]2
----------
(1)<W 2016-12-11/03, art. 10, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 16, 006; Inwerkingtreding : 11-07-2022>
```

### national-register-act-1983 p-dda0818effcc4db74f98263e (context by lk-f9ecfc32-820f-4c1c-9d68-bd4a3992f22f)

```text
[4 Worden eveneens vermeld in het Rijksregister, vanaf de door de Koning bepaalde datum, de vermeldingen van de akten van de burgerlijke stand betreffende het uur van de geboorte en het uur van het overlijden.]4
Op verzoek van een gemeentebestuur kan andere informatie in het Rijksregister worden opgenomen. Deze mag slechts medegedeeld worden aan de overheid die ze verstrekt heeft.
[5 De informatiegegevens worden bewaard gedurende dertig jaar te rekenen van de dag van het overlijden van de persoon op wie zij betrekking hebben.
Na deze periode worden de informatiegegevens uitsluitend bewaard voor archiveringsdoeleinden van openbaar nut, namelijk voor archiveringsdoeleinden van openbaar belang, voor wetenschappelijk of historisch onderzoek of voor statistische doeleinden met een karakter van algemeen belang. De machtiging om toegang te hebben tot die gegevens wordt verleend door de minister bevoegd voor Binnenlandse Zaken.]5
----------
(1)<W 2013-03-17/14, art. 204, 023; Inwerkingtreding : 01-09-2014 (L 2014-05-12/02, art. 22)>
(2)<W 2014-04-25/23, art. 213, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2013-12-15/34, art. 15, 022; Inwerkingtreding : 01-01-2015>
(4)<W 2015-11-09/19, art. 4, 025; Inwerkingtreding : 10-12-2015>
(5)<W 2018-11-25/05, art. 6, 026; Inwerkingtreding : 23-12-2018>
(6)<W 2018-12-21/09, art. 90, 027; Inwerkingtreding : 01-03-2019>
```

### national-register-act-1983 p-a84f88bcc03e22ab6639b672 (cited by lk-f9ecfc32-820f-4c1c-9d68-bd4a3992f22f)

```text
Art. 4.De overheden die belast zijn met het houden [1 van de in artikel 2, § 1, 1°, 2° en 3°, bedoelde registers]1 delen de in artikel 3, eerste en tweede lid, vermelde informatiegegevens ambtshalve mede aan het Rijksregister.
Zij zijn verantwoordelijk voor de overeenstemming van de medegedeelde informatiegegevens met de akten en documenten die zij in hun bezit hebben.
(De gegevens die het Rijksregister opneemt en bewaart krachtens artikel 3, eerste en tweede lid, gelden tot bewijs van het tegendeel. Deze gegevens kunnen rechtsgeldig gebruikt worden ter vervanging van de informatie vervat in de in artikel 2 bedoelde registers. Iedereen die een verschil vaststelt tussen de gegevens van het Rijksregister en de gegevens vervat in de registers vermeld in artikel 2 dient dit onverwijld te melden.) <W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>
(De Koning bepaalt de nadere modaliteiten inzake de mededeling van de informatiegegevens aan het Rijksregister en van de wijze waarop de bovenvermelde melding dient te gebeuren.) <W 2007-04-25/38, art. 4, 019; Inwerkingtreding : 18-05-2007>
----------
(1)<W 2018-11-25/05, art. 7, 026; Inwerkingtreding : 23-12-2018>
```

### national-register-act-1983 p-bcbe3bad8953a363be502f44 (context by lk-f9ecfc32-820f-4c1c-9d68-bd4a3992f22f)

```text
Art. 4bis.[1 De ambtenaar van de burgerlijke stand van de gemeente waar de akte van burgerlijke stand werd opgesteld registreert in het Rijksregister de informatiegegevens vermeld in artikel 3, eerste lid, en opgenomen in deze akte [2 , alsook de in artikel 3, derde lid, bedoelde vermeldingen]2.
De Koning stelt de procedure en nadere regels vast van deze registratie evenals van de procedure van verificatie van de informatiegegevens door de overheden bedoeld in artikel 4, eerste lid ]1
----------
(1)<Ingevoegd bij W 2013-12-15/34, art. 16, 022; Inwerkingtreding : 01-01-2015>
(2)<W 2015-11-09/19, art. 5, 025; Inwerkingtreding : 10-12-2015>
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### wellbeing-at-work-code-2017 p-e14b90b72250d85a6888a348 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.4-9. Arbeidsmiddelen bestemd voor gebruik op plaatsen waar een explosieve atmosfeer aanwezig kan zijn, die reeds in gebruik zijn, of die v��r 30 juni 2003 voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten vanaf die datum voldoen aan de minimumvoorschriften van bijlage III.4-2, deel A, wanneer de risico's die inherent zijn aan explosieve atmosferen niet gedekt zijn door de voorschriften van een ander koninklijk besluit dat een communautaire richtlijn geheel of gedeeltelijk omzet.
Arbeidsmiddelen bestemd voor gebruik in ruimten waar een explosieve atmosfeer aanwezig kan zijn en die op 30 juni 2003 of later voor de eerste maal ter beschikking van de werknemers worden gesteld, moeten voldoen aan de voorschriften van bijlage III.4-2, deel A en deel B.
TITEL 5. - OPSLAGPLAATSEN VOOR ONTVLAMBARE VLOEISTOFFEN
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-9731886e2fcce40d31195b68 (cited by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-1. Deze titel is van toepassing op de opslagplaatsen van zeer licht ontvlambare, licht ontvlambare, ontvlambare en brandbare vloeistoffen.
Deze titel is niet van toepassing:
1� op transportvoertuigen;
2� op fabricagetoestellen waarin de producten een bewerking moeten ondergaan en de pompen en buffervaten, gekoppeld aan de productie;
3� op hoeveelheden kleiner dan:
a) 50 liter zeer licht ontvlambare en licht ontvlambare vloeistoffen;
b) 500 liter ontvlambare vloeistoffen;
c) 3 000 liter brandbare vloeistoffen;
4� op voedingshouders van voertuigen en motoren met inwendige verbranding;
5� op vloeibaar gemaakte ontvlambare gassen;
6� op verdeeltoestellen, zoals benzine- en dieselpompen voor autobrandstof.
```

### wellbeing-at-work-code-2017 p-116dacb7c4db61b2bed3cfbe (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Art. III.5-2. � 1. Voor de toepassing van deze titel wordt verstaan onder:
1� opslag: het bewaren van vloeistoffen in recipi�nten in een hoeveelheid die het dagverbruik (24 uur) overschrijdt;
2� opslagplaatsen: de ruimten of plaatsen in gebouwen of in open lucht bestemd om de in deze titel bedoelde vloeistoffen in vaste of verplaatsbare recipi�nten op te slaan;
3� zeer licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 0 � C en het kookpunt gelijk aan of lager dan 35 � C;
4� licht ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan 21 � C;
5� ontvlambare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 55 � C, maar minstens 21 � C;
6� brandbare vloeistoffen: vloeibare stoffen en mengsels waarvan het vlampunt lager is dan of gelijk is aan 100 � C en hoger is dan 55 � C;
7� verplaatsbare recipi�nten: alle niet vast opgestelde recipi�nten (bussen, flessen, jerrycans, vaten, laadketel,...) die geen integraal deel uitmaken van het productieproc�d�;
8� deskundige: hetzij een al dan niet tot de onderneming behorende natuurlijke persoon, hetzij, een rechtspersoon, die beschikt over de vereiste kennis en de nodige ervaring omtrent de bouw, de beveiliging, het onderhoud en de controle van reservoirs, tanks, leidingen en toebehoren;
9� gesloten opslagplaats: ruimte die voor meer dan drie vierden van de omtrek gesloten is en voorzien van een dak;
10� open opslagplaats: ruimte in open lucht, die voor maximum drie vierden van de omtrek is gesloten, eventueel voorzien van een dak;
11� veiligheidskast: kast in onbrandbaar materiaal bestemd voor de opslag van vloeistoffen bedoeld in 3� tot 6� ;
12� ondergrondse inkuiping: ondergrondse constructie die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat in metselwerk of beton, waarin reservoirs zijn geplaatst;
13� vergunde reservoirs en vergunde tanks: reservoirs en tanks die op 25 mei 1998 vergund zijn in toepassing van de bepalingen betreffende de politie van de gevaarlijke, ongezonde en hinderlijke inrichtingen, bedoeld in artikel 6, � 1, II, 3� van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
14� tanks: vast opgestelde bovengrondse reservoirs.
� 2. De vlampunten bedoeld in � 1, 3� tot 6�, worden bepaald volgens de normen NBN T52-900, NBN T52-110 en NBN T52-075.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-fc0e8306-6b5a-489c-b8ba-42a417f410fa)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

