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
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-13ad73d3-237a-4805-87bd-f5a3e969304b

- inputSha256: `591dbf58c3590233634c32056c12f6b9aae96a91b8c97eae2194c55af45f6f72`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (cited), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (cited), flemish-vlarem-ii-1995/p-c887dee5735b115249c84479 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13ad73d3-237a-4805-87bd-f5a3e969304b","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 1, first sentence (geotechnical borings for soil-stability investigation, added from 4 October 2014): from 1 January 2015 the borings are carried out by drilling companies recognised under VLAREL for the discipline 'artikel 6, 7°, c)'; in the archived VLAREL that point is the fire-protection equipment company, while stability and geotechnical borings are discipline 3) of the drilling company of art. 6, 7°, a), which excludes Soil Decree borings, foundation borings, drainage, hand borings and horizontal borings not subject to a permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c)."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-0783415fc995ea87fa41d188","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:"},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;"}],"actor":{"text":"Whoever has geotechnical borings for soil-stability investigation carried out, and the company that carries them out. The point names no addressee; the actor is inferred.","evidenceIds":["e1","e7"]},"action":{"text":"Has the geotechnical borings carried out from 1 January 2015 only by a drilling company recognised under VLAREL. The annex names the discipline of 'artikel 6, 7°, c)'; the matching discipline in the archived VLAREL is art. 6, 7°, a), 3) (stability and geotechnical borings), which is also the reference used by art. 5.55.1.2 for classified borings.","evidenceIds":["e7","e9","e10","e12"]},"conditions":[{"text":"Chapter 4 of annex 5.53.1 concerns geotechnical borings for the investigation of soil stability, including continuous and discontinuous sampling and borings for placing piezometers, pore-pressure meters, earth-pressure meters, inclinometers and extensometers.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is the code of good practice for drilling, operating and closing groundwater wells to which art. 5.55.1.2 (classified borings of rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings) refer. Rubric 55.1 leaves geotechnical borings for soil stability down to 2.5 m below ground level unclassified, and deeper ones as well when they lie outside protection zone type III (annex 1, version from 3 November 2026); such unclassified borings fall under chapter 6.9, which applies to non-classified groundwater extractions and borings (art. 6.9.0.1). Chapter 4 itself does not name the article through which it applies.","evidenceIds":["e4","e5","e6","e15"]}],"exceptions":[{"text":"VLAREL art. 6, 7°, a) (version from 11 December 2026) excludes from the scope of the drilling-company disciplines borings carried out under the Soil Decree and its implementing decrees, foundation borings, drainage, hand borings and horizontal borings in so far as these are not subject to a permit; discipline 3) also excludes stability and geotechnical borings of rubrics 55.2 and 55.3. Annex chapter 4 itself states no exclusion; art. 5.55.1.2 and art. 6.9.1.1 require the recognised driller only for activities not excluded from the scope of art. 6, 7°, a).","evidenceIds":["e8","e9","e12"]}],"timing":[{"text":"From 1 January 2015.","evidenceIds":["e7"]},{"text":"Chapters 3 to 5 were added to annex 5.53.1 with effect from 4 October 2014 by the Flemish government decree of 16 May 2014, art. 568, according to the Codex amendment note; the archived consolidated passage carries the version marker of 1 October 2019.","evidenceIds":["e2","e3","e13","e14"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); annex 5.53.1 chapter 4 is printed inside the list of amendments of the annex, with the closing note of the decree of 16 May 2014, art. 568. The same chapter 4 wording is in the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not read. ISO 22475-1:2006, ISO/TS 22475-2:2006, ISO 17025 and chapter 22 of standard specification SB260 are not archived.","CURRENCY: the annex still reads 'artikel 6, 7°, c)'. In the archived VLAREL (versions from 1 January 2026, 11 December 2026 and 1 January 2027) art. 6, 7°, c) is the company for fire-protection equipment, and stability and geotechnical borings are discipline 3) of art. 6, 7°, a). The VLAREL version from 1 January 2027 (p-ae87c213ab2f86a7df251f40, p-62eea6bc0b13542b0a4da616) keeps the same wording of 7°, a), 3) and c). The reference in the annex is read as outdated; the archived text contains no correction of it. VLAREL discipline details are in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b.","Whether horizontal borings are the only borings that the words 'voor zover die niet vergunningsplichtig zijn' qualify is not stated.","Parallel requirements in the articles: lk-7535fbb8-0f35-422e-98fe-82fa10096346 (art. 5.55.1.2, classified borings) and lk-c13acc08-3737-4e12-88ab-5babd6f4b188 (art. 6.9.1.1, non-classified borings). The staffing and quality-system requirements of chapter 4 are lk-17203221-bdae-40c2-9801-5a1115038f3b and lk-cceb7b8a-6c00-4faa-a499-561843c0c13e.","LR5 improvement 2026-12-25: new record for annex 5.53.1, chapter 4, point 1, first sentence; the binding articles, the VLAREL exclusions and the outdated discipline reference are stated.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697","evidenceIds":["e7"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 1, first sentence (recognised drilling company)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e7","e1","e2","e3","e4","e5","e8","e9","e10","e12","e13","e14","e15","e16","e17","e18","e19"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 55.1 of the classification list, which the record uses to show which borings are classified, is archived in the version from 3 November 2026. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to annex 5.53.1 from 4 October 2014, and the archived versions of arts. 5.55.1.2 and 6.9.1.1, which make the annex binding, start on 6 October 2024. The duty therefore applied before 3 November 2026. The exclusions in VLAREL art. 6, 7°, a) are quoted in the version from 11 December 2026; the version from 1 January 2026 has the same words. The date 1 January 2015 in the annex is when the recognition requirement started."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b

- inputSha256: `60374b0a3fe1dd0c012b1ae3dfd9182ca09f3b2cf02c5ee048917b436c957fba`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 3 (geotechnical borings for ground-stability investigation, version from 1 October 2019): when drilling in sand below the groundwater level, the water level in the borehole is kept about equal to the groundwater level to prevent soil rising in the casing; where artesian groundwater occurs, it is set sufficiently higher than the groundwater level","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person; point 1 of chapter 4 requires a drilling company recognised under VLAREL (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697).","evidenceIds":["e1","e5"]},"action":{"text":"Keeps the water level in the borehole about equal to the groundwater level to prevent soil rising in the casing; where artesian groundwater occurs, sets the water level in the borehole sufficiently higher than the groundwater level.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e3","e4"]},{"text":"Only when drilling in sand below the groundwater level; the higher level applies where artesian groundwater occurs.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Chapter 4 also requires execution in accordance with ISO 22475-1:2006, ISO/TS 22475-2:2006 and chapter 22 of standard specification SB260; these documents are not archived and were not read.","Other requirements of chapter 4: point 1 in lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697, point 5 in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, point 6 in lk-a120f31b-fff7-4e1e-87d4-d856975f6961, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 and lk-98d52685-15c2-439f-ae59-63b42699ae2f; points 2 to 4 in lk-b1e36ba8-b287-4a03-b3e9-3d3fab43f93b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-d0e95208-351f-439d-95fc-994af5bd74d0 and lk-e7c36bd7-a464-4495-84d0-b7f399a96cdd.","The text does not quantify 'ongeveer gelijk' or 'voldoende hoger'.","LR5 improvement 2026-12-25: split from the compound record lk-71ca146c-b2fa-4d7f-8918-9f212466083d, which joined points 2, 3 and 4 of annex 5.53.1, chapter 4; this record states point 3 (borehole water level when drilling in sand below the groundwater level). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-71ca146c-b2fa-4d7f-8918-9f212466083d","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 3 (borehole water level when drilling in sand below the groundwater level)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-17203221-bdae-40c2-9801-5a1115038f3b

- inputSha256: `6cc6f568e378a5146cbbf62ac7b4bb70229c46b56c2a22c309d3bc7d275039a7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (cited), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-1995/p-c887dee5735b115249c84479 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17203221-bdae-40c2-9801-5a1115038f3b","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 1, second paragraph (geotechnical borings for soil-stability investigation, added from 4 October 2014): the company that carries out the borings employs enough trained and qualified staff to guarantee the quality of the boring, the sample handling and the description of boring and samples, and the contractor employs at least one expert specialised in geotechnics who supervises the fieldwork (see ISO/TS 22475-2:2006)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006)."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"}],"actor":{"text":"The company that carries out the geotechnical borings (the contractor, 'opdrachtnemer').","evidenceIds":["e7"]},"action":{"text":"Employs enough trained and qualified staff to guarantee the quality of the boring, the sample handling and the description of the boring and the samples, and employs at least one expert specialised in geotechnics who is in charge of supervising the fieldwork.","evidenceIds":["e7"]},"conditions":[{"text":"Chapter 4 of annex 5.53.1 concerns geotechnical borings for the investigation of soil stability, including continuous and discontinuous sampling and borings for placing piezometers, pore-pressure meters, earth-pressure meters, inclinometers and extensometers.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is the code of good practice for drilling, operating and closing groundwater wells to which art. 5.55.1.2 (classified borings of rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings) refer. Rubric 55.1 leaves geotechnical borings for soil stability down to 2.5 m below ground level unclassified, and deeper ones as well when they lie outside protection zone type III (annex 1, version from 3 November 2026); such unclassified borings fall under chapter 6.9, which applies to non-classified groundwater extractions and borings (art. 6.9.0.1). Chapter 4 itself does not name the article through which it applies.","evidenceIds":["e4","e5","e6","e10"]}],"timing":[{"text":"Chapters 3 to 5 were added to annex 5.53.1 with effect from 4 October 2014 by the Flemish government decree of 16 May 2014, art. 568, according to the Codex amendment note; the archived consolidated passage carries the version marker of 1 October 2019.","evidenceIds":["e2","e3","e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…); annex 5.53.1 chapter 4 is printed inside the list of amendments of the annex, with the closing note of the decree of 16 May 2014, art. 568. The same chapter 4 wording is in the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not read. ISO 22475-1:2006, ISO/TS 22475-2:2006, ISO 17025 and chapter 22 of standard specification SB260 are not archived.","The text sets no qualification for the geotechnical expert beyond the specialisation and refers to ISO/TS 22475-2:2006, which is not archived; what 'voldoende' staff means is not defined.","The recognised-driller requirement of the same point is lk-13ad73d3-237a-4805-87bd-f5a3e969304b; the quality-system requirement is lk-cceb7b8a-6c00-4faa-a499-561843c0c13e.","LR5 improvement 2026-12-25: new record for annex 5.53.1, chapter 4, point 1, second paragraph (staffing and geotechnical expert).","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697","evidenceIds":["e7"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 1, second paragraph (staff and geotechnical expert)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e7","e1","e2","e3","e4","e5","e8","e9","e10","e11","e12"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 55.1 of the classification list, which the record uses to show which borings are classified, is archived in the version from 3 November 2026. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to annex 5.53.1 from 4 October 2014, and the archived versions of arts. 5.55.1.2 and 6.9.1.1, which make the annex binding, start on 6 October 2024. The duty therefore applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23

- inputSha256: `927526808b7fb03de22850bd62bee43e289b85755a0521c33e15a746348ff834`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4b08715ed4bd524d9b88f20f (context), flemish-vlarem-ii-1995/p-17b38cddffbcef15d0b4da57 (cited), flemish-vlarem-ii-1995/p-b2ac177a99e0aaeb7383776e (context), flemish-vlarem-ii-1995/p-f17cbebc7a2e3c937c48e784 (context), flemish-vlarem-ii-1995/p-e6c0f7a3cc5db9512e8356b5 (cited), flemish-vlarem-ii-1995/p-09d865463330abeaba03910f (cited), flemish-vlarem-ii-1995/p-aebe44e3c9ead1250e784202 (context), flemish-vlarem-ii-1995/p-9469038074c22fa57f8dce4f (context), flemish-vlarem-ii-1995/p-487b00b697adf4e5c7ceeb9e (cited), flemish-vlarem-ii-1995/p-a5e0a52f32bc34548b80b73b (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23","kind":"obligation","title":"VLAREM II art. 5.35.1.2 § 4 (mourning rooms of rubric 35): the installation is used only for keeping and laying out bodies; other activities of the funeral business take place in rooms without a direct connection to the rooms where bodies are cared for or kept","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17b38cddffbcef15d0b4da57","versionStart":"2010-03-05","quote":"§ 4. De inrichting wordt uitsluitend gebruikt voor het bewaren en opbaren van lijken. Elke andere activi­teit die verband houdt met de begrafenison­derneming dient in lokalen te gebeu­ren die niet in recht­streekse verbin­ding staan met de lokalen vermeld in § 1, sub 2° en sub 3°."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6c0f7a3cc5db9512e8356b5","versionStart":"2010-03-05","quote":"ART. 5.35.1.2. (vanaf 2010-03-05)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-09d865463330abeaba03910f","versionStart":"2010-03-05","quote":"§ 1. De inrichting bestaat uit tenminste de volgende ruimten:\n1° een plaats bestemd voor het in- en uitladen van de lijken;\n2° een lokaal bestemd voor de lijkverzorging, in voor­komend geval met inbegrip van de balseming;\n3° een bewaarruimte voor de lijken, die ofwel is inge­richt in het lokaal bedoeld in sub 2°, ofwel met dit lokaal in recht­streekse verbinding staat;\n4° een lokaal bestemd voor het opbaren van de lij­ken;\n5° een wachtkamer voorzien van een vestiaire en een toilet ten behoeve van de bezoekers."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-487b00b697adf4e5c7ceeb9e","quote":"De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 35 van de inde­lingslijst"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"35. | Rouwkamers\n35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing"}],"actor":{"text":"Operator of a classified mourning room (rouwkamer, rubric 35).","evidenceIds":["e1","e4","e5"]},"action":{"text":"Use the installation only for keeping and laying out bodies. Carry out every other activity of the funeral business in rooms that are not directly connected to the room for the care of bodies (§ 1, 2°) or the storage room for bodies (§ 1, 3°).","evidenceIds":["e1","e3"]},"conditions":[{"text":"Chapter 5.35 applies to installations of rubric 35: mourning rooms where deceased persons are regularly placed for longer than 24 hours, awaiting burial or cremation (art. 5.35.1.1; annex 1, version from 3 November 2026). Other funeral premises do not fall under it.","evidenceIds":["e4","e5"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…). The archived copy with the versions in force on 13 December 2026 shows the same wording. Later amendments and the Belgian Official Gazette text were not checked.","\"Only for keeping and laying out bodies\" is read together with § 1, which itself requires a place for loading and unloading bodies, a room for their care (with embalming where that is done) and a waiting room for visitors. § 4 names only the rooms of § 1, 2° and 3°; it does not mention the room for laying out bodies (§ 1, 4°).","What the permit says must be checked. The parallel rule on rooms for food is lk-b2ac177a-99e0-4aeb-b383-776eb8d51c24.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e2","e1"],"note":"Later than strictly necessary. Start of the archived version of rubric 35 of the classification list, whose content the record states. Art. 5.35.1.2 is archived in its version from 5 March 2010, so the rule applied earlier with an older version of the list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7

- inputSha256: `b4f6641d4c679b9eb3ffb9e02c7a8cf389781e970326f7f20c6736270ec0ce89`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (cited), flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7","kind":"obligation","title":"VLAREM II art. 5.16.1.3, second paragraph (chapter 5.16 on the handling of gases, rubric 16 installations, version from 1 March 2009): for pressure equipment or assemblies with an EC declaration of conformity, the legal provisions on marking and labelling must continue to be observed after entry into service","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"ART. 5.16.1.3. (vanaf 2009-03-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."}],"actor":{"text":"Operator of an installation of rubric 16 of the classification list (chapter 5.16) with pressure equipment or assemblies that have an EC declaration of conformity. The paragraph is worded impersonally and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps observing the legal provisions on marking and labelling also after the equipment is put into service.","evidenceIds":["e1"]},"conditions":[{"text":"Pressure equipment or assemblies with an EC declaration of conformity, in an installation within chapter 5.16 (rubric 16, art. 5.16.1.1 § 1).","evidenceIds":["e1","e3"]}],"timing":[{"text":"After entry into service ('ook na de inbedrijfstelling'). Article version from 1 March 2009.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.16.1.3 in its version from 1 March 2009 and art. 5.16.1.1 in its version from 1 June 2015, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows art. 5.16.1.3 with the same wording and version. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 16 and the federal pressure-equipment legislation behind the EC declaration and CE marking were not read. Empty arrays are not findings of absence. No executable rule.","The marking and labelling provisions themselves are not in VLAREM II and were not read. The presumption of compliance of the first paragraph is lk-a814782d-cd94-4505-a67d-c786b488b955; the parallel rule for section 5.17.3 is in art. 5.17.3.1.3 (lk-b9f30594-a877-43e6-8e2d-10d16d05c425).","LR5 improvement 2026-12-25: split from lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e by paragraph: the second paragraph is a continuing marking and labelling duty, separate from the presumption of the first paragraph. Article, chapter scope and version named. Quotations re-checked against the archived text.","Research proposition, not validated. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.1.3, second paragraph (marking and labelling after entry into service)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the archived version of art. 5.16.1.3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b08

- inputSha256: `7ec5cb4a391b5c452721ecf1061d8c4831069c15580fd08fd8453d7fa7fe3d11`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (cited), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-356339e7db841da8fc21be10 (cited), flemish-vlarem-ii-1995/p-56c3bdc57df0cc3b765c7968 (cited), flemish-vlarem-ii-1995/p-da9b07ef7dad6dc62b77e76b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-436ca262862464e6038104ac (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e1ff4e96fbc29c823ef3fc2 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-00c3228a071f744d1f7de522 (context), flemish-vlarem-ii-1995/p-97435bf480afdf89f06e5804 (context), flemish-vlarem-ii-1995/p-054c2c42b0d559d89f1089df (cited), flemish-vlarem-ii-1995/p-fefde44a994123bf9ab28f43 (context), flemish-vlarem-ii-1995/p-1f98becfea94d2a5dd5b7a33 (context), flemish-vlarem-ii-1995/p-381c7dbe6281b0b164472406 (cited), flemish-vlarem-ii-1995/p-feebab69179e9f13fd57a3ba (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b08","kind":"threshold","title":"VLAREM II annex 4.4.5, part B, II (counted-fibre method for asbestos emissions to air from classified installations), point 6.1: airtightness tests are carried out over the whole sampling line, with the sampling head carefully sealed and the sampling pump running; the leakage may not exceed 1% of the normal sampling flow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-304fc4986021f55039ae74ac","quote":"II. Telbare-vezelmethode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-356339e7db841da8fc21be10","quote":"B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-56c3bdc57df0cc3b765c7968","quote":"BIJLAGE 4.4.5. (vanaf )"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9e1ff4e96fbc29c823ef3fc2","quote":"BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-054c2c42b0d559d89f1089df","versionStart":"2019-10-01","quote":"Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-381c7dbe6281b0b164472406","versionStart":"2019-10-01","quote":"§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"}],"actor":{"text":"Laboratory recognised for air measurements, or the operator, carrying out an asbestos emission measurement by the counted-fibre method (art. 4.4.4.2, §§ 2 and 4; annex 4.4.5, B, II).","evidenceIds":["e6","e7","e2"]},"action":{"text":"Carries out airtightness tests over the whole sampling line so that leaks cause no measurement errors, sealing the sampling head carefully and putting the sampling pump into operation.","evidenceIds":["e1"]},"conditions":[{"text":"The measurement concerns a classified installation: art. 4.4.4.2, which makes annex 4.4.5 apply, stands in part 4 of VLAREM II, the general environmental conditions for classified installations, and its § 4 speaks of measurements prescribed by VLAREM II or by the environmental permit of the classified installation or activity.","evidenceIds":["e9","e7"]},{"text":"The counted-fibre method of annex 4.4.5, part B, II, is used for the measurement of asbestos emissions; art. 4.4.4.2, § 2, requires either the gravimetric or the counted-fibre method of annex 4.4.5.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"An air sample is taken from a duct through which asbestos dust is emitted and passed through a filter, and the asbestos fibres retained on the filter are counted.","evidenceIds":["e8"]}],"quantities":[{"text":"Leak loss must not exceed 1% of the normal sampling flow.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which titles annex 4.4.5 'Lucht: monstername en analysemethode asbest' and holds the same wording; the annex carries no start date in either copy ('vanaf ' blank; '(... - ...)'). Force rests on that consolidation, and the Official Gazette texts were not read.","The passage ID is a generated text range of annex 4.4.5, part B, II, points 6 to 9; the article label 'Art. 2.3.7.9.1' in the generated passage index is an extraction artefact and not the provision. The annex refers to 'de richtlijn' and to Directive 83/477/EEC, which were not read. Art. 4.4.1.1 (scope of chapter 4.4) appears only as '...' in the archived copies.","The annex concerns asbestos emissions to air from a duct; workplace exposure or ambient measurements are not covered here. For non-classified works, such as demolition and asbestos removal, part 6 of VLAREM II has its own article (art. 6.4.0.1). Its § 1 makes the emission limits of annex 4.4.2, 15° apply, but it names no measuring method; whether annex 4.4.5 must be used there is not settled here.","The gravimetric method has the same leak test with the same limit (annex 4.4.5, part B, I, point 7.1); it is not proposed separately.","LR5 improvement 2026-12-25: the annex, its part B, II (counted-fibre method) and art. 4.4.4.2, § 2 (choice of method) and § 4 (who measures) were added as evidence; the title, actor and conditions now name the annex and the method.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e7"],"note":"Later than strictly necessary. The Codex Vlaanderen prints annex 4.4.5 without a start date; the only amendment that it marks in part B took effect on 1 May 1999. The date is that of the archived version of art. 4.4.4.2, which makes the method apply. The same sentence on asbestos emissions was already in the text of that article in the Flemish government decree of 16 May 2014, so the rule applied earlier; since when is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48

- inputSha256: `2e6753a23c017534773fc559a1d8081c34e67299ff2774f7399115a043d1b9e9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (cited), flemish-vlarem-ii-1995/p-26c8c6a1be363269fae2242a (cited), flemish-vlarem-ii-1995/p-81bb6e926d1d09d16a7d015e (context), flemish-vlarem-ii-1995/p-726cf1a7afb0579acacec5e1 (cited), flemish-vlarem-ii-1995/p-4ee05c09a86dcdb09e92a84c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48","kind":"obligation","title":"VLAREM II art. 5.53.6.1/1.2 § 2 (permanent dewatering of existing constructions, subrubric 53.5, version from 8 April 2025): the pumps of a dewatering are automatically controlled so that the groundwater level is not lowered further than necessary, controlled on the water level in the pump well or collection sump or on the groundwater level in separate observation wells; the necessary lowering is determined per construction; for activities permitted or acknowledged before 1 July 2025 it applies from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f3ef1699b4485562e99b58f","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26c8c6a1be363269fae2242a","versionStart":"2025-04-08","quote":"ART 5.53.6.1/1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."}],"actor":{"text":"Operator of a dewatering of subrubric 53.5 (permanent dewatering of existing constructions), whether permitted or notified. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Controls the pumps of the dewatering automatically so that the groundwater level is not lowered further than necessary, steering on the water level in the pump well or collection sump, or on the groundwater level in separate observation wells.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to a dewatering within subsection 5.53.6.1/1 (subrubric 53.5); unlike § 1, the paragraph is not limited to permit-requiring dewatering and has no gravity-sump exception.","evidenceIds":["e1","e3"]},{"text":"The necessary lowering is determined per construction; the text does not say by whom.","evidenceIds":["e4"]}],"timing":[{"text":"For activities permitted, or whose notification was acknowledged ('waarvan akte is genomen'), before 1 July 2025, this paragraph applies from 1 July 2026.","evidenceIds":["e5"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.6.1/1.1 and 5.53.6.1/1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text, the VLAREM I wording of subrubric 53.5 and permit or notification conditions were not checked.","Subsection 5.53.6.1/1 applies to the activities of subrubric 53.5 of the classification list (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The observation well of § 1, which applies only to permit-requiring dewatering, is lk-b6c899e7-dfbd-4c24-88b0-592832fe853d.","LR5 improvement 2026-12-25: split from lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d by paragraph: § 2 (automatic pump control) applies to every dewatering of subrubric 53.5 and its transition covers activities permitted or acknowledged before 1 July 2025, whereas § 1 has a narrower scope, an exception and its own transition. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/1.2 § 2 (automatic pump control, necessary lowering per construction, transition)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3"],"note":"Start of the archived version of art. 5.53.6.1/1.2. For activities permitted or acknowledged before 1 July 2025 the paragraph applies only from 1 July 2026 (timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c

