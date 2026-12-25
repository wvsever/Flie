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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14

- inputSha256: `0d20f931cbd3086be528380d5062e0f667219aab947c3b170c9b020fc79997eb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-65f639a1b1ec43407f768e65 (context), flemish-vlarem-ii-1995/p-943f3f258c6c29561a4585b4 (cited), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14","kind":"obligation","title":"Public inventory of problematic closed extractive waste facilities","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-943f3f258c6c29561a4585b4","versionStart":"2008-08-25","quote":"§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn."}],"actor":{"text":"Party responsible for inventory","evidenceIds":["e1"]},"action":{"text":"Prepare, publish and periodically update inventory of closed waste facilities causing serious environmental impact or posing the stated serious threats.","evidenceIds":["e1"]},"timing":[{"text":"Historical initial deadline 1 May 2012; periodic updates.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."]}
```

## lk-947e30eb-f4b0-482c-a93a-782ac9e62d09

- inputSha256: `6ee331dbdfdd18287503a243df03bbfed83d377e9dbd9823bac1f8400f387921`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (cited), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-947e30eb-f4b0-482c-a93a-782ac9e62d09","kind":"exception","title":"Category A extractive waste accident subdepartment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-947e30ebf4b0082cb93a782a","versionStart":"2008-08-25","quote":"De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken."}],"actor":{"text":"Party determining scope of the subdepartment","evidenceIds":["e1"]},"action":{"text":"Apply the subdepartment only to Category A waste facilities.","evidenceIds":["e1"]},"exceptions":[{"text":"Installations covered by the cited major accident cooperation agreement excluded.","evidenceIds":["e1"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-955c4ae9-f763-45cb-b948-e178b8d51c15

- inputSha256: `f6a296f53b0b2d63769e79e917275274dd1524eb58f07cdf97ce67cdd1fd1d38`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (context), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-955c4ae9-f763-45cb-b948-e178b8d51c15","kind":"exception","title":"Inert and peat waste exclusions from specified extractive waste provisions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."}],"actor":{"text":"Party assessing extractive waste facility obligations","evidenceIds":["e1"]},"action":{"text":"Do not apply the enumerated articles to inert waste and waste from peat extraction, treatment and storage.","evidenceIds":["e1"]},"exceptions":[{"text":"Category A waste facility disposal.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-98170aa2-3ec1-4caa-988e-5c9479d78173

- inputSha256: `8a5c907f1e3fc03bef38139840f7fe0c507ad2ab30fa6bf3e2f1a5bcaea3e3bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (construction dewatering): unless the permit states otherwise, dewatering water not returned underground may be put to useful use, except water from filters or extraction points on or within 20 m of a parcel that is risk land under the Soil Decree (unless its soil investigation was done), had a decree soil investigation, had a damage incident, or is under government groundwater-use restrictions for pollution; taps carry a sign that the water is not for human consumption, are safely reachable, show the opening hours, and tapping into a motor vehicle is not allowed before 7:00, after 19:00 or on Sundays and public holidays unless the permit states otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2) making dewatering water available for use.","evidenceIds":["e1","e3","e6"]},"action":{"text":"May put dewatering water that is not returned underground to useful use, takes all possible measures against extra nuisance and signs and organises tapping points.","evidenceIds":["e3","e6"]},"conditions":[{"text":"Each tapping point clearly signals that the water is not intended for human consumption, unless the drinking-water decree of 13 December 2002 is complied with.","evidenceIds":["e5"]},{"text":"Tapping points are at safely reachable places and the hours of availability are clearly displayed.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not for water from dewatering filters or extraction points wholly or partly on, or less than 20 m from, a parcel meeting one of the listed soil conditions.","evidenceIds":["e3","e4"]},{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3","e6"]}],"timing":[{"text":"When a motor vehicle transports the water, no tapping before 7:00, after 19:00, or on Sundays and public holidays, unless the permit states otherwise.","evidenceIds":["e6"]},{"text":"Article version shown in the archived heading: ART 5.53.6.1.3. (vanaf 2025-04-08).","evidenceIds":["e2"]}],"quantities":[{"text":"Exclusion distance: less than 20 m from a listed parcel.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.3 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","The step order of the cascade is in art. 5.53.6.1.3 § 1 (p-2cafc00278df0126aa3c5101), outside this batch and read as context only.","The soil status of neighbouring parcels comes from the Soil Decree registers, which Flie does not hold; Flie must not infer it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-98d52685-15c2-439f-ae59-63b42699ae2f

- inputSha256: `f80f619bfee23e234d961364211c0431f0dc9c0f694709ae2d2520adf85643e2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98d52685-15c2-439f-ae59-63b42699ae2f","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 6, last paragraph (geotechnical borings for ground-stability investigation, version from 1 October 2019): boring data are also delivered digitally in the format set by the Databank Ondergrond Vlaanderen, as XML files meeting the DOV guidelines; only validated data meet this requirement","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Not named: the paragraph is worded passively ('worden bezorgd'). It concerns geotechnical borings for the investigation of ground stability.","evidenceIds":["e1","e3"]},"action":{"text":"Delivers the boring data also digitally in the format set by the Databank Ondergrond Vlaanderen, as XML files meeting the guidelines published by DOV on http://dov.vlaanderen.be.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"The requirement is met only for data validated according to the DOV guidelines.","evidenceIds":["e3"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The paragraph does not say who delivers the data, to whom or by when. The DOV guidelines and website were not consulted. Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the DOV data delivery of point 6 of chapter 4. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, last paragraph (DOV data delivery)."}]}
```

## lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04

- inputSha256: `2fa572a9948741803898ae0c10cca4207652a75ef4f33e5d06f200fb48fb22c5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (cited), flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04","kind":"obligation","title":"Closed solvent product and waste containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9901f32affe21d748a0012f5","versionStart":"2006-08-01","quote":"§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."}],"actor":{"text":"Operator holding solvent-containing products, waste or used solvent-soaked cloths","evidenceIds":["e1"]},"action":{"text":"Keep product and waste receptacles tightly closed and used solvent-soaked cleaning cloths in closed containers.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28

