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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 }
]
```

## lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c

- inputSha256: `6b2dc1e6dc16685dbcc389cac41ea3fd28139fa394fed3621aa050205424ea52`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarem-ii-1995/p-be700103fc8829b8136b1ea3 (cited), flemish-vlarem-ii-1995/p-e2241d167f93a8b2a551daca (cited), flemish-vlarem-ii-1995/p-5e1c682c8990f7900eb87d01 (cited), flemish-vlarem-ii-1995/p-f1f5dd980b50554b8345e7b6 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-d0fb4313ed41f1982917feb9 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-82098393bc33fb962bb40abc (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-320a489a5918e8f01b126bcd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c","kind":"amendment","title":"VLAREM II classification list, rubric 2.2.2 (storage and mechanical treatment of waste, such as crushing and screening), as amended by art. 41, 11°, of the decree of 1 October 2026 from 3 November 2026: class 1 subrubrics a) 2° (inert waste, storage capacity above 1000 m³), b) 2°, c) 4°, d) 3°, e), f) 2° (other non-hazardous waste above 100 tonnes) and g) 2° now carry code M2, so the operator must have an environmental management system by 1 July 2028; the one-site construction and demolition crushing subrubric 2.2.2 h) (class 3) is not among them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-817670bd7e2c3b9626974007","versionStart":"2026-11-03","quote":"11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem."},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken,"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be700103fc8829b8136b1ea3","versionStart":"2026-11-03","quote":"a) | inerte afvalstoffen, met een opslagcapaciteit van:\n1° | maximaal 1000 m3 | 2 | O,T | | | A\n2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2241d167f93a8b2a551daca","versionStart":"2026-11-03","quote":"f) | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:\n1° | maximaal 100 ton | 2 | O,T | | | A\n2° | meer dan 100 ton | 1 | O,T | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e1c682c8990f7900eb87d01","versionStart":"2026-11-03","quote":"| h) | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-82098393bc33fb962bb40abc","versionStart":"2026-11-03","quote":"Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend."}],"actor":{"text":"Operator of a classified installation for the storage and mechanical treatment of waste under rubric 2.2.2 (mechanical treatment includes crushing and screening), for example a construction company's recycling yard for inert construction and demolition waste.","evidenceIds":["e1","e6"]},"action":{"text":"From 3 November 2026 the listed class 1 subrubrics of rubric 2.2.2 carry code M2 in column 6 of the classification list; an installation with an M2-coded activity must have an environmental management system (milieubeheersysteem) by 1 July 2028 at the latest.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Subrubric 2.2.2 a) 2°: inert waste with a storage capacity above 1000 m³ (class 1, column 5 letter B, column 6 M2 in the consolidated list). Subrubric 2.2.2 f) 2°: other non-hazardous waste above 100 tonnes (class 1, M2).","evidenceIds":["e7","e8"]},{"text":"The M2 code means the operator is obliged, under art. 3.3.2 of the decree of 5 April 1995 (DABM), to apply an environmental management system.","evidenceIds":["e2"]}],"exceptions":[{"text":"Subrubric 2.2.2 a) 1° (inert waste up to 1000 m³, class 2) carries no M2 code in the consolidated list.","evidenceIds":["e7"]},{"text":"Subrubric 2.2.2 h), waste from one specific construction and demolition site or road works, treated on or next to that site (or within 1000 m of the road works) for at most one year with at least 50% reused there, is class 3 and is not named in art. 41, 11°; the consolidated row shows no M2 code.","evidenceIds":["e1","e9"]},{"text":"A permit application or notification about a rubric amended by art. 41 that was filed before the decree entered into force is decided on the classification list in force on the day of filing.","evidenceIds":["e10"]}],"timing":[{"text":"The amendment applies from 3 November 2026 (art. 76, 2°, of the decree); the environmental management system is due by 1 July 2028.","evidenceIds":["e3","e4","e5"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The consolidated VLAREM II copy (SHA-256 1acee144…, versions in force on 6 December 2026) already shows the amended rubric 2.2.2 rows; it was used only to identify what subrubrics a), f) and h) cover. The meaning of subrubrics b) to e) and g) was not restated.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Mobile crushers that move between sites are not addressed by this amendment; whether a given crushing set-up falls under 2.2.2 h), 2.2.2 a) or another rubric was not checked.","Related propositions created from the same decree: environmental management system content and review (art. 4.1.9.3.2-4.1.9.3.3), annual environmental report scope (art. 4.1.8.1) and the transitional rule of art. 74.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2

- inputSha256: `44e7f91ecf936577653dd6c60a47963f7b8b2f284806eebeb373f7098d5874c4`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-7dc66cab50f4c9156a9211ff (context), flemish-vlarema-2012/p-e5301cb5f2c2254e6fa2631d (cited), flemish-vlarema-2012/p-ea1a567fefe39aecf0c020dc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2","kind":"obligation","title":"VLAREMA art. 7.1.3 (version from 1 June 2012): unless chapter 7 provides otherwise, collectors, waste dealers and brokers, waste processing installations, producers of business waste, municipalities and their associations charged with waste management, raw-material producers and raw-material users must provide waste and material data on simple request of OVAM; reporting may follow the integrated annual environmental report (decree of 2 April 2004)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM :"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"3° de afvalstoffenproducenten van bedrijfsafvalstoffen;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"1° de inzamelaar, afvalstoffenhandelaar of -makelaar;\n2° de inrichtingen voor het verwerken van afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"4° de gemeenten en de verenigingen van gemeenten, belast met het afvalstoffenbeheer;\n5° de grondstoffenproducent;\n6° de grondstoffengebruiker."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-e5301cb5f2c2254e6fa2631d","versionId":"1191493","versionStart":"2012-06-01","quote":"De verslaggeving kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald."}],"actor":{"text":"Among others, producers of business waste (a construction company is one for its site and office waste) and raw-material users (for example users of recycled granulates).","evidenceIds":["e2","e4"]},"action":{"text":"Provide waste and material data when OVAM simply asks for them.","evidenceIds":["e1"]},"conditions":[{"text":"The full list of actors also covers collectors, dealers and brokers, waste processing installations, municipalities and their associations, and raw-material producers.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Unless chapter 7 provides otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"On simple request of OVAM; reporting through the integrated annual environmental report follows the date set in that decree.","evidenceIds":["e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 7.1.3 is shown in a single version (Codex version 1191493, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The underlying data come from the waste register of art. 7.2.1.1 and the annual reporting rules of section 7.3, not in this batch; the IMJV decree of 2 April 2004 may have been replaced and was not checked.","A Flie export of the company's own waste records could help answer such a request; it is not an official register and Flie should not submit it to OVAM.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da

- inputSha256: `bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1fb83e5f8c3ae7c7880143c4 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-38063aaba5350e2b993fd58b (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c7d80904f337a9ba9dcbcfe0 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1ebe0114477b848cebec94ed (context), flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","kind":"definition","title":"VLAREM II art. 1.1.2, general air-pollution definitions as replaced by the decree of 12 September 2025 (art. 2, 3°): 'beschermingszone' covers nature areas of scientific value or nature reserves under the regional-plan rules, forest reserves under the Forest Decree and nature reserves and parks under the 1973 nature-conservation act; 'speciale beschermingszone' covers zone Antwerp (Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem and the sub-municipalities Zwijndrecht and Burcht), zone Ghent (Destelbergen, Evergem, Gent) and zone Brussels periphery (Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem, Zaventem)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-38063aaba5350e2b993fd58b","quote":"2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:\na) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;\nb) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;\nc) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;"},{"id":"e2","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-c7d80904f337a9ba9dcbcfe0","quote":"18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:\na) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;\nb) zone Gent: de gemeenten Destelbergen, Evergem en Gent;\nc) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;"},{"id":"e3","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-38063aaba5350e2b993fd58b","quote":"3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e5","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."}],"actor":{"text":"Anyone applying VLAREM II rules that refer to the (special) protection zones of art. 1.1.2, such as the heating-fuel rules for buildings in VLAREM II art. 4.4.1.2.","evidenceIds":["e4"]},"action":{"text":"Determine whether a building or activity lies in a protection zone (listed nature areas, forest reserves, nature reserves and parks) or a special protection zone (the listed municipalities and sub-municipalities around Antwerp, Ghent and the Brussels periphery) using these definitions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The definitions are among the general air-pollution definitions of VLAREM II art. 1.1.2, whose heading now covers parts 2, 3, 4, 5 and 6.","evidenceIds":["e3"]}],"timing":[{"text":"Article 100 defers only points 4° to 14° of article 2 to 12 December 2026; point 3°, which re-enacts these definitions, is not deferred. The archive records no start date for article 2 itself.","evidenceIds":["e5"]}],"limitations":["The Council of State (advice 77.841/1, point 7, read as context in the same file; not law) noted that the draft still named Borsbeek and Zwijndrecht, which merged into Antwerpen and Beveren-Kruibeke-Zwijndrecht on 1 January 2025; the adopted text names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek (now part of Antwerpen). The earlier wording of the definitions was not available in the archive and was not compared line by line. The likely start date is 5 December 2025, as for the decree's undeferred articles; this is an inference, not a recorded date.","The 'speciale beschermingszone' of this air-pollution definition is a different notion from the EU Birds Directive 'special protection areas', which VLAREM II also calls 'speciale beschermingszones' in other provisions; do not mix them.","Art. 4.4.1.2 is cited from the archived VLAREM II consolidation (SHA-256 1acee144…, heading '(vanaf )', no recorded dates) only to show where the definitions are used; its current force and its fuel limits were not verified. Mapping the protection-zone categories a) to c) to actual parcels needs the regional plans and nature-reserve designations, which were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-2079112d-23e1-48c7-b360-78926c79860f

- inputSha256: `f83fb141b2924f6adbb491615c1840c601e9e103467e14f38f7fcf7bfc1ec67e`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-73413d8898837e054602045c (context), flemish-vlarema-2012/p-b3e93b9f9c477fbc54db8730 (cited), flemish-vlarema-2012/p-528e52c232ea0807b93a792e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2079112d-23e1-48c7-b360-78926c79860f","kind":"threshold","title":"VLAREMA art. 2.3.2.1 § 2 (version from 29 June 2024) with art. 1.2.1 § 2, 3°: asphalt granulate (from breaking up or milling asphalt pavements), recycled bituminous granulates and asphalt screening sand need not meet the mineral-oil total concentration, but must meet the PAH limits of annex 2.3.2.A, checked with the PAK spray test; a yellow colouring means the limits are not met, an unclear colouring may be confirmed by infrared spectroscopy and, in case of doubt, by GC-MS chemical analysis","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b3e93b9f9c477fbc54db8730","versionId":"1499125","versionStart":"2024-06-29","quote":"Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;"}],"actor":{"text":"The producer of asphalt granulate or other recycled bituminous granulate for use as building material, and indirectly a road-works contractor whose milled asphalt is processed.","evidenceIds":["e1","e4"]},"action":{"text":"Shows that the asphalt-derived material meets the PAH total concentrations of annex 2.3.2.A, using the PAK spray test.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Asphalt granulate means granulate from breaking up or milling asphalt pavements.","evidenceIds":["e4"]},{"text":"A yellow colouring in the PAK spray test means the limits are deemed not met.","evidenceIds":["e2"]},{"text":"An unclear colouring may be confirmed by infrared spectroscopy (clear peaks mean not met); infrared may also be used without a prior spray test; in case of doubt a GC-MS chemical analysis decides.","evidenceIds":["e3"]}],"exceptions":[{"text":"These materials need not meet the total concentration for mineral oil.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 2.3.2.1 is shown in its version 'vanaf 2024-06-29' and art. 1.2.1 in its version from 23 July 2026. Annex 2.3.2.A and the unit regulation for recycled aggregates (test method) were not read.","Tar-containing asphalt is managed as hazardous waste under other provisions not read here; non-tar asphalt rubble is a separate stream under art. 4.3.2 § 1, 25°.","For Flie: a road-works site could keep the spray-test result supplied by the office or the crusher as a document; Flie does not interpret test results.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-394430ff-54aa-450b-a0c7-e4f68cf480d6