- inputSha256: `28371d6f223b21cdf9c0a8bb5f27ddffb701974d0fa203e577a93b2449ae773f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (context), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (cited), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (cited), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-bb774e36514c37f40fcb221f (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-c8f37c4ff8928518442c92f3 (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-f6588a4e5aded8638b697c12 (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-55e06e3adb101c18dde711cb (context), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-adf02303995314f3cfe5c9de (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19/p-bff798f73c8b1e262f9909a4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5967124b1d41b550b774c5f4 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-04d9eb01013a3d10f32b8713 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d83190e145aa5bb85c4c22a0 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-8f871f57bf09321d7177a45b (context), flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette/p-7867cec44c7439a47994d69c (context), flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette/p-d6ce3226f9fa938ac4d45fbe (cited), flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette/p-2e63e1827be74abdd95594e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c","kind":"obligation","title":"VLAREM II art. 5.53.6.1/2.2 (drainage, subrubric 53.3, version from 6 October 2024): unless the environmental permit states otherwise, a drainage built from 1 July 2025, or whose underground construction is completely renewed from that date, is built so that the discharge of soil and groundwater can be controlled according to the use of the land and completely stopped, and no more and no longer is drained than necessary for the intended use; this applies only within areas designated by the Flemish minister on slope, permeability and groundwater supply, and not to drainage that rubric 53 leaves unclassified (at private dwellings, to comply with legal obligations for operating installations, or for operating public roads or public transport infrastructure)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4026e9f42b4fc21cec648144","versionStart":"2024-10-06","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"ART 5.53.6.1/2.2. (vanaf 2024-10-06)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:\n1° hellingsgraad;\n2° doorlatendheid;\n3° grondwateraanvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3."},{"id":"e6","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19","passageId":"p-c8f37c4ff8928518442c92f3","quote":"de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne."},{"id":"e7","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19","passageId":"p-adf02303995314f3cfe5c9de","quote":"Inwerkingtreding : 13 juni 2025"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-29bbad36c11baa6c20d044f3","quote":"c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:\n\"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer\";"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d83190e145aa5bb85c4c22a0","quote":"Door de invoering van de extra uitzondering, ongeacht de ligging in beschermingszone type III, worden drainages bij particuliere woningen niet gevat door een meldingsplicht. Ook voor drainages die wettelijk verplicht zijn wordt geen meldingsplicht ingevoerd. Constructievoorschriften e.d. vallen hier uiteraard niet onder. Ook voor drainage onder openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer is de uitzondering van toepassing."},{"id":"e12","sourceId":"flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette","passageId":"p-d6ce3226f9fa938ac4d45fbe","quote":"Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse\nRegering van 21 juni 2024"}],"actor":{"text":"Operator of a drainage classified under subrubric 53.3.","evidenceIds":["e1","e5"]},"action":{"text":"Builds the drainage so that the discharge of soil and groundwater can be controlled on the basis of the use of the land or site and completely stopped, and discharges no more and no longer than necessary for the intended use.","evidenceIds":["e3"]},"conditions":[{"text":"Only within areas the Flemish minister designates, on advice of the groundwater entity of the Flemish Environment Agency (VMM), on the criteria slope, permeability and groundwater supply. The ministerial decree of 19 May 2025 designates these areas on the map in its annex.","evidenceIds":["e4","e6","e12"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3"]},{"text":"Drainage that the introduction to rubric 53 leaves unclassified, wherever it lies (also in protection zone type III), is not an activity of subrubric 53.3, so this rule does not apply to it: drainage at private dwellings, drainage to comply with legal obligations for operating installations, and drainage for operating public roads (including tunnels) or public transport infrastructure. According to the explanatory report to the amending decree, building rules and the like ('constructievoorschriften e.d.') do not count as such a legal obligation.","evidenceIds":["e1","e8","e11"]}],"timing":[{"text":"Drainages built, or whose underground construction is completely renewed, from 1 July 2025.","evidenceIds":["e3"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1/2.1 to 5.53.6.1/2.3 only in their version from 6 October 2024 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. The amending decree of 21 June 2024 was read in its archived Codex Vlaanderen text, not in the Belgian Official Gazette.","Scope: subsection 5.53.6.1/2 applies to the activities of subrubric 53.3 of the classification list (art. 5.53.6.1/2.1): drainage to make or keep the use or exploitation of land possible, where the drained groundwater is discharged by gravity (VLAREM II annex 1, subrubric 53.3, archived version from 3 November 2026 to 25 September 2027). Drainage that the introduction to rubric 53 leaves unclassified falls outside it: at private dwellings, to comply with legal obligations for operating installations, or for operating public roads (including tunnels) or public transport infrastructure. The Dutch sentence can also be read as covering only drainage that is legally required for operating public roads or public transport; the explanatory report to the amending decree treats drainage under them as exempt in its own right, and this record follows that reading. The report explains the text but is not itself the rule. 'Private dwelling' ('particuliere wooneenheid') is not defined in the texts read, so whether drainage for, for example, an apartment building or a house still under construction is exempt stays open. The archived version of annex 1 from 26 September 2027 keeps this exemption and the description of subrubric 53.3 but splits point 3° (historical drainage) by distance to a habitat-directive area, which changes the class, not the subrubric.","The minister designated the areas by ministerial decree of 19 May 2025, in force on 13 June 2025 (Belgian Official Gazette of 3 June 2025). The archived Justel text leaves out the map, but the map annex is archived from the Gazette (p. 51923; flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette). It is one small map of the whole Flemish Region with two classes, 'Geen verplichting' (no obligation) and 'Met verplichting' (with obligation). Its scale is too small to decide whether a given parcel lies in a designated area, so this record cannot say so; a more detailed version of the map was not found in the archive. Later changes to the designation, and permit or notification conditions that may depart from this rule, were not checked.","Art. 5.53.6.1/2.3 (no measuring device, a derogation from art. 5.53.3.1) is a separate rule, held in lk-440f909f-6cb9-4470-8f39-052bc6265508. The actor is the operator, as the binding text names no installer.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/2.2 (controllable drainage design in designated areas)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e3","e2","e4","e6","e7","e9","e10"],"note":"VLAREM II art. 5.53.6.1/2.2 is printed in its version from 6 October 2024 but covers only drainages built, or whose underground construction is completely renewed, from 1 July 2025. The areas in which it applies were designated before that day, by the ministerial decree of 19 May 2025, in force on 13 June 2025. The exemption in the introduction to rubric 53 was inserted by art. 55, 6°, c), of the Flemish government decree of 21 June 2024, in force on 8 April 2025 (ministerial decree of 30 September 2024), so it applied before that day too."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked. The quoted annex 1 version ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted words on the exemption and on subrubric 53.3."},"verifiedOn":"2026-12-25"}}
```

