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
  "seconds": 16.5,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 672642ae5213b4dbbc75035688e2925921de6d76"
 }
]
```

## lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24

- inputSha256: `f151d8ff3244db14ea47e27ebac965d673ec32c6ffd81039cb6f549ab97c7921`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-6d217b58a290960f84f697ce (context), flemish-accessibility-decree-2009/p-7ff963a30fc70ab59fab7c1d (cited), flemish-accessibility-decree-2009/p-86f0b0050e99b656bfede429 (context), flemish-accessibility-amendment-decree-2011-02-18/p-56a614f8e0bedbd1cd591f8d (context), flemish-accessibility-amendment-decree-2011-02-18/p-4a891e3cde5901ec7f88917b (cited), flemish-accessibility-amendment-decree-2011-02-18/p-9bdd125452110a1e7d48877e (context), flemish-accessibility-amendment-decree-2011-02-18/p-91aeb26acb5764c0bdb2c0e6 (context), flemish-accessibility-amendment-decree-2011-02-18/p-61f19299a479d57c05e657b9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-31127e0a193f59980d01f5bc (context), flemish-accessibility-decree-2009/p-d3addee55da6604a26ccab62 (context), flemish-accessibility-decree-2009/p-b702147b31d2a3dcc9d95d9f (cited), flemish-accessibility-decree-2009/p-aefc788aa1169633469b1af4 (context), flemish-accessibility-decree-2009/p-138719c2af8462ff183336c1 (context), flemish-accessibility-decree-2009/p-80f9a4d1c9a860251b31466c (cited), flemish-accessibility-decree-2009/p-431c2981957dfc02b77c7e86 (context), flemish-accessibility-decree-2009/p-1b34f09dc182689f4435c2bb (context), flemish-accessibility-decree-2009/p-86f1ea86b01b2451b022e817 (cited), flemish-accessibility-decree-2009/p-0ddbd4a04389aa4f9f7d576c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24","kind":"obligation","title":"Flemish accessibility regulation, art. 23 (version from 31 March 2011): every revolving door needs an alternative access or door that does not revolve, unless the revolving door is equipped with mechanisms guaranteeing use by persons with a disability","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ff963a30fc70ab59fab7c1d","quote":"Artikel 23. ( 31/03/2011 - ... )"},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-7ff963a30fc70ab59fab7c1d","quote":"Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen."},{"id":"e5","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-4a891e3cde5901ec7f88917b","versionId":"1168334","versionStart":"2011-03-31","quote":"worden de woorden « personen met een beperking » vervangen door de woorden « personen met een handicap »."},{"id":"e6","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-61f19299a479d57c05e657b9","versionId":"1168349","versionStart":"2011-03-31","quote":"Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad"},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-b702147b31d2a3dcc9d95d9f","quote":"Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-80f9a4d1c9a860251b31466c","quote":"Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010."},{"id":"e9","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f1ea86b01b2451b022e817","quote":"Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat"}],"actor":{"text":"Builders and door installers in works within the regulation's scope.","evidenceIds":["e4"]},"action":{"text":"Provide an alternative non-revolving access or door at every revolving door.","evidenceIds":["e3","e4"]},"exceptions":[{"text":"No alternative door is needed for revolving doors equipped with mechanisms guaranteeing use by persons with a disability.","evidenceIds":["e4"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-7ff963a3…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","'Draaideur' is read, as in the 2009 explanatory report (p-ab437231…, read, not cited), as a revolving or turnstile door (tourniquet, turnstile or carousel door), not an ordinary hinged door. The door-width rule of art. 22 § 2 is lk-ce6c3a68-2f1b-40ce-88b0-e5d1ac5c95e7.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","LR5 improvement 2026-12-25: split from the compound record lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2; this record states the revolving-door rule of art. 23 only. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-075e9aba-b73a-4a72-9173-63ff4c25c9a2","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 23 (alternative access at revolving doors and its exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-03-31","evidenceIds":["e3","e5","e6","e7","e8","e9"],"note":"Start of the archived version of Art. 23 of the accessibility regulation of 5 June 2009. Art. 18 of the decree of 18 February 2011 only replaced the words for persons with a disability, so the same duty very probably applied from 1 March 2010. That decree started on the tenth day after its publication of 21 March 2011 (Art. 33), and the Codex shows 31 March 2011. The date the permit was applied for matters: applications filed before 1 March 2010 are exempt (Art. 38). The archive has no rule for applications filed earlier but still open on 31 March 2011. For applications filed before 1 January 2013, Art. 35/1 limited this article for apartment buildings, student housing and some institutions. For the access to buildings under 150 m² it applies through Art. 3, third paragraph, whose version starts on 21 September 2011. The scope articles, which the record names only in its limitations, have some later versions (Art. 2 from 1 April 2017)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text, as valid on 7 December 2026, shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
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

## lk-5a2ee198-8081-4ea2-93ae-644f897e872d

- inputSha256: `3bb0d15f68ff31becef75f685e2ae6b9c46e13a8b97cc4bae6d3c4cf3f9040b9`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-bd9ae08de058341ce75ba672 (cited), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (cited), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (context), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-62c3ff1f37a2288a7c3088a0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5a2ee198-8081-4ea2-93ae-644f897e872d","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 162/3, second paragraph, read with arts. 162/1 and 162/2 (versions from 1 June 2017): if, on one or more days in the fourteen days before a mandatory digital application, request or notification is filed, a general technical failure occurred (a failure, established by the department, of the omgevingsloket or the exchange platform making it unavailable or insufficiently available for more than four hours of the day), and the filing date is relevant for determining the applicable rules, the filing is deemed made, for those rules, on the filing day minus the number of failure days; the department keeps and publishes a list of failure days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"In dit hoofdstuk wordt verstaan onder algemene technische storing: een door het departement vastgestelde storing van het omgevingsloket, vermeld in artikel 147, derde lid, of het uitwisselingsplatform, vermeld in artikel 147, eerste lid, waardoor dat loket of dat uitwisselingsplatform niet of onvoldoende beschikbaar is gedurende meer dan vier uur van de dag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"De dag of de dagen van de algemene technische storing wordt of worden geacht aan te vangen om middernacht voorafgaand aan het begin van de algemene technische storing en wordt of worden geacht te eindigen om middernacht na het einde van de algemene technische storing."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek."}],"actor":{"text":"A person filing an application, request or notification that must be filed digitally under the environmental permit rules.","evidenceIds":["e1"]},"action":{"text":"The filing is deemed made on the filing day minus the number of days of general technical failure in the preceding fourteen days, but only for determining the applicable rules.","evidenceIds":["e1"]},"conditions":[{"text":"One or more days, consecutive or not, of general technical failure occurred in the fourteen days before the filing, the filing had to be made digitally, and the filing date is relevant for determining the applicable rules.","evidenceIds":["e1"]},{"text":"General technical failure (art. 162/1, first paragraph, which defines the term for chapter 4 on technical failures): a failure, established by the department, of the omgevingsloket (art. 147, third paragraph) or of the exchange platform (art. 147, first paragraph) that makes that portal or platform unavailable or insufficiently available for more than four hours of the day. A failure of other systems, or one the department has not established, does not meet this definition.","evidenceIds":["e2"]},{"text":"Failure days are deemed to begin at midnight before the start of the failure and to end at midnight after its end (art. 162/1, second paragraph).","evidenceIds":["e3"]},{"text":"Art. 162/2: the department keeps a list of the days on which a general technical failure occurs, publishes the updated list on its website immediately and at the latest on the first working day after the failure, and makes the list available on simple request.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Look-back of fourteen days before filing; a failure counts only if the portal or platform is unavailable or insufficiently available for more than four hours of the day.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 162/1 to 162/4 (chapter 4, rules for technical failures) are shown in their versions from 1 June 2017. Later amendments were not verified.","Art. 162/3 does not say whether a day missing from the art. 162/2 list can still count as a failure day. The text deems the filing made earlier only 'voor die regelgeving' (for determining the applicable rules). Art. 162/4 (passage p-a54633c5…) separately suspends advice and decision periods and the public-inquiry period on failure days during the handling of an application, request, notification or appeal and keeps the period for lodging appeals running; it is not stated here. The reduction of the twelve- and thirty-six-month periods (art. 162/3, first paragraph) is in lk-5ed6752f-4bf0-4b34-8b82-9120832922f3. Art. 162/5 (failures of at least fourteen days) is not covered.","LR5 improvement 2026-12-25: split from lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275 by paragraph, because art. 162/3, first and second paragraphs, have separate triggers and effects; this successor holds the second paragraph and adds the art. 162/1 definition and the art. 162/2 list.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275","evidenceIds":["e1"],"note":"Atomic successor: art. 162/3, second paragraph (deemed earlier filing date for determining the applicable rules)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived versions of arts. 162/1, 162/2 and 162/3 of the Flemish government decree of 27 November 2015. Which filings must be digital is set elsewhere (art. 14/1 of the decree of 25 April 2014; art. 153/1 of the government decree) and has changed since."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5af706ec-9856-4523-a1bf-4cf1ef270479

- inputSha256: `0d0128161263c192e0dbf5983341717d097163d53d93775d25548f0bd918f439`
- dependencyDigests: `{"lk-97f0e961-a06a-4460-ac0a-540746bf9270": "38d2ead6af5a7211c48996b2dba0699c8a21b10f3c3720ec2815948bc41320c3"}`
- passages: flemish-permit-government-decree-2015/p-ea88ce358a89afbddf8f88a2 (context), flemish-permit-government-decree-2015/p-b033d1d21b53676655cc739a (cited), flemish-permit-government-decree-2015/p-e66cd6e0167741ef6015116b (context), flemish-permit-decree-2014/p-319ec940cf677ae41494fea4 (context), flemish-permit-decree-2014/p-0ac10a81ee6d0f7df915f403 (cited), flemish-permit-decree-2014/p-75a23442e2d54ae00cf79261 (context), flemish-permit-government-decree-2015/p-9e1a160f714581b77db80b9a (context), flemish-permit-government-decree-2015/p-229b4b0566810472f3d7fdc1 (cited), flemish-permit-government-decree-2015/p-d69ec717258dcd9637287594 (context), flemish-permit-government-decree-2015/p-825fd0b2601c75e4fd8f2f5d (context), flemish-permit-government-decree-2015/p-b6677041dea1428e79672609 (cited), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-6c6a36b30db567d42a2e1770 (context), flemish-permit-government-decree-2015/p-2931f830d6ad47f466890cc0 (cited), flemish-permit-government-decree-2015/p-210790d469a8215ad33e1a72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5af706ec-9856-4523-a1bf-4cf1ef270479","kind":"obligation","title":"Flemish Environmental Permit Government Decree 2015, art. 153/1 (version from 3 November 2020): applying art. 14/1, fifth paragraph, and by way of derogation from art. 14/1, second paragraph, of the decree of 25 April 2014, notifications (meldingen) are filed digitally; art. 14/1, third paragraph, of that decree lets dossiers that may be filed in French under the language legislation be filed on paper or digitally, and notification form OV-07 states that exception for notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b033d1d21b53676655cc739a","versionId":"1406315","versionStart":"2020-11-03","quote":"Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend."},{"id":"e2","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:\n1° Vlaamse projecten;\n2° provinciale projecten;\n3° projecten die niet zijn vrijgesteld van de medewerking van een architect;\n4° de exploitatie van een ingedeelde inrichting of activiteit;\n5° het verkavelen van gronden;\n6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt."},{"id":"e3","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend."},{"id":"e4","sourceId":"flemish-permit-decree-2014","passageId":"p-0ac10a81ee6d0f7df915f403","versionId":"1479317","versionStart":"2023-08-18","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-229b4b0566810472f3d7fdc1","versionId":"1534556","versionStart":"2025-12-01","quote":"In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten)."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b6677041dea1428e79672609","versionId":"1313490","versionStart":"2017-04-01","quote":"Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket."},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De procedures, vermeld in het eerste lid, betreffen :\n1° ...;\n2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;\n3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"7° de meldingsprocedure, vermeld in artikel 97 en 98."},{"id":"e10","sourceId":"flemish-permit-government-decree-2015","passageId":"p-2931f830d6ad47f466890cc0","versionId":"1283763","versionStart":"2017-02-23","quote":"De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform."}],"actor":{"text":"A person filing a notification (melding) under the decree of 25 April 2014.","evidenceIds":["e1"]},"action":{"text":"Files the notification digitally.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 14/1, second paragraph, of the decree of 25 April 2014 lists the applications, requests, initiatives and notifications that are filed digitally; the fifth paragraph lets the Flemish Government change that list, and art. 153/1 uses that power for all notifications.","evidenceIds":["e1","e2","e4"]},{"text":"Art. 154: an application, request, notification or appeal in the procedures listed in art. 147 can be filed digitally through the omgevingsloket; art. 147 lists among them the notification procedure 'vermeld in hoofdstuk 10 van het voormelde decreet' and that of arts. 97 and 98, and the omgevingsloket gives access to the exchange platform.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Art. 14/1, third paragraph, of the decree of 25 April 2014: by way of derogation from the second paragraph, these dossiers may be filed on paper or digitally when they may be filed in French under the applicable language legislation. Art. 153/1 derogates only from the second paragraph; notification form OV-07 (annexed to this decree, version from 1 December 2025) states that notifications that may be filed in French (facility municipalities) may be filed on paper or digitally.","evidenceIds":["e3","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); art. 153/1 is shown in its version from 3 November 2020. Whether that text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 14/1 of the decree of 25 April 2014 was read in its version from 18 August 2023 (passage p-0ac10a81…). That its third paragraph also covers the notifications that art. 153/1 adds to the second-paragraph list is how form OV-07 reads it; art. 153/1 does not say so itself. The archive also lists a future version of art. 14/1 without a fixed start date (shown as 3000-01-01) under which all applications and notifications regulated in that decree are filed digitally and the French-language derogation does not appear; its commencement is unknown. Which works or installations require a notification was not examined.","LR5 improvement 2026-12-23: added the French-language derogation of art. 14/1, third paragraph, of the decree of 25 April 2014, the list power of its fifth paragraph, arts. 147 and 154 and the future version of art. 14/1, after the INITIAL_REVIEW findings of claude-w25-rev-a, claude-w25-rev-b and chatgpt-20261220-1724-lr7c-f93b. Merged lk-865e9157-4875-415e-835c-46423b671297 (the same rule taken from the text of form OV-07) into this record and carried over its quotations of the form's digital-filing sentence and French-language exception as form text. The form's structured-fields instruction was not carried over: it is a general form instruction, not part of art. 153/1.","LR5 improvement 2026-12-25: the DEPENDS_ON relationship now points to lk-97f0e961-a06a-4460-ac0a-540746bf9270, the active record holding art. 14/1, second, third, fifth and sixth paragraphs, instead of lk-c4bc925b-7c05-44fb-bc5a-5a78f7ea177e, which was split.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-97f0e961-a06a-4460-ac0a-540746bf9270","evidenceIds":["e1","e2","e3","e4"],"note":"Art. 153/1 applies art. 14/1, fifth paragraph, and derogates from its second paragraph; art. 14/1, second, third and fifth paragraphs (the list, the French-language derogation and the list power), recorded in the target, hold that content."},{"type":"MERGED_FROM","target":"lk-865e9157-4875-415e-835c-46423b671297","evidenceIds":["e5","e6"],"note":"lk-865e9157-4875-415e-835c-46423b671297 stated the same digital-filing rule and the French-language exception from the text of notification form OV-07 (version from 1 December 2025); its two form quotations are carried over as e5 and e6 and the record is merged into this one."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e5","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: notification form OV-07, which states the exception for notifications in French, is archived in the version from 1 December 2025. Art. 153/1 itself, digital filing of all notifications, starts on 3 November 2020, and the quoted version of art. 14/1 of the decree of 25 April 2014 on 18 August 2023. In a technical failure of at least fourteen days the ministers can allow or require filing on paper (art. 162/5); the record does not state that."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archive lists a future version of art. 14/1 of the decree of 25 April 2014 without a real start date (shown as 3000-01-01); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5ed6752f-4bf0-4b34-8b82-9120832922f3

- inputSha256: `a4511ae330616fa651eb24aa13138160cc5519fad7e936105211404744c0d456`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-bd9ae08de058341ce75ba672 (cited), flemish-permit-government-decree-2015/p-b29784a2079ea17dd06c4703 (cited), flemish-permit-government-decree-2015/p-a54633c5e41619ccf46c035d (context), flemish-permit-government-decree-2015/p-dc6660a88973b1c7f5d8e525 (context), flemish-permit-government-decree-2015/p-62c3ff1f37a2288a7c3088a0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5ed6752f-4bf0-4b34-8b82-9120832922f3","kind":"deadline","title":"Flemish Environmental Permit Government Decree 2015, art. 162/3, first paragraph, read with arts. 162/1 and 162/2 (versions from 1 June 2017): a general technical failure (a failure, established by the department, of the omgevingsloket or the exchange platform making it unavailable or insufficiently available for more than four hours of the day) during the fourteen days before the start of the twelve-month period of art. 70, § 1, second paragraph, or of the thirty-six-month period of art. 390, § 1, first paragraph, 1°, of the decree of 25 April 2014 reduces that period by the number of failure days; the department keeps and publishes a list of failure days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-b29784a2079ea17dd06c4703","versionId":"1317613","versionStart":"2017-06-01","quote":"In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:\n1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;\n2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"In dit hoofdstuk wordt verstaan onder algemene technische storing: een door het departement vastgestelde storing van het omgevingsloket, vermeld in artikel 147, derde lid, of het uitwisselingsplatform, vermeld in artikel 147, eerste lid, waardoor dat loket of dat uitwisselingsplatform niet of onvoldoende beschikbaar is gedurende meer dan vier uur van de dag."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-62c3ff1f37a2288a7c3088a0","versionId":"1317611","versionStart":"2017-06-01","quote":"De dag of de dagen van de algemene technische storing wordt of worden geacht aan te vangen om middernacht voorafgaand aan het begin van de algemene technische storing en wordt of worden geacht te eindigen om middernacht na het einde van de algemene technische storing."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bd9ae08de058341ce75ba672","versionId":"1317612","versionStart":"2017-06-01","quote":"Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek."}],"actor":{"text":"Anyone to whom the twelve-month period of art. 70, § 1, second paragraph, or the thirty-six-month period of art. 390, § 1, first paragraph, 1°, of the decree of 25 April 2014 applies.","evidenceIds":["e1"]},"action":{"text":"The twelve-month or thirty-six-month period is reduced by the number of days of general technical failure that occurred in the fourteen days before the start of that period.","evidenceIds":["e1"]},"conditions":[{"text":"A general technical failure occurred during the fourteen days before the start of the twelve-month period of art. 70, § 1, second paragraph, or the thirty-six-month period of art. 390, § 1, first paragraph, 1°, of the decree of 25 April 2014.","evidenceIds":["e1"]},{"text":"General technical failure (art. 162/1, first paragraph, which defines the term for chapter 4 on technical failures): a failure, established by the department, of the omgevingsloket (art. 147, third paragraph) or of the exchange platform (art. 147, first paragraph) that makes that portal or platform unavailable or insufficiently available for more than four hours of the day. A failure of other systems, or one the department has not established, does not meet this definition.","evidenceIds":["e2"]},{"text":"Failure days are deemed to begin at midnight before the start of the failure and to end at midnight after its end (art. 162/1, second paragraph).","evidenceIds":["e3"]},{"text":"Art. 162/2: the department keeps a list of the days on which a general technical failure occurs, publishes the updated list on its website immediately and at the latest on the first working day after the failure, and makes the list available on simple request.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Fourteen days before the start of the period; periods of twelve and thirty-six months; a failure counts only if the portal or platform is unavailable or insufficiently available for more than four hours of the day.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree of 25 April 2014 (SHA-256 e59bf004…); arts. 162/1 to 162/4 (chapter 4, rules for technical failures) are shown in their versions from 1 June 2017. Later amendments were not verified.","Arts. 70 and 390 of the decree of 25 April 2014 were not read; what those periods govern is not stated here. Art. 162/3 does not say whether a day missing from the art. 162/2 list can still count as a failure day. Art. 162/4 (passage p-a54633c5…) separately suspends advice and decision periods and the public-inquiry period on failure days and keeps the period for lodging appeals running; it is not stated here. The deemed earlier filing date (art. 162/3, second paragraph) is in lk-5a2ee198-8081-4ea2-93ae-644f897e872d. Art. 162/5 (failures of at least fourteen days) is not covered.","LR5 improvement 2026-12-25: split from lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275 by paragraph, because art. 162/3, first and second paragraphs, have separate triggers and effects; this successor holds the first paragraph and adds the art. 162/1 definition and the art. 162/2 list.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aa9d66ab-4b3b-401e-9a72-f9e53e965275","evidenceIds":["e1"],"note":"Atomic successor: art. 162/3, first paragraph (reduction of the twelve- and thirty-six-month periods)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived versions of arts. 162/1, 162/2 and 162/3 of the Flemish government decree of 27 November 2015. The archived arts. 70, § 1 (renewal of a permit of limited duration) and 390, § 1 (conversion of a twenty-year environmental licence) of the decree of 25 April 2014 still contain the twelve-month and thirty-six-month periods; they carry later version dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15

- inputSha256: `1c6068ab862d18ffbbe996c6169725438d428fb9355f3812c7d4d8da8dc00d61`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca7f21a152c058004e5ce48e (context), flemish-vlarem-ii-1995/p-5f9540d15d9cedbbc9d285a4 (cited), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context), flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (cited), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-87dba1673d142c76dea8391f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15","kind":"obligation","title":"VLAREM II art. 5.2.2.3bis.4 (installations of subrubric 2.2.3, d): storage and pretreatment of cuttings awaiting useful application): operations on the site are run so that storage and pretreatment are controlled, with the biological processes stopped or limited enough to exclude any odour nuisance or soil contamination, and so that pretreatment is matched to the final processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"De bedrijfsvoering op het terrein moet zo zijn dat :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"2° de voorbehandeling is afgestemd op de uiteindelijke verwerking."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-a2813122220ef653add589ed","versionId":"1553161","versionStart":"2026-11-03","quote":"opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:"}],"actor":{"text":"Operator of an installation of subrubric 2.2.3, d) of the classification list, to which subsection 5.2.2.3bis applies (art. 5.2.2.3bis.1). The article is worded impersonally ('De bedrijfsvoering op het terrein moet zo zijn') and names no party; the operator running the site is the implied addressee.","evidenceIds":["e1","e4"]},"action":{"text":"Runs operations on the site so that (1) storage and pretreatment are controlled, with the biological processes stopped or at least limited to the extent that any form of odour nuisance or soil contamination is excluded, and (2) the pretreatment is matched to the final processing.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The installation falls under subrubric 2.2.3, d) of the classification list (art. 5.2.2.3bis.1): storage and pretreatment of cuttings (maaisel) awaiting useful application, with a storage capacity graded in annex 1 (version from 3 November 2026).","evidenceIds":["e4","e5"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995): art. 5.2.2.3bis.4 is shown in its version from 25 July 2009. The archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-d5d4c8ffd78e9f46337a5337) shows the same text and lists that version as current ('25/07/2009 - ...'). The Belgian Official Gazette text was not compared.","Within the same subsection, only cuttings from the management of verges and nature areas may be accepted in the installation (art. 5.2.2.3bis.3, p-05b6664667a3b6df1bce17d5); that admission rule is not part of this record.","Actor may be implicit: the article names no party.","LR5 improvement 2026-12-25: scope of subsection 5.2.2.3bis (subrubric 2.2.3, d), art. 5.2.2.3bis.1 and annex 1) stated with its passages, actor and title made specific, and the version note updated to the 13 December 2026 Codex copy.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e4","e1"],"note":"Latest start among the quoted parts: the description of subrubric 2.2.3, d) is quoted from annex 1 of VLAREM II in its version from 3 November 2026. Art. 5.2.2.3bis.4 itself is archived in its version from 25 July 2009 and the scope article 5.2.2.3bis.1 from 1 March 2009, so for the main rule the date is later than strictly necessary. An earlier wording of the subrubric may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000008

- inputSha256: `46846cfd24da263b801eb8f9c01a8d1de6b238558e0d21164bca0cc39e8ab0a2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4bd7e81b3c7c82088b1a2b02 (cited), flemish-vlarem-ii-1995/p-5d5140be6ee69c7640a2aee3 (cited), flemish-vlarem-ii-1995/p-cc20f27e612dd841b7d38e48 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (context), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (cited), flemish-vlarem-ii-1995/p-430f24d433e7ee5afaa98390 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (context), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-c102f23fcde897b56dab7d1f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000008","kind":"obligation","title":"VLAREM II art. 4.1.1.1 (general siting rule for class 3 installations): unless the relevant chapters provide otherwise, a class 3 installation may be operated only where its location is compatible with the general and supplementary urban-planning prescriptions of the approved regional plan, a spatial implementation plan or another land-use plan; not for class 3 installations that form part of a class 1 or class 2 installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d5140be6ee69c7640a2aee3","quote":"Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.\nDeze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3308133f00125722077959d6","quote":"Afdeling 4.1.1. Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4bd7e81b3c7c82088b1a2b02","quote":"De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"ART. 3.2.2.2. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of class 3 installation.","evidenceIds":["e1"]},"action":{"text":"Operates the class 3 installation only where its location (inplantingsplaats) is compatible with the general and supplementary urban-planning prescriptions laid down in the approved regional plan (gewestplan), a spatial implementation plan or another land-use plan.","evidenceIds":["e1"]},"conditions":[{"text":"Class 3 installation; the provisions of part 4 apply to the whole environmental-technical unit (art. 4.1.0.1).","evidenceIds":["e1","e8"]}],"exceptions":[{"text":"A different provision in the relevant chapters prevails ('Behoudens afwijkende bepaling in de desbetreffende hoofdstukken').","evidenceIds":["e1"]},{"text":"Not applicable to class 3 installations that form part of a class 1 or class 2 installation.","evidenceIds":["e1"]},{"text":"Acquired right to operate, new installations (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation or a permitted change to it where they would prevent the right to operate obtained from a granted permit or notification, nor at renewal of that permit; siting rules that apply only because the classification list or a land-use or spatial implementation plan changed do not apply to a new change limited to at most 100 % of the operation permitted on the date the amending provisions took effect.","evidenceIds":["e2","e3","e4"]},{"text":"Existing installations (art. 3.2.1.1, version from 31 March 2012; art. 3.2.2.2, version from 23 February 2017): the same acquired-right exemption applies to an existing installation or a permitted change to it and at renewal; siting rules do not apply to a change of an existing installation limited to at most 100 % of the operation permitted on 1 January 1993 or, for siting rules that apply only because the classification list or a plan changed, of the operation permitted on the date the amending provisions took effect.","evidenceIds":["e2","e5","e6","e7"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995), where art. 4.1.1.1 carries no version date; the archived Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-f6d96e4abfbcec11df6d0cdc) has the same text, listed without dates ('... - ...'). The Belgian Official Gazette text was not compared.","Arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2 speak of 'inplantingsregels'. That art. 4.1.1.1 is such a siting rule follows from its section heading ('Algemeen inplantingsvoorschrift voor inrichtingen van derde klasse') and its content; the text does not say so in terms. Which chapters of part 5 contain a different provision was not surveyed.","The general and supplementary urban-planning prescriptions of the plans referred to were not read.","LR5 improvement 2026-12-25: section heading (siting rule) and the acquired-right and change exemptions for siting rules of arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2 added with their passages; part 4 scope (art. 4.1.0.1) added; title made specific; version note updated to the 13 December 2026 Codex copy. The formal review recorded for the earlier digest no longer binds this text and is set to null.","Research proposition only; empty arrays do not establish the absence of conditions or exceptions. Permit conditions may add to or deviate from these rules and were not read. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Later than strictly necessary. Latest start among the quoted parts: the exemptions from siting rules in arts. 3.1.1, § 5, and 3.2.2.2 are archived in the versions from 23 February 2017. The Codex prints art. 4.1.1.1 without a start date; the words on the regional plan and the spatial implementation plan apply from 1 May 1999 according to its amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7177bb08-a6f5-4b03-b81a-630c737b71eb

- inputSha256: `bee0377216a4abac74ea231e73c4af8dd4de7fa069506f740c996a9fbba53f8d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-6e3e9fa2ff25eccdc9acf570 (context), flemish-permit-government-decree-2015/p-c93b136aacede46842d8cb1f (cited), flemish-permit-government-decree-2015/p-d1622ac9c89d841b30daeb5f (cited), flemish-permit-government-decree-2015/p-56635c8b4898ed410d004b82 (context), vcro-codex/p-0b1ebeed58d3a71c17d879b1 (context), vcro-codex/p-598982f71e4140d4a06dc4f5 (cited), vcro-codex/p-2926c75157a1cb2268911a51 (cited), vcro-codex/p-1a504b44b424bd2d70709501 (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-2709d79c47a10052b0f795b0 (context), flemish-municipal-permit-acts-list-decree-2026-02-06/p-b0f720f91e841c2228578aac (cited), flemish-municipal-permit-acts-list-decree-2026-02-06/p-cae93e02fa5c8d4094259f49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7177bb08-a6f5-4b03-b81a-630c737b71eb","kind":"reference","title":"Omgevingsvergunningsbesluit notification form OV-07, part 2.1 g) (version from 1 December 2025): other acts are notifiable only where a municipal urban-development regulation makes them so; under VCRO art. 4.2.5 (version from 20 July 2024) a municipal regulation can impose only a permit duty, only for acts on the Flemish Government's limitative list, and cannot replace a permit duty by a notification duty, and under art. 4.2.6 provisions of existing municipal or provincial regulations that set additional notification duties lapse by law two years after the date on which the Flemish Government established that list (decree of 6 February 2026, in force 1 March 2026; the exact lapse date is not settled here)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-c93b136aacede46842d8cb1f","versionId":"1534556","versionStart":"2025-12-01","quote":"De stedenbouwkundige handelingen die gemeld kunnen worden zijn opgesomd in enerzijds de Vlaamse Codex Ruimtelijke Ordening en anderzijds het besluit van de Vlaamse Regering (BVR) van 16 juli 2010."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-d1622ac9c89d841b30daeb5f","versionId":"1534556","versionStart":"2025-12-01","quote":"g) andere handelingen, die enkel meldingsplichtig zijn op grond van een gemeentelijke stedenbouwkundige verordening"},{"id":"e3","sourceId":"vcro-codex","passageId":"p-598982f71e4140d4a06dc4f5","versionId":"1510519","versionStart":"2024-07-20","quote":"Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau."},{"id":"e4","sourceId":"vcro-codex","passageId":"p-598982f71e4140d4a06dc4f5","versionId":"1510519","versionStart":"2024-07-20","quote":"Een verordening kan de vergunningsplicht niet vervangen door een meldingsplicht of vrijstelling."},{"id":"e5","sourceId":"vcro-codex","passageId":"p-2926c75157a1cb2268911a51","versionId":"1510520","versionStart":"2024-07-20","quote":"Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld."},{"id":"e6","sourceId":"flemish-municipal-permit-acts-list-decree-2026-02-06","passageId":"p-b0f720f91e841c2228578aac","versionId":"1539374","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Person notifying acts that a municipal urban-development regulation makes notifiable.","evidenceIds":["e2"]},"action":{"text":"Notifies those acts through part 2.1 g) of the form only where a municipal urban-development regulation makes them notifiable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A municipal urban-development regulation makes the act notifiable; the form itself creates no notification duty.","evidenceIds":["e1","e2"]},{"text":"VCRO art. 4.2.5: a municipal urban-development regulation can, for all or part of the municipality, impose only a permit duty, and only for exempt or non-permit-bound acts on the limitative list set by the Flemish Government; a regulation cannot replace a permit duty by a notification duty or an exemption.","evidenceIds":["e3","e4"]}],"timing":[{"text":"VCRO art. 4.2.6, third paragraph: provisions in existing municipal or provincial urban-development regulations that set additional notification duties lapse by law two years after the date on which the Flemish Government established the limitative list of art. 4.2.5. The list was established by the Flemish Government decree of 6 February 2026 (lk-2172a676-6e1f-4525-a76d-5d17552973bf), in force on 1 March 2026; whether the two years run from the date of the decree or from its entry into force is not settled here.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text of notification form OV-07, mechanically labelled by the index, in the version dated from 1 December 2025; the archive holds no later version of that form. The form states what a notification must contain and calls its list a brief summary ('bondig samengevat') of the VCRO and the notification decree of 16 July 2010; it is not itself the operative rule.","Archived Codex Vlaanderen consolidation of the VCRO (vcro-codex, SHA-256 ef1c1d24…); arts. 4.2.5 and 4.2.6 are shown in their versions from 20 July 2024. Later amendments were not verified. Whether a given municipality has a regulation with a notification duty, and what it covers, is local law that is not archived. The form's addenda for part g) (B17, B18, B19 and B21) were not read for this record.","Whether specific works of a company need a permit, a notification or nothing is a question for the client and its architect; Flie should not decide it.","LR5 improvement 2026-12-25: split from lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7, which joined three routes of form part 2.1 with different legal bases and currency; this successor holds part g), which rests on municipal regulations rather than on the repealed arts. 2 to 4, with VCRO arts. 4.2.5 and 4.2.6 quoted.","Research proposition checked against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ed8ae202-ff5c-4f9e-9767-262677b59fc7","evidenceIds":["e2"],"note":"Atomic successor: form OV-07 part 2.1 g) (acts notifiable only under a municipal urban-development regulation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Latest start among the parts the record relies on: the Flemish list of acts for which a municipality can require a permit is in force from 1 March 2026 (art. 2 of the Flemish government decree of 6 February 2026). Form OV-07 is archived in the version from 1 December 2025 and VCRO arts. 4.2.5 and 4.2.6 in the versions from 20 July 2024."},"applicationUntil":{"status":"UNKNOWN","note":"Additional notification duties in existing municipal and provincial regulations lapse two years after the Flemish Government established the list (VCRO art. 4.2.6). The decree dates from 6 February 2026 and is in force from 1 March 2026; which day counts is not settled, so no end date is given. The duties do not lapse before February 2028."},"verifiedOn":"2026-12-25"}}
```

## lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a

- inputSha256: `f0cd2bee77f7e929e28eebca004d526a56905d0a7e19f625a262c7f56d17e697`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78dd78e358667572e7ffe1e0 (context), flemish-vlarem-ii-1995/p-739215dc2830ba007c77a3a4 (cited), flemish-vlarem-ii-1995/p-abe1c419dcdd3e2b1f23129a (context), flemish-vlarem-ii-1995/p-2c111cac6e1e3029a928caa6 (context), flemish-vlarem-ii-1995/p-846c3900c21a9f6d733b184f (cited), flemish-vlarem-ii-1995/p-1d8bb8aff95040868def4c6d (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-be8fb21617c4b554837d2aaa (context), flemish-vlarem-ii-1995/p-702c0552d8fcfc3f14a01661 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a","kind":"obligation","title":"VLAREM II art. 4.2.8.2.1, § 2 (Part 4, chapter 4.2: classified discharges of household wastewater of rubric 3.2 in a municipality whose municipal zoning plan is final, version from 5 March 2010): in the central area or the collectively optimised outlying area household wastewater is preferably discharged directly into the public sewer; where the drainage situation or the treatment technology used requires it, the municipal authority may require that it first passes through an individual pretreatment installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-739215dc2830ba007c77a3a4","versionStart":"2010-03-05","quote":"§ 2. In het centrale gebied of het collectief geoptimaliseerde buitengebied wordt het huishoudelijk afvalwater bij voorkeur rechtstreeks geloosd in de openbare riolering. Indien de afwateringssituatie of de aard van de toegepaste zuiveringstechnologie dit vereist, kan door het gemeentebestuur opgelegd worden dat het afvalwater via een individuele voorbehandelingsinstallatie moet worden geleid alvorens te lozen in de openbare riolering."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-702c0552d8fcfc3f14a01661","versionStart":"2010-03-05","quote":"ART. 4.2.8.2.1. (vanaf 2010-03-05)"}],"actor":{"text":"Whoever discharges household wastewater of rubric 3.2 from a classified installation within chapter 4.2, in the central area or the collectively optimised outlying area of a municipality whose zoning plan is final. The power to impose pretreatment lies with the municipal authority ('gemeentebestuur').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Preferably discharges the household wastewater directly into the public sewer. Routes it through an individual pretreatment installation before discharge into the public sewer only where the municipal authority so requires because the drainage situation or the treatment technology used requires it; without such a requirement the text sets a preference, not a duty.","evidenceIds":["e1"]},"conditions":[{"text":"The discharge is located in the central area or the collectively optimised outlying area.","evidenceIds":["e1"]},{"text":"Section 4.2.8 governs the discharge of household wastewater in a municipality whose municipal zoning plan is final.","evidenceIds":["e2"]},{"text":"Chapter 4.2 (Part 4, classified installations; art. 3.1.1, § 1) applies to the discharge of household wastewater of rubric 3.2 (art. 4.2.1.1, version from 8 April 2025).","evidenceIds":["e3","e5","e6"]},{"text":"Not covered: under art. 4.2.1.1 the conditions for discharging household wastewater from dwellings, and household wastewater not from dwellings with a flow of at most 600 m3/year, each with any associated treatment installation, are in Part 6.","evidenceIds":["e4"]},{"text":"The pretreatment duty arises only when the municipal authority imposes it, and only where the drainage situation or the nature of the treatment technology used requires it.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 4.2.8.2.1. The authentic Belgian Official Gazette text was not checked.","For household wastewater that chapter 4.2 leaves to Part 6, art. 6.2.2.2.1, § 2 (section 6.2.2, version from 5 September 2016) states the same preference and gives the power to require a pretreatment installation to the college of mayor and aldermen; that provision is not stated in this record.","Transitional rules of subsection 4.2.8.4 (art. 4.2.8.4.1) appear only as '...' in the archived consolidations and stay unknown.","LR5 improvement 2026-12-25: title, actor and conditions now state the final-zoning-plan condition of section 4.2.8, the chapter 4.2 scope of art. 4.2.1.1 (classified rubric 3.2 discharges, with household wastewater of dwellings and other household wastewater up to 600 m3/year left to Part 6) and that pretreatment is due only when the municipal authority imposes it.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. Latest start among the quoted parts: the scope of chapter 4.2 in art. 4.2.1.1 is archived in the version from 8 April 2025. Art. 4.2.8.2.1 itself starts on 5 March 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15

- inputSha256: `bf6fe5e30b53d42811c922484316b22b66e57de7c2ad284045e91677640c1ba6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c4674998e6944cee176d40a0 (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (cited), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (cited), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-4844d8152bb0904ece1d735b (context), flemish-vlarem-ii-1995/p-d2b6ca071fde00c9550f4e97 (context), flemish-vlarem-ii-1995/p-ba284db22b1bb861fb42f38d (cited), flemish-vlarem-ii-1995/p-a7cb7e8966a0b862be6a544d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15","kind":"prohibition","title":"VLAREM II art. 4.7.0.1, § 5 (Part 4, general environmental conditions for classified installations, version from 1 March 2009): high-speed mechanical tools (sanding discs, grinders, drills and the like), high-pressure water cleaners and air compressors may not be used to work, cut or clean objects or surfaces of or coated with asbestos-containing material, or to remove asbestos","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-783ef937ceb5564dc2b2c54b","versionStart":"2009-03-01","quote":"§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e9d7bc21b66e92bc2bce96d","versionStart":"2017-02-23","quote":"ART. 3.1.1. (vanaf 2017-02-23)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba284db22b1bb861fb42f38d","versionStart":"2009-03-01","quote":"ART. 4.7.0.1. (vanaf 2009-03-01)"}],"actor":{"text":"Anyone working on asbestos-containing material within a classified installation or activity, to which Part 4 applies (art. 3.1.1, § 1); the paragraph names no specific actor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not use the specified high-speed mechanical tools, high-pressure water cleaners or air compressors for the listed asbestos work.","evidenceIds":["e1"]},"conditions":[{"text":"Working, cutting or cleaning objects or surfaces made of or coated with asbestos-containing material, or removing asbestos.","evidenceIds":["e1"]},{"text":"Part 4 sets general environmental conditions for classified installations; Parts 3, 4 and 5 apply to classified installations or activities (art. 3.1.1, § 1).","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 4.7.0.1, § 5. The authentic Belgian Official Gazette text was not checked.","For non-classified installations, art. 6.4.0.1, § 5 (Part 6) has the same wording; it is stated in lk-b41805ad-658b-48e7-9833-2a7f554db564.","The federal Code on well-being at work, art. VI.3-14, has its own ban for workers (lk-ade7ded6-84b9-4c87-af9b-e1e83815a728) and, since 22 December 2025, a derogation allowing tools that produce fine particles only for removal under chapter X, section 5 of title VI.3, if, among other conditions, the tool has manufacturer-fitted integrated extraction with an absolute filter (lk-d275ab7f-7fc0-4b6d-ab3d-c45446458e0f). Art. 4.7.0.1, § 5 states no such derogation; the federal derogation is not read as an exception to this regional ban, and how the two regimes interact was not researched.","Not authorisation to remove or handle asbestos: occupational health, waste transport, contractor certification and current rules must be verified separately.","LR5 improvement 2026-12-25: title, actor and a condition now cite art. 4.7.0.1, § 5 and state the Part 4 classified-installation scope (art. 3.1.1, § 1); the Part 6 parallel and the separate federal workers' rule are named.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Later than strictly necessary. Latest start among the quoted parts: art. 3.1.1, § 1, on the scope of parts 3 to 5, is archived in the version from 23 February 2017. The ban in art. 4.7.0.1, § 5, starts on 1 March 2009. The same ban applies outside classified installations under art. 6.4.0.1, § 5 (version from 5 September 2016)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29

- inputSha256: `3a2e98ba77c626be1027b5bf0bbb45acbf63d093e3869a8ad196ca4573a28681`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-702c0552d8fcfc3f14a01661 (cited), flemish-vlarem-ii-1995/p-78dd78e358667572e7ffe1e0 (cited), flemish-vlarem-ii-1995/p-739215dc2830ba007c77a3a4 (context), flemish-vlarem-ii-1995/p-2c111cac6e1e3029a928caa6 (context), flemish-vlarem-ii-1995/p-846c3900c21a9f6d733b184f (cited), flemish-vlarem-ii-1995/p-1d8bb8aff95040868def4c6d (context), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-be8fb21617c4b554837d2aaa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29","kind":"prohibition","title":"VLAREM II art. 4.2.8.2.1, § 1 (Part 4, chapter 4.2: classified discharges of household wastewater of rubric 3.2, version from 5 March 2010): in a municipality whose municipal zoning plan is final, household wastewater discharged in the central area or the collectively optimised outlying area may not contain textile fibres, plastic packaging or solid household waste, mineral oils, flammable substances or volatile solvents, other petroleum-ether-extractable substances above 0.5 g/l, or other substances that can make the sewer water toxic or dangerous","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld is de lozing van huishoudelijk afvalwater gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied toegelaten onder de volgende algemene voorwaarden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"1° het geloosde afvalwater mag noch textielvezels, noch verpakkingsmateriaal in plastiek, noch vaste huishoudelijke afvalstoffen van organische of niet organische aard bevatten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"2° het geloosde afvalwater mag niet bevatten :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"a) minerale oliën, ontvlambare stoffen en vluchtige solventen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"b) andere stoffen extraheerbaar met petroleumether, met een gehalte van hoger dan 0,5 g/l;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78dd78e358667572e7ffe1e0","versionStart":"2010-03-05","quote":"c) andere stoffen die het rioleringswater giftig of gevaarlijk kunnen maken."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-846c3900c21a9f6d733b184f","quote":"Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;\n- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,\n- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"Zijn opgenomen in deel 6 :\n- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;\n- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-702c0552d8fcfc3f14a01661","versionStart":"2010-03-05","quote":"ART. 4.2.8.2.1. (vanaf 2010-03-05)"}],"actor":{"text":"Whoever discharges household wastewater of rubric 3.2 from a classified installation within chapter 4.2, in the central area or the collectively optimised outlying area of a municipality whose zoning plan is final.","evidenceIds":["e1","e8"]},"action":{"text":"Ensures the discharged wastewater contains no textile fibres, plastic packaging or solid household waste of organic or inorganic nature, no mineral oils, flammable substances or volatile solvents, no other petroleum-ether-extractable substances above 0.5 g/l, and no other substances that can make the sewer water toxic or dangerous.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Municipality whose municipal zoning plan is final; discharge located in the central area or the collectively optimised outlying area.","evidenceIds":["e1"]},{"text":"Section 4.2.8 governs the discharge of household wastewater in a municipality whose municipal zoning plan is final.","evidenceIds":["e7"]},{"text":"Chapter 4.2 (Part 4, classified installations; art. 3.1.1, § 1) applies to the discharge of household wastewater of rubric 3.2 (art. 4.2.1.1, version from 8 April 2025).","evidenceIds":["e8","e10","e11"]},{"text":"Not covered: under art. 4.2.1.1 the conditions for discharging household wastewater from dwellings, and household wastewater not from dwellings with a flow of at most 600 m3/year, each with any associated treatment installation, are in Part 6.","evidenceIds":["e9"]}],"quantities":[{"text":"Other petroleum-ether-extractable substances: not above 0.5 g/l.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144...); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the same wording of art. 4.2.8.2.1. The authentic Belgian Official Gazette text was not checked.","For household wastewater that chapter 4.2 leaves to Part 6, art. 6.2.2.2.1, § 1 (section 6.2.2, non-classified discharges in a municipality whose zoning plan is final, version from 5 September 2016) sets the same composition conditions; that provision is not stated in this record.","Transitional rules of subsection 4.2.8.4 (art. 4.2.8.4.1) appear only as '...' in the archived consolidations and stay unknown.","LR5 improvement 2026-12-25: title, actor and conditions now state the chapter 4.2 scope of art. 4.2.1.1 (classified rubric 3.2 discharges, with household wastewater of dwellings and other household wastewater up to 600 m3/year left to Part 6); claim evidence narrowed to the quotations that state each claim.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Later than strictly necessary. Latest start among the quoted parts: the scope of chapter 4.2 in art. 4.2.1.1 is archived in the version from 8 April 2025. Art. 4.2.8.2.1 itself starts on 5 March 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-799edebd-327a-4146-a430-7ccc104f5993

- inputSha256: `07239e51f8d9739a6bf2c82aa0eadd8d89feef5e0ed35f99b47f0c5e823d3e3f`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-799edebd-327a-4146-a430-7ccc104f5993","kind":"definition","title":"Brudalex art. 1.1, 49° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'constructie' (construction) means a building (bouwwerk), engineering structure (kunstwerk), hydraulic work (waterbouwkundig werk) or a road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"49° \"constructie\": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'constructie', in particular the rules on rubble, recycled aggregates and soil.","evidenceIds":["e1"]},"action":{"text":"Reads 'constructie' as a building, engineering structure, hydraulic work or road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 49° ('constructie'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Context in the archived text: the term is used, among others, in art. 1.1, 52° ('puin': fractions of construction and demolition waste from works on 'constructies'), art. 4.8.1 § 3, 4 (a stabilising or load-bearing function for the construction), art. 4.9.1 § 1, 2° (use in or on the soil that is not part of a construction) and art. 4.9.5 § 3 (soils or aggregates not used under a construction).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 49° (definition of 'constructie')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e1","e2"],"note":"Justel shows 1 August 2025 as the start of Art. 1.1, 49° of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 1.1 of the decree of 24 October 2024. The amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-accessibility-decree-2009 p-6d217b58a290960f84f697ce (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
§ 2. De ruwbouwmaten van toegangen of deuropeningen moeten minstens 105 cm breed zijn, zodat na afwerking een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd wordt.
Voor wat de ruwbouwmaten betreft van toegangsdeuren als vermeld in artikel 5 alinea 1, 2 en 3 kan een minimale breedte van 100 cm volstaan, mits na afwerking een vrije en vlakke doorgangsbreedte van minstens 85 cm gegarandeerd wordt.
```

### flemish-accessibility-decree-2009 p-7ff963a30fc70ab59fab7c1d (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 23. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 18.
Inhoud
Bij elke draaideur, moet er gezorgd worden voor een alternatieve toegang of deur, die niet draait. Deze verplichting geldt niet bij draaideuren die uitgerust zijn met mechanismen die het gebruik door personen met een handicap garanderen.
```

### flemish-accessibility-decree-2009 p-86f0b0050e99b656bfede429 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 24. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 19.
Inhoud
Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
Het draaivlak van een deur moet vlak zijn.
Bij manueel te bedienen deuren moet de buitenste rand van de vrije en vlakke draairuimte aan de trekzijde van de deur, het draaivlak van de deur raken en moet de buitenste rand van de vrije en vlakke draairuimte aan de duwzijde van de deur, het gesloten deurvlak raken.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-56a614f8e0bedbd1cd591f8d (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
In artikel 22 van hetzelfde besluit wordt paragraaf 1 vervangen door wat volgt :
« § 1. Voor toegangen of deuropeningen moet, na afwerking, een vrije doorgangshoogte van minstens 2,09 meter gegarandeerd worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-4a891e3cde5901ec7f88917b (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
In artikel 23 van hetzelfde besluit worden de woorden « personen met een beperking » vervangen door de woorden « personen met een handicap ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-9bdd125452110a1e7d48877e (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
In artikel 24 van hetzelfde besluit wordt het eerste lid vervangen door wat volgt :
« Vóór en achter elke toegang of deur waarop dit besluit van toepassing is, met uitsluiting van toegangen tot of deuren naar gesloten trappenhallen, moet voor een vrije en vlakke draairuimte worden gezorgd, die maximaal twee procent in één richting mag hellen met het oog op de afwatering. De vrije en vlakke draairuimtes van meerdere deuren mogen elkaar overlappen.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-91aeb26acb5764c0bdb2c0e6 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
In hoofdstuk IV van hetzelfde besluit wordt een artikel 37/1 ingevoegd, dat luidt als volgt :
Art. 37/1. De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-61f19299a479d57c05e657b9 (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Dit besluit treedt in werking de tiende dag volgend op de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 3, 2° dat in werking treedt zes maand na de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-31127e0a193f59980d01f5bc (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
De Vlaamse minister, bevoegd voor de ruimtelijke ordening, en de Vlaamse minister, bevoegd voor het gelijkekansenbeleid zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-accessibility-decree-2009 p-d3addee55da6604a26ccab62 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Relaties
```

### flemish-accessibility-decree-2009 p-b702147b31d2a3dcc9d95d9f (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Relaties naar documenten
Type Datum Opschrift Datum BS Pagina BS
Gewijzigd bij 04/12/2009 Besluit van de Vlaamse Regering houdende wijziging van de benaming van het agentschap Ruimtelijke Ordening en Onroerend Erfgoed in het agentschap Ruimte en Erfgoed 11/01/2010 833
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 21/03/2011 17744
Gewijzigd bij 10/06/2011 Besluit van de Vlaamse Regering houdende wijziging van diverse besluiten wat betreft de wijziging van de benaming van het Agentschap Ruimte en Erfgoed in het Agentschap Ruimtelijke Ordening en bijkomende taken voor het Vlaams Instituut voor het Onroerend Erfgoed 02/08/2011 44040
Gewijzigd bij 16/05/2014 Besluit van de Vlaamse Regering betreffende de uitvoering van het Onroerenderfgoeddecreet van 12 juli 2013 (citeeropschrift: "het Onroerenderfgoedbesluit van 16 mei 2014") 27/10/2014 82555
Gewijzigd bij 24/02/2017 Besluit van de Vlaamse Regering tot wijziging van diverse besluiten, wat betreft het beleidsdomein Omgeving 28/03/2017 40136
Gewijzigd bij 12/05/2023 Besluit van de Vlaamse Regering tot vaststelling van een gewestelijke stedenbouwkundige verordening voor publiciteitsinrichtingen, tot wijziging van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening inzake toegankelijkheid en het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is en tot opheffing van diverse besluiten (citeeropschrift: "de Publiciteitsverordening van 12 mei 2023") 10/10/2023 85264
Zie ook 15/05/2009 Gecodificeerd Decreet Vlaamse Codex Ruimtelijke Ordening [citeeropschrift: "Vlaamse Codex Ruimtelijke Ordening", afgekort "VCRO"] 20/08/2009 54890
Wijzigt 28/05/2004 Besluit van de Vlaamse Regering betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning 26/11/2004 78139
Heft op 09/05/1977 Koninklijk Besluit genomen in uitvoering van de wet van 17 juli 1975 betreffende de toegang van gehandicapten tot gebouwen toegankelijk voor het publiek 08/06/1977 7650
```

### flemish-accessibility-decree-2009 p-aefc788aa1169633469b1af4 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Inhoud
( ... - ... )
VERSLAG AAN DE VLAAMSE REGERING
De viceminister-president van de Vlaamse Regering en Vlaamse minister van Financiën en Begroting en Ruimtelijke Ordening en de Vlaamse minister van Mobiliteit, Sociale Economie en Gelijke Kansen
1. Situering
Voor personen met een beperking - men denke daarbij aan personen met een handicap, maar evengoed aan ouderen, papa's of mama's met een buggy, iemand wiens arm in de gips zit, ... - is het essentieel dat onze bebouwde leefomgeving bereikbaar, betreedbaar en bruikbaar is, of m.a.w. toegankelijk'. Alleen een dergelijke toegankelijke leefomgeving garandeert het recht om autonoom en op een gelijkwaardige manier te kunnen deelnemen aan het maatschappelijke leven, of het nu gaat om werk, onderwijs, culturele activiteiten,...
De architectuur van een gebouw heeft een doorslaggevende impact op de toegankelijkheid ervan. Daarom moet al in het stadium van het ontwerpen van een gebouw rekening gehouden worden met de toegankelijkheidsaspecten.
Vlaanderen is de enige regio in België waar nog gewerkt wordt met de federale wet van 17 juli 1975 betreffende de toegang van gehandicapten tot gebouwen toegankelijk voor het publiek. Vooral bij gebrek aan sanctionering en controle bleef deze wet tot op heden in hoge mate dode letter. Daarenboven dringt een actualisering van de normen uit deze wet zich op, gezien de techniek sindsdien niet heeft stilgestaan zodat bijvoorbeeld de erin gestipuleerde afmetingen niet meer afgestemd zijn op o.a. de nieuwste modellen van rolstoelen.
Met het decreet van 18 mei 1999 houdende de organisatie van de ruimtelijke ordening werd een eerste stap gezet in een betere integratie van de toegankelijkheidsregelgeving in de wetgeving op de ruimtelijke ordening. Artikel 54 van dit decreet voorziet immers dat de toegankelijkheid van publieke gebouwen geregeld kan worden in een stedenbouwkundige verordening, waardoor, in tegenstelling tot de wet van 1975, een betere sanctionering en controle gegarandeerd kan worden. Artikel 100, § 4 bepaalt, naar analogie met de wet van 1975, dat een stedenbouwkundige vergunning geweigerd dient te worden indien niet voldaan is aan de regels inzake toegankelijkheid. Het wijzigingsdecreet ruimtelijke ordening, dat in het Vlaams Parlement behandeld wordt voorziet een gelijkaardige regeling in artikel 123 : « De stedenbouwkundige vergunning voor de handelingen, vermeld in artikel 93, 1°, 6°, 7° en 8°, wordt niet verleend wanneer niet is voldaan aan de bij of krachtens de wet of het decreet gestelde regelen betreffende toegang van personen met een functiebeperking tot openbare wegen en tot voor het publiek toegankelijke onroerende goederen. »
Dit wijzigingsdecreet voorziet ook in de opheffing van de wet van 17 juli 1975, vanaf de inwerkingtreding van deze verordening.
In deze context is het tenslotte niet onbelangrijk dat België op 30 maart 2007 de Conventie van de Verenigde Naties met betrekking tot de rechten van personen met een handicap heeft ondertekend, dat de verdragsluitende staten o.a. verplicht om de nodige maatregelen te nemen om minimale standaardregels en richtlijnen inzake de toegankelijkheid van diensten en voorzieningen, toegankelijk voor het publiek, te ontwikkelen, te promoten en op naleving te controleren.
2. Artikelsgewijze toelichting
```

### flemish-accessibility-decree-2009 p-138719c2af8462ff183336c1 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 37/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 32.
Inhoud
De Vlaamse Regering evalueert twee jaar na de inwerkingtreding de werking van dit besluit. De uitgangspunten bij deze evaluatie zijn enerzijds het streven naar integrale toegankelijkheid en anderzijds het streven naar een effectieve en efficiënte regelgeving.
```

### flemish-accessibility-decree-2009 p-80f9a4d1c9a860251b31466c (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 38. ( 01/03/2010 - ... )
Dit besluit treedt in werking op 1 maart 2010. Van de toepassing van dit besluit zijn de aanvragen tot stedenbouwkundige vergunning vrijgesteld die worden ingediend voor 1 maart 2010.
```

### flemish-accessibility-decree-2009 p-431c2981957dfc02b77c7e86 (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 39. ( 01/03/2010 - ... )
De Vlaamse minister bevoegd voor gelijke kansen bepaalt de voorwaarden en procedure van de erkenning van de instanties die adviezen kunnen uitbrengen conform artikel 34. Artikel 34 en artikel 36 treden in werking op de eerste dag van de derde maand nadat de instanties in kwestie erkend werden.
```

### flemish-accessibility-decree-2009 p-1b34f09dc182689f4435c2bb (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
Artikel 35/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 30.
Inhoud
```

### flemish-accessibility-decree-2009 p-86f1ea86b01b2451b022e817 (cited by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
§ 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat en bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-0ddbd4a04389aa4f9f7d576c (context by lk-04b4727e-a975-4b7d-9d5c-2df31cc67d24)

```text
§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013, met betrekking tot handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing als na de handelingen de constructie toegangsdeuren tot wooneenheden bevat op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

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

### flemish-permit-government-decree-2015 p-bd9ae08de058341ce75ba672 (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
Het departement houdt een lijst bij van de dagen waarop zich een algemene technische storing voordoet.
Het departement publiceert onmiddellijk en uiterlijk de eerste werkdag nadat de storing zich voordoet de geactualiseerde lijst op zijn website en stelt de lijst ter beschikking op eenvoudig verzoek.
```

### flemish-permit-government-decree-2015 p-b29784a2079ea17dd06c4703 (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
In geval van een algemene technische storing tijdens een termijn van veertien dagen voor het begin van de volgende termijnen, worden die termijnen van twaalf respectievelijk zesendertig maanden verminderd met het aantal dagen van de algemene technische storing:
1° de termijn van twaalf maanden, vermeld in artikel 70, § 1, tweede lid, van het decreet van 25 april 2014;
2° de termijn van zesendertig maanden, vermeld in artikel 390, § 1, eerste lid, 1°, van het decreet van 25 april 2014.
Als in de veertien dagen voor het indienen van een verplicht digitaal in te dienen aanvraag, verzoek of melding zich gedurende een of meer al dan niet opeenvolgende dagen een algemene technische storing heeft voorgedaan en de indieningsdatum relevant is voor de bepaling van de toepasselijke regelgeving, wordt de aanvraag, het verzoek of de melding voor die regelgeving geacht te zijn ingediend op de dag die berekend is door van de dag van indiening het aantal dagen van de algemene technische storing af te trekken.
```

### flemish-permit-government-decree-2015 p-a54633c5e41619ccf46c035d (context by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
Als zich tijdens het behandelen van een aanvraag, een verzoek, een melding of een beroep gedurende een of meer dagen een algemene technische storing heeft voorgedaan, worden alle advies- en beslissingstermijnen, vermeld in het decreet van 25 april 2014 en dit besluit, opgeschort op de dag of de dagen van de algemene technische storing.
De termijn van het openbaar onderzoek wordt ook opgeschort op de dag of de dagen van de algemene technische storing.
De termijn voor het indienen van beroepen wordt niet opgeschort.
```

### flemish-permit-government-decree-2015 p-dc6660a88973b1c7f5d8e525 (context by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5af706ec-9856-4523-a1bf-4cf1ef270479, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
De bevoegde overheid neemt rechtsgeldig een digitale beslissing.
De bevoegde overheid ondertekent een digitale beslissing rechtsgeldig conform de technische richtlijnen die het departement ter beschikking stelt.
```

### flemish-permit-government-decree-2015 p-62c3ff1f37a2288a7c3088a0 (cited by lk-5a2ee198-8081-4ea2-93ae-644f897e872d, lk-5ed6752f-4bf0-4b34-8b82-9120832922f3)

```text
In dit hoofdstuk wordt verstaan onder algemene technische storing: een door het departement vastgestelde storing van het omgevingsloket, vermeld in artikel 147, derde lid, of het uitwisselingsplatform, vermeld in artikel 147, eerste lid, waardoor dat loket of dat uitwisselingsplatform niet of onvoldoende beschikbaar is gedurende meer dan vier uur van de dag.
De dag of de dagen van de algemene technische storing wordt of worden geacht aan te vangen om middernacht voorafgaand aan het begin van de algemene technische storing en wordt of worden geacht te eindigen om middernacht na het einde van de algemene technische storing.
```

### flemish-permit-government-decree-2015 p-ea88ce358a89afbddf8f88a2 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De algemeen directeur kan alleen personen als waarnemende gemeentelijke omgevingsambtenaar aanwijzen die houder zijn van een diploma dat toegang geeft tot niveau A of B.
Daarnaast kan de algemeen directeur ook personen die houder zijn van een diploma dat toegang geeft tot niveau C, als waarnemende gemeentelijke omgevingsambtenaar aanwijzen. Deze personen moeten op het ogenblik van hun aanwijzing wel betrokken zijn bij de uitvoering van de gemeentelijke taken inzake ruimtelijke ordening of leefmilieu.
Een aanwijzing als waarnemend gemeentelijk omgevingsambtenaar kan maximaal achttien maanden duren.
```

### flemish-permit-government-decree-2015 p-b033d1d21b53676655cc739a (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Met toepassing van artikel 14/1, vijfde lid, en in afwijking van artikel 14/1, tweede lid, van het decreet van 25 april 2014, worden meldingen digitaal ingediend.
```

### flemish-permit-government-decree-2015 p-e66cd6e0167741ef6015116b (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Melding van de overdracht van een vergunning voor de exploitatie van een ingedeelde inrichting of activiteit
OV-04-191001
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
U kunt met dit formulier een melding indienen van:
- de overdracht van een milieuvergunning;
- de overdracht van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit.
Een loutere naamsverandering van een exploitant is geen overdracht en moet dus niet gemeld worden.
Hoe vult u dit formulier in?
De aanvraag bestaat uit:
een hoofdformulier: dit aanvraagformulier;
een nevenformulier: de addenda.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij uw aanvraag moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
```

### flemish-permit-decree-2014 p-319ec940cf677ae41494fea4 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
...
```

### flemish-permit-decree-2014 p-0ac10a81ee6d0f7df915f403 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De procedures, vermeld in dit decreet, en de procedures die door dit decreet in andere decreten gewijzigd of ingevoerd worden, kunnen geheel of gedeeltelijk digitaal verlopen, conform de regels die de Vlaamse Regering bepaalt.
De volgende aanvragen, verzoeken of ambtshalve initiatieven of meldingen worden digitaal ingediend: aanvragen, verzoeken of ambtshalve initiatieven of meldingen met betrekking tot:
1° Vlaamse projecten;
2° provinciale projecten;
3° projecten die niet zijn vrijgesteld van de medewerking van een architect;
4° de exploitatie van een ingedeelde inrichting of activiteit;
5° het verkavelen van gronden;
6° het bijstellen van een omgevingsvergunning voor het verkavelen van gronden, als deze bijstelling een wijziging van de kavelgrenzen inhoudt.
In afwijking van het tweede lid mogen deze dossiers analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend.
Als de bevoegde overheid vaststelt dat bepaalde stukken van een analoog ingediende aanvraag, verzoek, melding of administratief beroep digitaal zijn opgesteld, dan kan zij de aanvrager, verzoeker, melder of beroepsindiener verzoeken deze stukken digitaal te bezorgen. Dezen gaan onverwijld op een dergelijk verzoek in.
De Vlaamse Regering kan de lijst, opgenomen in het tweede lid, wijzigen. Zij kan ook nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het door Vlaanderen ter beschikking gestelde digitaal systeem, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen.
De Vlaamse Regering kan nadere regels uitwerken in geval van onbeschikbaarheid wegens technische storingen van het interne digitale dossierbehandelingssysteem van een gemeente, een provincie of het Vlaamse Gewest, en hierbij de termijnen van de procedures, vermeld in dit decreet, opschorten of verlengen voor de duur van de technische storingen, voor een of meer gemeenten, voor een of meer provincies of voor het Vlaamse Gewest.
In dit artikel wordt onder intern digitaal dossierbehandelingssysteem ve staan: het digitale systeem waarmee de beslissingen van de bevoegde overheid worden voorbereid, genomen en afgehandeld.
```

### flemish-permit-decree-2014 p-75a23442e2d54ae00cf79261 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
§1. De vergunningstermijn van een milieuvergunning of een omgevingsvergunning die werd verleend voor de exploitatie van een ingedeelde inrichting of activiteit, wordt verlengd tot en met 31 december 2024 als voldaan is aan de volgende voorwaarden:
1° de vergunning heeft betrekking op een ingedeelde inrichting of activiteit die stikstofemissies veroorzaakt;
2° de vergunningstermijn is:
a) verstreken in 2021 of 2022 en er werd ten minste vóór de einddatum van de vergunning een hernieuwingsaanvraag ingediend waarover nog geen definitieve beslissing werd genomen;
b) verstreken of verstrijkt in de loop van 2023 of 2024;
3° er wordt een verzoek tot verlenging van de vergunningstermijn bij de bevoegde overheid, vermeld in paragraaf 2, ingediend, die daar uitdrukkelijk akte van neemt conform paragraaf 2, eerste lid;
4° het verzoek tot verlenging van de vergunningstermijn wordt ingediend uiterlijk op de dag voor het verstrijken van de lopende vergunningstermijn.
Voor de vergunningen waarvan de vergunningstermijn is verstreken voor de inwerkingtreding van dit artikel of waarvan de vergunningstermijn verstrijkt uiter¬lijk op 31 januari 2024, kan het verzoek, in afwijking van het eerste lid, alsnog ingediend worden tot uiterlijk 1 maart 2024.
In afwijking van het eerste lid wordt de vergunningstermijn van een milieu-vergunning of een omgevingsvergunning die werd verleend voor de exploitatie van een ingedeelde inrichting of activiteit die stikstofemissies veroorzaakt en waarvan de vergunningstermijn al werd verlengd tot 31 december 2023, overeenkomstig artikel 394/2, zoals dat gold op de dag vóór de inwerkingtreding van het decreet van 22 december 2023 tot wijziging van het decreet van 25 april 2014 betreffende de omgevings¬vergunning, wat het invoeren van overgangsmaatregelen voor vergunningen in het kader van de Programmatische Aanpak Stikstof betreft, van rechtswege verlengd tot en met 31 december 2024.
```

### flemish-permit-government-decree-2015 p-9e1a160f714581b77db80b9a (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Het bevoegde bestuur onderzoekt de ontvankelijkheid en volledigheid van de vergunningsaanvraag.
De vergunningsaanvraag wordt onontvankelijk bevonden als het bevoegde bestuur bij het ontvankelijkheids- en volledigheidsonderzoek vaststelt dat de aanvraag strijdig is met de verplichtingen, vermeld in artikel 7, § 2, van het decreet van 25 april 2014.
Indien er een project-m.e.r.-screening is gevoegd bij de vergunningsaanvraag zijn de bepalingen van titel 3, hoofdstuk 2, van het m.e.r.-besluit van toepassing.
Het resultaat van het ontvankelijkheids- en volledigheidsonderzoek wordt conform artikel 40 van het decreet van 25 april 2014 meegedeeld.
```