- inputSha256: `a833f4cea8e81a052138bc56747e6fd65883a454aba537fcd30f7841ff3c0076`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (context), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (cited), flemish-vlarema-2012/p-f441822c886667e5c51e502e (cited), flemish-vlarema-2012/p-6e4ad417eefd9577e6f55fb0 (cited), flemish-vlarema-2012/p-7dc66cab50f4c9156a9211ff (cited), flemish-vlarema-2012/p-e5301cb5f2c2254e6fa2631d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-394430ff-54aa-450b-a0c7-e4f68cf480d6","kind":"obligation","title":"VLAREMA arts. 5.3.6.1-5.3.6.4 (versions from 1 June 2012): rubber granulate from recycled waste tyres may be used as infill in artificial turf fields only under these conditions: the field is laid on a sublayer clearly separated from the natural soil and designed to prevent leaching of harmful substances as far as possible; the field is kept free of rotting plant waste and scattered granulate is regularly swept up; when the turf mat is replaced the sublayer is checked for compactness and cracks repaired, and replaced when its load of harmful substances is too high; on decommissioning all components, including granulate, mats and sublayer, go to installations permitted to process them","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-260e8a93758cdd9994ba9218","versionId":"1191465","versionStart":"2012-06-01","quote":"Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-f441822c886667e5c51e502e","versionId":"1191466","versionStart":"2012-06-01","quote":"De kunstgrasvelden moeten worden aangelegd op een onderlaag die duidelijk herkenbaar gescheiden wordt van de onderliggende bodem die van nature aanwezig is. Het kunstgrasveld en de onderlaag worden zo ontworpen dat de uitloging van schadelijke stoffen in de bodem maximaal wordt voorkomen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-6e4ad417eefd9577e6f55fb0","versionId":"1191467","versionStart":"2012-06-01","quote":"De kunstgrasvelden, ingestrooid met rubbergranulaat van gerecycleerde afvalbanden, moeten altijd vrij van rottend plantenafval worden gehouden.\nHet rubbergranulaat dat verspreid raakt in de omgeving rond het kunstgrasveld, moet regelmatig worden opgeveegd en opgeruimd."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"Bij vervanging van de kunstgrasmat moet worden gecontroleerd of de onderlaag nog een compacte structuur heeft. Scheurvormingen of onregelmatigheden moeten hersteld worden.\nDe onderlaag moet worden vervangen wanneer de belasting met schadelijke stoffen te hoog is."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"Bij afdanking van de kunstgrasvelden moeten alle componenten waaronder het rubbergranulaat, de kunstgrasmatten en de onderlaag afgevoerd worden naar inrichtingen die vergund zijn voor de verwerking van dergelijke afvalstoffen."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-f441822c886667e5c51e502e","versionId":"1191466","versionStart":"2012-06-01","quote":"De minister kan normen vastleggen voor de uitloging van schadelijke stoffen uit het kunstgrasveld en de onderlaag. De minister kan ook termijnen vastleggen waarbinnen bestaande kunstgrasvelden moeten voldoen aan de uitlogingsnormen."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-7dc66cab50f4c9156a9211ff","versionId":"1191468","versionStart":"2012-06-01","quote":"De minister kan hiervoor normen vastleggen"}],"actor":{"text":"Not named; read as whoever lays, maintains, renews or removes an artificial turf field infilled with recycled tyre granulate (owner, and in practice the landscaping or sports-field contractor).","evidenceIds":["e1","e2"]},"action":{"text":"Lay the field on a separated sublayer designed against leaching, maintain it, check and repair the sublayer at mat replacement, and send all components to permitted installations on decommissioning.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The conditions apply to the use of rubber granulate from recycled waste tyres as infill.","evidenceIds":["e1"]},{"text":"The sublayer is replaced when its load of harmful substances is too high, for which the minister may set standards; the minister may also set leaching standards for the field and sublayer and deadlines for existing fields.","evidenceIds":["e4","e6","e7"]}],"timing":[{"text":"At replacement of the turf mat (check of the sublayer) and at decommissioning of the field (removal of all components).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.6.1-5.3.6.4 is shown in a single version (Codex version 1191465, 1191466, 1191467 and 1191468, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Whether the minister has set leaching standards or deadlines was not checked. EU restrictions on intentionally added microplastics (REACH annex XVII) may affect granular infill independently and were not examined.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9

- inputSha256: `2ac52e319f4f6116ca223ac937c3d93ab59c638a8fb08ffbcd22a92a87335039`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-d2b4063b6d78b088cb2d3335 (context), flemish-vlarema-2012/p-5f5fb814d78e752213de96a3 (cited), flemish-vlarema-2012/p-cc1655a4545b7c3058d75e9e (context), flemish-vlarema-2012/p-486e795730aa885584962b75 (context), flemish-vlarema-2012/p-1779a164b4b47395d7c3a512 (cited), flemish-vlarema-2012/p-873fb0821dd13c858368ac09 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9","kind":"prohibition","title":"VLAREMA art. 5.2.13.1 (version from 27 August 2021) with the definition in art. 1.2.1 § 2, 1°/1: waste oils with different characteristics must not be mixed with each other or with other waste or substances where mixing hinders their regeneration or another recycling operation with equivalent or better overall environmental results; waste oil includes used engine and gearbox oil and hydraulic oils","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-5f5fb814d78e752213de96a3","versionId":"1431652","versionStart":"2021-08-27","quote":"Afvaloliën met uiteenlopende eigenschappen mogen niet worden gemengd met elkaar en met andere soorten afval of stoffen, als dat mengen een belemmering vormt voor de regeneratie ervan of voor andere recyclinghandelingen die gelijkwaardige of betere algehele milieuresultaten opleveren dan regeneratie."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-1779a164b4b47395d7c3a512","versionId":"1546414","versionStart":"2026-07-23","quote":"1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;"}],"actor":{"text":"Any holder of waste oil, including a contractor that services its own machines and vehicles on site or in its yard.","evidenceIds":["e1"]},"action":{"text":"Does not mix waste oils with different characteristics with each other or with other waste or substances where that mixing hinders regeneration or an equivalent or better recycling operation.","evidenceIds":["e1"]},"conditions":[{"text":"Waste oil covers mineral, synthetic, vegetable or animal lubricating or industrial oil unfit for its original use, such as used oil from combustion engines and gearboxes, lubricating oil, turbine oil and hydraulic oil.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.13.1 is shown in its version 'vanaf 2021-08-27' and art. 1.2.1 in its version 'vanaf 2026-07-23'. Whether these versions are still in force on 9 December 2026, and any later amendment, was not verified.","Waste oil is also a stream to be offered separately under art. 4.3.2 § 1, 10° (passage cited, for other streams, by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0); the duty to hand waste oil to a registered collector is not in this passage.","For Flie: a vehicle or machine maintenance record (E3) could note where used oil went, as the company's own record; Flie does not classify waste.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bbe07675-b935-4698-8625-d16b68fe8b43

- inputSha256: `7fcf63ca53c05550695e6dcb6359bc4b4c5546b76b00f984b5520bde5c5b0450`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-dddbcca248128e1c23532fbe (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-aecd6a1302ac1db62410f4d5 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context), flemish-vlarem-ii-1995/p-dd3808e7ed91887bf250ed8b (context), flemish-vlarem-ii-1995/p-c2e5a875ecacf82f577f2af0 (cited), flemish-vlarem-ii-1995/p-cce8b40abf008f8f3e1456a2 (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bbe07675-b935-4698-8625-d16b68fe8b43","kind":"amendment","title":"VLAREM II classification list, landfill rubrics, as amended by art. 41, 33°-35°, of the decree of 1 October 2026 from 3 November 2026: inert-waste landfills and inert mono-landfills (category 3, rubric 2.3.6 a) 1° and 2°) get code M2 added, the category 2 and category 1 landfill subrubrics (2.3.6 b) 1°-6° and c) 1°-4°) have their periodic-audit letter P replaced by M2, and mono-landfills for dredging spoil (2.3.7 a)) get M2; the operator must have an environmental management system by 1 July 2028","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;"},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-dddbcca248128e1c23532fbe","versionStart":"2026-11-03","quote":"35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2e5a875ecacf82f577f2af0","versionStart":"2026-11-03","quote":"a) | categorie 3: stortplaats voor inerte afvalstoffen\n1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A\n2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld"}],"actor":{"text":"Operator of a landfill classified under rubric 2.3.6 (category 3 inert-waste, category 2 non-hazardous and category 1 hazardous-waste landfills) or of a mono-landfill for dredging or cleaning spoil under rubric 2.3.7 a).","evidenceIds":["e1","e2","e3","e8"]},"action":{"text":"From 3 November 2026 these subrubrics carry code M2; the operator must have an environmental management system by 1 July 2028 at the latest.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For category 1 and 2 landfills the M2 code replaces the letter P (periodic environmental audit); for inert-waste landfills and dredging-spoil mono-landfills the M2 code is new.","evidenceIds":["e1","e2","e3"]},{"text":"The consolidated list shows category 3 inert-waste landfills as class 1 with column 5 letter B (environmental coordinator of the second level) and column 6 M2.","evidenceIds":["e8","e9"]}],"timing":[{"text":"The amendment applies from 3 November 2026; the environmental management system is due by 1 July 2028.","evidenceIds":["e5","e6","e7"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The decree does not amend the landfill acceptance rules of VLAREM II arts. 5.2.4.1.7 and 5.2.4.1.8 (no article of the decree names them); the existing propositions lk-4685d3e2, lk-8063039a and lk-323308df on the acceptance of construction and demolition waste and soil are not changed by it. Larger non-inert landfills also fall under the replaced IED rubric 2.4.4 (art. 41, 40°), which was not restated here.","Only relevant where the company itself operates a landfill; delivering waste to a landfill does not make a contractor its operator.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition only, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-dfab9e5d-a879-477a-96cd-3585ea3241a5

- inputSha256: `e921512a2ff986d2b00e265bfaa74960a287500f2c50dfcfecc5aa81eca8ff72`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-92aed85c975801910d0c3d5c (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-6c3cb87c9dc7cd0267fd6008 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4dd1354f5f6240e667e752e2 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dfab9e5d-a879-477a-96cd-3585ea3241a5","kind":"obligation","title":"VLAREM II art. 4.1.9.2.2 § 6 (replaced by art. 15 of the decree of 1 October 2026, from 3 November 2026): an environmental coordinator who is the operator's employee is covered by civil liability insurance for the coordinator tasks, at the operator's cost; an external coordinator holds civil liability insurance including professional liability","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6c3cb87c9dc7cd0267fd6008","versionStart":"2026-11-03","quote":"§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-6c3cb87c9dc7cd0267fd6008","versionStart":"2026-11-03","quote":"Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Environmental coordinator of a classified installation and, for an employed coordinator, the operator.","evidenceIds":["e1","e2"]},"action":{"text":"The coordinator has civil liability insurance for the coordinator tasks; for an employed coordinator the operator bears the insurance cost; an external coordinator's insurance includes professional liability.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The cost rule applies when the coordinator is an employee of the operator.","evidenceIds":["e1"]}],"timing":[{"text":"Applies from 3 November 2026.","evidenceIds":["e3"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","No minimum insured amount is stated in the paragraph. Whether existing company liability policies already cover the coordinator tasks was not researched.","Applies only where the company must appoint an environmental coordinator.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e8766b27-bd12-4e53-a648-304a842fd507

- inputSha256: `d889bcaa501054f2b86f829a427f48e3be4bf6eecb3ad9802271fec43bcf030e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1fb83e5f8c3ae7c7880143c4 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-38063aaba5350e2b993fd58b (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c7d80904f337a9ba9dcbcfe0 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1ebe0114477b848cebec94ed (context), flemish-vlarem-ii-1995/p-520caf2b9b3d1fac073b4ddb (context), flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (cited), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-1f71388a7e8ccff909ad58b2 (context), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-435db22208bd8b80c6a8ab43 (cited), flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12/p-c3ae21bb0912d63254a90f05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8766b27-bd12-4e53-a648-304a842fd507","kind":"definition","title":"VLAREM II art. 1.1.2, general air-pollution definitions as replaced by the decree of 12 September 2025 (art. 2, 3°): a 'sfeerverwarmer' (outdoor heater) is a free-standing or built-in installation burning solid fuel and intended to heat outdoors; the term marks the exception to the open-air burning ban of VLAREM II art. 6.11.1 for burning dry untreated wood or solid fossil fuel in such a heater","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-38063aaba5350e2b993fd58b","quote":"3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-c7d80904f337a9ba9dcbcfe0","quote":"17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5c55f993247e4c3872de6dee","versionStart":"2016-09-05","quote":"6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;"},{"id":"e5","sourceId":"flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12","passageId":"p-435db22208bd8b80c6a8ab43","versionStart":"2025-12-05","quote":"Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026."}],"actor":{"text":"Anyone who burns fuel in the open air in the Flemish Region, for example in a heater on a construction site or yard (art. 6.11.1 is addressed to no specific person).","evidenceIds":["e3"]},"action":{"text":"Treat as a 'sfeerverwarmer' only a free-standing or built-in installation whose fuel is solid and which is intended to heat outdoors; only burning dry untreated wood or solid fossil fuel in such a heater falls under exception 6° to the general ban on open-air burning.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The definition is one of the general air-pollution definitions of VLAREM II art. 1.1.2, whose heading now covers parts 2, 3, 4, 5 and 6.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Article 100 defers only points 4° to 14° of article 2 to 12 December 2026; point 3°, which re-enacts this definition, is not deferred. The archive records no start date for article 2 itself.","evidenceIds":["e5"]}],"limitations":["The decree replaced the whole block of general air-pollution definitions; the earlier wording of the 'sfeerverwarmer' definition was not available in the archive, so whether its content changed was not established (the explanatory report describes the replacement as a reordering into alphabetical, numbered definitions with some named changes that do not include this term). The likely start date is 5 December 2025, as for the decree's other undeferred articles, but this is an inference, not a recorded date.","Art. 6.11.1 is cited from the archived VLAREM II consolidation (SHA-256 1acee144…, heading '(vanaf 2016-09-05)'); its current force, other exceptions (municipal permission cases, campfires) and any municipal police rules on fires or heaters were not verified. Liquid- or gas-fuelled site heaters are outside this definition and outside exception 6°; whether their use counts as open-air burning at all is not decided here.","Consolidated text (checked 10 December 2026): the saved Codex copy of VLAREM II art. 1.1.2 carries the same definition, word for word, as point 17° of the general air-pollution definitions in the version from 3 November to 10 December 2026 (source flemish-vlarem-ii-1995) and in the saved versions of 11 December 2026 and from 12 December 2026 (sources flemish-vlarem-ii-art-1-1-2-2026-12-11 and flemish-vlarem-ii-art-1-1-2-2026-12-12); they are not quoted as evidence here.","Burning waste, treated wood or building materials in a heater is not covered by exception 6° on this reading; other waste-burning prohibitions (VLAREMA, materials decree) were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company's activity is classified, which rubric or class applies, or that it complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c

- inputSha256: `f726dd2c3e98f7d6e65a0210acb38cdbde20d6b07ea54c248abd3031005d58bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-4a7c69718220251226d76e69 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7665d4d56fcf12d0e982ece4 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-fdf796a1b93a529abe4101f0 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-715f6ec62930308a40fbe6e4 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-32a36c8c864e229a3cbf978c (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-de873ac9a6863cdfaed9b2b3 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-5236ee39aa5ceed87a2df75f (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-1e6806025bfe1e9c1da96a6a (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-c5248df489af2d1375c21406 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-05130386804cfc4eac28da1d (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-80a4412a3e8a5f147a7c178e (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-975b3200927ca5b8a27bb143 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-11e6d3ad90ad7e477984f0f7 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-817670bd7e2c3b9626974007 (context), flemish-vlarem-ii-1995/p-865393b7d344774e52d9f749 (context), flemish-vlarem-ii-1995/p-e1fe4bcb45eb84aa382d5bc3 (cited), flemish-vlarem-ii-1995/p-522f84e840016a5a2a340408 (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-237647af439dc8d14a0e1e3d (context), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-2ff4013acf9f2da7caaf1394 (cited), flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01/p-7e3265b63f4315364c58ce53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c","kind":"deadline","title":"VLAREM II arts. 4.1.9.3.1, 4.1.9.3.4 and 4.1.9.3.5 (inserted by art. 15 of the decree of 1 October 2026, from 3 November 2026) with art. 41, 173°: an installation with an M1 code, which from 3 November 2026 includes combustion installations of rubric 43.4 (total rated thermal input above 20 MW), must have an environmental management system by 1 July 2027, have it audited externally at least every three years and for the first time by 1 July 2027 by an accredited certification body or an EMAS verifier, and report progress on its objectives in the annual environmental report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-7665d4d56fcf12d0e982ece4","versionStart":"2026-11-03","quote":"Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem."},{"id":"e2","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-32a36c8c864e229a3cbf978c","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit."},{"id":"e3","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008"},{"id":"e4","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"is geaccrediteerd als certificatie-instelling voor managementsystemen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-de873ac9a6863cdfaed9b2b3","versionStart":"2026-11-03","quote":"een vergunning als milieuverificateur heeft verkregen."},{"id":"e6","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-5236ee39aa5ceed87a2df75f","versionStart":"2026-11-03","quote":"Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-05130386804cfc4eac28da1d","versionStart":"2026-11-03","quote":"173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;"},{"id":"e8","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-11e6d3ad90ad7e477984f0f7","versionStart":"2026-11-03","quote":"M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1fe4bcb45eb84aa382d5bc3","versionStart":"2026-11-03","quote":"43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A"},{"id":"e10","sourceId":"flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01","passageId":"p-2ff4013acf9f2da7caaf1394","versionStart":"2026-11-03","quote":"De volgende regelgevende teksten treden in werking op 3 november 2026:"}],"actor":{"text":"Operator of a classified installation with an activity coded M1 in column 6 of the classification list; from 3 November 2026 this includes rubric 43.4, installations burning fuel with a total rated thermal input above 20 MW.","evidenceIds":["e1","e7","e8","e9"]},"action":{"text":"Has an environmental management system by 1 July 2027, has it externally audited at least every three years and for the first time by 1 July 2027, and reports annually in the annual environmental report on progress towards the environmental policy objectives.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"The external auditor is a conformity assessment body accredited under Regulation (EC) No 765/2008 as a certification body for management systems, or a person licensed as environmental verifier under the EMAS Regulation (EC) No 1221/2009.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Rubric 43.4 excludes installations burning hazardous waste or municipal waste.","evidenceIds":["e9"]}],"timing":[{"text":"System and first external audit by 1 July 2027; then audits at least every three years. The M1 code for rubric 43.4 applies from 3 November 2026.","evidenceIds":["e1","e2","e10"]}],"limitations":["Source: Flemish government decree of 1 October 2026 (Gazette 20 November 2026), archived Codex Vlaanderen text (SHA-256 2337a092…); the decree is in force from 3 November 2026 except arts. 51-56, 58-60 and 64 (from 1 January 2027). The explanatory report (Verslag aan de Vlaamse Regering) and the Council of State opinion in the same file are not law and were used only as context.","The explanatory report (not law) states that the M1 group covers, besides installations under the Industrial Emissions Directive, installations with combustion plants of 20 to 50 MW, at present the large asphalt plants and six other companies. Whether a given asphalt plant of a road-construction company is classified under rubric 43.4 was not verified.","Most M1 activities are large industrial (IED) installations outside a construction company's normal operations; they were not listed here. The rubric 43.4 row was read in the consolidated VLAREM II copy only to identify its subject.","Whether a particular yard, depot or site installation is classified under a given rubric, in which class and with which codes, depends on the full VLAREM II classification list and the environmental permit; this was not verified for any company.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that the company falls under the rule or complies with it; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-11e6d3ad90ad7e477984f0f7 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 40. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden in de inleidende tekst in “Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 8” de volgende wijzigingen aangebracht:
1° in de hoofding wordt de zinsnede “in kolom 4 tot en met 8” vervangen door de zinsnede “in kolom 4 tot en met 7”;
2° de zinsnede “Kolom 6 “audit”” wordt vervangen door de zinsnede “Kolom 6 “milieubeheersystemen””;
3° de zinsnede “E = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een eenmalige milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor”;
4° de zinsnede “P = inrichting of activiteit waarvoor overeenkomstig dit besluit door de vergunningverlenende overheid een periodieke milieuaudit kan worden opgelegd” wordt vervangen door de zinsnede “M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen”;
5° de zinsnedes “Kolom 7 “jaarverslag” en “R = inrichting of activiteit waarvoor de exploitant op grond van de verordening nr. 166/2006 van het Europees Parlement en de Raad van 18 januari 2006 jaarlijks moet rapporteren op basis van metingen, berekeningen of ramingen voor de stoffen, vermeld in de verordening, overeenkomstig de drempelwaarden, vermeld in de verordening” worden opgeheven;
6° de zinsnede “Kolom 8 “VLAREBO”” wordt vervangen door de zinsnede “Kolom 7 “VLAREBO””.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-817670bd7e2c3b9626974007 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 41. (vanaf 2026-11-03)
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 september 2026, worden in de indelingslijst de volgende wijzigingen aangebracht:
1° in kolom 6 wordt het woord “audit” vervangen door de letters “MBS”;
2° kolom 7 wordt opgeheven;
3° in rubriek 1.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
4° in rubriek 1.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
5° rubriek 1.4 wordt opgeheven;
6° in rubriek 1.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
7° in rubriek 2.1.1, a), 2°, en b), wordt aan kolom 6 de code “M2” toegevoegd;
8° in rubriek 2.1.2, d) 2°, e) en f), wordt aan kolom 6 de code “M2” toegevoegd;
9° in rubriek 2.2.1, c), 2°, en d), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
10° in rubriek 2.2.1, e), 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
11° in rubriek 2.2.2, a), 2°, b), 2°, c), 4°, d), 3°, e), f), 2°, en g), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
12° in rubriek 2.2.3, a), 3°, b), 3°, c), 3°, e), 2°, en f), 2°, wordt de letter “E” vervangen door de code “M2”;
13° in rubriek 2.2.3, e), 1° en f), 1°, wordt in kolom 6 de letter “E” opgeheven;
14° in rubriek 2.2.3, g) en 2.2.4, 2°, b) en c), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
15° in rubriek 2.2.5, a), 3°, en e), 3°, wordt aan kolom 6 de code “M2” toegevoegd;
16° in rubriek 2.2.5, b), 2°, c), 2°, d), 2° en f), 2°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
17° in rubriek 2.2.6, c) en d), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
18° in rubriek 2.2.9 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-dddbcca248128e1c23532fbe (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
19° in rubriek 2.3.1, a) wordt aan kolom 6 de code “M2” toegevoegd;
20° in rubriek 2.3.1, b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
21° in rubriek 2.3.2, a), 2°, en e), 2°, wordt aan kolom 6 de code “M2” toegevoegd;
22° in rubriek 2.3.2, b), c), d) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
23° in rubriek 2.3.3, a), 2° en c), wordt aan kolom 6 de code “M2” toegevoegd;
24° in rubriek 2.3.4.1, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
25° in rubriek 2.3.4.1, c), e), f), g), h), j), k), l) en m), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
26° in rubriek 2.3.4.1, i), wordt in kolom 6 de letter “P” opgeheven;
27° in rubriek 2.3.4.2, a), 1°, 2°, a), 2°, 2° en b), wordt aan kolom 6 de code “M2” toegevoegd;
28° in rubriek 2.3.4.2, c), d), e) en g), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
29° in rubriek 2.3.4.2, f), wordt in kolom 6 de letter “P” opgeheven;
30° in rubriek 2.3.4.3 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
31° in rubriek 2.3.4.4 wordt aan kolom 6 de code “M1” toegevoegd;
32° in rubriek 2.3.5 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
33° in rubriek 2.3.6, a), 1° en 2°, wordt aan kolom 6 de code “M2” toegevoegd;
34° in rubriek 2.3.6, b), 1° tot en met 6°, c), 1° tot en met 4°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
35° in rubriek 2.3.7, a), wordt aan kolom 6 de code “M2” toegevoegd;
36° rubriek 2.3.9 wordt opgeheven;
37° in rubriek 2.3.11, a) en b), wordt aan kolom 6 de code “M2” toegevoegd;
38° in rubriek 2.3.13 wordt aan kolom 6 de code “M2” toegevoegd;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-975b3200927ca5b8a27bb143 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 5.59.1.2, §3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 april 2001 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging on-dergaat, de voorwaarden voor nieuwe installaties.”.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4a7c69718220251226d76e69 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§3. Het aanstellingsdossier bevat de gedagtekende overeenkomst tussen de exploitant en de milieucoördinator over de uitoefening door die laatste van de functie van milieucoördinator, en alle documenten waaruit blijkt dat de milieucoördinator aangesteld is conform deze afdeling.
Onderafdeling 4.1.9.3. Milieubeheersystemen
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7665d4d56fcf12d0e982ece4 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.1. Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, beschikt uiterlijk op 1 juli 2027 over een milieubeheersysteem.
Een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, beschikt uiterlijk op 1 juli 2028 over een milieubeheersysteem.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-fdf796a1b93a529abe4101f0 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.2. §1. Het milieubeheersysteem bevat ten minste:
1° milieubeleidsdoelstellingen voor de continue verbetering van de milieuprestaties en de veiligheid van de ingedeelde inrichting of activiteit, die maatregelen omvatten voor:
a) de preventie en het beheer van afvalstoffen;
b) het beheer van grondstoffen en circulaire economie;
c) het optimaliseren van het waterbeheer, waaronder het waterhergebruik;
d) het optimaliseren van het energiebeheer, waaronder het gebruik van hulpbronnen;
e) het optimaliseren van het bodembeheer;
f) het optimaliseren van de externe veiligheid;
g) de vermindering van de impact op het klimaat;
2° de mate van opvolging van de voorstellen en adviezen van de milieucoördinator, vermeld in artikel 4.1.9.2.3;
3° de doelstellingen en milieuprestatie-indicatoren met betrekking tot belangrijke milieuaspecten, waarbij, als dat van toepassing is, rekening wordt gehouden met benchmarks van de relevante BBT-conclusies;
4° voor installaties waarvoor de verplichting geldt om een energieaudit uit te voeren of een energiezorgsysteem toe te passen op grond van artikel 6.5.1, 6.5.9 of 6.5.16 van het Energiebesluit van 19 november 2010, de resultaten van die audit of van de toepassing van het energiezorgsysteem en van de maatregelen om de aanbevelingen van die audit of dat energiezorgsysteem uit te voeren;
5° de maatregelen die zijn genomen om de milieudoelstellingen te verwezenlijken en risico’s voor de menselijke gezondheid of het milieu te voorkomen, met inbegrip van corrigerende en preventieve maatregelen waar nodig.
Als blijkt dat bepaalde aspecten uit het eerste lid niet van toepassing zijn, wordt daarvoor in een motivatie voorzien.
Als bepaalde aspecten uit het eerste lid al overeenkomstig andere relevante regelgeving zijn ontwikkeld en aan dit artikel voldoen, volstaat een verwijzing in het milieubeheersysteem naar de desbetreffende documenten.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-237647af439dc8d14a0e1e3d (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Artikel 51 tot en met 56, 58 tot en met 60 en 64 treden in werking op 1 januari 2027.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-2ff4013acf9f2da7caaf1394 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 76. (vanaf 2026-11-03)
De volgende regelgevende teksten treden in werking op 3 november 2026:
1° het decreet van 10 juli 2026 tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie;
2° dit besluit, met uitzondering van artikel 51 tot en met 56, 58 tot en met 60 en 64.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-7e3265b63f4315364c58ce53 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c, lk-bbe07675-b935-4698-8625-d16b68fe8b43, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
ART 77. (vanaf 2026-11-03)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-1995 p-be700103fc8829b8136b1ea3 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
2.2.1. | opslag en sortering van: Sorteren is de afvalstoffen manueel of met lichte gereedschappen soort bij soort voegen. Als het sorteren deel is van andere ingedeelde handelingen op afvalstoffen, valt 2.2.1 weg.
a) | inerte afvalstoffen | 2 | O,T | | | A
b) | selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (recyclagepark) Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen. | 2 | O,T | | | A
c) | niet-gevaarlijke afvalstoffen, bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw- en sloopafval, met een opslagcapaciteit van (het betreft inrichtingen waar twee of meer afvalstromen van elkaar worden gescheiden)
| | 1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
d) | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van (het betreft inrichtingen die gericht zijn op het sorteren van één specifieke afvalstroom):
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
e) | gevaarlijke afvalstoffen, uitgezonderd de inrichtingen, vermeld in subrubriek 2.2.1, b), met een opslagcapaciteit van:
1° | maximaal 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
2° | maximaal 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 2 | O,T
3° | meer dan 1 ton andere afvalstoffen dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | A | M2 | B
4° | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
a) | inerte afvalstoffen, met een opslagcapaciteit van:
1° | maximaal 1000 m3 | 2 | O,T | | | A
2° | meer dan 1000 m3 | 1 | O,T | B | M2 | A
b) | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
```

### flemish-vlarem-ii-1995 p-e2241d167f93a8b2a551daca (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
2° | meer dan 100 ton | 1 | O,T | B | M2 | B
c) | niet-gevaarlijk schroot, met een opslagcapaciteit van:
1° | maximaal 10 ton | 3 | | | | O
2° | meer dan 10 ton tot en met 100 ton | 2 | O,T | | | A
3° | meer dan 100 ton tot en met 500 ton | 2 | O,T | B | | B
| 4° | meer dan 500 ton | 1 | O,T | B | M2 | B
d) | voertuigwrakken met een opslagcapaciteit van:
| uitzonderingen:
1° | ...
2° | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
1° | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 3 | | | | O
b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 3 | | | | O
2° | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | 2 | O,T | | | A
b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | 2 | O,T | | | A
3° | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | 1 | O,T | B | M2 | B
e) | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | 1 | O,T | B | M2 | B
f) | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
1° | maximaal 100 ton | 2 | O,T | | | A
2° | meer dan 100 ton | 1 | O,T | B | M2 | A
g) | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-5e1c682c8990f7900eb87d01 (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
1° | maximaal 1 ton | 2 | O,T
2° | meer dan 1 ton | 1 | O,T | A | M2 | B
| h) | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
a) | compostering van uitsluitend groenafval met:
1° | opslag- of composteerruimte van maximaal 25 m³ | 3
2° | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | 2 | O,T | N
3° | opslag- of composteerruimte van meer dan 2000 m³ | 1 | G,M,O,T | B | M2
b) | compostering van groente-, fruit- en tuinafval (gft-afval) met:
1° | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | 3
2° | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | 2 | M,O,T | N
3° | opslag- of composteerruimte van meer dan 2000 m³ | 1 | G,M,O,T | B | M2
c) | compostering van organisch-biologische bedrijfsafvalstoffen:
1° | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | 3
2° | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | 2 | M,O,T | N
| 3° | opslag- of composteerruimte van meer dan 2000 m³ | 1 | G,M,O,T | B | M2
d) | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | meer dan 1000 m³ | 2 | O,T
e) | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
```