- inputSha256: `a37be6cc4c8453659bbe2bda8e2ac7ce71500af839c01dc2561e81437634ce04`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (context), flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (cited), flemish-vlarem-ii-1995/p-e0d4a4c29bd4285d81f5a785 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28","kind":"prohibition","title":"REACH restricted manufacture and use","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9cae96df4ab86f46dc7c5af2","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd."}],"actor":{"text":"Party manufacturing or using a substance subject to REACH Annex XVII restriction","evidenceIds":["e1"]},"action":{"text":"Do not manufacture or use the substance unless the restriction conditions are satisfied.","evidenceIds":["e1"]},"conditions":[{"text":"Substance as such, in a preparation or article subject to Annex XVII restriction.","evidenceIds":["e1"]}],"exceptions":[{"text":"Scientific research and development; product/process-oriented R&D where Annex XVII provides exemption and maximum quantity.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448

- inputSha256: `4e177446f728750f400f2fb3b3f855dee8a8c6ee76df0cbb29ba2bd029d93396`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 2 (borings for cathodic protection of gas pipelines, version from 1 October 2019): where the poorly permeable layer between two aquifers was drilled through, a swelling-clay filling seals the upper from the lower aquifer, with fine swelling clay for a quick seal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"At the place where the poorly permeable layer between two aquifers was drilled through, provides a filling of swelling clay that seals the overlying from the underlying aquifer, using fine swelling clay there for a quick seal.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Applies when the boring has drilled through a poorly permeable layer between two aquifers; the anode rod is placed once the required depth is reached and the surrounding space is filled with coke.","evidenceIds":["e3","e4"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e7","e8"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The point says the clay plugs may interrupt the coke column ('desgewenst'); that option is not a separate duty here. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states the swelling-clay seal of point 2 of chapter 5. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 2 (swelling-clay seal between aquifers)."}]}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005

