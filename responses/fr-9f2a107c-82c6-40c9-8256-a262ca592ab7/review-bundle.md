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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 9069609c705faf58035d45d029b7eb8615e238c2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 9069609c705faf58035d45d029b7eb8615e238c2"
 }
]
```

## lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004

- inputSha256: `62295618a074908dd5b087db75f34447385c2a3c2cf9ff0668c8004bc4777cc1`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-0d947975155735b1b0def7a2 (context), fire-safety-royal-decree-1994/p-4f002fb0ff14e78f12f87843 (cited), fire-safety-royal-decree-1994/p-8b7525834def6a781f70a824 (context), fire-safety-royal-decree-1994/p-a1371e72711b3bb31589b2f5 (context), fire-safety-royal-decree-1994/p-6db266901b33ad7e4380dbc3 (cited), fire-safety-royal-decree-1994/p-89afcca1f93051bc633dba18 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004","kind":"exception","title":"Facade window and door profiles and glazing","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-4f002fb0ff14e78f12f87843","quote":"(5) de raam- en deurprofielen en de beglazing van de gevel zijn niet onderworpen aan de eisen."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-6db266901b33ad7e4380dbc3","quote":"zijn van toepassing op de gebouwen bedoeld in de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."}],"actor":{"text":"Building facade designer applying Table V","evidenceIds":["e1"]},"action":{"text":"Under Annex 5/1 Table V footnote (5), window and door profiles and facade glazing are exempt from the requirements of that table; the exemption does not waive other applicable fire-safety obligations.","evidenceIds":["e1"]},"conditions":[{"text":"The applicable building or extension falls within the Royal Decree's Annex 5/1 scope, including the relevant Annex 2/1, 3/1 or 4/1 and Article 1 scope. Establish the applicable permit regime.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images require authentic publication. Not a design certificate.","Candidate revision; verify exact applicable annex, permit-date rules including Article 2, any derogation and source version before project use. Independent reviews of the revised digest remain required."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-0d947975155735b1b0def7a2 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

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

### fire-safety-royal-decree-1994 p-4f002fb0ff14e78f12f87843 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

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

### fire-safety-royal-decree-1994 p-8b7525834def6a781f70a824 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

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

### fire-safety-royal-decree-1994 p-a1371e72711b3bb31589b2f5 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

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

### fire-safety-royal-decree-1994 p-6db266901b33ad7e4380dbc3 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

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

### fire-safety-royal-decree-1994 p-89afcca1f93051bc633dba18 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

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

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend v��r 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend v��r 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-17b9a2c6-4d85-4be0-a36d-75c30fd80004)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