### flemish-permit-government-decree-2015 p-229b4b0566810472f3d7fdc1 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Melding van stedenbouwkundige handelingen of de exploitatie van een ingedeelde inrichting of activiteit OV-07-20251201
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
Met dit formulier kunt u een melding verrichten voor de uitvoering van stedenbouwkundige handelingen.
Bij de exploitatie van een ingedeelde inrichting of activiteit kunt u met dit formulier een melding verrichten voor:
de exploitatie van een nieuwe ingedeelde inrichting of activiteit van klasse 3;
een verandering van een al eerder gemelde ingedeelde inrichting of activiteit die na de verandering een ingedeelde inrichting of activiteit van klasse 3 blijft;
de exploitatie van een niet-ingedeelde inrichting of activiteit die meldingsplichtig is geworden door een aanvulling of wijziging van de indelingslijst.
U kunt met dit formulier ook een melding verrichten voor combinaties van de bovenstaande mogelijkheden.
De regelgeving bepaalt dat alle meldingen digitaal moeten worden ingediend.
In afwijking hierop mogen deze meldingen analoog of digitaal worden ingediend als deze met toepassing van de geldende taalwetgeving in het Frans mogen worden ingediend (in faciliteitengemeenten).
Als een melding digitaal moet worden ingediend (via www.omgevingsloket.be) dan moet het analoog formulier niet worden ingevuld.
Hoe vult u dit formulier in?
De melding bestaat uit:
een hoofdformulier: dit meldingsformulier;
een nevenformulier: de addenda.
Als de melding betrekking heeft op stedenbouwkundige handelingen op verschillende locaties, beantwoordt u de vragen van onderdeel 2, 5, 6, 8, 9 en 10 voor elke locatie.
Als de melding betrekking heeft op verschillende ingedeelde inrichtingen of activiteiten, beantwoordt u de vragen van onderdeel 3, 4, 5, 7, 8 en 11 voor elke ingedeelde inrichting of activiteit.
Bij sommige vragen wordt u doorverwezen naar addenda waar u een vraag moet beantwoorden of waar u gedetailleerde informatie krijgt over documenten die u bij het formulier moet voegen. Als het omgevingsloket bij specifieke vragen alleen de mogelijkheid biedt om gestructureerde velden in te vullen, bent u verplicht die velden in te vullen. U mag die informatie niet elders opladen.
Waar vindt u meer informatie over dit formulier?
```

### flemish-permit-government-decree-2015 p-d69ec717258dcd9637287594 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Meer informatie over dit formulier vindt u in de toelichtingsbijlage. U kunt de toelichtingsbijlage downloaden op www.omgevingsloket.be.
Deze gegevens kunnen worden opgeslagen in een of meer bestanden. Die bestanden kunnen zich bevinden bij de gemeente, bij de provincie, en ook bij de Vlaamse overheid. Ze worden gebruikt voor de behandeling van uw dossier. Ze kunnen ook gebruikt worden voor het opmaken van statistieken en voor wetenschappelijke doeleinden. U hebt het recht om uw gegevens in deze bestanden in te kijken en zo nodig de verbetering ervan aan te vragen.
```