- inputSha256: `0d705500cdb587c82fc8c25f98be82d4914f7eec59939e6795d30fa46efb9f7f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c7c14940e11209a1d52d2c93 (context), flemish-vlarem-ii-1995/p-156ccb088070e1dec37d9399 (cited), flemish-vlarem-ii-1995/p-74a4d3aa84c8c915f402644f (cited), flemish-environment-technical-update-decree-2011-12-23/p-7dbbf3ce0b9ecd5981b701fa (context), flemish-environment-technical-update-decree-2011-12-23/p-d26e332471a13b3e609ea527 (cited), flemish-environment-technical-update-decree-2011-12-23/p-b9850c6b2f1505754dca29ac (context), flemish-vlarem-ii-1995/p-9712dddff44da31f9cc06d2d (context), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005","kind":"obligation","title":"VLAREM II art. 5.53.6.2.8: stop groundwater extraction for aquifer thermal energy storage if reinjection is impossible","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-156ccb088070e1dec37d9399","versionStart":"2012-03-31","quote":"Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet."},{"id":"e2","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-d26e332471a13b3e609ea527","versionStart":"2012-03-31","quote":"Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-74a4d3aa84c8c915f402644f","versionStart":"2012-03-31","quote":"Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."}],"actor":{"text":"Operator of groundwater extraction for thermal energy storage in aquifers, including reinjection, within subsection 5.53.6.2.","evidenceIds":["e1","e2"]},"action":{"text":"Stop pumping groundwater.","evidenceIds":["e1"]},"conditions":[{"text":"Extraction is within subsection 5.53.6.2 for thermal energy storage in aquifers, including reinjection.","evidenceIds":["e2"]},{"text":"Reinjection of the extracted groundwater is impossible, even temporarily.","evidenceIds":["e1"]}],"timing":[{"text":"For installations permitted before 1 January 2012, the subsection's obligations applied from 1 January 2015.","evidenceIds":["e3"]}],"limitations":["Article 137 of the decree of 23 December 2011 explicitly gives subsection 5.53.6.2 the thermal-energy-storage scope. Article 5.53.6.2.8 and transitional article 5.53.6.2.10 are present in the dated 10 December 2026 consolidation. The decree of 21 June 2024 amends neighbouring articles 5.53.6.2.1–.3, .5–.7 and .9, not .8 or .10; its relevant changes apply from 8 April 2025.","Negative scenario: ordinary construction dewatering under subrubric 53.2 is not this aquifer thermal energy storage duty. No assertion about its separate reinjection or discharge obligations. Specific permit terms must be checked; no executable rule."],"authorityType":"LEGISLATION","applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Operator of aquifer thermal energy storage groundwater extraction"],"activities":["Thermal energy storage in aquifers, including reinjection"],"evidenceIds":["e1","e2","e4"],"limits":"Ordinary construction dewatering is regulated in separate subsection 5.53.6.1 under subrubric 53.2. Installation classification and individual permits still require verification."},"coverage":{"context":{"status":"PARTIAL","justification":"Amending act scope, separate dewatering subsection, transitional article and dated consolidated text read; full annex classification and permit conditions not assessed.","passageIds":["p-d26e332471a13b3e609ea527","p-156ccb088070e1dec37d9399","p-74a4d3aa84c8c915f402644f","p-284b0a5087c1acc8ee9a0d63","p-254961fb413c4461ed2d8e4b","p-63b61baedf5dbccb89b483dc"]}}}
```

## lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b

- inputSha256: `16e5f5d0b761a86a08a8c09541c10ec8f8f7dfe1a17f0b626d4ca008cf424845`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (context), flemish-vlarem-ii-1995/p-9f25b060a2ff10d0a28390bc (cited), flemish-vlarem-ii-1995/p-e5f6f53b998938b8706f8122 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b","kind":"definition","title":"Bathing water quality classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"1° slecht;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"2° aanvaardbaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"3° goed, of"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f25b060a2ff10d0a28390bc","versionStart":"2008-05-15","quote":"4° uitstekend."}],"actor":{"text":"VMM","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Classify bathing water using the assessment and annex criteria into poor, sufficient, good or excellent.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-65f639a1b1ec43407f768e65 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 2. De Databank Ondergrond Vlaanderen zorgt voor de openbaarmaking van de inventaris, vermeld in § 1, en dit via geschikte toepassingen.
```

### flemish-vlarem-ii-1995 p-943f3f258c6c29561a4585b4 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (context by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (cited by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (context by lk-947e30eb-f4b0-482c-a93a-782ac9e62d09)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (context by lk-955c4ae9-f763-45cb-b948-e178b8d51c15)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-955c4ae9-f763-45cb-b948-e178b8d51c15)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (context by lk-955c4ae9-f763-45cb-b948-e178b8d51c15)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-98170aa2-3ec1-4caa-988e-5c9479d78173)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-98170aa2-3ec1-4caa-988e-5c9479d78173)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-98170aa2-3ec1-4caa-988e-5c9479d78173)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-98170aa2-3ec1-4caa-988e-5c9479d78173)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (cited by lk-98170aa2-3ec1-4caa-988e-5c9479d78173)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-98170aa2-3ec1-4caa-988e-5c9479d78173)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-98d52685-15c2-439f-ae59-63b42699ae2f, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context by lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (cited by lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (context by lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995 p-1a672e2bbb41219d98cbca47 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 5.19.2.3.5 (vanaf 2009-09-07)
Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen.
BIJLAGE 5.17.12. (vanaf 2009-09-07)
De emissies van vluchtige organische stoffen van op- en overslagactiviteiten worden met een van de volgende methoden berekend :
1° diffuse emissies en emissies bij op- en overslag, Handboek emissiefactoren. Rapportagereeks Milieumonitor, nummer 14 (van der Auweraert, Schuttinga, maart 2004);
2° de publicaties van het American Petroleum Institute of van de Environmental Protection Agency van de Verenigde Staten, waarnaar verwezen wordt in de publicatie, vermeld in 1°;
3° een gelijkwaardige methode, na schriftelijke goedkeuring ervan door de toezichthoudende overheid.
Als een recentere versie van de publicaties vermeld in 1° en 2°, beschikbaar is, wordt die versie gehanteerd vanaf het jaar dat volgt op het jaar van de publicatie.
```

