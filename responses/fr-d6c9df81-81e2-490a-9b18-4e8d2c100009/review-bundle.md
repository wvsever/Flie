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
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.2,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a

- inputSha256: `288f68722829b1f49124cf3815e0d3184c9bfd893728697766563f9ee82f9d57`
- dependencyDigests: `{}`
- passages: p-319a66ef291578190b0e6c61 (context), p-fa76fb3c5407806ed6242a6d (cited), p-27d6753db17f3229c5b9ca96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000a","kind":"obligation","title":"Industrial building evacuation exits","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De uitgangen zijn gelegen in tegenovergestelde zones."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"- voor de lokalen, compartimenten of bouwlagen waar tijdens de normale bedrijfsactiviteiten sporadisch een beperkt aantal personen aanwezig zijn voor onderhoud en controle van de installaties;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"- wanneer voor lokalen, compartimenten of bouwlagen met minder dan 50 gebruikers, de af te leggen weg om een veilige plaats te bereiken kleiner is dan deze die gemeenschappelijk mag zijn zoals bepaald in punt 7.2."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"Als de ruimte van het lokaal, compartiment of bouwlaag voorzien is op een mogelijke aanwezigheid van meer dan 500 personen, dan zijn er meer dan twee uitgangen noodzakelijk. Het aantal uitgangen wordt bepaald zoals aangegeven in Tabel 5."}],"actor":{"text":"Industrial building users and evacuation design","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Normally provide at least two exits to a safe place in opposite zones. A single exit suffices only under stated limited-occupancy or travel-distance conditions; above 500 persons more than two are required as specified in Table 5.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"Sporadic limited presence for maintenance and checks, or fewer than 50 users with the specified travel-distance condition.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Normally at least two exits; above 500 possible occupants, more than two as specified in Table 5.","evidenceIds":["e1","e5"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b

- inputSha256: `b120ac20178894bc8a72676dbc3d9390d6bb14b63bad489f8a44be65ee20dcaa`
- dependencyDigests: `{}`
- passages: p-319a66ef291578190b0e6c61 (context), p-fa76fb3c5407806ed6242a6d (cited), p-27d6753db17f3229c5b9ca96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000b","kind":"obligation","title":"Industrial building evacuation routes kept clear","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"De wegen naar die uitgangen worden vrij gehouden. Ze zijn zodanig ingeplant dat de aanwezige personen ongehinderd een veilige plaats kunnen bereiken."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-fa76fb3c5407806ed6242a6d","quote":"Elke uitgang of ontruimingsweg kan in geval van brand onmiddellijk gebruikt worden om het gebouw te verlaten of een veilige plaats te bereiken."}],"actor":{"text":"Industrial building exit and evacuation routes","evidenceIds":["e1","e2"]},"action":{"text":"Keep routes clear and usable immediately in a fire to enable unhindered access to a safe place.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c

- inputSha256: `0d20913f008f5b5218eab57a9128d7e4034dfe577ba42c1108016f3a198a0f78`
- dependencyDigests: `{}`
- passages: p-fa76fb3c5407806ed6242a6d (context), p-27d6753db17f3229c5b9ca96 (cited), p-d49c680e04eff7146a085b71 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000c","kind":"obligation","title":"Industrial building safety signage and lighting","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De uitgangen, ontruimingswegen en brandbeveiligingsmiddelen worden aangeduid met goed waarneembare en herkenbare signalisatie die voldoet aan de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk. Ze worden uitgerust met een veiligheidsverlichting."}],"actor":{"text":"Industrial building exits, evacuation routes and fire protection equipment","evidenceIds":["e1"]},"action":{"text":"Provide recognisable visible signage conforming to workplace safety and health signage requirements and safety lighting.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d

- inputSha256: `fd451a27e223128a958d9fd82ccfdb7fdb752cc17c7eda221a0bcf7c9f5771bb`
- dependencyDigests: `{}`
- passages: p-fa76fb3c5407806ed6242a6d (context), p-27d6753db17f3229c5b9ca96 (cited), p-d49c680e04eff7146a085b71 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000d","kind":"threshold","title":"Industrial building alarm installation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Alle gebruikers worden tijdig op de hoogte gebracht dat er brand is en dat er mogelijkerwijs tot ontruiming van het gebouw overgegaan moet worden."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"De industriegebouwen met een oppervlakte groter dan of gelijk aan 500 m2 dienen daartoe uitgerust te zijn met een gepaste alarminstallatie."}],"actor":{"text":"Industrial buildings with area of at least 500 square metres","evidenceIds":["e1","e2"]},"action":{"text":"Provide a suitable alarm installation for timely warning of users.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Industrial building area at least 500 m2.","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000e

- inputSha256: `f09a642c08fd82f8a685710e333322aab3bd17db8d5df2690892658c0b3a279a`
- dependencyDigests: `{}`
- passages: p-0d598006d532b120476fadf5 (context), p-5058ee12799d18401111187b (cited), p-7d971c4afcfeeff80f5b67e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000e","kind":"threshold","title":"Parking floor protection type threshold","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"In de parkings met een totale oppervlakte groter dan 250 m2"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"(*) Voor de parkings zonder autolift, wordt deze grens verhoogd tot 625 m2 op voorwaarde dat geen enkel punt van de parking zich verder dan 45 m van de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1) bevindt."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"van deze beveiligingstypes worden toegepast op iedere parkeerbouwlaag, zoals aangegeven in onderstaande tabel:"}],"actor":{"text":"Parking buildings covered by section 3.3.1","evidenceIds":["e1","e2","e3"]},"action":{"text":"Apply a listed protection type on each parking floor when total area exceeds 250 m2, subject to the 625 m2 threshold for qualifying parking without car lifts.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Threshold 625 m2 if no car lift and every point is within 45 m of the designated fire brigade entrance.","evidenceIds":["e2"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000f

- inputSha256: `2901eb32c5d9d1541d330f244c1323fc17ff16fa89416900e7cae0721e18cf14`
- dependencyDigests: `{}`
- passages: p-0d598006d532b120476fadf5 (context), p-5058ee12799d18401111187b (cited), p-7d971c4afcfeeff80f5b67e5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc000f","kind":"obligation","title":"Parking automatic fire detection and alarm","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"De parkeerbouwlagen zijn uitgerust met een automatische branddetectie- en alarminstallatie die de hele parking bewaakt (met inbegrip van de in het compartiment aanwezige lokalen)."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"a) de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"b) de parkings van uitsluitend type \"Ventilatieopening\" of \"Open\", op voorwaarde:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"- dat er geen deelcompartimenten zijn;"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"- dat, behalve bij brand zelfsluitende deuren, er geen andere uitrusting aanwezig is waarvoor de bediening door de branddetectie vereist is;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"- en dat ze geen autolift heeft."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-5058ee12799d18401111187b","quote":"van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;"}],"actor":{"text":"Parking floors subject to section 3.3.2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Provide automatic fire detection and alarm monitoring the entire parking area including rooms in the compartment, except the specified small parking or qualifying ventilation-only/open parking.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"At or below section 3.3.1 threshold.","evidenceIds":["e2","e7"]},{"text":"Only ventilation opening/open type, no subcompartments, no other equipment requiring detection actuation except fire self-closing doors, and no car lift.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0010

- inputSha256: `2303a39c4ce8ecd5fed819a5bea8b118e4b727f919c83cfeb80da6c3e094708f`
- dependencyDigests: `{}`
- passages: p-e8d893a58b89e6a4f1454dbf (context), p-89445d89c39bc4ad17761097 (cited), p-1f82148e90e52876bb7df46f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0010","kind":"obligation","title":"Parking sprinkler design standard consistency","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-89445d89c39bc4ad17761097","quote":"De sprinklerinstallatie is ontworpen en uitgevoerd volgens de norm NBN EN 12845, de norm NFPA 13 of iedere andere regel van goed vakmanschap met een gelijkaardig veiligheidsniveau. Die normen en regels van goed vakmanschap moeten integraal toegepast worden, zonder hun specificaties onderling te mengen."}],"actor":{"text":"Parking sprinkler installation design and execution","evidenceIds":["e1"]},"action":{"text":"Use NBN EN 12845, NFPA 13 or another good-practice rule with comparable safety, applying the chosen standard or rule in full without mixing specifications.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced tables, standards and fire authority interpretation. Missing table images must be consulted in the authentic publication. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0015

- inputSha256: `e43153c70c34211ccbf0abea9e0e7830a0a62f6b4df1cfdce0428ad8be563e11`
- dependencyDigests: `{}`
- passages: p-fa76fb3c5407806ed6242a6d (context), p-27d6753db17f3229c5b9ca96 (cited), p-d49c680e04eff7146a085b71 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0015","kind":"obligation","title":"Fire brigade staging positions for industrial buildings","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"In de nabijheid van het industriegebouw zijn"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer."}],"actor":{"text":"Industrial building access design","evidenceIds":["e1","e2"]},"action":{"text":"Provide one or more safe and suitable staging positions in the vicinity of the industrial building, easily accessible to fire brigade vehicles at all times.","evidenceIds":["e1","e2"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced standards and fire authority interpretation. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0016

- inputSha256: `d2945e487b34bd20e752e954d68afbb7231f251e0813b0f3c012f631f3ad7f36`
- dependencyDigests: `{}`
- passages: p-fa76fb3c5407806ed6242a6d (context), p-27d6753db17f3229c5b9ca96 (cited), p-d49c680e04eff7146a085b71 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0016","kind":"obligation","title":"Industrial floor number signage","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Het volgnummer van elke bouwlaag is duidelijk aangebracht op de overlopen en in ontruimingswegen ter hoogte van trappen en liften."}],"actor":{"text":"Industrial building landings and evacuation routes at stairs and lifts","evidenceIds":["e1"]},"action":{"text":"Clearly display the floor number on landings and in evacuation routes at stairs and lifts.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced standards and fire authority interpretation. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0017

- inputSha256: `7d59e0126d715da90bb97d6c89e51bd0495883356486758ad9e4eb4af593e840`
- dependencyDigests: `{}`
- passages: p-fa76fb3c5407806ed6242a6d (context), p-27d6753db17f3229c5b9ca96 (cited), p-d49c680e04eff7146a085b71 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7ab3df9-84d2-48a5-b79d-0a1934cc0017","kind":"obligation","title":"Evacuation door swing and clear-width calculation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-27d6753db17f3229c5b9ca96","quote":"Enkel deuren die in de vluchtzin opendraaien komen in aanmerking voor de bepaling van de nuttige breedte."}],"actor":{"text":"Industrial building evacuation door design","evidenceIds":["e1"]},"action":{"text":"Only count doors opening in the evacuation direction when determining useful width.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidated Royal Decree. Confirm applicable annex, classification, permit date, exclusions, referenced standards and fire authority interpretation. Not a design certificate.","Research only; no effective period established. Empty claim arrays do not establish absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-319a66ef291578190b0e6c61 (context by lk-b7ab3df9, lk-b7ab3df9)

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

### fire-safety-royal-decree-1994 p-fa76fb3c5407806ed6242a6d (cited by lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9)

```text
7.1.1 Algemene regel
De gebruikers beschikken over ten minste twee uitgangen die toegang geven tot een veilige plaats. Het eerste gedeelte van de af te leggen weg naar deze uitgangen mag gemeenschappelijk zijn.
De uitgangen zijn gelegen in tegenovergestelde zones.
7.1.2 Slechts ��n uitgang
E�n uitgang is slechts noodzakelijk :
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

### fire-safety-royal-decree-1994 p-27d6753db17f3229c5b9ca96 (cited by lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9)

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
In de nabijheid van het industriegebouw zijn ��n of meerdere veilige en doelmatige opstelplaatsen ingericht die te allen tijde gemakkelijk bereikbaar zijn voor de voertuigen van de brandweer.
Het aantal en de ligging van de opstelplaatsen zijn, in akkoord met de bevoegde brandweer, zo bepaald dat :
1� de afstand van de brandweertoegang van het gebouw tot een opstelplaats beperkt is;
2� ten minste de helft van de buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 2 500 m2 bereikbaar is;
3� alle buitenwanden van gebouwen met een [11 grondoppervlakte]11 groter dan of gelijk aan 5 000 m2 bereikbaar zijn en de toegangswegen daartoe niet doodlopend zijn;
4� het opgestelde voertuig geen schade kan oplopen door de brand.
8.1.2 Verbeterde bereikbaarheid
De toelaatbare oppervlakte van de compartimenten van de industriegebouwen kan voor bepaalde klassen (zie tabel 2) verhoogd worden indien deze compartimenten vlot bereikbaar zijn voor de brandbestrijding.
```

### fire-safety-royal-decree-1994 p-d49c680e04eff7146a085b71 (context by lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9, lk-b7ab3df9)

```text
De volgende voorwaarden worden nageleefd :
1� het terrein waarop het gebouw gelegen is, is bereikbaar langs twee onafhankelijke ingangen; deze ingangen zijn op het perceel met elkaar verbonden door een toegangsweg voor de brandweer;
2� minstens de helft van de wanden van het compartiment zijn buitenwanden die bereikbaar zijn voor de brandweer.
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

### fire-safety-royal-decree-1994 p-0d598006d532b120476fadf5 (context by lk-b7ab3df9, lk-b7ab3df9)

```text
- als zij slechts dienen voor de werking van de voornoemde voorwerpen die in de sas ge�nstalleerd zijn,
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
Er worden verschillende beveiligingstypes ge�dentificeerd op basis van het toegepaste brandbeveiligingsconcept:
- RWA & Sprinkler
```

### fire-safety-royal-decree-1994 p-5058ee12799d18401111187b (cited by lk-b7ab3df9, lk-b7ab3df9)

```text
- RWA
- Sprinkler
- Ventilatieopening
- Open
In de parkings met een totale oppervlakte groter dan 250 m2 (*), moet ��n van deze beveiligingstypes worden toegepast op iedere parkeerbouwlaag, zoals aangegeven in onderstaande tabel:
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52259)
(*) Voor de parkings zonder autolift, wordt deze grens verhoogd tot 625 m2 op voorwaarde dat geen enkel punt van de parking zich verder dan 45 m van de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1) bevindt.
RWA# = RWA type #
Sprinkler# = Sprinkler type #
Alle ondergrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Alle bovengrondse parkeerbouwlagen, met uitzondering van de open bouwlagen, moeten van hetzelfde beveiligingstype zijn. Het beveiligingstype van de bovengrondse bouwlagen mag wel verschillen van dat van de ondergrondse bouwlagen.
3.3.2 Branddetectie- en alarminstallatie
De parkeerbouwlagen zijn uitgerust met een automatische branddetectie- en alarminstallatie die de hele parking bewaakt (met inbegrip van de in het compartiment aanwezige lokalen).
Deze vereiste is niet van toepassing op:
a) de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1 waarboven ��n van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;
b) de parkings van uitsluitend type "Ventilatieopening" of "Open", op voorwaarde:
- dat er geen deelcompartimenten zijn;
- dat, behalve bij brand zelfsluitende deuren, er geen andere uitrusting aanwezig is waarvoor de bediening door de branddetectie vereist is;
- en dat ze geen autolift heeft.
3.3.2.1 Uitvoering van de branddetectie-installatie
De automatische branddetectie-installatie is ontworpen en uitgevoerd volgens de norm NBN S 21-100-1. De keuze van de detectoren is aangepast aan de aanwezige risico's en in functie van een snelle ontdekking van de brand.
```

### fire-safety-royal-decree-1994 p-7d971c4afcfeeff80f5b67e5 (context by lk-b7ab3df9, lk-b7ab3df9)

```text
Voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie, kan deze installatie de functie van automatische branddetectie verzekeren in de zones die zij beschermt, op voorwaarde:
- dat de sprinklers een nominale werkingstemperatuur hebben van ten hoogste 68� C en deze van het type quick response zijn;
- dat het leidingnet van de sprinklerinstallatie is uitgerust met waterstroomdetectors en/of drukschakelaars die het leidingnet opdelen in detectiezones;
- dat deze detectiezones voldoen aan de overeenkomstige voorschriften van de norm NBN S 21-100-1;
- dat voor de parkeerbouwlagen van het type "RWA & Sprinkler", elke detectiezone ten hoogste ��n RWA-zone omvat;
- dat elke onderverdeling van het leidingnet is voorzien van een testklep;
- en dat deze installatie in de omgeving van bij brand zelfsluitende deuren aangevuld wordt met rookdetectoren.
De branddetectie-installatie geeft automatisch een aanduiding van de brandmelding en de plaats ervan.
3.3.2.2 Werking van de alarminstallatie
Alle gebruikers van het gebouw worden tijdig op de hoogte gebracht dat er brand is in de parking en dat er tot ontruiming van het gebouw overgegaan moet worden.
Wanneer de parking onder toezicht staat van ��n of meer bevoegde personen, dan wordt een voorafgaande waarschuwing gestuurd naar die personen die de passende maatregelen nemen en de brandweer verwittigen.
3.3.3 RWA-installatie
Voor de parkeerbouwlagen uitgerust met een rook- en warmteafvoerinstallatie (RWA-installatie), moet deze installatie de parkeerplaatsen van de voertuigen, de circulatiewegen en de hellingen beveiligen. Het is niet vereist om in een installatie te voorzien voor de in het compartiment aanwezige lokalen en de parkeerboxen.
3.3.3.1 Uitvoering van de RWA-installatie
De RWA-installatie is ontworpen en uitgevoerd:
- ofwel volgens de norm NBN S 21-208-2 voor een RWA-installatie type 1 of 2;
- ofwel volgens de bepalingen van het punt 3.3.3.3 voor een RWA-installatie type 3;
De rookafvoer van het getroffen deelcompartiment mag niet gebeuren via een ander deelcompartiment, met uitzondering voor de rookafvoer van de hellingen zonder parkeerzones voor voertuigen. De luchttoevoer naar het getroffen deelcompartiment kan daarentegen gebeuren via een ander deelcompartiment.
3.3.3.1.1 Afwijkingsbepaling - Autonome stroombron.
In afwijking van de norm NBN S 21-208-2 en van het punt 6.5.3 van de bijlagen 2/1, 3/1 en 4/1, moet de RWA-installatie niet gevoed worden met een autonome stroombron voor de parkings die een totale oppervlakte kleiner dan of gelijk aan 2500 m2 hebben.
```

### fire-safety-royal-decree-1994 p-e8d893a58b89e6a4f1454dbf (context by lk-b7ab3df9)

```text
waarbij
D de kortste horizontale afstand is af te leggen binnen het deelcompartiment tussen de verst gelegen punten van dit deelcompartiment;
d de kortste horizontale afstand is af te leggen binnen het deelcompartiment tussen het midden van de luchtuitlaatmond en de meest nabijgelegen rand van de luchtinlaatmond;
Elk deelcompartiment vormt een RWA-zone.
3.3.3.3.1 Uitvoering van de RWA-installatie type 3
Het rookafvoersysteem verzekert een afvoerdebiet van minstens 120.000 m3/h.
Het rookafvoersysteem kan ook gebruikt worden voor het beheersen van de reglementair bepaalde maximale concentratie aan schadelijke gassen, zoals vereist bij permanente ventilatie (zonder brand). In geval van brand moet de aansturing van het rookafvoersysteem voorrang hebben op de sturing van de permanente ventilatie.
De rookafzuigtoestellen moeten voldoen aan de norm NBN EN 12101-3. Hun toebehoren (rookkleppen, rookregisters, ...) die hen beschermen ten opzichte van de buitenomgeving moeten voldoen aan de norm NBN EN 12101-2. De afzuigtoestellen en hun toebehoren moeten eveneens voldoen aan de prestatie-eisen volgens de vereiste klassering gedefinieerd in de tabel hieronder:
Prestatie-eisen Vereiste klassen Referentienormen
Weerstand tegen hitte van de ventilator F 300 NBN EN 12101-3
(proef: Bijlage C)
Werking onder sneeuwlast van het toebehoren van de ventilator, geplaatst op het eind van een netwerk en in buitenomgeving, behalve bij verwarmde gebouwen waarbij het toebehoren niet thermisch ge�soleerd is SL 125 NBN EN 12101-3
(proef: Bijlage E)
Werking van het toebehoren van de ventilator dat kan worden blootgesteld aan lage omgevingstemperatuur en dat niet werkt door het drukverschil geproduceerd door de ventilator T (-15) NBN EN 12101-2
(proef: Bijlage E)
Betrouwbaarheid van het toebehoren van de ventilator dat niet werkt door het drukverschil geproduceerd door de ventilator Re 1000 (*) NBN EN 12101-2
(proef: Bijlage C)
(*) Als het afvoersysteem twee functies heeft, moeten 10 000 cycli worden uitgevoerd in de normale positie voor comfortventilatie, vooraleer over te gaan tot de test om de betrouwbaarheidsklasse ervan te bepalen.
De afzuigkanalen, hun toebehoren en hun ophangingen moeten zijn uitgevoerd in staal.
3.3.3.4 Bediening van de RWA-installatie
```

### fire-safety-royal-decree-1994 p-89445d89c39bc4ad17761097 (cited by lk-b7ab3df9)

```text
De RWA-installatie wordt bediend door de automatische branddetectie-installatie voorzien in punt 3.3.2.
De RWA-installatie moet ook manueel kunnen worden bediend.
3.3.3.4.1 Afwijkingsbepaling - Norm NBN S 21-208-2
In afwijking van de norm NBN S 21-208-2, voor de parkeerbouwlagen met beveiligingstype "RWA & Sprinkler":
- kan de automatische sturing worden verzekerd door een branddetectie-installatie waarvan de functie van automatische branddetectie gebeurt via de sprinklerinstallatie in de zones die zij beschermt, zoals voorzien in punt 3.3.2.1;
- dient de rookafvoer ten vroegste 3 minuten na de ontvangst van het signaal van het waterstromingsalarm van de sprinklerinstallatie in regime zijn.
3.3.4 Sprinklerinstallatie
Voor de parkeerbouwlagen uitgerust met een sprinklerinstallatie, moet deze installatie de parkeerplaatsen van de voertuigen, de circulatiewegen en de hellingen en de lokalen in het compartiment beveiligen, behalve deze die door brandwerende wanden en deuren van de rest van het parkeercompartiment zijn gescheiden.
3.3.4.1 Uitvoering van de sprinklerinstallatie
De sprinklerinstallatie is ontworpen en uitgevoerd volgens de norm NBN EN 12845, de norm NFPA 13 of iedere andere regel van goed vakmanschap met een gelijkaardig veiligheidsniveau. Die normen en regels van goed vakmanschap moeten integraal toegepast worden, zonder hun specificaties onderling te mengen.
3.3.4.1.1 Afwijkingsbepaling - Autonome stroombron.
In afwijking van het punt 6.5.3 van de bijlagen 2/1, 3/1 en 4/1, moeten eventuele elektrische pompen van de sprinklerinstallatie niet gevoed worden met een autonome stroombron voor de parkings met het beveiligingstype "Sprinkler" die een totale oppervlakte kleiner dan of gelijk aan 2500 m2 hebben.
3.3.4.2 Sprinklerinstallatie type 2
Voor een deelcompartiment met het beveiligingstype "Sprinkler":
a) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en bovengronds;
b) met een oppervlakte kleiner dan of gelijk aan 1250 m2 en een diepte kleiner dan of gelijk aan 7 m;
en op voorwaarde dat de totale oppervlakte van de parking kleiner dan of gelijk is aan 10 000 m2;
worden de volgende afwijkingen op de norm NBN EN 12845 of NFPA 13 toegekend:
- voor de norm NBN EN 12845, is de risicoklasse OH1;
- voor de norm NFPA 13, is de risicoklasse LH met een ontwerpdichtheid van minstens 4 mm/min;
```

### fire-safety-royal-decree-1994 p-1f82148e90e52876bb7df46f (context by lk-b7ab3df9)

```text
- de watervoorraad moet een voldoende capaciteit hebben om gedurende 30 minuten de voorwaarden van druk/debiet vereist voor het systeem te verzekeren.
3.3.5 Deelcompartimentering
Het principe geldt van de automatische onderverdeling bij brand van de parkeerbouwlagen in verschillende deelcompartimenten om de branduitbreiding te vertragen en de geteisterde oppervlakte te beperken.
De oppervlakte van een deelcompartiment is beperkt in functie van de diepte ervan, teneinde rekening te houden met de moeilijke interventie van de brandweer in de diepste bouwlagen.
Deze vereiste is niet van toepassing:
a) op de parkings met een totale oppervlakte kleiner dan of gelijk aan de grens vermeld in punt 3.3.1 waarboven ��n van de beveiligingstypes dient toegepast te worden op elke parkeerbouwlaag;
b) op de parkings met een totale oppervlakte kleiner dan of gelijk aan 2500 m2 die zich in de hoogte over maximum twee bouwlagen uitstrekken;
c) op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open".
Een parkeerbouwlaag kan een enkel deelcompartiment vormen op voorwaarde dat de voorschriften hieronder worden nageleefd.
3.3.5.1 Afmeting van de deelcompartimenten
Het parkeercompartiment is derwijze in verschillende deelcompartimenten onderverdeeld dat:
- de oppervlakte van elk deelcompartiment kleiner is dan of gelijk aan de grens vermeld in punt 3.3.1 in functie van de diepte van het parkeerbouwlaag en het toegepaste beveiligingstype;
- elk deelcompartiment zich over slechts een parkeerbouwlaag uitstrekt;
- het oppervlak van de vloer van elk deelcompartiment continu is; het oppervlak kan horizontaal zijn of in helling, maar er mag geen onderbreking zijn (bijvoorbeeld: vloer in schaar of met split-levels).
3.3.5.2 Wanden van een deelcompartiment
De wanden van een deelcompartiment hebben EI 60.
Elke opening in de wanden van een deelcompartiment bestemd voor doorgang van de bezetters en de brandweer is afgesloten:
- ofwel door een sas met wanden EI 60 en zelfsluitende of bij brand zelfsluitende deuren EI1 30;
- ofwel door een zelfsluitende of bij brand zelfsluitende deur EI1 60.
De openingen in de wanden voor deelcompartimentering voor de doorgang van voertuigen zijn uitgerust met bij brand zelfsluitende afsluitingen E 60, zoals draaideuren, schuifwanden, oprolbare luiken en schermen.
```