### flemish-vlarem-ii-1995 p-f1f5dd980b50554b8345e7b6 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
| 1° | maximaal 25 m3 | 2 | G,M,O,T, | B
| 2° | meer dan 25 m3 | 1 | G,M,O,T | B | M2
f) | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
| 1° | maximaal 25 m3 | 2 | G,M,O,T | B
| 2° | meer dan 25 m3 | 1 | G,M,O,T | B | M2
g) | biologische behandeling van gevaarlijke afvalstoffen | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
1° | op- en overslag van dierlijke bijproducten | 2 | G,O,T | N | | A
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,O,T | N | | A
| b) | categorie 2-materiaal | 1 | G,M,O,T | B | M2 | A
| c) | categorie 1-materiaal | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
a) | niet-gevaarlijke slibs, met een opslagcapaciteit van:
1° | tot en met 1 ton | 2 | O,T | | | O
2° | meer dan 1 ton tot en met 25 ton | 2 | M,O,T | A | | B
| 3° | meer dan 25 ton | 1 | M,O,T | A | M2 | B
b) | gevaarlijke slibs, met een opslagcapaciteit van:
1° | tot en met 1 ton | 2 | O,T | | | A
2° | meer dan 1 ton | 1 | M,O,T | A | M2 | B
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-d0fb4313ed41f1982917feb9 (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
ART 1. (vanaf 2026-11-03)
Dit besluit voorziet in de omzetting van richtlijn 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-82098393bc33fb962bb40abc (cited by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
ART 74. (vanaf 2026-11-03)
Een aanvraag van een omgevingsvergunning of een melding over rubriek van de indelingslijst, vermeld in artikel 41 van dit besluit, die ingediend is voor de datum van de inwerkingtreding van dit besluit, wordt behandeld en er wordt over beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht op de dag waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-320a489a5918e8f01b126bcd (context by lk-03573a75-08b1-4b7e-bf72-5ffb2c3b851c)

```text
ART 75. (vanaf 2026-11-03)
```

### flemish-vlarema-2012 p-7dc66cab50f4c9156a9211ff (cited by lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2, lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Bij vervanging van de kunstgrasmat moet worden gecontroleerd of de onderlaag nog een compacte structuur heeft. Scheurvormingen of onregelmatigheden moeten hersteld worden.
De onderlaag moet worden vervangen wanneer de belasting met schadelijke stoffen te hoog is. De minister kan hiervoor normen vastleggen
Bij afdanking van de kunstgrasvelden moeten alle componenten waaronder het rubbergranulaat, de kunstgrasmatten en de onderlaag afgevoerd worden naar inrichtingen die vergund zijn voor de verwerking van dergelijke afvalstoffen.
```

### flemish-vlarema-2012 p-e5301cb5f2c2254e6fa2631d (cited by lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2, lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Tenzij het anders bepaald is in dit hoofdstuk, zijn de volgende actoren ertoe gehouden afvalstoffen- en materiaalgegevens te verschaffen op eenvoudig verzoek van de OVAM :
1° de inzamelaar, afvalstoffenhandelaar of -makelaar;
2° de inrichtingen voor het verwerken van afvalstoffen;
3° de afvalstoffenproducenten van bedrijfsafvalstoffen;
4° de gemeenten en de verenigingen van gemeenten, belast met het afvalstoffenbeheer;
5° de grondstoffenproducent;
6° de grondstoffengebruiker.
De verslaggeving kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald.
```

### flemish-vlarema-2012 p-ea1a567fefe39aecf0c020dc (context by lk-1251c5e7-ef55-4aeb-89f5-172135bb81e2)

```text
De minister bepaalt de vorm en de inhoud van de materiaalcodelijst voor de codering van materialen in de materialenregisters van grondstoffenproducenten en -gebruikers.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1fb83e5f8c3ae7c7880143c4 (context by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 1. (vanaf 2025-12-05)
Dit besluit voorziet in de omzetting van het uitvoeringsbesluit (EU) 2022/2427 van de Commissie van 6 december 2022 tot vaststelling, op grond van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies, van de conclusies over de beste beschikbare technieken (BBT-conclusies) voor gangbare systemen voor gemeenschappelijk(e) behandeling en beheer van afgassen in de chemiesector.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-38063aaba5350e2b993fd58b (cited by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 2. (vanaf )
In artikel 1.1.2 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2024, worden de volgende wijzigingen aangebracht:
1° aan de definities “DEFINITIES ALGEMEEN” worden de volgende definities toegevoegd:
“- CMR: kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- CMR 1A: CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- CMR 1B: CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- CMR 2: CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361.”;
2° de titel “DEFINITIES EMISSIEJAARVERSLAG (Hoofdstuk 4.1)" en de definities “geleide emissie”, “niet geleide emissie” en “totale emissie” worden opgeheven;
3° in de titel “DEFINITIES LUCHTVERONTREINIGING (hoofdstuk 2.10, deel 3, 4, 5 en 6)” wordt de zinsnede “(hoofdstuk 2.10, deel 3, 4, 5 en 6)” vervangen door de zinsnede “(deel 2, 3, 4, 5 en 6)” en in de definities “DEFINITIES LUCHTVERONTREINIGING” worden de definities “ALGEMEEN” vervangen door wat volgt:
“ALGEMENE DEFINITIES LUCHTVERONTREINIGING
1° bepalingsdrempel: het/de kleinste met een bepaalde werkwijze in een monster kwantitatief bepaalbare gehalte of concentratie van een gegeven stof die nog van nul kan worden onderscheiden;
2° beschermingszone: een geografisch afgebakende zone die vanuit milieu-oogpunt bijzonder moet worden beschermd, namelijk:
a) de natuurgebieden met wetenschappelijke waarde of natuurreservaten, vermeld in artikel 13 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en gewestplannen;
b) de bosreservaten, vermeld in het Bosdecreet van 13 juni 1990;
c) de natuurreservaten en natuurparken, vermeld in de wet van 12 juli 1973 op het natuurbehoud;
3° daggemiddelde: het gemiddelde over een periode van 24 uur op basis van geldige uur- of halfuurgemiddelden uit continue metingen;
4° diffuse emissie: niet-geleide emissie naar de lucht. Diffuse emissies kunnen afkomstig zijn van puntbronnen of oppervlaktebronnen en omvatten fugitieve en niet-fugitieve emissies;
5° emissie: het vrijkomen van verontreinigende stoffen in de atmosfeer uit een geleide of een diffuse bron;
6° fugitieve emissie: niet-geleide emissies naar de lucht als gevolg van verminderde dichtheid van apparatuur die is ontworpen of gemonteerd om dicht te zijn;
7° geleide emissie: een emissie afkomstig van een schoorsteen waarvoor bepaalde fysische kenmerken bestaan (ligging, afmetingen) en waarvan het debiet kan worden bepaald;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c7d80904f337a9ba9dcbcfe0 (cited by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
8° jaargemiddelde: het voortschrijdend gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het voortschrijdend gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een jaar;
9° maandgemiddelde: het gemiddelde van alle geldige uur- of halfuurgemiddelden in geval van continue meting, of het gemiddelde van alle meetwaarden gedurende de referentieperiode in geval van periodieke metingen die worden verkregen gedurende een maand;
10° meetwaarde: een zo nauwkeurig mogelijke benadering van de werkelijke gemiddelde concentratie of massa van een verontreinigende stof over een volledige referentieperiode;
11° niet-fugitieve emissie: andere diffuse emissie dan fugitieve emissie. Een niet-fugitieve emissie kan bijvoorbeeld voortvloeien uit atmosferische ventilatieopeningen, bulkopslag, laad- en lossystemen, vaten en tanks, open goten, bemonsteringssystemen, tankontluchting, afval, riolering en afvalwaterzuiveringsinstallaties;
12° Nm³: normaal kubieke meter, of het volume gas, dat is herleid tot de genormaliseerde temperatuur (273,15°K) en druk (101,3 kPa), na aftrek van het waterdampgehalte, tenzij anders vermeld;
13° normale bedrijfsomstandigheden: bedrijfsomstandigheden buiten de opstart- of stillegprocedures, tenzij anders vermeld;
14° referentiemeetmethode: de methode die voor de bepaling van een bepaalde parameter toegepast moet worden. De methode wordt beschreven in het compendium voor analyse van lucht (LUC), tenzij anders vermeld. Het compendium is een bundel met methoden om monsters te nemen en metingen en analyses uit te voeren, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die het referentielaboratorium van het Vlaamse Gewest gevalideerd heeft in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden. Het compendium wordt goedgekeurd bij ministerieel besluit en de inhoudstabel van het LUC wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad;
15° referentieperiode: tenzij het anders is vermeld, één uur of negentig minuten, behalve voor metingen bij discontinue productieactiviteiten, ook wel batchprocedés genoemd, waarvoor als referentieperiode de tijdsduur van de batch met een maximum van vier uur geldt;
16° schoorsteen: een structuur met een of meer afgaskanalen voor de afvoer van afgassen met het oog op de uitstoot ervan in de lucht;
17° sfeerverwarmer: vrijstaande of ingebouwde installatie waarvan de brandstof vast is en die bedoeld is om buitenshuis te verwarmen;
18° speciale beschermingszone: de volgende zones waarin de te verwachten toename van de verontreiniging ten gevolge van stedelijke en industriële ontwikkelingen moet worden beperkt of voorkomen:
a) zone Antwerpen: de gemeenten Antwerpen, Edegem, Mortsel, Schoten, Wijnegem, Wommelgem en de deelgemeenten Zwijndrecht en Burcht;
b) zone Gent: de gemeenten Destelbergen, Evergem en Gent;
c) zone Brussel-rand: de gemeenten Drogenbos, Kraainem, Machelen, Vilvoorde, Wezembeek-Oppem en Zaventem;
19° vluchtige organische stof (VOS): een organische verbinding en de fractie creosoot die bij 293,15 K een dampspanning van 0,01 kPa of meer of onder de specifieke gebruiksomstandigheden een vergelijkbare vluchtigheid heeft;
20° waarnemingsdrempel: het laagste gehalte of de laagste concentratie voor de parameter in kwestie die kan worden waargenomen.
DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een vast te stellen bevolkingsdichtheid per km2;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel. Als de alarmdrempel bereikt wordt, moeten onmiddellijk stappen gezet worden;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen ten gevolge van menselijke activiteiten;
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1ebe0114477b848cebec94ed (context by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
4° AOT40: het gesommeerde verschil (uitgedrukt in (μg/m3).uur) tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, nikkel en benzo(a)pyreen: het totale gehalte van die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om het niveau van een verontreinigende stof in de lucht te meten, te berekenen, te voorspellen of te ramen;
7° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
8° bovenste beoordelingsdrempel: een niveau waaronder het is toegestaan een combinatie van vaste metingen en modelleringstechnieken of indicatieve metingen te gebruiken om de luchtkwaliteit te beoordelen;
9° gewestelijke blootstellingsconcentratieverplichting: een niveau dat op grond van de gewestelijke gemiddelde blootstellingsindex wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen en waaraan binnen een bepaalde termijn moet worden voldaan;
10° gewestelijke gemiddelde blootstellingsindex: een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijke achtergrondlocaties die zijn verspreid over het hele grondgebied van het Vlaamse Gewest, en dat de blootstelling van de bevolking weergeeft. Het wordt gebruikt om de gewestelijke streefwaarde voor de vermindering van de blootstelling en de gewestelijke blootstellingsconcentratieverplichting te berekenen;
11° gewestelijke streefwaarde inzake vermindering van de blootstelling: een procentuele vermindering van de gemiddelde blootstelling van de bevolking van het Vlaamse Gewest die voor een referentiejaar wordt vastgesteld met het doel de schadelijke gevolgen voor de menselijke gezondheid te verminderen en die waar mogelijk binnen een bepaalde termijn moet worden bereikt;
12° grenswaarde voor luchtkwaliteit: een niveau dat op basis van wetenschappelijke kennis is vastgesteld om schadelijke gevolgen voor de gezondheid van de mens of voor het milieu in zijn geheel te voorkomen, te verhinderen of te verminderen en dat binnen een bepaalde termijn moet worden bereikt en dat, als het eenmaal is bereikt, niet meer mag worden overschreden;
13° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
14° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
15° indicatieve metingen: metingen die aan minder strikte gegevenskwaliteitsdoelstellingen dan vaste metingen voldoen;
16° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder kwetsbare bevolkingsgroepen
waaraan onmiddellijk en toereikend informatie verstrekt moet worden;
17° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
18° kritiek niveau: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld, waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
19° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden beneden een hoogte van 3000 voet, omvat;
20° langetermijndoelstelling: een niveau dat op lange termijn zou moeten worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de menselijke gezondheid en het milieu een doeltreffende bescherming te bieden;
21° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
22° lucht: de buitenlucht in de troposfeer, met uitsluiting van elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van zijn werk toegang heeft en waartoe leden van het publiek gewoonlijk geen toegang hebben;
```

### flemish-vlarem-ii-1995 p-7b40982828d8ec64ad03fa23 (context by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da)

```text
ART. 4.1.9.1.5. (vanaf )
De exploitant is gehouden het nodige te doen opdat de milieucoördinator zijn taak naar behoren kan vervullen. Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.
De milieucoördinator die een werknemer is van de exploitant, mag geen nadeel ondervinden van de taak die hij als milieucoördinator vervult. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996) ]
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (cited by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (context by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-1f71388a7e8ccff909ad58b2 (context by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 100. (vanaf 2025-12-05)
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-435db22208bd8b80c6a8ab43 (cited by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
Artikel 2, 4° tot en met 14°, artikel 4 tot en met 19, 22 tot en met 27 en 55 treden in werking op 12 december 2026.
```

### flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12 p-c3ae21bb0912d63254a90f05 (context by lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da, lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 101. (vanaf 2025-12-05)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarema-2012 p-73413d8898837e054602045c (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 1. Rekening houdend met de geldende voorwaarden voor het gebruik van bouwstoffen moeten de volgende criteria voor de samenstelling minimaal zijn vervuld om de beoogde grondstoffen te beschouwen als grondstoffen die bestemd zijn voor gebruik als bouwstof :
1° de maximale totaalconcentraties aan organische verbindingen, vermeld in bijlage VI van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, worden niet overschreden;
2° de maximale totaalconcentraties aan metalen, vermeld in bijlage VI van het VLAREBO-besluit van 14 december 2007, zijn dwingende waarden voor het onvermengd gebruik als niet-vormgegeven bouwstof en voor het vermengd gebruik in niet-vormgegeven bouwstof met druksterkte van minder dan 6,0 N/mm2;
3° de maximale uitloogbaarheidswaarden van de metalen arseen, cadmium, chroom, koper, kwik, lood, nikkel en zink, vermeld in bijlage 2.3.2.B, worden niet overschreden bij het beoogde gebruik in of als bouwstof. De uitloogbaarheidswaarden van barium, bromide, chloride, fluoride en sulfaat, vermeld in bijlage 2.3.2.B, zijn richtwaarden.
In de as van afvalverbranding en de slakken van metallurgie worden bij het beoogde gebruik in of als bouwstof de maximale uitloogbaarheidswaarden van de metalen antimoon, molybdeen, vanadium, kobalt, seleen en tin, vermeld in bijlage 2.3.2.B, niet overschreden;
4° ...;
5° het berekende totaalgehalte aan asbestvezels bedraagt maximaal 100 mg/kg droge stof;
6° de maximale gehalten aan fysische verontreinigingen zijn voor vlottende verontreinigingen 5,0 cm®/kg droge stof, voor niet-vlottende verontreinigingen 1,0% (massa/massa) en voor glas 2,0% (massa/massa);
7° de gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten zijn vrijgesteld van de dwingende waarde voor de totaalconcentratie aan metalen. Als voor elk zwaar metaal de totaalconcentratie lager is dan de waarde voor vrij gebruik van uitgegraven bodem, vermeld in bijlage V van het VLAREBO, zijn gerecycleerde granulaten en fysico-chemisch behandelde granulaten vrijgesteld van de bepaling van de uitloging van zware metalen.
§1/1. De producent van de beoogde grondstof die de dwingende waarde voor totaalconcentratie aan zware metalen of de dwingende waarde voor uitloogbaarheid aan zware metalen overschrijdt, laat onderzoek uitvoeren naar de reinigbaarheid inclusief een tweede mening door een onafhankelijke kennisinstelling. Reinigbaar betekent dat voldaan wordt aan de dwingende waarden voor totaalconcentratie en voor uitloogbaarheid van zware metalen, vermeld in paragraaf 1, en de massa van het gereinigde materiaal minstens 60% bedraagt van de massa van het inputmateriaal. De tweede mening van de onafhankelijke kennisinstelling omvat de beoordeling van het onderzoek en het eigen advies. Het onderzoek naar reinigbaarheid en de tweede mening van de onafhankelijke kennisinstelling worden toegevoegd in de aanvraag voor grondstofverklaring.
Als de beoogde grondstof reinigbaar is, moet ze eerst gereinigd worden om het statuut grondstof te verkrijgen. De niet-gereinigde beoogde grondstof komt niet in aanmerking voor de verwerking tot een vormgegeven bouwstof. Het contract tussen de producent en de reinigingsfirma wordt toegevoegd in de aanvraag voor de grondstofverklaring.
Als de beoogde grondstof niet reinigbaar is, kan ze verwerkt worden volgens een specifieke receptuur tot een niet-vormgegeven bouwstof met druksterkte van minstens 6,0 N/mm2 of tot een vormgegeven bouwstof. De receptuur wordt bij de aanvraag van de grondstofverklaring gevoegd. Bij het beoogde gebruik wordt voldaan aan de uitloogbaarheidswaarden, vermeld in paragraaf 1, 3°.
Het uitvoeren van een onderzoek naar reinigbaarheid is niet nodig voor slakken van de metallurgie, gerecycleerde granulaten en fysico-chemisch behandelde gerecycleerde granulaten.
De minister kan de minimale onderdelen van het onderzoek naar reinigbaarheid bepalen.
```

### flemish-vlarema-2012 p-b3e93b9f9c477fbc54db8730 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 2. In afwijking van paragraaf 1 hoeven de materialen, vermeld in bijlage 2.2, afdeling 2, meer bepaald asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt, niet te voldoen aan de totaalconcentratie voor de parameter minerale olie en gelden voor de polycyclische aromatische koolwaterstoffen de totaalconcentraties, vermeld in bijlage 2.3.2.A.
Om vast te stellen of voldaan wordt aan voormelde totaalconcentraties, wordt de pak-spraytest gebruikt. Als de pak-spraytest een gele verkleuring vertoont, wordt geacht dat er niet voldaan is aan de voormelde normen. Bij een onduidelijke verkleuring kan een bevestigingsproef met infraroodspectroscopie worden uitgevoerd. Als de infraroodspectroscopie duidelijke pieken vertoont, wordt geacht dat er niet voldaan is aan voormelde normen. Er mag kwalitatief getest worden met infraroodspectroscopie zonder voorafgaande pak-spraytest. Bij twijfel bepaalt een tegenproef met een chemische analyse op pak via GC-MS of de normen in bijlage 2.3.2.A niet zijn overschreden. Het eenheidsreglement voor gerecycleerde granulaten vermeldt de proefmethode en de conformiteitscontrole van de pak-spraytest..
```

### flemish-vlarema-2012 p-528e52c232ea0807b93a792e (context by lk-2079112d-23e1-48c7-b360-78926c79860f)

```text
§ 3. ...
```

### flemish-vlarema-2012 p-486e795730aa885584962b75 (context by lk-2079112d-23e1-48c7-b360-78926c79860f, lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
§1. De begrippen en definities, vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, zijn van toepassing op dit besluit.
```

### flemish-vlarema-2012 p-1779a164b4b47395d7c3a512 (cited by lk-2079112d-23e1-48c7-b360-78926c79860f, lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
§2. In dit besluit wordt verstaan onder :
1° afgedankte EEA : EEA die afvalstoffen vormen in de zin van artikel 3, 1°, van het Materialendecreet, daaronder begrepen alle onderdelen, subeenheden en verbruiksmaterialen die deel uitmaken van het product op het moment dat het wordt afgedankt;
1°/1 afvalolie : alle soorten minerale, synthetische, plantaardige of dierlijke smeerolie of industriële olie die ongeschikt is geworden voor het gebruik waarvoor ze oorspronkelijk bestemd was, zoals gebruikte olie van verbrandingsmotoren en versnellingsbakken, alsook smeerolie, olie voor turbines en hydraulische oliën;
2° ...;
3° asfaltgranulaat : granulaat dat afkomstig is van de opbraak of het frezen van asfaltverhardingen;
4° baggerspecie : baggerspecie als vermeld in artikel 2, 35°, van het Bodemdecreet;
5° band : elke volle of luchtrubberband, met inbegrip van bandages, met uitzondering van fietsbanden;
6° batterij: elk toestel dat door rechtstreekse omzetting van chemische energie verkregen elektrische energie levert, met interne of externe opslag, en dat bestaat uit een of meer niet-oplaadbare of oplaadbare batterijcellen, -modules of -pakken. Het omvat ook een batterij die is voorbereid voor hergebruik, voorbereid voor herbestemming, herbestemd of geherfabriceerd als vermeld in artikel 3, lid 1, 1), van verordening (EU) 2023/1542. Een batterij als vermeld in artikel 1, lid 5, a) en b), van de voormelde verordening, valt niet onder deze definitie;
6° /1 bedrijfsrestafval: de fractie van bedrijfsafvalstoffen die niet selectief wordt aangeboden of ingezameld;
7° behandeld zuiveringsslib : zuiveringsslib dat overeenkomstig bijlage 2.3.1.D biologisch, chemisch of thermisch behandeld is door langdurige opslag of volgens een ander geschikt procedé, om de vergistbaarheid ervan en de hygiënische bezwaren tegen het gebruik ervan aanzienlijk te verminderen;
7° /1 beheerder van een onlinemarktplaats: iedere natuurlijke persoon of rechtspersoon die, al dan niet ten bezwarende titel, een onlinemarktplaats organiseert of beheert;
8° beoefenaar van een geneeskundig beroep : iedereen, bijvoorbeeld een arts, tandarts, dierenarts of verpleegkundige, die als werknemer of zelfstandige geneeskundige of diergeneeskundige behandelingen verstrekt;
9° betongranulaat : granulaat dat afkomstig is van het breken van beton;
9° /1 beveiligde zending: een van de hiernavolgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
10° bodem : de bodem, zoals gedefinieerd in artikel 2, 1°, van het Bodemdecreet;
11° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
11° /1 bouw- en sloopafval: afvalstoffen die geproduceerd worden door bouwwerkzaamheden en afkomstig zijn van de aangewende bouwmaterialen, exclusief hun verpakkingen, of afvalstoffen die geproduceerd worden door sloop-, renovatie- en ontmantelingswerkzaamheden nadat alle losse elementen verwijderd zijn die geen deel uitmaken van de constructie;
```

### flemish-vlarema-2012 p-873fb0821dd13c858368ac09 (context by lk-2079112d-23e1-48c7-b360-78926c79860f, lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
12° bouwstof: materiaal dat, naargelang de toepassing en voor zover beschikbaar, voldoet aan bouwtechnische geharmoniseerde Europese normen of standaarden, standaardbestekken, voorschriften van de Vlaamse overheid, gestandaardiseerde bouwtechnische specificaties of andere bouwtechnische voorschriften;
13° brandstofresten: afval van reguliere brandstoffen die zijn bestemd voor het aandrijven van motoren, al dan niet vermengd met afvalolie;
14° brekerzeefzand : zand dat afkomstig is van het zeven, voorafgaand aan het breken van puin met uitzondering van asfaltpuin en freesasfalt;
15° calorische waarde : stookwaarde bij constante druk of onderste verbrandingswaarde nat;
15/1° categorie 3-materiaal: categorie 3-materiaal als vermeld in artikel 10 van de verordening (EG) 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van verordening (EG) nr. 1774/2002;
15°/2 CMA: compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet als vermeld in het VLAREL
16° compost : het stabiele, gehygiëniseerde en humusrijke eindproduct van de compostering van selectief ingezameld organisch-biologisch afval en ander biologisch materiaal;
17° compostering : gecontroleerd proces waarbij in aanwezigheid van zuurstof, door natuurlijke opwarming als gevolg van microbiële afbraakprocessen, organisch-biologisch afval en organisch-biologisch materiaal onder gecontroleerde omstandigheden worden omgezet in een gehygiëniseerd, gestabiliseerd en gehomogeniseerd product dat als bodemverbeterend middel kan worden gebruikt. Het composteerproces kan voorafgegaan worden door een anaerobe vergistingsstap;
18° recyclagepark : een met toepassing van titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid vergunde inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde gesorteerde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
19° dierlijke en plantaardige vetten en oliën : alle eetbare dierlijke of plantaardige oliën en vetten, en een mengsel ervan, die geschikt zijn om aangewend te worden bij het frituren van voedingsmiddelen, als vermeld in het koninklijk besluit van 22 januari 1988 betreffende het gebruik van eetbare oliën en voedingsvetten bij het frituren van voedingsmiddelen, door huishoudens of professionele gebruikers;
20° digestaat : het eindproduct van de anaerobe vergisting van selectief ingezameld organisch-biologisch afval, eventueel samen met mest of energiegewassen, met inbegrip van de nabehandeling;
21° drukwerk : dagbladen, weekbladen, maandbladen, tijdschriften, periodieken, gratis regionale pers, gratis publicaties, telefoongidsen en reclamedrukwerk die verdeeld worden in het Vlaamse Gewest;
22° eindverkoper : iedere natuurlijke persoon of rechtspersoon die in het Vlaamse Gewest producten te koop aanbiedt aan de consument;
23° elektrische en elektronische apparatuur, afgekort EEA: apparaten die om naar behoren te werken, afhankelijk zijn van elektrische stromen of elektromagnetische velden en apparaten voor het opwekken, overbrengen en meten van die stromen en velden, die bedoeld zijn voor gebruik met een spanning van maximaal 1000 volt bij wisselstroom en 1500 volt bij gelijkstroom en die onderworpen zijn aan de aanvaardingsplicht, vermeld in artikel 3.4.4.1;
23° /1 elektronische melding: elke melding die voldoet aan de voorwaarden, vermeld in artikel 2281 van het Burgerlijk Wetboek, via de elektronische webloketten op de website van de OVAM;
24° EURAL-code : een code uit de lijst van afvalstoffen, vermeld in bijlage 2.1;
25° financieringsovereenkomst: een lenings-, lease-, huur- of afbetalingsovereenkomst of een regeling met betrekking tot enig product, ongeacht of volgens die overeenkomst of regeling, dan wel volgens een aanvullende overeenkomst of regeling, eigendomsoverdracht van het product zal of kan plaatsvinden;
25° /1 folies: folies die worden gebruikt als secundaire verpakking of tertiaire verpakking;
25°/2 gehalte gerecycleerde kunststoffen, uitgedrukt in procent: het gehalte aan gerecycleerde kunststoffen in een materiaal of product wordt bepaald als de verhouding van de massa gerecycleerde kunststoffen tot de totale massa kunststoffen in het materiaal of product, vermenigvuldigd met 100;
25°/3 gemengd bouw- en sloopafval: de fractie van het bouw- en sloopafval die niet gescheiden wordt aangeboden of ingezameld;
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (context by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
```

### flemish-vlarema-2012 p-f441822c886667e5c51e502e (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
De kunstgrasvelden moeten worden aangelegd op een onderlaag die duidelijk herkenbaar gescheiden wordt van de onderliggende bodem die van nature aanwezig is. Het kunstgrasveld en de onderlaag worden zo ontworpen dat de uitloging van schadelijke stoffen in de bodem maximaal wordt voorkomen. De minister kan normen vastleggen voor de uitloging van schadelijke stoffen uit het kunstgrasveld en de onderlaag. De minister kan ook termijnen vastleggen waarbinnen bestaande kunstgrasvelden moeten voldoen aan de uitlogingsnormen.
```

### flemish-vlarema-2012 p-6e4ad417eefd9577e6f55fb0 (cited by lk-394430ff-54aa-450b-a0c7-e4f68cf480d6)

```text
De kunstgrasvelden, ingestrooid met rubbergranulaat van gerecycleerde afvalbanden, moeten altijd vrij van rottend plantenafval worden gehouden.
Het rubbergranulaat dat verspreid raakt in de omgeving rond het kunstgrasveld, moet regelmatig worden opgeveegd en opgeruimd.
```

### flemish-vlarema-2012 p-d2b4063b6d78b088cb2d3335 (context by lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
De exploitant van de havenontvangstvoorziening zorgt ervoor dat alle personeelsleden de nodige opleiding krijgen om de kennis te vergaren die onontbeerlijk is voor het verrichten van hun werkzaamheden op het gebied van afvalbeheer, met bijzondere aandacht voor de gezondheids- en veiligheidsaspecten van het werken met gevaarlijke stoffen. De exploitant van de havenontvangstvoorziening zorgt er ook voor dat de opleidingseisen regelmatig worden geactualiseerd om aan de uitdagingen van technologische innovatie tegemoet te komen.
```

### flemish-vlarema-2012 p-5f5fb814d78e752213de96a3 (cited by lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
Afvaloliën met uiteenlopende eigenschappen mogen niet worden gemengd met elkaar en met andere soorten afval of stoffen, als dat mengen een belemmering vormt voor de regeneratie ervan of voor andere recyclinghandelingen die gelijkwaardige of betere algehele milieuresultaten opleveren dan regeneratie.
```

### flemish-vlarema-2012 p-cc1655a4545b7c3058d75e9e (context by lk-5cc97ebc-1d0f-4615-a917-b32d4aba77d9)

```text
Afgedankte matrassen worden droog ingezameld, opgeslagen en getransporteerd.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-aecd6a1302ac1db62410f4d5 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
39° in rubriek 2.3.14 wordt in kolom 2 de zinsnede “, 2.3.9” opgeheven en wordt in kolom 6 de letter “P” vervangen door de code “M2”;
40° rubriek 2.4.1 tot en met 2.4.7 worden vervangen door wat volgt:
“
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten
| a) | biologische behandeling | 1 | G,M,O,T,X | A | M1 | B,S
| b) | fysisch-chemische behandeling | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | 1 | E,G,O,M,T, X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | 1 | E,G,O,M,T, X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | biologische behandeling, zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-dd3808e7ed91887bf250ed8b (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | ,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | […]
e) | niet-gevaarlijke huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
f) | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | 1 | M,O,T | B | M2 | A
g) | vast niet-risicohoudend medisch afval | 1 | G,M,O,T | B | M2
h) | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | 1 | G,M,O,T | A | M2 | A
i) | krengen in dierencrematoria | 1 | G,M,O,T
j) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
k) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
l) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | B | M2 | A
m) | waterzuiveringsslib | 1 | M,O,T | B | M2 | A
Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)
2.3.4.2. | opslag en meeverbranding van:
```

### flemish-vlarem-ii-1995 p-c2e5a875ecacf82f577f2af0 (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
a) | biomassa-afval :
1° | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
2° | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
1° tot en met 5 MW | 2 | M,O,T
2° meer dan 5 MW | 1 | M,O,T | B | M2
b) | verontreinigd behandeld houtafval | 1 | M,O,T | B | M2 | A
c) | afgewerkte olie | 1 | M,O,T | B | M2 | A
d) | andere niet-gevaarlijke afvalstoffen | 1 | M,O,T | B | M2 | A
e) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | A
f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | 1 | G,M,O,T | | | A
g) | Waterzuiveringsslib | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
a) | categorie 3: stortplaats voor inerte afvalstoffen
1° | stortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
2° | monostortplaats voor inerte afvalstoffen | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-1995 p-cce8b40abf008f8f3e1456a2 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
1° | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | 1 | G,O,W | A | M2 | B
2° | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | 1 | G,O,W | A | M2 | B
3° | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | 1 | G,O,W | A | M2 | B
4° | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | 1 | G,O,W | A | M2 | B
5° | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | 1 | G,O,W | A | M2 | B
6° | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | 1 | G,O,W | A | M2 | B
c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
1° | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | 1 | G,O,W | A | M2 | B
2° | monostortplaats voor gevaarlijke afvalstoffen | 1 | G,O,W | A | M2 | B
3° | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | 1 | G,O,W | B | M2 | B
4° | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
a) | monostortplaatsen voor bagger- of ruimingsspecie | 1 | N,O,W | B | M2 | A
b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | 2 | O,T
c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | 2 | O,T | | | A
d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
2.3.10. | […]
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
§3. Als een installatie een belangrijke wijziging ondergaat, of als een installatie na een belangrijke wijziging voor het eerst onder de bepalingen van dit hoofdstuk valt, of als voor een wijziging een nieuwe vergunning moet worden verleend overeenkomstig de bepalingen van het decreet van 25 april 2014, gelden voor het deel van de installatie dat de belangrijke wijziging ondergaat, de voorwaarden voor nieuwe installaties.
Art. Toelichting (vanaf 2026-11-03)
BIJLAGE 1.
INDELINGSLIJST
Lijst, vastgesteld overeenkomstig artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, die bestaat uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten waarvan de exploitatie ernstige risico’s of hinder voor de mens en het milieu kunnen inhouden.
De inrichtingen en activiteiten die opgenomen zijn in deze lijst, worden als hinderlijk ingedeeld in drie klassen, aangegeven in de derde kolom van de onderstaande tabel. De inrichtingen of activiteiten van de eerste klasse brengen de grootste risico’s of hinder mee. De inrichtingen of activiteiten van de derde klasse brengen de minste risico’s of hinder mee.
De drempelwaarden, vermeld in de indelingslijst, hebben in het algemeen betrekking op de productiecapaciteit of op het vermogen. Als een exploitant in dezelfde ingedeelde inrichting of activiteit op een bepaalde locatie verscheidene inrichtingen of activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de inrichtingen of activiteiten bij elkaar opgeteld.
Onderzoeksactiviteiten, ontwikkelingsactiviteiten of het testen van nieuwe producten en processen worden geacht niet ingedeeld te zijn:
1° onder een rubriek met de vermelding X of Y;
2° onder de rubriek 59.
Verklaring van de symbolen die gebruikt worden in kolom 4 tot en met 7:
Kolom 4 "opmerkingen"
E =inrichtingof activiteit waarvoor het Vlaams Energie- en Klimaatagentschap advies verstrekt
G = inrichting of activiteit waarvoor het Departement Zorg, advies verstrekt
M = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering over het afvalwater of voor advisering over lucht, advies verstrekt
O = inrichting of activiteit waarvoor de Openbare Vlaamse Afvalstoffenmaatschappij advies verstrekt
T = inrichting of activiteit waarvoor een tijdelijke vergunning kan worden verkregen
W = inrichting of activiteit waarvoor de entiteit van de Vlaamse Milieumaatschappij, bevoegd voor advisering grondwater, advies verstrekt
N = inrichting of activiteit waarvoor de afdeling, bevoegd voor natuurlijke rijkdommen, advies verstrekt
X = GPBV-installatie als vermeld in artikel 5.1.1, 6°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
```

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
Y = een BKG-installatie als vermeld in artikel 49, tweede lid, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Als blijkt dat een Y-rubriek van toepassing is, behoren alle eenheden waarin brandstoffen worden verbrand, met uitzondering van eenheden voor de verbranding van gevaarlijke afvalstoffen of stedelijk afval, tot de BKG-installatie. Onder verbranden wordt het oxideren van brandstoffen, ongeacht de wijze waarop de warmte, de elektrische of de mechanische energie die tijdens dat proces vrijkomt wordt gebruikt, en andere rechtstreeks daarmee verband houdende activiteiten, met inbegrip van rookgasreiniging, verstaan.
De subindexen hebben betrekking op het soort broeikasgas waarvoor de verplichtingen, vermeld in titel II van het VLAREM, gelden:
a) Yk heeft betrekking op de emissies van koolstofdioxide (CO2);
b) Ym heeft betrekking op de emissies van methaan (CH4);
c) Yd heeft betrekking op de emissies van distikstofoxide (N2O);
d) Yf heeft betrekking op de emissies van fluorkoolwaterstoffen (HFK’s);
e) Yp heeft betrekking op de emissies van perfluorkoolstoffen (PFK’s);
f) Yz heeft betrekking op de emissies van zwavelhexafluoride (SF6).
Installaties waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad , worden geacht niet ingedeeld te zijn met de vermelding Y. Het voldoen aan deze criteria wordt aangetoond door een bewijs van duurzaamheid als vermeld in artikel 4.10.1.5, §2bis, eerste lid, of voor biomassa die wordt gebruikt van 1 januari 2026 tot en met 31 december 2026 als vermeld in artikel 4.10.1.5, §2bis, tweede lid.
Rubrieken, aangeduid met de letter Y, kunnen overlappen met andere rubrieken.
Als het totale nominaal thermisch ingangsvermogen van een installatie wordt berekend met betrekking tot een rubriek die aangeduid is met de vermelding Y, wordt het nominaal thermisch ingangsvermogen van alle technische eenheden die deel uitmaken van de installatie en waarin brandstoffen worden verbrand, bij elkaar opgeteld. Die eenheden kunnen onder andere alle soorten stook- of verwarmingsketels, branders, turbines, verwarmingstoestellen, (smelt)ovens, verbrandingsovens, gloeiovens, draai- of keramiekovens, droog- en bakovens, drogers, motoren, brandstofcellen, chemische looping-verbrandingseenheden, fakkels en thermische of katalytische naverbranders omvatten. Eenheden met een nominaal thermisch ingangsvermogen van minder dan 3 MW en eenheden waarbij in de voorbije vijfjarige periode, als vermeld in artikel 11, lid 1, tweede alinea van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, gemiddeld meer dan 95% van de totale gemiddelde broeikasgasemissies bestaat uit emissies als gevolg van de verbranding van biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad, worden bij de berekening buiten beschouwing gelaten.
Biomassa wordt onder deze hoofding steeds geïnterpreteerd als biomassa die voldoet aan de criteria die zijn vastgesteld op grond van artikel 14 van de Richtlijn 2003/87/EG van het Europees Parlement en de Raad.
Kolom 5 "coördinator"
A = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het eerste niveau moet worden aangesteld
B = inrichting of activiteit waarvoor overeenkomstig dit besluit een milieucoördinator van het tweede niveau moet worden aangesteld
N = inrichting of activiteit waarvoor overeenkomstig dit besluit vrijstelling is verleend van de verplichting tot aanstelling van een milieucoördinator
Kolom 6 "milieubeheersystemen"
M1 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen dat gecontroleerd is door een externe auditor
M2 = inrichting of activiteit waarvoor de exploitant conform artikel 3.3.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid verplicht is om een milieubeheersysteem toe te passen
Kolom 7 “VLAREBO”
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-bbe07675-b935-4698-8625-d16b68fe8b43)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-92aed85c975801910d0c3d5c (context by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§5. De milieucoördinator heeft drie jaar voorafgaand aan de aanstelling geen strafrechtelijke veroordeling opgelopen voor overtredingen die verband houden met de uitvoering van de taken van de milieucoördinator.
De milieucoördinator oefent in de hoedanigheid van overheidspersoneel geen adviserende, toezichthoudende of beslissende functie uit die betrekking kan hebben op de aanstelling of taken als milieucoördinator. Dat geldt niet voor werknemers van een vereniging van gemeenten met betrekking tot ingedeelde inrichtingen of activiteiten die geëxploiteerd worden door de gemeenten die bij die vereniging aangesloten zijn, of door een instelling die of bestuur dat onder die gemeenten ressorteert.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-6c3cb87c9dc7cd0267fd6008 (cited by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§6. Als de milieucoördinator een werknemer is van de exploitant, beschikt die voor de uitvoering van de taken als milieucoördinator over een verzekering burgerrechtelijke aansprakelijkheid. De exploitant neemt de kosten van de verzekering burgerrechtelijke aansprakelijkheid voor eigen rekening.
Als de milieucoördinator geen werknemer is van de exploitant, beschikt die over een verzekering burgerrechtelijke aansprakelijkheid, inclusief beroepsaansprakelijkheid.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-4dd1354f5f6240e667e752e2 (context by lk-dfab9e5d-a879-477a-96cd-3585ea3241a5)

```text
§7. De milieucoördinator past de normen en codes van goede praktijk toe die voor de uitvoering van de taken in het Vlaamse Gewest van toepassing zijn.
De documenten die de milieucoördinator aflevert, zijn voldoende duidelijk en uitgebreid zodat het uit de lezing ervan mogelijk is om minstens na te gaan of aan de reglementaire voorschriften is voldaan. De verslagen van de trimestriële controles en de jaarverslagen worden ondertekend door de milieucoördinator.
Het is de milieucoördinator verboden vertrouwelijke gegevens kenbaar te maken aan derden, zelfs na het beëindigen van de functie, waarvan die ten gevolge van de opdrachten kennis heeft gekregen.
De milieucoördinator voert de taken kwalitatief goed uit. De milieucoördinator neemt daarbij een objectieve en onafhankelijke houding aan.
```

### flemish-vlarem-ii-1995 p-520caf2b9b3d1fac073b4ddb (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 6.8.5.1. (vanaf 2016-09-05)
De terugwinning van gefluoreerde broeikasgassen uit klimaatregelingsapparatuur in motorvoertuigen die onder het toepassingsgebied, vermeld in artikel 1 van verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen, vallen, mag alleen uitgevoerd worden door een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen als vermeld in artikel 17/5, 2°, van het VLAREL, op voorwaarde dat de terugwinning uitgevoerd wordt onder toezicht van een erkende technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (cited by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (context by lk-e8766b27-bd12-4e53-a648-304a842fd507)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-715f6ec62930308a40fbe6e4 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.3. De exploitant voert jaarlijks een deskundige, onafhankelijke en objectieve beoordeling uit van het milieubeheersysteem. Deze beoordeling gebeurt aan de hand van het jaarlijkse verslag van de milieucoördinator, vermeld in artikel 4.1.9.2.3, §3.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, vindt de beoordeling, vermeld in het eerst lid, voor het eerst uiterlijk plaats in 2028.
Voor een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M2 is aangeduid, vindt de beoordeling, vermeld in het eerste lid, voor het eerst uiterlijk plaats in 2029.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-32a36c8c864e229a3cbf978c (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.4. §1. Het milieubeheersysteem van een inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, wordt ten minste driejaarlijks en voor het eerst uiterlijk op 1 juli 2027 onderworpen aan een externe audit.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-de873ac9a6863cdfaed9b2b3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
§2. De externe audit, vermeld in paragraaf 1, gaat na of het milieubeheersysteem en de uitvoering ervan conform artikel 4.1.9.3.2 is en, in voorkomend geval, conform artikel 2.4.1 van titel III van het VLAREM van 16 mei 2014.
De externe auditor is een van de volgende instanties of personen:
1° een conformiteitsbeoordelingsinstantie die overeenkomstig Verordening (EG) nr. 765/2008 van het Europees Parlement en de Raad van 9 juli 2008 tot vaststelling van de eisen inzake accreditatie en markttoezicht betreffende het verhandelen van producten en tot intrekking van Verordening (EEG) nr. 339/93, is geaccrediteerd als certificatie-instelling voor managementsystemen;
2° een natuurlijke of rechtspersoon die overeenkomstig artikel 2, lid 20, van Verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie een vergunning als milieuverificateur heeft verkregen.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-5236ee39aa5ceed87a2df75f (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.3.5. De exploitant van een ingedeelde inrichting of activiteit met een inrichting of activiteit die in de zesde kolom van de indelingslijst met de code M1 is aangeduid, rapporteert jaarlijks in het milieujaarverslag, vermeld in afdeling 4.1.8 over de vorderingen bij de verwezenlijking van de milieubeleidsdoelstellingen, vermeld in artikel 4.1.9.3.2.
Onderafdeling 4.1.9.4. EMAS-registratie
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-1e6806025bfe1e9c1da96a6a (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
Art. 4.1.9.4.1. Voor de toepassing in het Vlaamse Gewest van de EMAS-verordening van 25 november 2009, en rekening houdend met het samenwerkingsakkoord van 12 mei 2017 tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijke Gewest betreffende de uitvoering van deze verordening wordt voor het Vlaamse Gewest het Departement Omgeving aangewezen als bevoegde instantie die belast is met de registratie van de organisaties, de weigering en de vernieuwing van de registraties, de inschrijving, schorsing of schrapping van de organisaties uit het register, alsook met de toepassing van de voorschriften voor het registratieproces, vermeld in artikel 12 van de vermelde verordening, en de uitvoering van alle overige opdrachten die ingevolge de vermelde verordening van de bevoegde instantie worden verwacht.
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-c5248df489af2d1375c21406 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| c) | vervaardigen van papier op basis van oud papier (meer dan 60%) met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| d) | vervaardigen van speciaal papier en karton, met een geïnstalleerde totale drijfkracht van:
| | 1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig in een industriegebied ligt | 3 | | | | O
| | | b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 3 | | | | O
| | 2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| | | b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 2 | | | | A
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | M | A | M2 | A
| | - | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | M | A | M2 | A
| e) | de fabricage, in industriële installaties, van papier of karton met een productiecapaciteit van meer dan 20 ton per dag (Er kan overlapping zijn met rubriek a) tot en met d).) | 1 | E,M,X,Yk | A | M1 | O,S
”;
154° in rubriek 34.1, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
155° in rubriek 34.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-05130386804cfc4eac28da1d (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
156° in rubriek 36.1 en 36.2 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
157° rubriek 36.3, 2°, wordt opgeheven;
158° in rubriek 38.1 wordt aan kolom 6 de code “M2” toegevoegd;
159° in rubriek 39.5, 2°, wordt aan kolom 6 de code “M2” toegevoegd;
160° in rubriek 41.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
161° in rubriek 41.4, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
162° in rubriek 41.7 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
163° in rubriek 41.9, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
164° in rubriek 41.10 wordt in kolom 2 tussen de woorden “of het verven” en de woorden “van textielvezels” de woorden “of afwerken” ingevoegd en wordt in kolom 6 de letter “P” vervangen door de code “M1”;
165° rubriek 41.11 wordt opgeheven;
166° in rubriek 42.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
167° in rubriek 42.2.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
168° in rubriek 42.2.2 wordt in kolom 6 de letter “P” vervangen door de code “M1”;
169° in rubriek 42.5 wordt aan kolom 6 de code “M2” toegevoegd;
170° in rubriek 43.1, 3°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
171° in rubriek 43.3, 1°, wordt in kolom 6 de letter “P” vervangen door de code “M2”;
172° in rubriek 43.3, 2°, wordt in kolom 6 de letter “P” vervangen door de code “M1”;
173° in rubriek 43.4 wordt aan kolom 6 de code “M1” toegevoegd;
174° in rubriek 44.1 wordt in kolom 6 de letter “P” vervangen door de code “M2”;
175° in rubriek 44.2, 3° a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
```

### flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01 p-80a4412a3e8a5f147a7c178e (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
176° rubriek 45.1 wordt vervangen door wat volgt:
“
45.1. | De exploitatie van slachthuizen:
| a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
| | 1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
| | 2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
| b) | voor pluimvee en konijnen:
| | 1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
| | 2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
| c) | rituele slachtingen in het kader van godsdienstbeleving | 3
| d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
”;
177° in rubriek 45.2, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
178° in rubriek 45.3, 3°, a) en b), wordt in kolom 6 de letter “P” vervangen door de code “M2”;
179° in rubriek 45.4 wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
180° in rubriek 45.5, wordt in kolom 6 de letter “P” telkens vervangen door de code “M2”;
181° rubriek 45.6, a), 3°, wordt vervangen door wat volgt:
“
| | 3° | a) | meer dan 1000 kW, als de inrichting volledig in een industriegebied ligt | 1 | | B | M2
| | | b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk in een ander gebied dan industriegebied ligt | 1 | | B | M2
```

### flemish-vlarem-ii-1995 p-865393b7d344774e52d9f749 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
42.1. | automobielfabrieken en assemblagebedrijven en fabrieken van automobielmotoren (transportmiddelen, zoals personenwagens, autobussen, tractoren, opleggers) | 1 | M | B | M2 | A
42.2. | Scheepswerven
42.2.1. | Scheepswerven | 1 | M | B | M2 | A
42.2.2. | inrichtingen voor het bouwen van, en het verven of de verwijdering van verf van schepen met een capaciteit voor schepen van 100 m lang of langer opmerking: Er kan een overlapping zijn met subrubriek 42.2.1. | 1 | M | A | M1 | A
42.3. | inrichtingen voor de bouw en reparatie van luchtvaartuigen | 1 | | B | | A
42.4. | inrichtingen voor het vervaardigen en assembleren van rijwielen en motorrijwielen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
42.5. | Spoorwegmaterieelfabrieken | 1 | | B | M2 | A
43. | Stookinstallaties opmerking: Stookinstallaties waarin afvalstoffen worden verwerkt of worden verbrand, zijn zowel ingedeeld in rubriek 2.3.4 als in 43.
43.1. | het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerkingen:
1° | a) | 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas | 3
b) | 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas | 3
c) | 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b) | 3
2° | a) | meer dan 2000 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, a) of b) | 2
b) | meer dan 500 kW tot en met 5000 kW, als het een inrichting betreft als vermeld in 1°, c) | 2
3° | meer dan 5000 kW | 1 | M | B | M2 | A
43.2. | […]
```