## lk-43408afd-584e-4eac-81bd-cc1ace4fd191

- inputSha256: `0648d11d5a3671b4e13cf66652c0e743b1ff1fe94053ec229e10bf312aff4d84`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43408afd-584e-4eac-81bd-cc1ace4fd191","kind":"prohibition","title":"VLAREM II art. 5.53.6.1.3 § 3, first sentence (subrubric 53.2 dewatering, version from 8 April 2025): unless the environmental permit states otherwise, the part of the dewatering water that is not returned underground may be put to useful use, except the water from dewatering filters or extraction points lying wholly or partly on, or less than 20 m from, a parcel that meets at least one of four conditions: 1° it belongs to risk land (risicogrond) under the Soil Decree of 27 October 2006, unless a decree soil investigation under the VLAREBO decision of 14 December 2007 was carried out for the risk activity concerned; 2° a decree soil investigation under that VLAREBO decision was carried out for it; 3° a damage incident (schadegeval) as referred to in the VLAREBO decision of 27 October 2006 occurred on it; 4° the government has set conditions or restrictive measures on groundwater use for at least part of it because of the suspected or proven presence of pollutants","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded impersonally and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"May put the part of the dewatering water not returned underground to useful use; does not put to useful use the water from dewatering filters or extraction points wholly or partly on, or less than 20 m from, a parcel meeting at least one of conditions 1° to 4°.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities. Rubric 53.2 (annex 1, version from 3 November 2026) includes returning dewatering water underground and useful use up to at most 5000 m³ of dewatering water a year.","evidenceIds":["e1","e7"]},{"text":"The parcel meets at least one of the four conditions (minstens een van de volgende voorwaarden): 1° risk land under the Soil Decree of 27 October 2006 without a decree soil investigation for the risk activity concerned; 2° a decree soil investigation under the VLAREBO decision of 14 December 2007 was carried out for the parcel; 3° a damage incident as referred to in the VLAREBO decision of 27 October 2006 occurred on the parcel; 4° government conditions or restrictive measures on groundwater use apply to at least part of the parcel because of suspected or proven pollutants.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Unless the environmental permit for the operation of the classified installation or activity states otherwise.","evidenceIds":["e4"]},{"text":"The proviso in 1° (a decree soil investigation was carried out for the risk activity concerned) applies to condition 1° only; condition 2° separately covers a parcel for which a decree soil investigation was carried out.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e6"]}],"quantities":[{"text":"Exclusion distance: filters or extraction points wholly or partly on the parcel, or at a distance of less than 20 m from it (minder dan 20 meter).","evidenceIds":["e4"]},{"text":"Rubric 53.2 includes useful use up to at most 5000 m³ of dewatering water a year.","evidenceIds":["e7"]}],"limitations":["Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities. The full rubric 53.2 and its classes are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9. § 3 itself sets no volume limit; whether useful use above 5000 m³ a year falls under another rubric or needs another permit was not researched.","Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","Useful use is step 2 of the dewatering cascade of § 1 (lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c). The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","The Soil Decree, the VLAREBO decisions and the government measures referred to in 1° to 4° were not read; what counts as risk land, a decree soil investigation or a damage incident follows from those texts. The soil status of a parcel comes from the soil registers, which Flie does not hold; Flie must not infer it.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e1","e4","e5"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1","e7"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification is stated in the target."}]}
```

## lk-500a346e-7341-4d25-80af-94bc1fdd74cb

- inputSha256: `c34159bd2f7d0f5511e7fd3092f04fb544b02cfac1a1d8ccb9d28d5b5b756a2e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-500a346e-7341-4d25-80af-94bc1fdd74cb","kind":"obligation","title":"VLAREM II art. 4.2.9.1 § 3, 1° (discharge of dewatering water, version from 8 April 2025): without prejudice to the emission limit values set in VLAREM II, the discharge of the hazardous substances of annex 2C is prevented as far as possible by applying the best available techniques, for every discharge of dewatering water within the article, whether into surface water or into a public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:"}],"actor":{"text":"Whoever discharges dewatering water within art. 4.2.9.1 § 1 (dewatering water that may be discharged under the dewatering cascade, or dewatering water of rubric 3.8). The point is worded passively and does not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Prevents the discharge of the hazardous substances listed in annex 2C as far as possible by applying the best available techniques.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to the discharge of dewatering water that may be discharged under the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2, and to the discharge of dewatering water mentioned in rubric 3.8 of the classification list (the two scope sentences of § 1).","evidenceIds":["e2"]},{"text":"Point 1° is one of the discharge conditions of § 3 for the discharge of dewatering water generally; unlike points 2° and 3°, it is not limited to a receiving water (surface water or public sewer) and carries no permit reservation.","evidenceIds":["e3","e4"]},{"text":"Applies without prejudice to the emission limit values set in VLAREM II ('onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld').","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.9.1 in its version from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the article with the same wording and the same open-ended version. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 3.8 and permit conditions were not checked.","Annex 2C was not read. § 3, 4° separately allows annex 2C substances to be discharged only where the permit sets emission limit values under art. 2.3.6.1 or the concentration is below the classification criterion of annex 2.3.1, art. 3, and § 4 gives existing discharges eighteen months for new or updated assessment values; neither is stated here. The surface-water limits of § 3, 2° are lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af; the public-sewer conditions of § 3, 3° are lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd. The text does not define which techniques are 'best available' for a given discharge.","LR5 improvement 2026-12-25: split from lk-ec4a8a8a-9b68-46b4-964a-097304c5c578 by point: § 3, 1° (best available techniques for annex 2C substances) covers every discharge of dewatering water within the article, whereas § 3, 2° sets surface-water limits only, for discharges other than those of 3°, subject to a contrary permit. Both scope sentences of § 1 stated. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ec4a8a8a-9b68-46b4-964a-097304c5c578","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.9.1 § 3, 1° (best available techniques for annex 2C hazardous substances)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e3"],"note":"Start of the archived version of art. 4.2.9.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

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

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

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

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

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

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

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

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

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

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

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

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-162e76b4-d7f0-4d23-87bc-17a69dafc86b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-779b8663826b4b9250478780 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
56.2. | 1° | als een nieuwe of extra hoeveelheid water:
56.2. | 1° | a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 2 | W | N
56.2. | 1° | b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 1 | W | B | M2
56.2. | 2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | | | | | | 1 | W | B | M2
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-1995 p-c887dee5735b115249c84479 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART. 5.53.1. (vanaf 2019-10-01)
Bijlage 5.53.1. deel 1
Bijlage 5.53.1 deel 2
* Met ingang van 25 juli 2009 worden de volgende wijzigingen aangebracht:
- In punt 1°, b), van het onderdeel « Minimale technische eisen » wordt het woord « overdruk-bescherming » vervangen door het woord « overdrukbescherming ».
- In de laatste zin van de inleiding worden tussen de woorden « aan de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
- Het opschrift van deel I van hoofdstuk 1 wordt vervangen door wat volgt :
« Overzicht van de meest gebruikte boortechnieken ».
- In hoofdstuk 1, deel I, punt 1.2, derde lid, wordt het woord « deformaties » vervangen door de woorden « de formaties ».
- In hoofdstuk 1, deel II, punt 1, in fine, wordt het woord « buitendiameterdiameter » vervangen door het woord « buitendiameter ».
- In hoofdstuk 1, deel II, punt 11, derde lid (« materiaal van de peilbuis »), worden de woorden « voorkomen van lijmresten aan de binnenkant en ook aan de buitenkant (want dit is een verzwakking van de pvc) van de buis achterblijven » vervangen door de woorden « voorkomen dat lijmresten aan de binnenkant (en ook aan de buitenkant, want dat veroorzaakt een verzwakking van het pvc) van de buis achterblijven ».
- In hoofdstuk 1, deel II, punt 12.1, wordt de figuur « schema afwerking toezichtkamer » vervangen door het volgende schema
bijlage 3
- In hoofdstuk 1, deel II, punt 13, eerste lid, wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 1, deel III, fase 2, punt 1, worden de volgende wijzigingen aangebracht :
1° de woorden « besteedt worden » worden vervangen door de woorden « besteed te worden »;
2° tussen de woorden « zoals eerder vermeld » en de woorden « dient de verbuizing » wordt het leesteken « , » ingevoegd.
- In hoofdstuk 1, deel III, fase 2, punt 4, eerste lid, wordt tussen de woorden « aan de binnenkant van de gecementeerde buis gehandhaafd » en het woord « worden » het woord « te » ingevoegd.
- In hoofdstuk 1, deel III, fase 3, punt 11.1, wordt de figuur « schema afwerking toezichtkamer » vervangen door het volgende schema
bijlage 3
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b, lk-17203221-bdae-40c2-9801-5a1115038f3b)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-13ad73d3-237a-4805-87bd-f5a3e969304b)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-13ad73d3-237a-4805-87bd-f5a3e969304b)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-1995 p-4b08715ed4bd524d9b88f20f (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995 p-17b38cddffbcef15d0b4da57 (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 4. De inrichting wordt uitsluitend gebruikt voor het bewaren en opbaren van lijken. Elke andere activi­teit die verband houdt met de begrafenison­derneming dient in lokalen te gebeu­ren die niet in recht­streekse verbin­ding staan met de lokalen vermeld in § 1, sub 2° en sub 3°.
```

### flemish-vlarem-ii-1995 p-b2ac177a99e0aaeb7383776e (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 5. De lokalen waar voedsel voorbereid en uitge­deeld wordt mogen niet in rechtstreekse verbinding staan met de lokalen vermeld in § 1, sub 1°, sub 2°, sub 3° en sub 4°.
```

### flemish-vlarem-ii-1995 p-f17cbebc7a2e3c937c48e784 (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.9.4.6. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-e6c0f7a3cc5db9512e8356b5 (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.35.1.2. (vanaf 2010-03-05)
Bouw
```

### flemish-vlarem-ii-1995 p-09d865463330abeaba03910f (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 1. De inrichting bestaat uit tenminste de volgende ruimten:
1° een plaats bestemd voor het in- en uitladen van de lijken;
2° een lokaal bestemd voor de lijkverzorging, in voor­komend geval met inbegrip van de balseming;
3° een bewaarruimte voor de lijken, die ofwel is inge­richt in het lokaal bedoeld in sub 2°, ofwel met dit lokaal in recht­streekse verbinding staat;
4° een lokaal bestemd voor het opbaren van de lij­ken;
5° een wachtkamer voorzien van een vestiaire en een toilet ten behoeve van de bezoekers.
```

### flemish-vlarem-ii-1995 p-aebe44e3c9ead1250e784202 (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 2. De schikking van de plaats bedoeld in § 1, sub 1° is zodanig dat het laden en lossen van de lijken aan het zicht van derden is onttrok­ken.
```

### flemish-vlarem-ii-1995 p-9469038074c22fa57f8dce4f (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.34.0.1. (vanaf )
Voor inrichtingen, bedoeld onder ru­briek 34 van de indelings­lijst, worden geen secto­rale voor­schriften bepaald. De alge­mene bepalingen en eventuele bij­zondere voorwaarden zijn onvermin­derd van toepas­sing.
```

### flemish-vlarem-ii-1995 p-487b00b697adf4e5c7ceeb9e (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.35.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 35 van de inde­lingslijst
```

### flemish-vlarem-ii-1995 p-a5e0a52f32bc34548b80b73b (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.35.1.4. (vanaf )
Lokaal bestemd voor het opbaren van lijken
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
33.4. | opslag van papierdeeg, papier, karton en van waren uit papier en karton, met uitzondering van de opslag, vermeld in rubriek 48, met een capaciteit van : Uitzondering : bibliotheken en klassementen zijn niet in deze rubriek ingedeeld.
33.4. | 1° | | | | als de inrichting volledig is een industriegebied ligt
33.4. | 1° | | | | a) | | | meer dan 20 ton tot en met 200 ton in een lokaal | | | | 3
33.4. | 1° | | | | b) | | | meer dan 200 ton tot en met 800 ton in openlucht | | | | 3
33.4. | 1° | | | | c) | | | meer dan 200 ton in een lokaal | | | | 2 | T
33.4. | 1° | | | | d) | | | meer dan 800 ton in openlucht | | | | 2 | T
33.4. | 2° | | | | als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt
33.4. | 2° | | | | a) | | | meer dan 10 ton tot en met 20 ton in een lokaal | | | | 3
33.4. | 2° | | | | b) | | | meer dan 100 ton tot en met 200 ton in openlucht | | | | 3
| | | | | c) | | | meer dan 20 ton in een lokaal | | | | 2 | T
| | | | | d) | | | meer dan 200 ton in openlucht | | | | 2 | T
34. | Reinigingsmiddelen (zepen, detergenten of soortgelijke producten) en poetsmiddelen
34.1. | zeepziederijen en inrichtingen die grondstoffen vervaardigen voor de producten van oppervlakteactieve stoffen of verwerken voor technische doeleinden met een geïnstalleerde totale drijfkracht van:
34.1. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
34.1. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
34.1. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M
34.1. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M
34.1. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2
34.1. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2
34.2. | inrichtingen voor het bereiden en verpakken van reinigingsmiddelen en poetsmiddelen met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
34.2. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3 | | | | O
34.2. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3 | | | | O
34.2. | 2° | | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | M | | | A
34.2. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | M | | | A
34.2. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | M | A | M2 | B
34.2. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | M | A | M2 | B
34.3. | opslagplaatsen voor reinigingsmiddelen en poetsmiddelen met een capaciteit van meer dan 10 ton, met uitzondering van de opslagplaatsen, vermeld in 17 en 48 | | | | | | | | | | | 2 | | | | O
35. | Rouwkamers
35. | waar regelmatig, langer dan 24 uur, overleden personen worden geplaatst in afwachting van begraving of verassing | | | | | | | | | | | 2
36. | Rubber (rubber en andere elastomeren)
36.1. | inrichtingen voor het vervaardigen van synthetische rubber | | | | | | | | | | | 1 | M | A | M2 | B
36.2. | Bandenfabrieken | | | | | | | | | | | 1 | M | A | M2 | A
36.3. | inrichtingen voor het vervaardigen en behandelen van producten op basis van elastomeren:
36.3. | 1° | | met een geïnstalleerde totale drijfkracht:
36.3. | 1° | | a) | | | 1) | | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
36.3. | 1° | | a) | | | 2) | | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
36.3. | 1° | | b) | | | 1) | | | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | M | | | A
36.3. | 1° | | b) | | | 2) | | | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | M | | | A
36.3. | 2° | | [...]
36.4. | opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-f1f4d7ddbbcae6c739923629 (cited by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.16.1.3. (vanaf 2009-03-01)
De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven.
```

### flemish-vlarem-ii-1995 p-ae3701476f7e79e5faa5231a (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.18.3.1. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-304fc4986021f55039ae74ac (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
7.4. Indien het bemonsteringsfilter zich niet in de onmiddellijke omgeving van de bemonsteringskop bevindt, moeten de stoffen die in de bemonsteringssonde zijn neergeslagen worden verzameld.
7.5. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden worden bepaald overeenkomstig de gekozen nationale norm.
8. Aard van het bemonsteringsfilter
8.1. Er moet een filter worden gekozen dat past bij de gebruikte analysetechniek. Voor de gravimetrische methode genieten glasvezelfilters de voorkeur.
8.2. Het filtreren dient te geschieden met een doeltreffendheid van ten minste 99%, bepaald met behulp van de DOP-test waarbij gebruik wordt gemaakt van een aërosol [met deeltjes van 0,3 ?m doorsnede. (verv. BVR 19 januari 1999, art. 285, I: 1 mei 1999)]
9. Weging
9.1. Er moet een geschikte precisiebalans worden gebruikt.
9.2. Ten einde de voor de weging vereiste nauwkeurigheid te bereiken moeten de fi1ters voor en na de monsterneming zorgvuldig worden behandeld.
10. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
II. Telbare-vezelmethode
Wanneer vezeltellingsmethoden worden gebruikt om na te gaan of de grenswaarde van artikel 4 van de richtlijn in acht wordt genomen, mag, met inachtneming van de bepalingen van artikel 6, lid 3, van de richtlijn een omrekeningsfactor van 2 vezels/ml gelijk aan 0,1 mg/m3 asbeststof worden gehanteerd.
Als vezel wordt beschouwd een voorwerp met een lengte groter dan 5 ?m, een breedte van minder dan 3 ?m en een lengte/breedteverhouding van meer dan 3: 1, dat kan worden geteld door middel van optische fasecontrastmicroscopie met gebruikmaking van de in bijlage I bij Richtlijn 83/477/EEG beschreven Europese referentiemethode.
Een vezeltellingsmethode moet beantwoorden aan de volgende specificaties:
1. De methode moet geschikt zijn voor het meten van de concentratie van telbare vezels in de geëmitteerde gassen.
De controlerende autoriteiten nemen een besluit over de frequentie van deze metingen, naar gelang van de kenmerken en de produktie van de installatie, doch de metingen dienen tenminste om de 6 maanden plaats te vinden. Indien geen periodieke metingen worden verricht, is de in artikel 4 genoemde grenswaarde van toepassing op de totale stofemissie. De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
3. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
```

### flemish-vlarem-ii-1995 p-26697241269883d3ade2bc06 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
4. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt de nodige openingen en platforms te worden aangebracht.
5. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder ongebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
6. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld.
6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet.
6.2. De bemonstering vindt binnen de emissieleiding onder isokinetische omstandigheden plaats.
6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces.
6.4. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden, worden bepaald overeenkomstig de gekozen nationale norm.
7 Aard van het bemonsteringsfilter
7.1. Er moet een filter worden gekozen dat past bij de gebruikte meettechniek. Voor de telbare vezelmethode dienen membraanfilters (gemengde esters van cellulose of cellulosenitraat) met een nominale poriegrootte van 5?m, met gedrukte rechthoeken en een diameter van 25 mm te worden gebruikt.
7.2. Het bemonsteringsfilter moet een filterefficiëntie van ten minste 99% van de telbare asbestvezels hebben.
8. Vezeltelling
De vezeltellingsmethode dient in overeenstemming te zijn met de Europese referentiemethode die in bijlage I van Richtlijn 83/477/EEG beschreven is.
9. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van de temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
(1) Zie bijlage III van Richtlijn (PB. L. 378 van 31 december 1982, blz. 1).
(2) De definities van deze termen staan in artikel 2 van Richtlijn 79/869/EEG (PB. L. 271 van 29 oktober 1979, blz. 44), gewijzigd bij Richtlijn 81/885/EEG (PB. L. 319 van 7 november 1981, blz. 16).
BIJLAGE 4.5.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-356339e7db841da8fc21be10 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
Deze bepaling dient te geschieden met een precisie (2) van ± 5% en een nauwkeurigheid (2) van ± 10%.
B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht
I. Gravimetrische methode
1. Gekozen wordt voor een gravimetrische methode met behulp waarvan de totale hoeveelheden stof die door het lozingskanaal worden geloosd kunnen worden gemeten.
Er wordt rekening gehouden met de concentratie van asbest in stof. Wanneer er concentraties dienen te worden gemeten, wordt de concentratie van asbest in stof gemeten of geschat. De controlerende autoriteit stelt de periodiciteit van deze meting vast in overeenstemming met de kenmerken en de produktie van de installatie: deze meting dient echter aanvankelijk ten minste om de 6 maanden te geschieden. Indien een Lid-Staat heeft geconstateerd dat de concentratie geen noemenswaardige variaties vertoont, kan de meetfrequentie worden verlaagd. Indien er geen periodieke metingen worden uitgevoerd, geldt de in artikel 4 van de richtlijn vastgestelde grenswaarde voor de totale stofemissies.
De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. De monsterneming moet geschieden met een precisie van ± 40% en een nauwkeurigheid van ± 20% bij de grenswaarde. De detectiegrens moet 20% bedragen. Er dienen ten minste twee metingen onder dezelfde omstandigheden te worden verricht om na te gaan of de grenswaarde in acht is genomen.
3. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
4. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
5. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt, de nodige openingen en platforms te worden aangebracht.
6. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder gebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
7. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moet het asbestgehalte van het in het filter achtergebleven stof worden gemeten.
7.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1 % van het normale bemonsteringsdebiet.
7.2. De bemonstering vindt in de regel onder isokinetische omstandigheden plaats.
7.3. De duur van de bemonstering hangt af van het te controleren procestype en van de gebruikte bemonsteringslijn; de bemonsteringsperiode dient voorts lang genoeg te zijn om te waarborgen dat er een voldoende hoeveelheid materiaal voor het wegen wordt verzameld. De bemonstering dient representatief te zijn voor het gehele proces dat wordt gecontroleerd.
```

### flemish-vlarem-ii-1995 p-56c3bdc57df0cc3b765c7968 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
(9) t = basisfrequentie
indien de meetwaarde ? emissiegrenswaarde «GW» is dan dient de volgende controlemeting te worden uitgevoerd met frequentie gelijk aan de basisfrequentie;
(10) controlemeting binnen de 2 weken
indien de meetwaarde de emissiegrenswaarde «GW» overtreft dient:
- nagegaan te worden of de werkvoorwaarden normaal zijn; zo nodig dienen correctieve maatregelen genomen te worden;
- nagegaan te worden of de meetmethodiek in orde is; zo nodig dienen correctieve maatregelen genomen te worden;
- een tweede controlemeting uitgevoerd te worden binnen de 2 weken;
(11) meetwaarde ? emissiegrenswaarde «GW»
indien het resultaat van deze controlemeting de emissiegrenswaarde respecteert komt men terug in het controlemeetprogramma;
(12) meetwaarde > emissiegrenswaarde «GW»
indien het resultaat van de controlemeting de vorige meting bevestigt, dan dienen alle nodige maatregelen genomen te worden opdat de opgelegde emisiegrenswaarde zo snel mogelijk kan worden gerespecteerd;
(13) maatregelen nemen om de emissie te verminderen
indien na de beoordeling blijkt dat de emissiegrenswaarde niet gerespecteerd wordt dienen maatregelen genomen te worden; deze kunnen zowel van technische als van organisatorische aard zijn, zoals bijvoorbeeld, het aanbrengen van verbeteringen zodat de emissiewaarde daalt tot beneden de grenswaarde;
(14) werkvoorwaarden vastleggen
indien voldaan is aan de drempelwaarde dienen de werkingsvoorwaarden en -omstandigheden van de produktie vastgelegd te worden; indien de werkingsvoorwaarden of -omstandigheden wijzigen, wordt de emissietoestand opnieuw geanalyseerd.
BIJLAGE 4.4.5. (vanaf )
Methoden van monsterneming en analyse
A. Lozing van afvalwater
De referentie-analysemethode voor de bepaling van de totale hoeveelheid gesuspendeerde materie (filtreerbare materie uit het niet-neergeslagen monster), uitgedrukt in mg/l, is de filtratie over een filtreermembraan van 0,45 ?m, met droging bij 105° C en weging (1).
De monsters moeten op zodanige wijze worden genomen dat ze representatief zijn voor de lozingen tijdens een periode van 24 uur.
```

### flemish-vlarem-ii-1995 p-da9b07ef7dad6dc62b77e76b (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§ 3. De betekenis van het in § 1 weergegeven schema is de volgende:
1° In dit schema wordt voor de richtingsaanduiding van de verbindingslijnen de volgende conventie aangenomen:
- voor de richtingen van boven naar beneden en deze van links naar rechts wordt geen pijl geplaatst;
- voor de richtingen van beneden naar boven en deze van rechts naar links wordt wel een pijl geplaatst.
2°. Procedurestappen:
(1) bepaling meetwaarde «MW»:
het programma start (aangegeven door «start» bovenaan rechts) met de bepaling van de meetwaarde «MW»; deze bepaling is de eerste die na het eerste jaar voortgaande op de meetfrequentie van het eerste jaar wordt gepland;
(2) meetwaarde «MW» ? drempelwaarde?
indien de meetwaarde «MW» kleiner of gelijk is aan de drempelwaarde gaat men verder naar stap (3), anders naar stap (6);
(3) voldaan aan de drempelwaarde?
indien de meetwaarde «MW» kleiner of gelijk is aan de drempelwaarde en indien reeds minstens 10 metingen zijn uitgevoerd, wordt het geometrisch gemiddelde bepaald van de resultaten van de laatste 10 metingen; indien dit geometrisch gemiddelde kleiner of gelijk is aan de drempelwaarde en slechts 1 individuele waarde groter is dan de drempelwaarde dan is «voldaan aan» drempelwaarde en wordt overgegaan naar stap (5), zo niet naar stap (4);
(4) t = basisfrequentie/4
indien aan de voorwaarde van (3) niet voldaan wordt, dient de volgende controlemeting overeenkomstig de basisfrequentie/4 uitgevoerd te worden;
(5) indien aan de drempelwaarde wordt voldaan, kan de parameter worden verwijderd uit het controlemeetprogramma mits het inachtnemen van de vastgestelde werkvoorwaarde (14);
(6) meetwaarde ? 1/2 van de emissiegrenswaarde «GW»?
er wordt nagezien of de meetwaarde lager is dan de helft van de emissiegrenswaarde; in dit geval gaat men door naar (7) anders naar (8);
(7) t = basisfrequentie/2
indien de meetwaarde ? 1/2 van de emissiegrenswaarde «GW» dan dient de volgende controlemeting te worden uitgevoerd overeenkomstig de basisfrequentie/2;
(8) meetwaarde ? emissiegrenswaarde «GW»?
indien de meetwaarde hoger is dan de helft van de emissiegrenswaarde «GW», wordt nagezien of de meetwaarde zich lager dan de emissiegrenswaarde situeert;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-436ca262862464e6038104ac (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
BIJLAGE 4.2.5.2. Controle en beoordeling van de meetresultaten op lozingen van bedrijfsafvalwater [en koelwater (ing. BVR 16 mei 2014, art. 535, I: 4 oktober 2014)]
Bijlage 4.2.5.2.(deel1)
4.2.5.2.(deel1) (05/12/2025 - ...)
Bijlage 4.2.5.2.(deel 2)
4.2.5.2.(deel 2) (05/03/2010 - ...)
Bijlage 4.2.5.2.(deel 3)
4.2.5.2.(deel 3) (31/03/2012 - ...)
Bijlage 4.2.5.2.(deel 4)
4.2.5.2.(deel 4) (01/10/2019 - ...)
BIJLAGE 4.2.5.4. Controle en beoordeling van de meetresultaten op lozingen van afvalwater van afvalwaterzuiveringsinstallaties waarin stedelijk afvalwater wordt behandeld
Bijlage 4.2.5.4.
4.2.5.4. (01/10/2019 - ...)
BIJLAGE 4.4.1. Verspreidingsberekening ter bepaling van de schoorsteenhoogte
Bijlage 4.4.1.
4.4.1. (04/10/2014 - ...)
BIJLAGE 4.4.2. Algemene emissiegrenswaarden voor lucht
Bijlage 4.4.2.
4.4.2. (05/12/2025 - ...)
BIJLAGE 4.4.3. Lucht: meetfrequentie
Bijlage 4.4.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9e1ff4e96fbc29c823ef3fc2 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
4.4.3. (05/09/2016 - ...)
BIJLAGE 4.4.4. Lucht: controlemeetprogramma
Bijlage 4.4.4.
4.4.4. (... - ...)
BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest
Bijlage 4.4.5.
4.4.5. (... - ...)
BIJLAGE 4.4.6. Meet- en beheersprogramma voor fugitieve Vos-emissies
Bijlage 4.4.6.
4.4.6. (12/12/2026 - ...)
[BIJLAGE 4.4.7.1. Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1 (ing. BVR 18 januari 2013, art. 21)]
Bijlage 4.4.7.1.
4.4.7.1. (01/10/2019 - ...)
[BIJLAGE 4.4.7.2. In overweging te nemen elementen bij het opstellen van procedures voor overslag van stuivende stoffen als vermeld in artikel 4.4.7.2.6 (ing. BVR 18 januari 2013, art. 22)]
Bijlage 4.4.7.2.
4.4.7.2. (19/04/2013 - ...)
BIJLAGE 4.5.1. Meetmethode en meetomstandigheden voor het omgevingsgeluid
Bijlage 4.5.1.
4.5.1. (04/10/2014 - ...)
BIJLAGE 4.5.2. Volledig akoestisch onderzoek
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-00c3228a071f744d1f7de522 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
Bijlage 4.5.2.
4.5.2. (23/02/2017 - ...)
BIJLAGE 4.5.3. Saneringsplan
Bijlage 4.5.3.
4.5.3. (23/02/2017 - ...)
BIJLAGE 4.5.4. Richtwaarden voor het specifieke geluid in open lucht van als hinderlijk ingedeelde inrichtingen
Bijlage 4.5.4.
4.5.4. (04/10/2014 - ...)
BIJLAGE 4.5.5. Richtwaarden voor fluctuerend, incidenteel, impulsachtig en intermitterend geluid in open lucht van als hinderlijk ingedeelde inrichtingen
Bijlage 4.5.5.
4.5.5. (... - ...)
BIJLAGE 4.5.6. Beslissingsschema's
Bijlage 4.5.6.
4.5.6. (04/10/2014 - ...)
[BIJLAGE 4.5.7.1. Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 173, I: 5 september 2016)]
Bijlage 4.5.7.1.
(05/09/2016 - ...)
[BIJLAGE 4.5.7.2. Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 174, I: 5 september 2016)]
Bijlage 4.5.7.2.
(05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-97435bf480afdf89f06e5804 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§1. De meetmethode omvat de monsterneming, de analyse en de berekening van het resultaat.
```

### flemish-vlarem-ii-1995 p-054c2c42b0d559d89f1089df (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§2. De bemonstering en analyse van de verontreinigende stoffen in kwestie en de metingen van procesparameters, alsook de referentiemeetmethoden om de geautomatiseerde systemen te ijken, worden uitgevoerd volgens de meetmethoden, vermeld in bijlage 4.4.2. Als er geen meetmethoden zijn opgenomen in deze bijlagen, worden de volgende methoden toegepast:
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, §1, 36°, van het VLAREL, en de afdeling Milieu, bevoegd voor de omgevingsvergunning, geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, kan de methoden, vermeld in het eerste lid, 3° en 4°, nader bepalen.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden toegestaan dat de meetmethoden, vermeld in het eerste lid, vervangen worden door andere controles die de emissiewaarden met een gelijkwaardige nauwkeurigheid kunnen bepalen, met goedkeuring door een erkend MER-deskundige in de discipline lucht als vermeld in artikel 6, 1°, d), van het VLAREL. Als de voormelde andere controles komen in aanmerking:
1° de continue vaststelling van de doeltreffendheid van de installaties tot emissievermindering;
2° de continue vaststelling van de samenstelling van de brandstoffen of van de verwerkte stoffen of van de procesomstandigheden;
3° enige andere gelijkwaardige controle;
4° het opmaken van massabalansen.
Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend.
```

### flemish-vlarem-ii-1995 p-fefde44a994123bf9ab28f43 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§ 2bis. Emissiemetingen van batchprocessen worden uitgevoerd en gerapporteerd conform een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-1f98becfea94d2a5dd5b7a33 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§3. De bepalingsdrempel, de gevoeligheid, de precisie en de betrouwbaarheid van de methode zijn aangepast aan de emissiegrenswaarde die voor de te meten stof voorgeschreven is. Het meetbereik bestrijkt ten minste het gebied dat gelegen is tussen 0,1 maal de emissiegrenswaarde en drie maal de emissiegrenswaarde.
In afwijking van het eerste lid is in geval van geautomatiseerde meetsystemen de vereiste van een meetbereik tot drie maal de emissiegrenswaarde ondergeschikt aan de vereiste voor aangepaste gevoeligheid, precisie en betrouwbaarheid, voor zover piekconcentraties steeds gemeten kunnen worden.
```

### flemish-vlarem-ii-1995 p-381c7dbe6281b0b164472406 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf.
Als de metingen uitgevoerd worden door de exploitant, worden de apparatuur en de meetmethode goedgekeurd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende meting. De goedkeuring wordt uitgevoerd conform een code van goede praktijk. Die goedkeuring is geldig voor maximaal drie jaar.
In afwijking van de methode, vermeld in paragraaf 2, eerste lid, kan een inrichtingsspecifieke methode gebruikt worden nadat de goedkeuring, vermeld in het tweede lid, is verkregen van het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, § 1, 36°, van het VLAREL.
De continue metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op initiatief en op kosten van de exploitant door middel van geautomatiseerde meetsystemen die zijn goedgekeurd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende continue meting.
De geautomatiseerde meetsystemen worden ten minste jaarlijks met behulp van parallelmetingen met de referentiemeetmethoden gecontroleerd en worden ten minste om de drie jaar gekeurd of gekalibreerd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende continue meting. De kwaliteitsborging van de geautomatiseerde meetsystemen wordt tot 30 juni 2017 uitgevoerd conform een code van goede praktijk. Vanaf 1 juli 2017 wordt de kwaliteitsborging uitgevoerd volgens de CEN-normen en de bijkomende bepalingen uit de code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-feebab69179e9f13fd57a3ba (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
§5. Bij de beoordeling van de eerbiediging van de emissiegrenswaarden mag de som van alle systematische en toevallige fouten van de monsterneming en de analyse samen niet meer bedragen dan 30% van het resultaat van de meting, met uitzondering van de meting van asbestemissies. De meting van asbestemissies moet voldoen aan de bepalingen, vermeld in bijlage 4.4.5.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
DEEL 3 TOEPASSINGSGEBIED VAN EN OVERGANGSBEPALINGEN VOOR DE MILIEUVOORWAARDEN VOOR INGEDEELDE IN-RICHTINGEN; HET OPLEGGEN VAN BIJZONDERE VER-GUNNINGSVOORWAARDEN
HOOFDSTUK 3.1. TOEPASSINGSGEBIED
3.1.1.
3.1.1. (23/02/2017 - ...)
HOOFDSTUK 3.2. OVERGANGSBEPALINGEN
Afdeling 3.2.1. Overgangsbepalingen voor bestaande inrichtingen
3.2.1.1.
3.2.1.1. (31/03/2012 - ...)
3.2.1.2.
3.2.1.2. (23/02/2017 - ...)
Afdeling 3.2.2. Veranderingen aan bestaande inrichtingen
3.2.2.1.
3.2.2.1. (31/03/2012 - ...)
3.2.2.2.
3.2.2.2. (23/02/2017 - ...)
[Afdeling 3.2.3. Overgangsbepalingen voor bestaande opslag van gevaarlijke producten en brandbare vloeistoffen (ing. BVR 16 mei 2014, art. 60, I: 4 oktober 2014)]
3.2.3.1.
3.2.3.1. (04/10/2014 - ...)
3.2.3.2.
3.2.3.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
3.2.3.3.
3.2.3.3. (05/09/2016 - ...)
3.2.3.4.
3.2.3.4. (04/10/2014 - ...)
[Afdeling 3.2.4. Overgangsbepalingen voor bestaande vaste baden, open zwemgelegenheden en zones voor waterrecreatie (ing. BVR 3 mei 2019, art. 9, I: 1 oktober 2019)]
3.2.4.1.
3.2.4.1. (01/10/2019 - ...)
3.2.4.2.
3.2.4.2. (01/10/2019 - ...)
[HOOFDSTUK 3.3. BIJZONDERE MILIEUVOORWAARDEN (verv. BVR 27 november 2015, art. 192, I: 23 februari 2017)]
3.3.0.1.
3.3.0.1. (23/02/2017 - ...)
3.3.0.2.
3.3.0.2. (03/11/2026 - ...)
3.3.0.3.
3.3.0.3. (03/11/2026 - ...)
DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN
HOOFDSTUK 4.1. ALGEMENE VOORSCHRIFTEN
4.1.0.1.
4.1.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08)

```text
Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse.
4.1.1.1.
4.1.1.1. (... - ...)
Afdeling 4.1.2. Beste Beschikbare Technieken (BBT)
4.1.2.1.
4.1.2.1. (23/02/2017 - ...)
Afdeling 4.1.3. [Hygiëne en hinderbeheersing (verv. BVR7 juni 2013, art. 65, I: 20 september 2013)]
4.1.3.1.
4.1.3.1. (01/10/2019 - ...)
4.1.3.2.
4.1.3.2. (20/09/2013 - ...)
4.1.3.3.
4.1.3.3. (20/09/2013 - ...)
4.1.3.4.
4.1.3.4. (20/09/2013 - ...)
Afdeling 4.1.4. [Meet- en registratieverplichtingen]
4.1.4.1.
4.1.4.1. (23/02/2017 - ...)
4.1.4.2.
4.1.4.2. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-26c8c6a1be363269fae2242a (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48)

```text
ART 5.53.6.1/1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-81bb6e926d1d09d16a7d015e (context by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48)

```text
§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2.
Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
De bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt.
```

### flemish-vlarem-ii-1995 p-726cf1a7afb0579acacec5e1 (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48)

```text
§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.
Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-4ee05c09a86dcdb09e92a84c (context by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48)

```text
ART 5.53.6.1/1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | 2 | G
49.3. | […] | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
1° | inrichtingen voor activiteiten van risiconiveau 1 | 3
2° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
3° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
4° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
51.2. | Pathogene organismen
andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | 1 | G | N
2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | 1 | G | A | M2
3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
```

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | 3
2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
| 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
```

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1
2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3
3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N
4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | 2
5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3
| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W
2° | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3
| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-bb774e36514c37f40fcb221f (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Tekst
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-c8f37c4ff8928518442c92f3 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Artikel 1. Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
BIJLAGE.
Art. N.
(Beeld niet opgenomen om technische redenen, zie B.St. van 03-06-2025, p. 51923)
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-f6588a4e5aded8638b697c12 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Handtekening
Brussel, 19 mei 2025.
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-55e06e3adb101c18dde711cb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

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
Dossiernummer : 2025051904
Naar boven
Naar boven
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-adf02303995314f3cfe5c9de (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Titel
2025004194
19 MEI 2025. - Ministerieel besluit tot vaststelling van de gebieden, vermeld in artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft
Bron: Vlaamse Overheid
Publicatie: 3 juni 2025
Nummer: 2025004194
bladzijde: 51921
Dossiernummer: 2025-05-19/04
Inwerkingtreding : 13 juni 2025
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19 p-bff798f73c8b1e262f9909a4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Inhoudstafel
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5967124b1d41b550b774c5f4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
ART 55. (vanaf )
In bijlage 1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 november 2015 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 mei 2023, worden de volgende wijzigingen aangebracht:
1° in indelingsrubriek 3 worden de volgende wijzigingen aangebracht:
a) in het opschrift van de rubrieksomschrijving worden de woorden "Afvalwater en koelwater" vervangen door de zinsnede "Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54";
b) aan punt 2 worden een punt h), een punt i) en een punt j) toegevoegd, die luiden als volgt:
"h) de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
i) het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
j) het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.";
2° er wordt een indelingsrubriek 3.8 ingevoegd, die luidt als volgt:
"Rubriek 3.8.
rubriek | omschrijving | klasse | opmer-kingen | coör- dinator | audit | jaar-verslag | VLAREBO
3.8. | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, met een maximaal debiet van 1000 m3 per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000 m3 per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m3 per dag a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit, en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, § 3, 4°, van dit besluit b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 3 2 | M,T
| 2° | met een geloosd debiet van meer dan 2500 m3 per dag | 1 | M,T
3° indelingsrubriek 52 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
4° indelingsrubriek 52.1 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-04d9eb01013a3d10f32b8713 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c; excerpt; retrieve the complete passage with source.passages)