### flemish-permit-government-decree-2015 p-825fd0b2601c75e4fd8f2f5d (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De elektronische gegevensuitwisseling via het omgevingsloket of het uitwisselingsplatform wordt beschouwd als een beveiligde zending als vermeld in artikel 2, eerste lid, 2°, c), van het decreet van 25 april 2014, op voorwaarde dat de gegevensuitwisseling verloopt conform deze titel.
Het departement kan de toegelaten formaten en de vereisten van de tekstdocumenten, bestanden, foto's en plannen bepalen.
```

### flemish-permit-government-decree-2015 p-b6677041dea1428e79672609 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
Een aanvraag, verzoek, melding of beroep in het kader van de procedures, vermeld in artikel 147, kan digitaal ingediend worden via het omgevingsloket.
Op straffe van onvolledigheid van de aanvraag, het verzoek, de melding of het beroepschrift voldoen alle bestanden die verzonden worden, aan de vormelijke en technische vereisten, bepaald door het departement.
De statusvermelding op het omgevingsloket, met vermelding van datum en uur, geldt in voorkomend geval als :
1° de datum van indiening en ontvangst van de aanvragen, verzoeken of meldingen;
2° de datum van mededeling en ontvangst van de beslissing over aanvragen of verzoeken, vermeld in punt 1° ;
3° de datum van mededeling en ontvangst van de meldingsakte;
4° de datum van indiening van het administratieve beroep tegen beslissingen, vermeld in punt 2° ;
5° de datum van mededeling en ontvangst van de beslissing over beroepen, vermeld in punt 4°.
```