### flemish-vlarem-ii-1995 p-e1fe4bcb45eb84aa382d5bc3 (cited by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
43.3. | het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van: opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1 en 43.4.
1° | meer dan 20 MW tot 50 MW | 1 | M,E | B | M2 | A
2° | 50 MW of meer | 1 | M,E,X | B | M1 | A,S
43.4. | installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of stedelijk afval opmerking: Er kan overlapping zijn met rubriek 2.3.4, 31.1, 43.1, 43.2 en 43.3. | 1 | M, Yk | | M1 | A
44. | Vetten, wassen, oliën, paraffine, glycerine, stearine, harsen en andere niet voor voeding bestemde soortgelijke producten (zie ook rubriek 2.1.1)
44.1. | vetsmelterijen met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 200 kW | 2
2° | meer dan 200 kW | 1 | M | B | M2 | A
44.2. | andere inrichtingen voor het vervaardigen of behandelen van plantaardige of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen dan de inrichtingen, vermeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
44.3. | opslagplaatsen voor vetten, wassen, oliën of andere niet-eetbare vetstoffen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T
45. | Voedings- en genotmiddelenindustrie (opslag, bewerking of verwerking van dierlijke en plantaardige producten)
45.1. | De exploitatie van slachthuizen:
a) | voor andere slachtdieren dan de slachtdieren, vermeld in b)
1) | met een productiecapaciteit van maximaal 5 ton per dag geslachte dieren | 2 | G
```

### flemish-vlarem-ii-1995 p-522f84e840016a5a2a340408 (context by lk-ef8e8038-e9f7-4572-aff7-cbf1a3f86c8c)

```text
2) | met een productiecapaciteit van meer dan 5 ton tot en met 50 ton per dag geslachte dieren | 1 | G | B | M2 | O
b) | voor pluimvee en konijnen:
1° vanaf 100 tot en met 1000 dieren per dag | 2 | G
2° meer dan 1000 dieren per dag | 1 | G | B | M2 | O
c) | rituele slachtingen in het kader van godsdienstbeleving | 3
d) | met een productiecapaciteit van meer dan 50 ton per dag geslachte dieren. Er kan overlapping zijn met b) en c). | 1 | G,M,X | A | M1 | O,S
45.2. | smelterijen van voedingsvetten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
45.3. | inrichtingen voor het bereiden van voedingsvetten van plantaardige of dierlijke oorsprong: oliën, vetten, margarines, gelatine enzovoort, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | M | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | M | B | M2 | A
```