```text
Indien er geen gevaarlijke stoffen aanwezig zijn in concentraties hoger dan toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4° van dit besluit, mag aangenomen worden dat de impact op de ontvangende waterloop of riolering aanvaardbaar is en hoeft dit niet het voorwerp te zijn van een aanvraag. Dit wordt gevat in de uitzondering a).
Voor lozingen van bemalingen beperkt in tijd (zes maanden) en debiet (maximaal 1000 m³/dag) laten we bij de lozing een zekere mate van verontreiniging toe (tot 10 x de toetsingswaarde voor alle gevaarlijke stoffen) omdat we ervan uitgaan dat met deze 10-malige verdunning de kwaliteit van het ontvangende oppervlaktewater niet in het gedrang zal komen. Lozingen van bemalingen beperkt in tijd en debiet en met concentraties van maximaal 10 keer de toetsingwaarde (gebaseerd op de jaargemiddelde milieukwaliteitsnorm (JG-MKN)) zullen over het algemeen een beperkt risico inhouden voor het milieu. Bij kortlopende bemalingen is voornamelijk de acute impact van de lozing van belang. De maximale concentraties en maximale debieten zullen immers maar tijdelijk (en bovendien vaak niet gelijktijdig) geloosd worden. De milieukwaliteitsnorm voor het maximum (MAC-MKN) is hierbij de meest relevante waarde om de kortdurende impact van dergelijke bemalingen mee te vergelijken. Deze MAC-MKN is over het algemeen een factor 10 hoger dan het indelingscriterium.
Voor de periode van 6 maanden kijkt men naar de termijn van de bemaling (dus de termijn tussen de start- en stop van de bemaling). Het lozingsdebiet van 1.000 m³ per dag is het debiet aan bemalingswater dat wordt geloosd. Dit wordt gevat in uitzondering b).
Lozingen van bemalingen beperkt in tijd (zes maanden) en debiet (maximum 1000 m³ per dag) van niet potentieel verontreinigd bemalingswater zijn eveneens uitgezonderd. Voor deze bemalingen is te verwachten dat het bemalingswater niet verontreinigd zal zijn. De debieten of tijdsduur zijn beperkt waardoor de impact indien er onverwacht toch nog verontreinigende stoffen in het bemalingswater zouden zitten boven de toetsingswaarde, beperkt is. Dit wordt gevat in uitzondering c).
Uitzondering d) is een variant op uitzondering c) voor de aanleg van lijninfrastructuur met een openbaar karakter (bv. riolering, waterleiding, andere nutsleidingen). Dergelijke projecten worden gekenmerkt door een bemaling die mee opschuift met de werken en waarvoor per traject de bemalingsduur beperkt is. Daarom is het te verantwoorden om voor dergelijke projecten de beperking in de tijd te laten samenvallen met de duur van de werken.
De klasse 1 of 2-indeling wordt gemaakt naargelang het debiet van de bemaling. Het opgenomen dagdebiet van 2500 m³/dag is overeenkomstig MER-plicht voor het onttrekken van grondwater i.k.v. infrastructuurwerken, zoals opgenomen in bijlage II, rubriek 10 o) van het project-mer-besluit. Ongeacht de tijdsduur wordt er vanuit gegaan dat bij dergelijke lozingen hinderlijke milieu-effecten niet uit te sluiten zijn en bijgevolg een vergunningsplicht en advisering door de VMM voor deze klasse 1 en 2-dossiers aangewezen zijn.
Enkel voor de bemalingen die niet onder de uitzonderingen vallen en met een duurtijd tot maximaal twaalf maanden, waarbij het geloosde debiet maximaal 2.500 m³ per dag bedraagt en waarbij de concentraties in het geloosde bemalingswater lager zijn dan de 1 x de toetsingswaarden voor de prioritair gevaarlijke stoffen, en lager zijn dan 10 x de toetsingswaarden voor de overige gevaarlijke stoffen, kan een melding volstaan (= klasse 3-melding).
Voor de tijdelijke lozingen van bemalingswater waarvoor meldingsplicht volstaat, worden de toegelaten concentraties van de prioritaire gevaarlijke stoffen beperkt tot maximaal 1 keer de toetsingswaarde omdat deze stoffen persistent, bioaccumelerend en toxisch zijn (bv. PFAS). Hiervoor wordt rekening houdend met de tijdsduur (maximale duur van 12 maanden) en het debiet (maximaal 2500 m³ per dag) niet uitgegaan van een standaardverdunning van 10. Indien hoger dan 1 keer de toetsingswaarde bij een prioritair gevaarlijke stof zal de impact ervan op het ontvangende oppervlaktewater bekeken worden tijdens de vergunningsprocedure. Zonodig kunnen bijkomende lozingsvoorwaarden worden opgelegd om de milieu-impact te beperken.
3. Verschillende activiteiten kunnen worden uitgesloten van het toepassingsgebied van rubriek 52 aangezien de milieutechnische aspecten ervan al elders worden of zullen worden geregeld:
Uitzondering 1°: De Europese verordening 2020/741 voorziet in een kader voor hergebruik van gezuiverd RWZI-water. Hieraan wordt een vergunningenkader gekoppeld dat herzienbaar moet zijn en dit alsook voor korte duur. Dit kader, met garanties naar kwaliteit & gebruik, is in de Vlaamse wetgeving omgezet via het Besluit van de Vlaamse Regering houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van het teruggewonnen water (VR 14/07/2023), maar dan buiten de omgevingsvergunning aangezien hier voornamelijk het permanente karakter centraal staat. Activiteiten die in uitvoering van dit besluit een toelating hebben of die in een periode van droogte of waterschaarste van vrijstelling genieten en onder de meldingsplicht zullen vallen tijdens die periode van vrijstelling, moeten niet bijkomend over een vergunning voor rubriek 52 beschikken.
Uitzondering 2°a): De milieutechnische effecten van het uitspreiden van meststoffen en pesticiden worden reeds ondervangen via wettelijke bepalingen in andere decreten en het mestdecreet en de uitvoeringsbesluiten ervan evenals in het Waterwetboek. Het verspreiden van meststoffen wordt geregeld in het Decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen. Het verspreiden van pesticiden wordt geregeld op verschillende bestuursniveaus in zowel het Decreet van 8 februari 2013 betreffende het duurzaam gebruik van pesticiden in het Vlaamse Gewest en zijn uitvoeringsbesluiten, het Besluit van 5 december 2
[... 3634 more characters]
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d83190e145aa5bb85c4c22a0 (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c; excerpt; retrieve the complete passage with source.passages)

```text
[... 3289 characters before]
 de aanleg van ondergrondse prefab constructies zoals regenwaterputten en de kortstondige herstellingen aan ondergrondse leidingen en rioleringen niet ingedeeld. Met deze uitzondering wordt de administratieve last aanzienlijk verminderd. In het kader van de opvolging van de voorwaarden van de uitzondering (max. debiet en termijn) worden onder hoofdstuk 6.9 wel voorwaarden voor dergelijke niet-ingedeelde bemalingen voorzien rond o.a. rapportering van installatie, ontmanteling en debieten.