### flemish-permit-government-decree-2015 p-6c6a36b30db567d42a2e1770 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De kwaliteitseisen waaruit voldoende kennis van de ruimtelijke ordening blijkt en waarover de aangestelde omgevingsambtenaar of omgevingsambtenaren gezamenlijk moeten beschikken, zijn :
1° cursussen stedenbouw, ruimtelijke ordening of ruimtelijke planning gevolgd hebben, wat aangetoond wordt met het betrokken master- of bachelordiploma, of;
2° een relevante beroepservaring inzake ruimtelijke ordening hebben van minstens twee jaar.
De kwaliteitseisen waaruit voldoende kennis van het milieu blijkt en waarover de aangestelde omgevingsambtenaar of omgevingsambtenaren gezamenlijk moeten beschikken, zijn :
1° cursussen milieu gevolgd hebben, wat aangetoond wordt met het betrokken master- of bachelordiploma, of;
2° een relevante beroepservaring inzake milieu hebben van minstens twee jaar.
```

### flemish-permit-government-decree-2015 p-2931f830d6ad47f466890cc0 (cited by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De Vlaamse overheid stelt het uitwisselingsplatform ter beschikking waarop de stukken en gegevens over de procedures, vermeld in het tweede lid, die conform dit besluit worden gestart, elektronisch uitgewisseld worden.
De procedures, vermeld in het eerste lid, betreffen :
1° ...;
2° de vergunningsprocedure, in eerste en laatste administratieve aanleg, vermeld in hoofdstuk 2 en 3 van het voormelde decreet;
3° de meldingsprocedure, vermeld in hoofdstuk 10 van het voormelde decreet;
4° de procedure tot bijstelling van de omgevingsvergunning in eerste en laatste aanleg, vermeld in artikel 82, 83, 85 en 86 van het voormelde decreet;
5° de procedure tot afwijking van de algemene en sectorale milieuvoorwaarden, vermeld in titel V, hoofdstuk IV, afdeling 3, van het DABM;
6° de procedure tot omzetting van de milieuvergunning van bepaalde duur in een omgevingsvergunning van onbepaalde duur, vermeld in artikel 390 van het decreet van 25 april 2014;
7° de meldingsprocedure, vermeld in artikel 97 en 98.
8° de procedure tot schorsing en opheffing van de omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vermeld in artikel 134 en 135
De Vlaamse overheid stelt het omgevingsloket ter beschikking dat toegang geeft tot het uitwisselingsplatform.
```