### flemish-vlarem-ii-1995 p-9cae96df4ab86f46dc7c5af2 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995 p-e0d4a4c29bd4285d81f5a785 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448)

```text
ART 5.32.7bis.3.1. (vanaf 2019-10-01)
Het schietterrein en de inrichting van de schietstand.
Het schietterrein is volledig in eigendom van of in zijn geheel gehuurd door de exploitant van de schietstand. Het bewijs van de eventuele huurovereenkomst wordt ter inzage gehouden voor de toezichthouder.
De schietstand is uitgerust met een of meer schietbomen, elk voorzien van een kogelvanger, en een of meer aanlegpalen. Die worden oordeelkundig geschikt om de geluidsoverdracht naar de omliggende woningen te beperken en de veiligheid van de omwonenden te garanderen.
De horizontale afstand van de aanlegpaal tot de as van de overeenkomstige schietboom mag niet minder dan 8 meter en niet meer dan 10 meter bedragen.
Het hoogteverschil tussen de onderkant van de hark en het bodemoppervlak bedraagt minstens 14 meter.
De hark is uit hout vervaardigd. De hoogte en de breedte van de hark bedragen niet meer dan respectievelijk 2,5 meter en 1,5 meter.
Het hoogteverschil tussen de bovenkant van de aanlegpaal en het bodemoppervlak bedraagt minstens 2 meter.
De toeschouwers en de schutters die niet aan de beurt zijn, bevinden zich achter een materiële hindernis, die minstens 5 meter achter de schietplaats ligt.
De onveilige zone, vermeld in hoofdstuk C1. Veiligheid - reguliere activiteiten (binnen de inrichting) van de HLTS, wordt afgebakend met een materiële hindernis.
```

### flemish-vlarem-ii-1995 p-c7c14940e11209a1d52d2c93 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.1.4. (vanaf 2012-03-31)
Het is verboden de inrichtingen, vermeld in rubriek 53 van de indelingslijst, aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones, tenzij ze noodzakelijk zijn voor de productie van drinkwater.
```

### flemish-vlarem-ii-1995 p-156ccb088070e1dec37d9399 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.2.8. (vanaf 2012-03-31)
Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet.
```

### flemish-vlarem-ii-1995 p-74a4d3aa84c8c915f402644f (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.2.10. (vanaf 2012-03-31)
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015.
```

### flemish-environment-technical-update-decree-2011-12-23 p-7dbbf3ce0b9ecd5981b701fa (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 136. (vanaf 2012-03-31)
In artikel 5.53.6.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 1 opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-d26e332471a13b3e609ea527 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 137. (vanaf 2012-03-31)
In hetzelfde besluit wordt onderafdeling 5.53.6.2, die bestaat uit artikel 5.53.6.2.1, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, vervangen door wat volgt :
« Onderafdeling 5.53.6.2.
Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen
```

### flemish-environment-technical-update-decree-2011-12-23 p-b9850c6b2f1505754dca29ac (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
Art. 5.53.6.2.1. Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-1995 p-9712dddff44da31f9cc06d2d (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.55.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (context by lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (cited by lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (context by lk-9f25b060-a2ff-40d0-b283-90bcb8d51c0b)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