Ook wanneer in het kader van een archeologisch vooronderzoek, zoals bedoeld in het Onroerenderfgoeddecreet van 12 juli 2013, door de aangesteld erkende archeoloog beslist wordt tot het uitvoeren van een vooronderzoek met ingreep in de bodem, en hiervoor is een bemaling noodzakelijk (vb. voor proefsleuven) dan kan de bemaling eveneens als niet ingedeeld beschouwd worden, onder dezelfde voorwaarden. De uitzondering beperkt zich tot het archeologisch vooronderzoek, aangezien dit een wettelijke verplichting is vooraleer een omgevingsvergunningsaanvraag wordt ingediend. Wanneer uit de archeologienota blijkt dat verdere opgravingen nodig zijn, en als hiervoor ook een bemaling nodig is, dan dient deze bemaling aangevraagd/geakteerd te worden in het kader van de vergunningsprocedure.
De uitzondering geldt enkel voor bemalingen die uitgevoerd worden binnen een aaneengesloten periode van 14 kalenderdagen, met een beperkt debiet en een beperkte verlaging, waarvan de impact beperkt en zeer tijdelijk is.
Door de invoering van de extra uitzondering, ongeacht de ligging in beschermingszone type III, worden drainages bij particuliere woningen niet gevat door een meldingsplicht. Ook voor drainages die wettelijk verplicht zijn wordt geen meldingsplicht ingevoerd. Constructievoorschriften e.d. vallen hier uiteraard niet onder. Ook voor drainage onder openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer is de uitzondering van toepassing. Deze uitzondering is van toepassing ongeacht de ligging in beschermingszone type III. Dergelijke draineringen hebben een ondiepe ligging. Bij een diepe ligging zal er verpompt worden vanuit een verzamelput en betreft het een bemaling.
7. Met deze aanpassing wordt een onderscheid gemaakt tussen enerzijds proefbemalingen, en anderzijds proefpompingen voor andere grondwaterwinningen dan bemalingen.
Bij een proefbemaling kunnen o.a. volgende zaken worden onderzocht: K-waarde, verwachte debieten, zettingsproeven (geotechnisch onderzoek), analyse op grondwater.
Het is mogelijk – zeker voor onderzoek naar zettingen – dat de hele bemaling reeds wordt geplaatst. Het is evenwel verboden om al enige uitgraving onder de natuurlijke grondwatertafel voor het project in deze proeffase te doen. De resultaten van de proefbemalingen worden gebruikt om de aanvraag voor de effectieve bemaling te onderbouwen. In die zin is het niet aangewezen om tegelijkertijd de rubrieken R53.1 en R53.2 aan te vragen aangezien de resultaten van de proefbemaling net dienen te worden gebruikt als staving voor de volumes, verlaging en tijdsduur van de effectieve bemaling. Door het toevoegen van de zinsnede “met inbegrip van het terug in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttig gebruik tot maximaal 5.000m³ grondwater” worden ook retourproeven gevat in de rubriek 53.1.1. en wordt het nuttig gebruik van het grondwater dan niet terug in de ondergrond kan worden gebracht, gefaci
[... 919 characters after]
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-8f871f57bf09321d7177a45b (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c; excerpt; retrieve the complete passage with source.passages)