### flemish-permit-government-decree-2015 p-210790d469a8215ad33e1a72 (context by lk-5af706ec-9856-4523-a1bf-4cf1ef270479)

```text
De Vlaamse overheid stelt een omgevingsvergunningenregister ter beschikking waarin het digitale dossier wordt opgeslagen.
Het omgevingsvergunningenregister, vermeld in het eerste lid, omvat de databank van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten, vermeld in artikel 5.2.2 van het DABM.
```

### flemish-vlarem-ii-1995 p-ca7f21a152c058004e5ce48e (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-5f9540d15d9cedbbc9d285a4 (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 4. (vanaf 2009-07-25)
De bedrijfsvoering op het terrein moet zo zijn dat :
1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;
2° de voorbehandeling is afgestemd op de uiteindelijke verwerking.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.5.3.1. (vanaf 2009-07-25)
Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3.
```

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
2.2.2. | d) | | 2° | | | | | b) meer dan 5 ton tot maximaal 100 ton voertuigwrakken die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 2 | O,T | | | A
2.2.2. | d) | | 3° | | | | | meer dan 100 ton voertuigwrakken die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn alleen afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen. | | | | | | 1 | O,T | B | M2 | B
2.2.2. | e) | | scheepssloperijen en andere sloperijen dan de sloperijen, vermeld in c) en d) | | | | | | | | | | | 1 | O,T | B | M2 | B
2.2.2. | f) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.2.2. | f) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | f) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | A
2.2.2. | g) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.2. | g) | | 1° | | | | | maximaal 1 ton | | | | | | 2 | O,T
2.2.2. | g) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | O,T | A | M2 | B
| h) | | afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf | | | | | | | | | | | 3
2.2.3. | opslag en biologische behandeling van: plantaardig materiaal dat vrijkomt bij een particulier of op een boerderij en dat wordt gecomposteerd bij respectievelijk die particulier of op die boerderij, is geen afvalstof als de geproduceerde compost uitsluitend bestemd is voor gebruik op de eigen percelen
2.2.3. | a) | | compostering van uitsluitend groenafval met:
2.2.3. | a) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ | | | | | | 3
2.2.3. | a) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | O,T | N
2.2.3. | a) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | b) | | compostering van groente-, fruit- en tuinafval (gft-afval) met:
2.2.3. | b) | | 1° | | | | | opslag- of composteerruimte, inclusief wijkcompostering, compostpaviljoen en dergelijke, van maximaal 25 m³ | | | | | | 3
2.2.3. | b) | | 2° | | | | | opslag- of composteerruimte van meer dan 25 m³ tot en met 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | b) | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | c) | | compostering van organisch-biologische bedrijfsafvalstoffen:
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
2.2.3. | c) | | 1° | | | | | opslag- of composteerruimte van maximaal 25 m³ met uitsluitend bedrijfseigen uitgangsmateriaal | | | | | | 3
2.2.3. | c) | | 2° | | | | | andere opslag- of composteerruimte dan de opslag- en composteerruimte, vermeld in 1°, van maximaal 2000 m³ | | | | | | 2 | M,O,T | N
2.2.3. | | | 3° | | | | | opslag- of composteerruimte van meer dan 2000 m³ | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | d) | | opslag en voorbehandeling van maaisel in afwachting van een nuttige toepassing met een opslagcapaciteit:
2.2.3. | d) | | 1° | | | | | tot en met 1000 m³ | | | | | | 3
2.2.3. | d) | | 2° | | | | | meer dan 1000 m³ | | | | | | 2 | O,T
2.2.3. | e) | | vergistingsinstallatie van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | | | maximaal 25 m3 | | | | | 2 | G,M,O,T, | B
2.2.3. | | | 2° | | | | | | meer dan 25 m3 | | | | | 1 | G,M,O,T | B | M2
2.2.3. | f) | | andere biologische behandelingsinstallaties van niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.2.3. | | | 1° | | | | maximaal 25 m3 | | | | | | | 2 | G,M,O,T | B
2.2.3. | | | 2° | | | | meer dan 25 m3 | | | | | | | 1 | G,M,O,T | B | M2
2.2.3. | g) | | biologische behandeling van gevaarlijke afvalstoffen | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.4. | Dierlijke bijproducten worden beschouwd als afvalstoffen zoals vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Voor de toepassing van deze rubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011. Voor andere dierlijke bijproducten dan afvalstoffen: zie inzonderheid rubriek 45.18. Het composteren en vergisten van dierlijk afval valt onder de toepassing van rubriek 2.2.3. De verwijdering van krengen van gezelschapsdieren door begraving valt onder de toepassing van rubriek 2.3.12. De verwijdering van dierlijk afval door verbranding valt onder de toepassing van rubriek 2.3.4. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag valt onder de toepassing van rubriek 2.4.7. De bewerking en verwerking van dierlijke mest vallen onder de toepassing van de rubriek 28.3.
2.2.4. | 1° | | op- en overslag van dierlijke bijproducten | | | | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | 2° | | opslag en activiteiten van:
2.2.4. | | | a) | | | categorie 3-materiaal | | | | | | | | 2 | G,O,T | N | | A
2.2.4. | | | b) | | | categorie 2-materiaal | | | | | | | | 1 | G,M,O,T | B | M2 | A
2.2.4. | | | c) | | | categorie 1-materiaal | | | | | | | | 1 | G,M,O,T | A | M2 | A
2.2.5. | opslag en fysisch-chemische behandeling, al of niet in combinatie met een mechanische behandeling, van: Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, reduceren, regenereren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.3.2. uitzondering: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins,nabezinktanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-87dba1673d142c76dea8391f (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
2.2.5. | a) | | niet-gevaarlijke slibs, met een opslagcapaciteit van:
2.2.5. | a) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T | | | O
2.2.5. | a) | | 2° | | | | | meer dan 1 ton tot en met 25 ton | | | | | | 2 | M,O,T | A | | B
2.2.5. | | | 3° | | | | | meer dan 25 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | b) | | gevaarlijke slibs, met een opslagcapaciteit van:
2.2.5. | b) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T | | | A
2.2.5. | b) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | c) | | afgewerkte olie, met een opslagcapaciteit van:
2.2.5. | c) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T | | | A
2.2.5. | c) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | d) | | organische oplosmiddelen, met een opslagcapaciteit van:
2.2.5. | d) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | G,O,T | | | A
2.2.5. | d) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | G,M,O,T | A | M2 | B
2.2.5. | e) | | andere niet-gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.5. | e) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T
2.2.5. | e) | | 2° | | | | | meer dan 1 ton tot en met 25 ton | | | | | | 2 | M,O,T | A | | B
2.2.5. | | | 3° | | | | | meer dan 25 ton | | | | | | 1 | M,O,T | A | M2 | B
2.2.5. | f) | | andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2.2.5. | f) | | 1° | | | | | tot en met 1 ton | | | | | | 2 | O,T
2.2.5. | f) | | 2° | | | | | meer dan 1 ton | | | | | | 1 | M,O,T | A | M2 | B
```

