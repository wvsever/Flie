# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 209a072319a487b16472bfba49b78b6533bac7e7"
 }
]
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001

- inputSha256: `37a4727f174a9525ae1c301213954f1dac892cc1fe26835154fc63e7c9184c0b`
- dependencyDigests: `{}`
- passages: p-69606f0b265720f085b50f59 (context), p-e9ccac870a2f02cfa3aa0b3b (cited), p-0d947975155735b1b0def7a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80001","kind":"exception","title":"Reaction-to-fire small surface exception","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e9ccac870a2f02cfa3aa0b3b","quote":"Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer."}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Up to 10% of the visible area of each vertical wall, ceiling or floor is exempt from the applicable requirements of Tables I to IV for that surface.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002

- inputSha256: `f50b84d2b0e22f0a038cc0a6589f3d0e60810fb94cb6604f6ada20aaac83659b`
- dependencyDigests: `{}`
- passages: p-69606f0b265720f085b50f59 (context), p-e9ccac870a2f02cfa3aa0b3b (cited), p-0d947975155735b1b0def7a2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80002","kind":"obligation","title":"Exposed surfaces above suspended ceilings in escape routes","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-e9ccac870a2f02cfa3aa0b3b","quote":"In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde."}],"actor":{"text":"Building finish designer","evidenceIds":["e1"]},"action":{"text":"Use class B-s1,d0 for exposed surfaces above suspended ceilings in evacuation routes, except where E30 vertical partitions divide the space into volumes with horizontal projection fitting within a square of maximum 10 m side.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003

- inputSha256: `4b3cf799ea508e3fdfaee80ac8ce431e5055d5e09b33ca81c339ab132b819318`
- dependencyDigests: `{}`
- passages: p-e9ccac870a2f02cfa3aa0b3b (context), p-0d947975155735b1b0def7a2 (cited), p-4f002fb0ff14e78f12f87843 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80003","kind":"reference","title":"Facade product reaction-to-fire requirements","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-0d947975155735b1b0def7a2","quote":"6.1.1 De vereisten inzake brandreactie die van toepassing zijn op de producten die worden gebruikt voor de bekleding van gevels worden vermeld in tabel V."}],"actor":{"text":"Building facade designer","evidenceIds":["e1"]},"action":{"text":"Consult Table V for applicable reaction-to-fire requirements for facade cladding products.","evidenceIds":["e1"]},"limitations":["Annex 5/1 point 6.2 sets point 6.1 aside for a facade tested to one of the listed large-scale test standards, point 6.3 covers buildings with parts of different heights, and point 6.4 gives other requirements for buildings whose application was filed before 1 July 2022; Table V footnotes (5) and (6) exempt profiles, glazing and small elements.","Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004

- inputSha256: `d047a04cefbb34e1687532c12cd9eb8829e0eaa9ecbb5ac465df58ebb058e785`
- dependencyDigests: `{}`
- passages: p-0d947975155735b1b0def7a2 (context), p-4f002fb0ff14e78f12f87843 (cited), p-8b7525834def6a781f70a824 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004","kind":"exception","title":"Facade window and door profiles and glazing","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen."}],"actor":{"text":"Building facade designer applying Table V","evidenceIds":["e1"]},"action":{"text":"Window and door profiles and facade glazing are not subject to the requirements referenced in Table V footnote 5.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-69606f0b265720f085b50f59 (context by lk-17b9a2c6, lk-17b9a2c6)