```text
8. Gelet op het beperkt aantal meldingen en aanvragen voor de rubriek 53.2.1 (in 2021 slechts 1,3 % van de gemelde of aangevraagde bemalingen voor rubriek 53.2) wordt geoordeeld dat deze specifieke indeling op basis van bestemming van het gebied (niet enkel op gewestplan, maar ook de latere plannen van aanleg) niet langer aangewezen is. Enerzijds zorgt de soms moeilijk te achterhalen bestemming voor onnodig opzoekwerk, en geldt er in duingebied een bouwverbod, en anderzijds is de rubriek 53.11 m.b.t. effecten op speciale beschermingszones (SBZ’s) nog steeds van toepassing (rubriek ingevoerd in 2006). Algemeen kan gesteld worden dat in de rubriek 53.2 het opgepompt debiet en de gewenste verlaging van het grondwaterpeil bepalend is voor de indeling.
Een belangrijke aanpassing voor de tijdelijke bemalingen is om het debiet niet langer op jaarbasis te bepalen, maar per IIOA. IIOA wordt in artikel 5.1.1, 8° van het DABM gedefinieerd als volgt: “één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd.”
Elke bemaling met een netto opgepompt debiet tot 30 000 m³ (met minder dan 1000 m³/dag) blijft klasse 3. Met een netto opgepompt debiet voor de IIOA van 30 000 m³ tot 180 000 m³ wordt de klasse afhankelijk gemaakt van de verlaging én het dagdebiet. Bemalingen die maximaal tot 4 meter onder maaiveld verlagen en met een opgepompt debiet minder dan 1 000 m³/dag zijn klasse 3, en bemalingen die meer dan 4 meter onder maaiveld verlagen of met een opgepompt debiet van 1 000 m³/dag of meer zijn klasse 2. Dit is een verstrenging van de vergunningsplicht. Bemalingen met een opgepompt debiet voor de IIOA van meer dan 180 000 m³ worden klasse 1. Vandaag zijn deze in de 2de klasse ingedeeld. De grens voor indeling in klasse 1 werd op 180.000 m³, grofweg betekent dit dat een bemaling die langer duurt dan 6 maanden aan 1.000m³/d, gevat wordt als klasse 1.
Voor de daggrens van 1.000 m³ werd rekening gehouden met een klassieke bemalingsinstallatie met één pomp (met een capaciteit van 40 m³/u). Indien deze een etmaal pompt, wordt er ca. 1.000 m³ grondwater opgepompt.
Het terug in de ondergrond brengen kan zowel door het er in te pompen, als het bemalingswater gravitair in de ondergrond te laten dringen. De generieke verplichting om bemalingswater terug in de grond te brengen in dezelfde watervoerende laag wordt vermeld in de sectorale bepalingen, maar niet meer in de rubrieksomschrijving. Op deze wijze is een gemotiveerde afwijking in uitzonderlijke gevallen mogelijk. De rubrieksindeling is op netto opgepompte volumes. Deze zijn vastgelegd in een definitie en aftrek van het terug in de grond gebrachte volume bemalingswater kan enkel als het wordt teruggebracht in dezelfde watervoerende laag.
9. In de omschrijving van de rubriek 53.3 wordt cultuurgrond vervangen door gronden of terreinen om de onduidelijkheid die er nu soms heerst weg te nemen. Er is voorzien dat herinfiltratie en lozing van drainagewater kan zonder dat dit een bijkomende rubriek vereist. In deze rubriek wordt tevens verduidelijkt dat voor het niet-gravitair afvoeren van grondwater, vb. door het effectief oppompen van grondwater na de drainage ervan, andere specifieke rubrieken van toepassing zijn.
Omwille van het opheffen van de rubriek 53.10.2°, wordt een nieuwe eerste subrubriek van 53.3 ingevoerd voor draineringen voor landbouwdoeleinden op aaneengesloten percelen met een totale oppervlakte van 50 ha of meer. De opheffing van de rubriek 53.10.3° wordt, wat betreft draineringen, opgevangen door de nieuwe subrubrieken 53.3.3° en 53.3.4° waar een vergunningsplicht gekoppeld is aan de ligging in of ten opzichte van de bijzonder beschermde gebieden. Dit wordt meer in detail beschreven in volgende paragraaf.
De klasse-indeling van draineringen wordt gewijzigd zoals vastgelegd in het Vlaams Klimaatadaptatieplan:
1. Voor bestaande draineringen (zie definitie in artikel 1) blijft de huidige klasse 3 behouden, ongeacht de ligging. Omdat een bestaande drainering ook een historische drainering kan zijn (vb. als de drainering werd aangelegd voor 1/5/1999 en voor 8/10/2022 werd geakteerd, zie definitie in artikel 1) wordt de bestaande drainering in de tweede subrubriek van 53.3 vermeld (namelijk rubriek 53.3.2°).
2. De derde subrubriek van 53.3 handelt over de historische draineringen (tenzij het over een drainering voor landbouwdoeleinden gaat op aaneengesloten percelen met een totale oppervlakte van 50 ha of meer), die geen bestaande drainering zijn. Het gaat hier dus enkel over de draineringen die aangelegd werden voor 1/5/1999 en die niet geakteerd werden voor 8/10/2022. Tijdens de 1ste stap (9°) zijn deze ingedeeld in klasse 3. In de 2de stap (10°) wordt vanaf 3 jaar na bekendmaking van dit besluit in het Belgisch Staatsblad (gelet op de slotbepaling in artikel 64) een vergunningsplicht ingevoerd als deze draineringen minstens gedeeltelijk gelegen zijn in of op een afstand van minder dan 500 m van een habitatrichtlijngebied. Indien niet minstens gedeeltelijk gelegen in of op een afstand van minder dan 500 m van een habitatrichtlijngebied, blijft de indeling in de 2de stap (10°) klasse 3.
3. De vierde subrubriek van 53.3 handelt in de 1ste stap (9°) over de nieuwe draineringen (tenzij het over een drainering voor landbouwdoeleinden gaat op aaneengesloten percelen met een totale oppervlakte van 50 ha of meer) die minstens deels gelegen zijn in of op een afstand van minder dan 500 meter van een speciale beschermingszone of het Vlaams Ecologisch Netwerk of “valleigebied” of “vallei- en brongebied” en waarvoor een ve
[... 3413 more characters]
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette p-7867cec44c7439a47994d69c (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
artikel 1.2.2, gewijzigd bij het decreet van 1 maart 2024, en artikel 2.2.1, gewijzigd bij de decreten van 26 april 2019 en
24 juni 2022;
- het decreet van 25 april 2014 betreffende de omgevingsvergunning, artikel 18, gewijzigd bij de decreten van
15 juli 2016, 8 december 2017 en 26 april 2019, artikel 24 en artikel 68, gewijzigd bij de decreten van 18 december 2015,
15 juli 2016, 8 december 2017 en 19 april 2024;
- het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van
1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en
het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende
de omgevingsvergunning, wat de waterregelgeving betreft, artikel 63.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Raad van State heeft advies 77.671/1 gegeven op 14 mei 2025, met toepassing van artikel 84, § 1, eerste lid,
2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- Artikel 63 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse
Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van
19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van
25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, bevat een delegatie aan de
Vlaamse minister, bevoegd voor de omgeving en de natuur, om uiterlijk zes maanden na de inwerkingtreding van
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette p-d6ce3226f9fa938ac4d45fbe (cited by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
artikel 26 van dat besluit de gebieden aan te duiden, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de
Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne. Het betreft de
gebieden waarbinnen een drainering zoals bedoeld in rubriek 53.3, als die wordt aangelegd vanaf 1 juli 2025, of
wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd moet worden dat de
afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden.
- Artikel 26 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse
Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van
19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van
25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, stelt dat de Vlaamse minister deze
gebieden aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwaterad-
visering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
DE VLAAMSE MINISTER VAN OMGEVING EN LANDBOUW BESLUIT:
Enig artikel. De kaart in bijlage bij dit besluit duidt ter uitvoering van artikel 63 van het besluit van de Vlaamse
Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene
en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse
Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning,
wat de waterregelgeving betreft, de gebieden aan, vermeld in artikel 5.53.6.1/2.2, tweede lid, van het besluit van de
```

### flemish-dewatering-areas-ministerial-decree-2025-05-19-map-gazette p-2e63e1827be74abdd95594e4 (context by lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c)

```text
Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne.
Brussel, 19 mei 2025.
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
MONITEUR BELGE — 03.06.2025 — BELGISCH STAATSBLAD 51923
)6*2+92692332532626866
 366329369322428646232
9896,2--5328)62.253262..253262#/01
262
4923662
53
202)2 
24
2
336692624369943
43 6243962546256936
2
49253
202)2 
224236627462
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fafb7cc88e7cb4bb49033ec8 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-189d62bb323299464c6216da (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-883da8326431dfea955dddd4 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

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

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a89e4be656c84cdff0289b4f (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2ef432f0721bdec21c046588 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51e15e1bc7bad57c3a8bb6c2 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context by lk-500a346e-7341-4d25-80af-94bc1fdd74cb)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited by lk-500a346e-7341-4d25-80af-94bc1fdd74cb)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-500a346e-7341-4d25-80af-94bc1fdd74cb)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-500a346e-7341-4d25-80af-94bc1fdd74cb)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-500a346e-7341-4d25-80af-94bc1fdd74cb)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (context by lk-500a346e-7341-4d25-80af-94bc1fdd74cb)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