### flemish-vlarem-ii-1995 p-4bd7e81b3c7c82088b1a2b02 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.0.1. (vanaf )
De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid.
```

### flemish-vlarem-ii-1995 p-5d5140be6ee69c7640a2aee3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.1.1. (vanaf )
Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.
Deze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-cc20f27e612dd841b7d38e48 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.8.4. (vanaf )
[... (opgeh. B.V.R. 2 april 2004, art. 8, I: 14 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-430f24d433e7ee5afaa98390 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
Afdeling 4.1.5. [Algemene informatieplicht (verv. BVR 7 juni 2013, art. 68, I: 20 september 2013)]
4.1.5.1.
4.1.5.1. (03/11/2026 - ...)
4.1.5.2.
4.1.5.2. (23/02/2017 - ...)
4.1.5.3.
4.1.5.3. (20/09/2013 - ...)
4.1.5.4.
4.1.5.4. (24/06/2021 - ...)
4.1.5.5.
4.1.5.5. (23/02/2017 - ...)
Afdeling 4.1.6. Beheer van afvalstoffen en van buiten bedrijf gestelde installaties
4.1.6.1.
4.1.6.1. (23/02/2017 - ...)
4.1.6.2.
4.1.6.2. (23/02/2017 - ...)
4.1.6.3.
4.1.6.3. (23/02/2017 - ...)
4.1.6.4.
4.1.6.4. (01/03/2009 - ...)
```

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-c102f23fcde897b56dab7d1f (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 2.7.0.3. (vanaf )
(ing. B.V.R. 24 maart 1998, art. 5) ] [... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-4844d8152bb0904ece1d735b (context by lk-7016b71a-2f4a-42a2-af92-000000000008, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
§ 3. De informatie die is opgenomen in een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit die de indelingsrubriek 2.3.11 omvat, met uitzondering van wat betrekking heeft op het inert afval, afval uit de winning, de behandeling en de opslag van turf en het niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van categorie A, en met uitzondering van de afvalvoorzieningen vermeld in artikel 5.2.6.10.1, § 3, wordt beschikbaar gesteld aan de bevoegde nationale en communautaire statistische autoriteiten als dat voor statistische doeleinden wordt verlangd. Gevoelige informatie van louter commerciële aard, zoals informatie over zakelijke relaties en kostencomponenten en de omvang van economische mineralenreserves, wordt niet openbaar gemaakt.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (cited by lk-7016b71a-2f4a-42a2-af92-000000000008, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-7016b71a-2f4a-42a2-af92-000000000008, lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-permit-government-decree-2015 p-6e3e9fa2ff25eccdc9acf570 (context by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
1. Algemene projectgegevens
1.1 Vul de identificatiegegevens van het project in.
projectnaam
eigen referentie
1.2 Waarop heeft het project betrekking?
U kunt een of meer hokjes aankruisen. Als het project elementen bevat die onderworpen zijn aan verschillende meldingsplichten en die aspecten onlosmakelijk met elkaar verbonden zijn, wordt de melding ingediend voor de aspecten in kwestie gezamenlijk
de uitvoering van stedenbouwkundige handelingen. Vul hiervoor onderdeel 2 in.
de exploitatie van een ingedeelde inrichting of activiteit. Vul hiervoor onderdeel 3 in.
1.3 Teken het situeringsplan volgens de richtlijnen, vermeld in addendum A1, en voeg het als bijlage A1 bij dit formulier.
```

### flemish-permit-government-decree-2015 p-c93b136aacede46842d8cb1f (cited by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
2. Gegevens van de stedenbouwkundige handelingen
U vult dit onderdeel in als uw aanvraag betrekking heeft op de uitvoering van stedenbouwkundige handelingen.
2.1 Welke stedenbouwkundige handelingen wil u melden?
De stedenbouwkundige handelingen die gemeld kunnen worden zijn opgesomd in enerzijds de Vlaamse Codex Ruimtelijke Ordening en anderzijds het besluit van de Vlaamse Regering (BVR) van 16 juli 2010. De mogelijkheden worden hieronder bondig samengevat.
a) ondergeschikte wooneenheid: het maken van een ondergeschikte wooneenheid in of bij een woning
zorgwonen: het maken van een ondergeschikte wooneenheid in of bij een woning. Zorgwonen betreft een vorm van wonen met het oog op:
1) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon 65 jaar of ouder is;
2) de huisvesting van ten hoogste twee personen, waarvan ten minste één persoon die zorgbehoevend is. Een zorgbehoevende persoon is een persoon met een handicap, een persoon die in aanmerking komt voor een zorgbudget voor zwaar zorgbehoevenden, een zorgbudget voor ouderen met een zorgnood of een basisondersteuningsbudget als vermeld in artikel 4, eerste lid, 1°, 2° en 3°, van het decreet van 18 mei 2018 houdende de Vlaamse sociale bescherming, of een persoon die behoefte heeft aan ondersteuning om zich in zijn thuismilieu te kunnen handhaven. De kinderen ten laste van de zorgbehoevende persoon worden niet meegerekend bij het bepalen van het maximum van twee personen;
3) de huisvesting van de zorgverlener als de personen, vermeld in punt 1) of 2), gehuisvest blijven in de hoofdwooneenheid;
De eigendom, of ten minste de blote eigendom, op enerzijds de hoofdwooneenheid en anderzijds de ondergeschikte wooneenheid, of de grond waarop die ondergeschikte wooneenheid tijdelijk wordt geplaatst, berust bij dezelfde titularis of titularissen.
Vul voor elk gebouw addendum B39 in en voeg het als bijlage B39 bij dit formulier.
de tijdelijke (maximaal 3 jaar per goed) creatie van een ondergeschikte wooneenheid met het oog op het huisvesten van hetzij asielzoekers en vluchtelingen, hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden (BVR artikel 5/1, §1).
Vul voor elk gebouw addendum B39 in en voeg het als bijlage B39 bij dit formulier.
b) de beëindiging van het maken van een ondergeschikte wooneenheid
c) handelingen met stabiliteitswerken, waarbij
noch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,
en het fysiek bouwvolume en bouwoppervlakte ongewijzigd blijven.
binnen in gebouwen (BVR artikel 2).
Vul voor elk gebouw addendum B17 in en voeg het als bijlage B17 bij dit formulier.
aan zijgevels, achtergevels en daken van gebouwen (BVR artikel 3).
```

### flemish-permit-government-decree-2015 p-d1622ac9c89d841b30daeb5f (cited by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
Vul voor elk gebouw addendum B17 in en voeg het als bijlage B17 bij dit formulier.
d) de oprichting van bijgebouwen die aangebouwd zijn aan de woning, waarbij
noch een vergunningsplichtige functiewijziging wordt doorgevoerd, noch het aantal woongelegenheden wordt gewijzigd,
en de totale oppervlakte van de bestaande en de op te richten aangebouwde bijgebouwen maximaal 40 vierkante meter bedraagt
en de gebouwen geplaatst worden in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 2 meter van de perceelsgrenzen
en de hoogte beperkt is tot 4 meter.
Ook mag, als het hoofdgebouw is opgetrokken op of tegen de perceelsgrens, het aangebouwde bijgebouw opgetrokken worden op of tegen de perceelsgrens, tegen een bestaand aanpalend gebouw, als de bestaande scheidingsmuur niet gewijzigd wordt. De bouwdiepte van het nieuw op te richten aangebouwde bijgebouw overschrijdt de bouwdiepte van het aanpalende gebouw niet. (BVR artikel 4).
Vul voor elk bijgebouw addendum B38 in en voeg het als bijlage B38 bij dit formulier.
e) handelingen in zeehavengebied.
constructies (niet zijnde verhardingen of gebouwen) in zeehavengebied (BVR artikel 5, §1). Vul voor elke constructie addendum B35 in en voeg het als bijlage B35 bij dit formulier.
verhardingen in zeehavengebied (BVR artikel 5, §2). Vul voor elke verharding addendum B36 in en voeg het als bijlage B36 bij dit formulier.
gebouwen in zeehavengebied (BVR artikel 5, §3). Vul voor voor elk gebouw addendum B37 in en voeg het als bijlage B37 bij dit formulier.
f) het tijdelijk plaatsen van verplaatsbare constructies die voor bewoning kunnen worden gebruikt en het tijdelijk plaatsen van verplaatsbare constructies die aan deze bewoning aanverwante functies herbergen, door of in opdracht van de overheid, met het oog op het huisvesten van hetzij asielzoekers en vluchtelingen hetzij burgers wiens woning onbewoonbaar is geworden door onvoorziene omstandigheden (BVR artikel 5/2). Vul de volgende gegevens in.
m2 totale oppervlakte van de verplaatsbare constructies
aantal verplaatsbare constructies
g) andere handelingen, die enkel meldingsplichtig zijn op grond van een gemeentelijke stedenbouwkundige verordening
handelingen aan bijgebouwen. Vul addendum B18 in en voeg het als bijlage B18 bij dit formulier
niet overdekte lage constructies. Vul addendum B19 in en voeg het als bijlage B19 bij dit formulier
andere handelingen op en rond het gebouw. Dit kunnen onder meer zijn: de plaatsing van zonnepanelen of zonneboilers, schotelantennes, kleine windturbines, airco's, stacaravans of kleine tuinconstructies, of de opslag van materialen.Vul addendum B21 in en voeg het als bijlage B21 bij dit formulier
handelingen aan gevels en daken van gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
```

### flemish-permit-government-decree-2015 p-56635c8b4898ed410d004b82 (context by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
handelingen binnen in gebouwen. Vul addendum B17 in en voeg het als bijlage B17 bij dit formulier
vellen van bomen of reliëfwijzigingen. Vul addendum B20 in en voeg het als bijlage B20 bij dit formulier
2.2 Bent u al begonnen met de uitvoering van de stedenbouwkundige handelingen die u nu meldt?
Ja, er is geen proces-verbaal opgesteld.
Ja, er is een proces-verbaal opgesteld. Vul de gegevens in van het proces-verbaal.
datum dag maand jaar
opsteller
Ja, er is een rechterlijke uitspraak gedaan. Vul de gegevens in van de rechterlijke uitspraak.
datum dag maand jaar
opsteller
nee
2.3 Ga na of de voorziene stedenbouwkundige handelingen geen problemen met zich meebrengen op het vlak van waterhuishouding.
Vul hiertoe addendum B25 in en voeg het als bijlage B25 bij dit formulier.
"
2.4 Voeg de plannen en de documenten over de stedenbouwkundige handelingen bij dit formulier. Maak het dossier op volgens het van toepassing zijnde normenboek, dat de Vlaamse administratie ter beschikking stelt. Voeg de plannen en documenten als bijlage B27.X bij dit formulier, waarbij u de X invult overeenkomstig het normenboek.
```

