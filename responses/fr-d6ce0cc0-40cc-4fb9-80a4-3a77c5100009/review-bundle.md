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
  "seconds": 8.0,
  "detail": "run by the remote factory executor at cdda906c17d3051c6343fafc1e91074d06dfad22"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at cdda906c17d3051c6343fafc1e91074d06dfad22"
 }
]
```

## lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28

- inputSha256: `5affcc2b3116773f029bd6bf402eded89229c47ed233dc755f01cb5aaf94b9c3`
- dependencyDigests: `{}`
- passages: p-3263ada213a4e01118f846d1 (context), p-2b875e301a928e0600cc0a97 (cited), p-78eef66e950c559626319777 (context), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28","kind":"obligation","title":"Automatic cutoff of gas-fired boiler room energy supply","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin ��n of meerdere verbrandingstoestellen ge�nstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"}],"actor":{"text":"Covered gas-fired boiler room installation; specific duty-holder not stated.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Equip electricity and fuel supply with automatic shutdown, including solenoid cutoff of fuel supply.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Gas-fired boiler rooms in the scope of chapter 4.5.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only if one or more combustion appliances were installed or modernised from 1 July 2022.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Aggregate combustion input at least 75 kW.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Chapter 4.5.2.1; verify annex scope, valve placement (at gas inlet in room or outdoors) and associated technical conditions.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded. The index decodes this Latin-1 HTML as UTF-8, producing U+FFFD in accented words; compare the original wording before review."]}
```

## lk-9d842d55-f914-4555-907d-9084fca6c153

- inputSha256: `421332ecf1117b2ce35e3ab2be944d6f8ec2853dd87690c2b61a2f629aa41ba2`
- dependencyDigests: `{}`
- passages: p-2b875e301a928e0600cc0a97 (context), p-78eef66e950c559626319777 (cited), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9d842d55-f914-4555-907d-9084fca6c153","kind":"obligation","title":"Automatic shutdown and opening of motorised ventilation dampers","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij de detectie van een gaslek in het stooklokaal ;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij de detectie van een brand in het stooklokaal;"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid)."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin ��n of meerdere verbrandingstoestellen ge�nstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"}],"actor":{"text":"Covered gas boiler room safety installation; specific duty-holder not stated.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Automatically shut off energy supply and open any motorised ventilation dampers on the specified trigger events.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Detection of gas leak, detection of fire, or defect in energy source, supply or control.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only if one or more combustion appliances were installed or modernised from 1 July 2022.","evidenceIds":["e5","e6"]}],"limitations":["Chapter 4.5.2.3; see chapter 4.5 for aggregate input >=75 kW and chapter 4.2 for annex scope. Not a complete fire-safety design specification.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded. The index decodes this Latin-1 HTML as UTF-8, producing U+FFFD in accented words; compare the original wording before review."]}
```

## lk-a91cd289-a844-4cfb-85a8-39cdb55c2160

- inputSha256: `4223c55bd5b6f2b20838b372281d522b27f99f4455feea04ee13c045bdc31e1a`
- dependencyDigests: `{}`
- passages: p-b9dca0cac0892553208bed84 (context), p-3263ada213a4e01118f846d1 (cited), p-2b875e301a928e0600cc0a97 (context), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a91cd289-a844-4cfb-85a8-39cdb55c2160","kind":"prohibition","title":"Combustion appliances in stairs and escape routes","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"Verbrandingstoestellen mogen niet worden ge�nstalleerd in trappenhuizen en evacuatiewegen."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punt 4.3: Niet van toepassing op verbrandingstoestellen die v��r 1 juli 2022 zijn ge�nstalleerd;"}],"actor":{"text":"Design or installation of covered combustion appliances; the text does not assign a specific duty-holder.","evidenceIds":["e1","e2"]},"action":{"text":"Do not install combustion appliances in stairwells or evacuation routes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.3 does not apply to combustion appliances installed before that date.","evidenceIds":["e3","e4"]}],"limitations":["Chapter 4 points 4.2–4.3; verify annex classification, permit dates, derogations and original annex.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","The archived HTML declares ISO-8859-1; its Latin-1 bytes match the registered SHA-256. The existing UTF-8 extraction replaces the ï in geïnstalleerd with U+FFFD. The evidence reproduces the indexed extraction; the original spelling is geïnstalleerd. No source bytes or index changed.","Point 4.9 transition explicitly recorded. The index decodes this Latin-1 HTML as UTF-8, producing U+FFFD in accented words; compare the original wording before review."]}
```

## lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e

- inputSha256: `e7328cbdfda71fb8f4c3da75e0ffa65cff056cf78ced0ba5c0a60194e06e5b15`
- dependencyDigests: `{}`
- passages: p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (context), p-b9dca0cac0892553208bed84 (context), p-3263ada213a4e01118f846d1 (cited), p-2b875e301a928e0600cc0a97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6e17ae8-9482-4c63-80e8-0e61a460d88e","kind":"obligation","title":"Flue duct fire resistance and shaft separation","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"2. Hetzij worden ze in een eigen technische koker geplaatst;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."}],"actor":{"text":"Covered flue and combustion-air duct installation; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Use one of three alternatives: flue resistance matching the technical shaft requirement, a dedicated technical shaft, or a shared shaft separated from other services by an EI 30 wall. Follow applicable good workmanship and standards.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"For the dedicated or separated shaft alternatives, combustion-air ducts may share the same shaft or part of shaft as the flues.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"quantities":[{"text":"EI 30 wall for the shared shaft alternative.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Point 4.8; verify shaft requirements, applicable norms, fire-resistant penetration details and any other derogation.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-64b49540-c033-409d-b884-0088894ec8db

- inputSha256: `7df17cecc5c075f9809efe6a17db9f8d3c603bd789ae133c881fd35770a4f0a6`
- dependencyDigests: `{}`
- passages: p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-b9dca0cac0892553208bed84 (context), p-3263ada213a4e01118f846d1 (cited), p-2b875e301a928e0600cc0a97 (context), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-64b49540-c033-409d-b884-0088894ec8db","kind":"obligation","title":"Fuel storage room restricted access and ventilation signage","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."}],"actor":{"text":"Covered fuel storage room access arrangements in the pellet silo subsection; duty-holder not stated.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Display specific safety signage at the entrance indicating that access is restricted to authorised persons and ventilation is necessary before entering to avoid hazardous toxic gas concentrations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Point 4.6.3 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"timing":[{"text":"Ventilate before entry.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Point 4.6.3.3.2 and 4.9. This does not establish a safe-entry procedure, exposure limit or ventilation duration.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Latin-1 accents may appear as replacement characters in the existing indexed text. Not an executable rule; empty arrays do not establish absence of conditions or exceptions."]}
```

## lk-af0a5504-9bc5-43a8-88ae-70646327bd19

- inputSha256: `024173d2733265bcd437be024d3db2884fd8655b3040c05edcffc9e0d169936f`
- dependencyDigests: `{}`
- passages: p-b9dca0cac0892553208bed84 (context), p-3263ada213a4e01118f846d1 (cited), p-2b875e301a928e0600cc0a97 (cited), p-78eef66e950c559626319777 (context), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af0a5504-9bc5-43a8-88ae-70646327bd19","kind":"obligation","title":"Gas boiler-room automatic fuel cutoff valve location","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in open lucht."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin ��n of meerdere verbrandingstoestellen ge�nstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"}],"actor":{"text":"Responsible boiler-room designer or installer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"Locate automatic fuel cutoff solenoid valve either in the boiler room at the gas supply entry or outdoors.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Covered gas-fired boiler room with aggregate combustion input at least 75 kW.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"For building applications before 1 July 2022, point 4.5.2.1 applies only if one or more combustion appliances installed or modernised from 1 July 2022.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Point 4.5.2.1; read with automatic shutdown conditions and technical standards.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-681d55c9-644d-421d-91ba-2b4826fbc67c

- inputSha256: `bf701be34bce435447ed224dee6c5a7a1d4410e67a03643087296cef9cf7578c`
- dependencyDigests: `{}`
- passages: p-2b875e301a928e0600cc0a97 (context), p-78eef66e950c559626319777 (cited), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-681d55c9-644d-421d-91ba-2b4826fbc67c","kind":"obligation","title":"Gas boiler-room manual emergency shutoff","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin ��n of meerdere verbrandingstoestellen ge�nstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"}],"actor":{"text":"Covered boiler-room installation; explicit duty-holder not stated.","evidenceIds":["e1","e2"]},"action":{"text":"Provide a way to manually disconnect electricity and fuel using a control outside the boiler room.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A gas-meter or intermediate gas-meter valve may serve as the sectioning valve if the preceding conditions are met.","evidenceIds":["e1","e2"]},{"text":"For buildings whose building application was submitted before 1 July 2022, points 4.5.2.1, 4.5.2.3 and 4.5.2.4 apply only if one or more combustion appliances were installed or modernised from 1 July 2022.","evidenceIds":["e3","e4"]}],"limitations":["Read alongside chapter 4.2 and 4.5: gas-fired boiler rooms with aggregate combustion input >=75 kW; scope and valve details require separate verification. The archived distance wording lacks a unit; do not infer one.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded. The index decodes this Latin-1 HTML as UTF-8, producing U+FFFD in accented words; compare the original wording before review."]}
```

## lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee

- inputSha256: `78e8f286909e1a17f769e6a740a377eb6a106ea422f593b9dbd85841c40bae6d`
- dependencyDigests: `{}`
- passages: p-b9dca0cac0892553208bed84 (context), p-3263ada213a4e01118f846d1 (cited), p-2b875e301a928e0600cc0a97 (cited), p-78eef66e950c559626319777 (cited), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2b2085d-ecde-4e66-bf19-d4a97bd4a8ee","kind":"obligation","title":"Gas heavier than air boiler-room ventilation placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, ��n bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- als de brandstof zwaarder is dan lucht:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"}],"actor":{"text":"Responsible boiler-room designer or installer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"action":{"text":"Place upper opening upper edge less than 30 cm from highest point and lower opening lower edge flush with boiler-room floor; lower duct to outside must not slope upward; floors of adjacent communicating rooms must not be lower than boiler-room floor.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Covered gas-fired boiler room with aggregate combustion input at least 75 kW; fuel heavier than air.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose application was filed before 1 July 2022.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Upper edge distance strictly less than 30 cm; each opening at least 4 dm².","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Point 4.5.2.2; verify fuel density and adjoining-room arrangement.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf

- inputSha256: `d24ef7ab256eb51f149149e07847074597010b6619a57579c54fb0aa4b04a5c9`
- dependencyDigests: `{}`
- passages: p-b9dca0cac0892553208bed84 (context), p-3263ada213a4e01118f846d1 (cited), p-2b875e301a928e0600cc0a97 (cited), p-78eef66e950c559626319777 (cited), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d7902175-56dc-4aeb-ae55-6ae5d501c1bf","kind":"obligation","title":"Gas lighter than air boiler-room ventilation placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, ��n bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- als de brandstof lichter is dan lucht:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-78eef66e950c559626319777","quote":"- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5"}],"actor":{"text":"Responsible boiler-room designer or installer","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"action":{"text":"Place upper opening upper edge less than 30 cm from room highest point and lower opening lower edge less than 30 cm from lowest point; upper opening duct connecting to outside must not slope downward.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Covered gas-fired boiler room with aggregate combustion input at least 75 kW; fuel lighter than air.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose application was filed before 1 July 2022.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Strictly less than 30 cm for both distances; each opening at least 4 dm².","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Point 4.5.2.2; verify room geometry and gas density.","Archived wording only; verify authentic publication, applicable version, building and annex classification, project dates and cross-referenced standards. The index decodes Latin-1 HTML as UTF-8; replacement characters mirror indexed text, not original spelling. Independent review required; not an executable rule."]}
```

## lk-c4701093-8350-4bd0-9747-95b0c5d05876

- inputSha256: `94b9a90cc1d229484b480abfa9ff14efb5cabaf937afcba51fbb485245be1a32`
- dependencyDigests: `{}`
- passages: p-3263ada213a4e01118f846d1 (context), p-2b875e301a928e0600cc0a97 (cited), p-78eef66e950c559626319777 (context), p-c9132d78cf8069fe6fb3f442 (context), p-8ae280be87ceb59a7c68ba7c (cited), p-097bcd5d7ec882c4a7d2202b (cited), p-3ef6aee48e5bf3bcc7717fc2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4701093-8350-4bd0-9747-95b0c5d05876","kind":"obligation","title":"Minimum ventilation openings for covered gas boiler rooms","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, ��n bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."}],"actor":{"text":"Covered gas-fired boiler room installation; specific duty-holder not stated.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Provide a top and bottom ventilation opening connecting to outside air directly or via ducts.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Gas-fired boiler rooms in scope of chapter 4.5.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"Point 4.5.2.2 does not apply to buildings whose building application was submitted before 1 July 2022.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Two openings, each cross-section at least 4 dm²; aggregate combustion input at least 75 kW.","evidenceIds":["e1","e2","e3"]}],"limitations":["Chapter 4.5.2.2; gas density-specific placement and duct slope conditions require separate consideration. UTF-8 extraction replaces original één accents; original archived HTML remains authoritative.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded. The index decodes this Latin-1 HTML as UTF-8, producing U+FFFD in accented words; compare the original wording before review."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-77c74e56, lk-a91cd289, lk-e6e17ae8, lk-64b49540, lk-af0a5504, lk-f2b2085d, lk-d7902175, lk-c4701093)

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
Verbrandingstoestellen mogen niet worden ge�nstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-77c74e56, lk-9d842d55, lk-a91cd289, lk-e6e17ae8, lk-64b49540, lk-af0a5504, lk-681d55c9, lk-f2b2085d, lk-d7902175, lk-c4701093)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk v��r het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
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
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, ��n bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (cited by lk-77c74e56, lk-9d842d55, lk-af0a5504, lk-681d55c9, lk-f2b2085d, lk-d7902175, lk-c4701093)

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

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (context by lk-77c74e56, lk-9d842d55, lk-a91cd289, lk-e6e17ae8, lk-64b49540, lk-af0a5504, lk-681d55c9, lk-f2b2085d, lk-d7902175, lk-c4701093)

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
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens ��n aansluiting voor het inblazen van de pellets en ��n aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-77c74e56, lk-9d842d55, lk-a91cd289, lk-e6e17ae8, lk-64b49540, lk-af0a5504, lk-681d55c9, lk-f2b2085d, lk-d7902175, lk-c4701093)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. E�n van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, flu�da, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen ge�nstalleerd zijn.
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
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend v��r 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-77c74e56, lk-9d842d55, lk-a91cd289, lk-e6e17ae8, lk-64b49540, lk-af0a5504, lk-681d55c9, lk-f2b2085d, lk-d7902175, lk-c4701093)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die v��r 1 juli 2022 zijn ge�nstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die v��r 1 juli 2022 zijn ge�nstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin ��n of meerdere verbrandingstoestellen ge�nstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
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
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15� in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (context by lk-77c74e56, lk-9d842d55, lk-a91cd289, lk-64b49540, lk-af0a5504, lk-681d55c9, lk-f2b2085d, lk-d7902175, lk-c4701093)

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

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-a91cd289, lk-e6e17ae8, lk-64b49540, lk-af0a5504, lk-f2b2085d, lk-d7902175)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste ��n ander deelcompartiment.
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