```text
4. Evacuatiewegen en trappenhuizen
4.1. De vereisten inzake de reactie bij brand die van toepassing zijn op de bouwproducten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, worden vermeld in tabel III.
TABEL III : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN
H.G./B.E. M.G./B.M. L.G./B.B.
type/type 1 2 en/et 3 2 3 2 3
Hor. Vert. Hor. Vert. Hor. Vert.
Verticale wanden
Parois verticales A2-s1, d1 B-s1, d2 B-s1, d2 C-s2, d2 B-s2, d2 C-s2, d2 B-s1, d2 D-s3, d2 C-s3, d2
Plafonds en verlaagde plafonds
Plafonds et faux plafonds A2-s1, d0 B-s1, d0 B-s1, d0 C-s2, d0 B-s2, d0 C-s2, d0 B-s1, d0 D-s3, d0 C-s3, d0
Vloeren/Sols A2Fl-s1 BFl-s1 BFl-s1 CFl-s1 BFl-s1 CFl-s1 BFl-s1 DFl-s2 CFl-s2
H.G. hoge gebouwen
M.G. middelhoge gebouwen
L.G. lage gebouwen
Hor. horizontale evacuatiewegen met uitzondering van die op het gelijkvloers
Vert. de traphuizen (met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. b�timents �lev�s B.M. b�timents moyens B.B. b�timents bas
Hor. les chemins d'�vacuation qui ne sont pas au niveau d'�vacuation
Vert. cages d'escalier, (y compris les sas, les paliers et les escaliers) et le chemin d'�vacuation au niveau d'�vacuation, � partir des cages d'escalier jusqu'� l'ext�rieurdu b�timent.
4.2. Tabel IV vermeldt de vereisten inzake reactie bij brand die van toepassing zijn op de producten die gebruikt worden voor de bekleding van verticale wanden, plafonds en vloeren van de evacuatiewegen en trappenhuizen, wanneer het gebouw uitgerust is met een automatische branddetectie van het type totale bewaking die automatisch een aanduiding van de brandmelding en de plaats ervan geeft en waarvan de detectoren aangepast zijn aan de aanwezige risico's.
TABEL IV : EISEN VAN REACTIE BIJ BRAND IN EVACUATIEWEGEN EN TRAPPENHUIZEN, MET BRANDDETECTIE
```

### fire-safety-royal-decree-1994 p-e9ccac870a2f02cfa3aa0b3b (cited by lk-17b9a2c6, lk-17b9a2c6, lk-17b9a2c6)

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
Vert. verticale vluchtwegen (d.w.z. : de trapzalen met inbegrip van de sassen, de overlopen en de trappen zelf) en het horizontale deel van de evacuatieweg op het gelijkvloers vanaf de trapzalen tot buiten het gebouw B.E. b�timents �lev�s B.M. b�timents moyens B.B. b�timents bas
Hor. Les chemins d`�vacuation qui ne sont pas situ�s au niveau d`�vacuation
Vert. les cages d`escalier, (c � d : les sas, les paliers et les escaliers) et le chemin d`�vacuation au niveau d`�vacuation, � partir des cages d`escalier jusqu`� l`ext�rieur du b�timent.
4.3 In de evacuatiewegen vertonen de blootgestelde oppervlakken boven de verlaagde plafonds klasse B-s1, d0. Deze vereiste is echter niet van toepassing wanneer deze ruimtes tussen het plafond en het verlaagd plafond onderbroken zijn door verticale scheidingen E30 zodanig dat ze volumes vormen waarvan de horizontale projectie kan ingeschreven worden in een vierkant van maximum 10 m zijde.
5. Vereisten met betrekking tot kleine oppervlakken
Een maximum van 10 % van de zichtbare oppervlakte van elke verticale wand, elk plafond of elke vloer is niet onderworpen aan de vereisten van tabellen I, II, III en IV voor deze verticale wand, plafond en vloer.
6. [2 GEVELS
6.1 Gevels van het gebouw
```

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (cited by lk-17b9a2c6, lk-17b9a2c6, lk-17b9a2c6, lk-17b9a2c6)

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

### fire-safety-royal-decree-1994 p-4f002fb0ff14e78f12f87843 (cited by lk-17b9a2c6, lk-17b9a2c6)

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
Voor de middelhoge gebouwen kunnen de wezenlijke onderdelen van de gevel klasse E vertonen indien de gevel voldoet aan ��n van de volgende type-oplossingen.
6.1.2.1 Typeoplossing voor gevel met doorlopende luchtspouw
De isolatie mag niet van het type EPS (ge�xpandeerd polystyreen) of XPS (ge�xtrudeerd polystyreen) zijn.
Ter hoogte van de vloer tussen de 1ste verdieping en de 2de verdieping moet er een brandwerend scherm worden geplaatst. Indien de verticale afstand tussen dit brandwerend scherm en het maaiveld groter is dan 8 m, moeten er om de 8 m ��n of meerdere brandwerende schermen worden toegevoegd. (plaat 5.1)
Na het vorige brandwerende scherm, moet een brandwerend scherm worden geplaatst:
- hetzij om de 2 bouwlagen;
- hetzij rondom elke opening.
```

### fire-safety-royal-decree-1994 p-8b7525834def6a781f70a824 (context by lk-17b9a2c6)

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