### vcro-codex p-0b1ebeed58d3a71c17d879b1 (context by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
De Vlaamse Regering bepaalt de lijst van de handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is. Ze houdt hierbij rekening met:
1° het occasioneel karakter van de handelingen, of;
2° de ruimtelijke impact van de handelingen omwille van hun omvang, aard of ligging.
Handelingen waarvoor een milieueffectenrapport, een passende beoordeling of een mobiliteitsstudie moet worden opgemaakt, worden uitgesloten van de lijst van handelingen waarvoor in afwijking van artikel 4.2.1 geen omgevingsvergunning voor stedenbouwkundige handelingen vereist is.
```

### vcro-codex p-598982f71e4140d4a06dc4f5 (cited by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
Een gemeentelijke stedenbouwkundige verordening kan voor het gehele grondgebied van de gemeente of voor een deel ervan, alleen een vergunningsplicht invoeren voor vrijgestelde of niet-vergunningsplichtige stedenbouwkundige handelingen die voorkomen op een door de Vlaamse Regering vast te stellen limitatieve lijst van mogelijke vergunningsplichtige handelingen op gemeentelijk niveau.
Een verordening kan de vergunningsplicht niet vervangen door een meldingsplicht of vrijstelling. Een verordening kan een meldingsplicht niet vervangen door een vergunningsplicht of vrijstelling.
```

### vcro-codex p-2926c75157a1cb2268911a51 (cited by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
De gemeenteraden en provincieraden brengen eventueel bestaande bouwverordeningen of stedenbouwkundige verordeningen waarin bijkomende vergunningsplichten of meldingsplichten zijn opgenomen die niet zijn voorzien in artikel 4.2.5, in overeenstemming met de bepalingen van deze codex binnen een termijn van twee jaar na datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende vergunningsplichten ingevoerd hebben, die niet zijn voorzien in artikel 4.2.5, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
Bepalingen in bestaande gemeentelijke of provinciale stedenbouwkundige verordeningen die bijkomende meldingsplichten regelen, worden van rechtswege opgeheven twee jaar na de datum waarop de Vlaamse Regering de limitatieve lijst, vermeld in artikel 4.2.5, eerste lid, heeft vastgesteld.
```

### vcro-codex p-1a504b44b424bd2d70709501 (context by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
De uitvoering van vergunde stedenbouwkundige handelingen betreffende een constructie mag worden gecombineerd met de uitvoering van de volgende stedenbouwkundige handelingen:
1° handelingen die niet zijn onderworpen aan de vergunningsplicht, opgenomen in artikel 4.2.1;
2° handelingen die zijn vrijgesteld van de vergunningsplicht in toepassing van artikel 4.2.3;
3° handelingen die zijn onderworpen aan de meldingsplicht in toepassing van artikel 4.2.2, voor zover deze handelingen beperkt blijven tot handelingen binnen in gebouwen.
Het eerste lid is slechts van toepassing voor zover de handelingen, opgesomd in het eerste lid, niet uitdrukkelijk verboden of beperkt zijn in de vergunning.
In afwijking van het eerste lid kunnen handelingen die het voorwerp uitmaken van gemeentelijke stedenbouwkundige verordeningen, opgemaakt met toepassing van artikel 4.2.5 of 4.2.6, niet gecombineerd worden met de uitvoering van vergunde stedenbouwkundige handelingen betreffende een constructie.
De handelingen, vermeld in het eerste lid, worden niet beschouwd als strijdig met de verleende stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-2709d79c47a10052b0f795b0 (context by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
Voor de volgende stedenbouwkundige handelingen kan de gemeenteraad met een stedenbouwkundige verordening een vergunningsplicht invoeren:
1° hoogstammige bomen vellen die geen deel uitmaken van een bos, die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
2° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen buiten een straal van vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
3° bomen vellen die op een hoogte van één meter boven het maaiveld een stamomtrek tussen 50 centimeter en één meter hebben, en die liggen binnen een straal van maximaal vijftien meter rondom de woning, de landbouwbedrijfswoning of landbouwbedrijfsgebouwen of de bedrijfswoning of bedrijfsgebouwen en die geen deel uitmaken van een bos. De vergunningsplicht geldt niet als die bomen geveld worden om de redenen, vermeld in artikel 6.1, eerste lid, 2° tot en met 7°, van het Stedenbouwkundig Vrijstellingenbesluit;
4° houtige beplantingen met erfgoedwaarde, opgenomen in de inventaris van landschappelijk erfgoed, vermeld in artikel 4.1.1, eerste lid, 4°, van het Onroerenderfgoeddecreet van 12 juli 2013, vellen of rooien;
5° de volgende handelingen aan het dak en de buitenmuren uitgevoerd aan beschermde monumenten en aan goederen in beschermde stads- en dorpsgezichten:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het wijzigen van de kleur van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van de textuur of samenstelling van de afwerkingslagen, inclusief het verwijderen van voegen en het hervoegen;
d) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
e) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
f) het aanbrengen van publiciteitsinrichtingen;
g) het aanbrengen van zonnepanelen of zonneboilers, of van bovengrondse onderdelen van warmtepompen en airco’s.
6° de handelingen, vermeld in punt 5°, uitgevoerd aan niet beschermd onroerend erfgoed. De gemeentelijke stedenbouwkundige verordening bakent het deel van het grondgebied af dat omwille van zijn architectonische, stedenbouwkundige, esthetische, culturele, historische of wetenschappelijke waarde, aan de vergunningsplicht onderworpen wordt. De afbakening kan per gebied, per straatwand, per kadastraal perceel of op een andere wijze gebeuren.
In het eerste lid wordt verstaan onder:
1° hoogstammige boom: een boom die op een hoogte van één meter boven het maaiveld een stamomtrek van één meter heeft;
2° Stedenbouwkundig Vrijstellingenbesluit: het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is.
De gemeentelijke stedenbouwkundige verordening, vermeld in het eerste lid, geeft aan voor welke van de punten, vermeld in het eerste lid, 1° tot en met 6°, de gemeente in kwestie een vergunningsplicht invoert. De gemeentelijke stedenbouwkundige verordening kan daarbij niet afwijken van de tekst van die punten.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-b0f720f91e841c2228578aac (cited by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-municipal-permit-acts-list-decree-2026-02-06 p-cae93e02fa5c8d4094259f49 (context by lk-7177bb08-a6f5-4b03-b81a-630c737b71eb)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-78dd78e358667572e7ffe1e0 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 1. In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld is de lozing van huishoudelijk afvalwater gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied toegelaten onder de volgende algemene voorwaarden :
1° het geloosde afvalwater mag noch textielvezels, noch verpakkingsmateriaal in plastiek, noch vaste huishoudelijke afvalstoffen van organische of niet organische aard bevatten.
2° het geloosde afvalwater mag niet bevatten :
a) minerale oliën, ontvlambare stoffen en vluchtige solventen;
b) andere stoffen extraheerbaar met petroleumether, met een gehalte van hoger dan 0,5 g/l;
c) andere stoffen die het rioleringswater giftig of gevaarlijk kunnen maken.
```

### flemish-vlarem-ii-1995 p-739215dc2830ba007c77a3a4 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 2. In het centrale gebied of het collectief geoptimaliseerde buitengebied wordt het huishoudelijk afvalwater bij voorkeur rechtstreeks geloosd in de openbare riolering. Indien de afwateringssituatie of de aard van de toegepaste zuiveringstechnologie dit vereist, kan door het gemeentebestuur opgelegd worden dat het afvalwater via een individuele voorbehandelingsinstallatie moet worden geleid alvorens te lozen in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-abe1c419dcdd3e2b1f23129a (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a)

```text
ART. 4.2.8.4.1. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-2c111cac6e1e3029a928caa6 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
Subafdeling 4.2.5.1. Controle-inrichting en bemonsteringsapparatuur
4.2.5.1.1.
4.2.5.1.1. (23/02/2017 - ...)
4.2.5.1.2.
4.2.5.1.2. (23/02/2017 - ...)
Subafdeling 4.2.5.2. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.5.2.1.
4.2.5.2.1. (01/10/2019 - ...)
Subafdeling 4.2.5.3. Zelfcontroleprogramma bij de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.5.3.1.
4.2.5.3.1. (05/12/2025 - ...)
Subafdeling 4.2.5.4. Controleprogramma bij de lozing van afvalwaterzuiveringsinstalla-ties waarin "stedelijk" afvalwater wordt behandeld
4.2.5.4.1.
4.2.5.4.1. (23/02/2017 - ...)
4.2.5.4.2.
4.2.5.4.2. (20/09/2013 - ...)
Afdeling 4.2.6. Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.2.6.1.
4.2.6.1. (08/04/2025 - ...)
TUSSENTITEL LOZING VAN HUISHOUDELIJK AFVALWATER
```

### flemish-vlarem-ii-1995 p-846c3900c21a9f6d733b184f (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
Afdeling 4.2.7. [... (opgeh. BVR 23 december 2011, art. 48, I: 31 maart 2012)]
Subafdeling 4.2.7.1. Lozing van huishoudelijk afvalwater in de gewone oppervlaktewaters of in de kunstmatige afvoerwegen voor hemelwater
4.2.7.1.1.
4.2.7.1.1. (31/03/2012 - ...)
4.2.7.1.2.
4.2.7.1.2. (31/03/2012 - ...)
Subafdeling 4.2.7.2. Lozing van huishoudelijk afvalwater in de openbare riolering
4.2.7.2.1.
4.2.7.2.1. (31/03/2012 - ...)
Subafdeling 4.2.7.3. Werking en onderhoud van individuele voorbehandelingsinstallaties, zoals septische putten
4.2.7.3.1.
4.2.7.3.1. (31/03/2012 - ...)
Afdeling 4.2.8. Lozing van huishoudelijk afvalwater in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 4.2.8.1. [Lozing van huishoudelijk afvalwater in het individueel te optimaliseren buitengebied of het collectief te optimaliseren buitengebied (verv. BVR 20 november 2009, art. 9)]
4.2.8.1.1.
4.2.8.1.1. (01/10/2019 - ...)
4.2.8.1.2.
4.2.8.1.2. (01/08/2008 - ...)
Subafdeling 4.2.8.2. [Lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied (verv. BVR 20 november 2009, art. 11)]
4.2.8.2.2.
```

### flemish-vlarem-ii-1995 p-1d8bb8aff95040868def4c6d (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
4.2.8.2.2. (05/09/2016 - ...)
4.2.8.2.1.
4.2.8.2.1. (05/03/2010 - ...)
Subafdeling 4.2.8.3. Werking en onderhoud van individuele voorbehandelingsinstallaties
4.2.8.3.1.
4.2.8.3.1. (04/10/2014 - ...)
Subafdeling 4.2.8.4. Overgangsregels
4.2.8.4.1.
4.2.8.4.1. (05/03/2010 - ...)
Afdeling 4.2.9. Lozing van bemalingswater
4.2.9.1.
4.2.9.1. (08/04/2025 - ...)
HOOFDSTUK 4.3. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING
Afdeling 4.3.1. Algemene bepalingen
4.3.1.1.
4.3.1.1. (08/04/2025 - ...)
4.3.1.2.
4.3.1.2. (08/04/2025 - ...)
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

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

### flemish-vlarem-ii-1995 p-be8fb21617c4b554837d2aaa (context by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 4.1.11.8. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-702c0552d8fcfc3f14a01661 (cited by lk-739215dc-2830-4a00-ac77-a3a4a7c49b2a, lk-78dd78e3-5866-4572-a7ff-e1e0a7c49b29)

```text
ART. 4.2.8.2.1. (vanaf 2010-03-05)
```

### flemish-vlarem-ii-1995 p-c4674998e6944cee176d40a0 (context by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
§ 4. De asbesthoudende toepassingen worden afzonderlijk opgeslagen en niet gemengd met het andere sloopafval;
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (cited by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (context by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d2b6ca071fde00c9550f4e97 (context by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
ART. 4.4.6.1.3. (vanaf 2009-03-01 tot 2026-12-11)
Het meet- en beheersprogramma van de subafdeling 4.4.6.2 is niet van toepassing op de volgende apparaten :
1° onderdelen op onderdruk;
2° bronnen in leidingen met een diameter kleiner dan 0,5" (12,7 mm) en knelfittingen;
3° technisch dichte apparaten zoals gedefinieerd in hoofdstuk IV van bijlage 4.4.6.
```

### flemish-vlarem-ii-1995 p-ba284db22b1bb861fb42f38d (cited by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
ART. 4.7.0.1. (vanaf 2009-03-01)
Onverminderd de bepalingen terzake water-, bodem-, grondwater- en luchtverontreiniging en afvalstoffenbeheersing moeten overeenkomstig de Richtlijn 87/217/EEG bij het gebruik van asbest en werken met asbesthoudende produkten de nodige maatregelen getroffen om ervoor te zorgen dat emissies van asbest in het milieu en afvalstoffen van asbest voor zover dat met redelijke middelen mogelijk is aan de bron worden verminderd en voorko-men. Bij gebruik van asbest impliceren deze maatregelen dat gebruik wordt gemaakt van de beste beschikbare technieken, met inbegrip van recycling of behandeling waar zulks dienstig is.
Tevens dienen de nodige maatregelen getroffen om ervoor te zorgen dat:
1° tijdens het vervoer, het laden en het lossen van afvalstoffen die asbestvezels of asbeststof bevatten, deze vezels en stof niet vrijkomen in de lucht en geen vloeistoffen worden verloren die asbestvezels kunnen bevatten;
2° afvalstoffen die asbestvezels of -stof bevatten, indien gestort op plaatsen waar zulks met vergunning mogelijk is, zodanig worden behandeld, zijn verpakt of afgedekt, met inachtneming van de plaatselijke omstandigheden, dat er geen asbestdeeltjes in het milieu terechtkomen;
3° activiteiten die verbonden zijn aan het werken met asbest bevattende produkten geen noemenswaardige milieu-verontreiniging door asbestvezels of -stof veroorzaken;
4° bij de sloop van asbestbevattende gebouwen, constructies en in-stallaties en het verwijderen van asbest of asbesthoudende materialen daaruit, waarbij asbestvezels of asbeststof kunnen vrijkomen, geen asbest in het milieu terechtkomt.
```

### flemish-vlarem-ii-1995 p-a7cb7e8966a0b862be6a544d (context by lk-783ef937-ceb5-464d-a2b2-c54ba7c49b15)

```text
§ 2. De volgende asbesthoudende toepassingen kunnen zelf worden verwijderd voor zover deze via eenvoudige handelingen (bvb. vlot losschroeven) kunnen worden weggenomen :
1° hechtgebonden asbest die niet beschadigd is of waarbij er geen vrije vezels zichtbaar zijn en waarbij verwijdering geen aanleiding geeft tot een wijziging van de toestand;
2° hechtgebonden asbest die beschadigd is of waarbij er vrije vezels zichtbaar zijn en die verwerkt is in een buitentoepassing waarbij geen derden aanwezig zijn, voor zover de verwijdering geen aanleiding geeft tot een wijziging van de toestand;
3° asbesthoudende koorden, dichtingen of pakkingen, remvoeringen en analoge materialen.
Andere toepassingen mogen alleen verwijderd worden door gespecialiseerde bedrijven.
```

### brussels-brudalex-2016 p-7ab433abc97668e392cfe5ec (context by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
13° "milieu-informatie": de informatie zoals omschreven door de ordonnantie van 18 maart 2004 inzake toegang tot milieu-informatie;
14° "batterijen en accu's": bron van door rechtstreekse omzetting van chemische energie verkregen elektrische energie, bestaande uit een of meer primaire (niet-oplaadbare) batterijcellen of uit een of meer secundaire (oplaadbare) batterijcellen;
15° "afgedankte batterijen of accu's": elke batterij of accu waarvan de houder zich ontdoet, of voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
16° "band": elke volle of met lucht gevulde rubberband, met inbegrip van bandages en met uitzondering van fietsbanden;
17° "versleten band": elke band die, zonder voorbereiding voor hergebruik, niet of niet meer kan gebruikt worden voor het doel waarvoor de band oorspronkelijk bestemd was en waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
18° "elektrische en elektronische apparatuur (EEA)": apparaten die afhankelijk zijn van elektrische stromen of elektromagnetische velden om naar behoren te werken en apparaten voor het opwekken, overbrengen en meten van die stromen en velden en die bedoeld zijn voor gebruik met een spanning van maximaal 1 000 volt bij wisselstroom en 1 500 volt bij gelijkstroom;
19° "afgedankte elektrische en elektronische apparatuur (AEEA)": de elektrische en elektronische apparatuur, met inbegrip van alle onderdelen, sub-eenheden en verbruiksmaterialen die volledig deel uitmaken van het product op het moment dat het wordt afgedankt, waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen;
20° "huishoudelijk AEEA": AEEA dat afkomstig is van particuliere huishoudens en AEEA dat afkomstig is van commerciële, industriële, institutionele en andere bronnen en die naar aard en hoeveelheid met die van particuliere huishoudens vergelijkbaar is. Afvalstoffen van EEA die waarschijnlijk zowel door particuliere huishoudens als door andere gebruikers dan particuliere huishoudens worden gebruikt, worden in elk geval als huishoudelijk AEEA aangemerkt; In geval van twijfel over het huishoudelijk of professionele karakter van een apparaat wordt de beslissing ter goedkeuring voorgelegd aan het Instituut;
21° "vennootschappen met sociaal oogmerk": verenigingen zonder winstoogmerk en vennootschappen met sociaal oogmerk, erkend overeenkomstig het besluit van 16 juli 2010 van de Brusselse Hoofdstedelijke Regering betreffende de erkenning en de betoelaging van verenigingen zonder winstoogmerk en van vennootschappen met sociaal oogmerk die bedrijvig zijn in de hergebruik- en recyclingsector in de zin van het besluit.
22° "valoriseerbare materialen" : afvalstoffen die het statuut van afvalstoffen kunnen verliezen in het Brussels Hoofdstedelijk Gewest :
- als ze de einde-afvalfase hebben bereikt in het Vlaams Gewest volgens artikel 36 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen of
- als ze de einde-afvalfase hebben bereikt in het Waals Gewest volgens artikel 4 ter van het decreet van 27 juni 1996 betreffende afvalstoffen of als ze gevaloriseerd kunnen worden volgens de bepalingen van het besluit van de Waalse Regering van 14 juni 2001 waarbij de nuttige toepassing van sommige afvalstoffen bevorderd wordt;
23° "ordonnantie milieuvergunningen": de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
24° "ordonnantie afvalstoffen": de ordonnantie van 14 juni 2012 betreffende afvalstoffen;
25° "ordonnantie bodem": de ordonnantie van 5 maart 2009 betreffende het beheer en de sanering van verontreinigde bodems;
26° "wetboek van inspectie": het wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid, zoals ingesteld door de ordonnantie van 8 mei 2014 tot wijziging van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu alsook andere wetgevingen inzake milieu, en tot instelling van een Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid;
27° "Minister": de Minister tot wiens bevoegdheid het leefmilieu behoort.
[3 28° "Verordening (EG) nr. 1013/2006": Verordening (EG) Nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
29° "Verordening (EG) nr. 1069/2009": Verordening (EG) Nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
30° "Verordening (EU) nr. 142/2011": Verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
```

### brussels-brudalex-2016 p-9c7ce398cca557a3ad03f919 (cited by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
31° "compostering": een aerobe gecontroleerde afbraak van biodegradeerbare materie, die door het vrijkomen van biologische warmte toelaat om geschikte temperaturen te bekomen voor het ontwikkelen van thermofiele bacteriën;
32° "bijkomend inzamelpunt": inrichting voor het inzamelen van afvalstoffen zoals bedoeld in punt 14 toegevoegd na de tabel van de bijlage van het besluit van de Brusselse Hoofdstedelijke regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
33° "matras": product bestemd om op te slapen en te rusten, geschikt voor het gebruik door elk persoon voor een lange periode, bestaand uit een sterke hoes, gevuld met kernmaterialen, en dat kan worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers die bovenop de matras worden gelegd;
34° "afgedankte matras": elke matras die onder de definitie van "afvalstof" valt zoals beoogd in artikel 3, 1°, van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
35° "kunststof": een materiaal bestaande uit een polymeer zoals bedoeld in artikel 3, punt 5, van Verordening (EG) nr. 1907/2006, waaraan mogelijk additieven of andere stoffen zijn toegevoegd, en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt, met uitzondering van natuurlijke polymeren die niet chemisch zijn gewijzigd;
36° "product voor eenmalig gebruik": een product dat niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
37° "kunststofproduct voor eenmalig gebruik": een product dat geheel of gedeeltelijk van kunststof is gemaakt en niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
38° "vistuig": elk voorwerp of onderdeel van een werktuig dat wordt gebruikt in de visserij of de aquacultuur om in zee levende organismen af te zonderen, te vangen of te kweken, of dat op het zeeoppervlak drijft en wordt uitgezet met als doel dergelijke in zee levende organismen aan te trekken, te vangen of te kweken;
39° "vistuigafval": elk vistuig dat valt onder de definitie van "afvalstoffen" in artikel 3, 1°, van de ordonnantie afvalstoffen, met inbegrip van alle afzonderlijke bestanddelen, stoffen of materialen die deel uitmaakten of bevestigd waren aan dergelijk vistuig toen het werd afgedankt, werd achtergelaten of verloren raakte;
40° "vochtige doekjes": alle vooraf bevochtigde doekjes voor persoonlijke hygiëne, en huishoudelijk gebruik;
41° "ballonnen": alle ballonnen, met uitzondering van ballonnen voor industriële of andere professionele toepassingen en die niet op particuliere basis aan consumenten worden verstrekt;
42° "tabaksproducten": producten die geconsumeerd kunnen worden en die, al is het slechts ten dele, bestaan uit tabak, ook indien genetisch gemodificeerd;
43° "peuken": alle afval van tabaksproducten met plastic filters voor eenmalig gebruik en alle afval van plastic filters voor eenmalig gebruik dat op de markt is gebracht als producten die in combinatie met tabaksproducten moeten worden gebruikt;
44° "cateringmateriaal": alles wat gebruikt wordt voor het aanbieden en het nuttigen van etenswaren en drank, met uitsluiting van voorverpakte dranken of etenswaren;
45° "cateringmateriaal voor eenmalig gebruik": cateringmateriaal dat een product voor eenmalig gebruik is;
46° "bereide voedingsmiddelen": voedingsmiddelen die ter plaatse worden klaargemaakt, samengesteld, geschikt, opgewarmd, geregenereerd of ontdooid;
47° "openbare entiteit": elke rechtspersoon die behoort tot één van de categorieën bedoeld in artikel 1.3.1, 4°, van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, met uitzondering van federale en gemeenschapsoverheden en van Europese en internationale instellingen]3;
[5 48° "openbare weg": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;
49° "constructie": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;
50° "partij": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;
```

### brussels-brudalex-2016 p-38a13eac793df7410662e636 (cited by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
51° "eindgebruiker": de eigenaar, exploitant of gebruiker van het ontvangende perceel die de opdracht heeft gegeven om het gerecycleerd granulaat of de grond te gebruiken, of bij ontstentenis de aannemer belast met deze werken;
52° "puin": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie van bouw- en sloopafval afkomstig van bouw-, renovatie- of sloopwerken van constructies;
53° "gerecycleerd granulaat": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie afkomstig van de verwerking van puin;
54° "breker": een inrichting of een uitrusting voor de mechanische verwerking van puin tot gerecycleerd granulaat.]5
§ 2. [4 § 2. Onverminderd de definities in dit artikel zijn de definities van
- de ordonnantie milieuvergunningen,
- de ordonnantie afvalstoffen,
- de ordonnantie bodem,
- de Europese verordeningen bedoeld in paragraaf 1
van toepassing op het huidig besluit]4.
----------
(1)<BESL 2019-06-06/23, art. 1, 003; Inwerkingtreding : 15-08-2019>
(2)<ORD 2021-05-06/01, art. 40, 004; Inwerkingtreding : 22-05-2021>
(3)<BESL 2022-06-23/14, art. 1.1, 005; Inwerkingtreding : 08-08-2022>
(4)<BESL 2022-06-23/14, art. 1.2, 005; Inwerkingtreding : 08-08-2022>
(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

