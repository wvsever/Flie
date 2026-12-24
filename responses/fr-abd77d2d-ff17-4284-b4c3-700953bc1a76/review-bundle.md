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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-012b15f9-cddc-447a-9c40-0af7eb26eb04

- inputSha256: `f90a0c411e666b12e13d459904844051815eec97b663f89b9abd16b740036831`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (context), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (cited), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (cited), mvp-technical-ministerial-decree-2026/p-cd8986e39e69cf8f96d9bad2 (context), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (context), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (cited), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (cited), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (context), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (cited), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-012b15f9-cddc-447a-9c40-0af7eb26eb04","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 3, 5°-6° and art. 6, 5°-6° (from 1 March 2026): for new floor insulation on solid ground or on the ceiling of a basement or ventilated space under a heated space the same Rd, lambda, area and heated-space rules apply; for glazing the Ug value of new glazing is calculated under NBN EN 673 in line with the CE marking, transparent polycarbonate sheets and roof domes also qualify (U under NBN EN 16153 and NBN EN 1873), the premium is based on the new glazing area without frame profiles, only heated spaces count and glazing in verandas does not; the file states the date, brand and type and the cost of material and placing","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"6° wat betreft de oppervlakte beglazing"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"e) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"1) de datum waarop de werken werden uitgevoerd;"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-8df5cffd76635044c13ceb83","versionId":"1539777","versionStart":"2026-03-01","quote":"3) de kostprijs van het materiaal en de plaatsing;"},{"id":"e14","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"i) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"k) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"g) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;"},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e18","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft."},{"id":"e21","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e22","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:"}],"actor":{"text":"The contractor placing floor insulation or glazing and signing the certificate, together with the applicant.","evidenceIds":["e3","e11"]},"action":{"text":"Documents the works so that the application file together states at least the date, brand and type, and cost of material and placing (and, for floor insulation, the area, thickness and Rd with the usual declarations).","evidenceIds":["e3","e10","e11","e12","e13"]},"conditions":[{"text":"Scope of the two articles: art. 3 sets its rules for the Energiebesluit premiums of art. 6.4.1/2, § 2 read with art. 6.4.1/1, § 1 (premiums for apartment buildings), and art. 6 sets them for the housing premium works of art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021. Neither article is a rule for every Mijn VerbouwPremie application.","evidenceIds":["e21","e22"]},{"text":"Floor insulation on solid ground, or on the ceiling of a basement or ventilated space under a heated space, only for spaces heated directly or indirectly afterwards.","evidenceIds":["e1","e18"]},{"text":"Glazing: Ug calculated under NBN EN 673 in line with the CE marking; polycarbonate sheets and roof domes qualify with U under NBN EN 16153 and NBN EN 1873; only heated spaces.","evidenceIds":["e4","e5","e6","e8"]},{"text":"The same rules apply for the housing premium (art. 6, 5° and 6°).","evidenceIds":["e14","e15","e16","e17"]}],"exceptions":[{"text":"Glazing placed in verandas does not qualify.","evidenceIds":["e9","e15"]}],"quantities":[{"text":"Floor premium area never exceeds the square metres of insulation bought; glazing premium area = new glazing area excluding window frame profiles.","evidenceIds":["e2","e7"]},{"text":"Minimum values in the Energiebesluit criteria: floor or basement-ceiling insulation R ≥ 2 m²K/W; new glazing U ≤ 1.0 W/m²K.","evidenceIds":["e19","e20"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Art. 6 sets the same rules for the housing premium under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, with differently lettered and numbered points (the extraction shows letters continuing from earlier points, for example i)-p) for roofs and items 11)-20) for cavity walls); the parallel is read from the wording, not from an official concordance.","The glazing document list continues after item 3) in passages p-cd8986e39e69cf8f96d9bad2 and p-513ce14a605cc44ec0284e2d, which were not cited. Follow-up 10 December 2026: the minimum values are quoted from art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (flemish-energy-decree-2010, Codex version from 1 January 2026). In that version the article's premium rows cover applications filed up to 28 February 2026; for the housing premium art. 5.189, § 2, first paragraph of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) refers to the criteria 'door of krachtens artikel 6.4.1/1, §1, eerste lid', and art. 6.4.1/2, § 2 of the Energiebesluit keeps the energy premiums for common parts of apartment buildings applied for from 1 March 2026. Which premium an application falls under depends on the applicant and the application date and was not established here.","Second reading by Fable, 10 December 2026: art. 6.4.1/2, § 2 of the Energiebesluit (flemish-energy-decree-2010, version from 1 January 2026, p-2a6a4f4d9a382749bbaf7847, read but not quoted) concerns apartment buildings and, for applications filed from 1 March 2026, investments in the common parts of residential buildings; the opening words of art. 3, now quoted, tie its rules to those premiums. For other applicants from 1 March 2026 the rules of art. 6 (housing premium) are the relevant ones.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-0f5b23f0-24a4-4c08-944e-728af591c98f

- inputSha256: `73db6f6b8a602b4008a5cfa6d64e095a42a9bb9fb1d70dc7b199e6d39a3f2f22`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (context), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (cited), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (cited), mvp-technical-ministerial-decree-2026/p-8df5cffd76635044c13ceb83 (context), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (context), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (cited), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (cited), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (context), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (cited), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0f5b23f0-24a4-4c08-944e-728af591c98f","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 3, 3°-4° and art. 6, 3°-4° (from 1 March 2026): for new insulation on the outside or inside of an outer wall, existing and finishing layers are not counted, lambda values come from ETA or CE/DoP, the premium area never exceeds the square metres bought, only heated spaces count and shared walls of semi-detached or terraced houses do not; for inside insulation the file also declares either that an architect registered with the Order of Architects supervised the works (with the architect's registration number) or that, at the time of the works, at least the manager or an employee of the contractor held a certificate of competence under art. 8.5.1, § 1, 8° of the Energiebesluit, with the certification number","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7d58df3e39354d818e41cebc","versionId":"1539777","versionStart":"2026-03-01","quote":"f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"6) de Rd-waarde van het geplaatste isolatiemateriaal;"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7663b6b1b853ccb496f6e27b","versionId":"1539780","versionStart":"2026-03-01","quote":"3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, b), van het Besluit Vlaamse Codex Wonen van 2021"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7663b6b1b853ccb496f6e27b","versionId":"1539780","versionStart":"2026-03-01","quote":"4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-f93bc197723d722760ce2cd6","versionId":"1539780","versionStart":"2026-03-01","quote":"20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"8° de plaatsing van binnenmuurisolatie."},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e18","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing.","id":"e19"},{"sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","id":"e20","quote":"het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010"},{"sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","id":"e21","quote":"het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010"}],"actor":{"text":"The contractor placing outer-wall insulation and signing the certificate, together with the applicant.","evidenceIds":["e9"]},"action":{"text":"Documents the insulation (date, kind, brand and type, cost, area, thickness, Rd and the usual declarations) and, for inside insulation, declares either architect supervision with the registration number or that the manager or an employee held the certificate of competence under art. 8.5.1, § 1, 8° at the time of the works, with the certification number.","evidenceIds":["e8","e9","e10"]},"conditions":[{"text":"Art. 3 concerns the Energy Order premium route expressly referenced in art. 6.4.1/2 §2 and art. 6.4.1/1 §1; common-part investments in residential buildings from 1 March 2026 continue under the specified premium provisions. Art. 6 covers the distinct housing-premium works in art. 5.189 §2, 2°, b) and c), which expressly refer to the outside/inside insulation criteria. These are not universal eligibility rules.","evidenceIds":["e17","e18","e11","e12","e19","e20","e21"]},{"text":"Applies to new insulation on the outside (3°) or inside (4°) of an outer wall.","evidenceIds":["e1","e2"]},{"text":"Existing insulation and finishing layers are not counted; lambda values from ETA or CE/DoP; only spaces heated directly or indirectly afterwards.","evidenceIds":["e3","e6","e7"]},{"text":"The same rules apply for the housing premium (art. 6, 3° and 4°), including the architect-or-certified-contractor declaration for inside insulation.","evidenceIds":["e11","e12","e13"]},{"text":"The certificate of competence of art. 8.5.1, § 1, 8° of the Energiebesluit is the voluntary certificate for placing inside wall insulation.","evidenceIds":["e16"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e5"]}],"quantities":[{"text":"Premium area = outer wall area insulated with newly bought material, never more than the square metres bought.","evidenceIds":["e4"]},{"text":"Thermal resistance criteria referred to by the housing code and the energy-premium route: newly applied outside insulation Rd ≥ 3 m²K/W and inside insulation R ≥ 2 m²K/W.","evidenceIds":["e14","e15","e20","e21"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Art. 6 sets the same rules for the housing premium under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, with differently lettered and numbered points (the extraction shows letters continuing from earlier points, for example i)-p) for roofs and items 11)-20) for cavity walls); the parallel is read from the wording, not from an official concordance.","Follow-up 10 December 2026: the minimum values are quoted from art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (flemish-energy-decree-2010, Codex version from 1 January 2026). In that version the article's premium rows cover applications filed up to 28 February 2026; for the housing premium art. 5.189, § 2, first paragraph of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) refers to the criteria 'door of krachtens artikel 6.4.1/1, §1, eerste lid', and art. 6.4.1/2, § 2 of the Energiebesluit keeps the energy premiums for common parts of apartment buildings applied for from 1 March 2026. Which premium an application falls under depends on the applicant and the application date and was not established here. Art. 8.5.1, § 1, 8° of the Energiebesluit is quoted for what the certificate covers; how it is obtained (§§ 2 to 7) was read but not turned into claims.","Second reading by Fable, 10 December 2026: art. 6.4.1/2, § 2 of the Energiebesluit (flemish-energy-decree-2010, version from 1 January 2026, p-2a6a4f4d9a382749bbaf7847, read but not quoted) concerns apartment buildings and, for applications filed from 1 March 2026, investments in the common parts of residential buildings; the opening words of art. 3, now quoted, tie its rules to those premiums. For other applicants from 1 March 2026 the rules of art. 6 (housing premium) are the relevant ones.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","Direct source evidence added for the two statutory routes. The separate quality-validation alternative in art. 6.4.1/1 §1 appears in the earlier tariff/conditions text; determine its applicability to each post-February scheme before deciding whether a third-party validation alone satisfies the 2026 attestation requirement. No entitlement or full application checklist established."]}
```

## lk-243bac97-6d47-4970-8f25-32ddf403b652

- inputSha256: `3e4392538b5a54d66edde0525e04af2a064bbfffe0e0bd04a3ef2f46485fee87`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (cited), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (cited), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (cited), mvp-technical-ministerial-decree-2026/p-7d58df3e39354d818e41cebc (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (cited), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (cited), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (cited), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (context), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-243bac97-6d47-4970-8f25-32ddf403b652","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 3, 2° and art. 6, 2° (from 1 March 2026): for newly placed cavity wall insulation the cavity is at least 50 mm wide and filled over its full width, the insulation's lambda value is at most 0.065 W/m.K, only cavities without existing insulation and only heated spaces count, shared walls of semi-detached or terraced houses do not count, and materials, placing techniques and installers fully meet the STS (STS 71-1, except its point 5.5); the file states the date, kind, brand and type, cost, filled area, thickness and lambda value with a declaration of conformity to the STS","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"2° wat betreft de nieuw geplaatste spouwmuurisolatie"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"4) het aantal opgevulde vierkante meter;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7e3376ce720750c15229d546","versionId":"1539777","versionStart":"2026-03-01","quote":"9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-45779266db614dbeccc59c88","versionId":"1539780","versionStart":"2026-03-01","quote":"2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 5.189, §2, 2°, a), van het Besluit Vlaamse Codex Wonen van 2021"},{"id":"e14","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-45779266db614dbeccc59c88","versionId":"1539780","versionStart":"2026-03-01","quote":"l) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-7663b6b1b853ccb496f6e27b","versionId":"1539780","versionStart":"2026-03-01","quote":"19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:"}],"actor":{"text":"The contractor placing cavity wall insulation and signing the certificate, together with the applicant.","evidenceIds":["e1","e8"]},"action":{"text":"Fills the full width of a cavity of at least 50 mm with insulation of lambda ≤ 0.065 W/m.K under the STS, and documents date, kind, brand and type, cost, filled area, thickness and lambda with a declaration of conformity to the STS and declarations on lambda origin, empty cavities and heated spaces.","evidenceIds":["e2","e3","e4","e7","e8","e9","e10","e11"]},"conditions":[{"text":"Scope of the two articles: art. 3 sets its rules for the Energiebesluit premiums of art. 6.4.1/2, § 2 read with art. 6.4.1/1, § 1 (premiums for apartment buildings), and art. 6 sets them for the housing premium works of art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021. Neither article is a rule for every Mijn VerbouwPremie application.","evidenceIds":["e16","e17"]},{"text":"Only cavities with no existing insulation and only spaces heated directly or indirectly afterwards.","evidenceIds":["e5","e12"]},{"text":"Materials, placing techniques and installers fully meet the STS referred to in the royal decree of 1 February 2018; point 5.5 of STS 71-1 does not apply.","evidenceIds":["e7"]},{"text":"The same rules apply for the housing premium (art. 6, 2°).","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e6"]}],"quantities":[{"text":"Cavity width ≥ 50 mm; lambda ≤ 0.065 W/m.K.","evidenceIds":["e2","e4"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Art. 6 sets the same rules for the housing premium under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, with differently lettered and numbered points (the extraction shows letters continuing from earlier points, for example i)-p) for roofs and items 11)-20) for cavity walls); the parallel is read from the wording, not from an official concordance.","The content of STS 71-1 (and its point 5.5) is not archived and was not read; whether installer certification is required by the STS was not established.","Second reading by Fable, 10 December 2026: art. 6.4.1/2, § 2 of the Energiebesluit (flemish-energy-decree-2010, version from 1 January 2026, p-2a6a4f4d9a382749bbaf7847, read but not quoted) concerns apartment buildings and, for applications filed from 1 March 2026, investments in the common parts of residential buildings; the opening words of art. 3, now quoted, tie its rules to those premiums. For other applicants from 1 March 2026 the rules of art. 6 (housing premium) are the relevant ones.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-35558040-4906-4204-ab1b-54d38afa8eba

- inputSha256: `1482d14423a1418ecf67cac8fa5b3ffa3fb6ed84baca112d9d454950db4a3c57`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2022/p-6a406d1bd14a95be82359259 (context), mvp-technical-ministerial-decree-2022/p-9c60ca8940341fc657c1f8f0 (cited), mvp-technical-ministerial-decree-2022/p-a6a3a09ca4e7b7fb470e58d3 (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-35558040-4906-4204-ab1b-54d38afa8eba","kind":"obligation","title":"Ministerial decree of 28 June 2022 (Mijn VerbouwPremie under the Besluit Vlaamse Codex Wonen van 2021), art. 5 (version from 1 July 2025): the applicant proves that one of the requirements of art. 5.189, § 2, fourth paragraph is met by attaching to the application either an invoice for a ventilation system or separate grilles showing that the air supply requirements of annex IX of the Energiebesluit are met for the living rooms, bedrooms, study rooms, playrooms or similar rooms where the exterior joinery is placed, or a residential EPC dated from 2 January 2024 and after the works showing the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"De aanvrager toont aan dat voldaan is aan één van de eisen vermeld in artikel 5.189, §2, vierde lid van het Besluit Vlaamse Codex Wonen, door bij de aanvraag"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"2° een energieprestatiecertificaat residentiële gebouwen, dat dateert vanaf 2 januari 2024 en van na de uitgevoerde werken, dat aantoont dat voldaan is aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2022","passageId":"p-9c60ca8940341fc657c1f8f0","versionId":"1528128","versionStart":"2025-07-01","quote":"één van de volgende bewijsstukken te voegen:"},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:"},{"id":"e6","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan."}],"actor":{"text":"The applicant for the housing premium under art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021.","evidenceIds":["e1"]},"action":{"text":"Attaches one of the listed proofs to the application to show that the ventilation requirement of art. 5.189, § 2, fourth paragraph is met.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Proof 1: an invoice mentioning the placement of a ventilation system or of separate grilles meeting the air supply requirements of annex IX of the Energiebesluit for the habitable rooms where the exterior joinery is placed.","evidenceIds":["e2"]},{"text":"Proof 2: a residential energy performance certificate that shows the minimum ventilation provisions of part IX.2 of annex 18/4 of the ministerial decree of 28 December 2018.","evidenceIds":["e3"]},{"text":"The ventilation requirement applies when the exterior joinery with glazing or the full exterior doors of art. 5.189, § 2, first paragraph, 3°, a) and b) of the Besluit Vlaamse Codex Wonen van 2021 are placed without a planning permit or notification duty in a living room, bedroom, study, playroom or similar room (art. 5.189, § 2, fourth paragraph); the minister sets the proof (fifth paragraph), which this art. 5 does.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The EPC must date from 2 January 2024 or later and from after the works.","evidenceIds":["e3"]}],"limitations":["Source: Flemish ministerial decree of 28 June 2022 on the rules and technical requirements for works under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 56ee681e…5c042ec51c); Codex dates art. 5 from 1 July 2025 with no end date. Follow-up 10 December 2026: art. 5 is not replaced by the ministerial decree of 25 February 2026 (mvp-technical-ministerial-decree-2026). That decree's art. 7 repeals only the ministerial decree of 26 June 2025 on the Energiebesluit premiums (p-5a4c2e1b8e259c7b110d8d88), its art. 9 puts it in force on 1 March 2026 (p-2c44e5eada698716c7a4b1b3), its art. 6 sets the technical requirements under art. 5.189, § 2, sixth paragraph, and its art. 4 concerns the ventilation provisions of art. 6.4.1/1/4, § 2 of the Energiebesluit (the EPC-label renovation premium); this art. 5 sets the proof under art. 5.189, § 2, fifth paragraph. No archived text repeals art. 5; which amending decree produced its version from 1 July 2025 was not identified.","Art. 5.189, § 2, fourth and fifth paragraphs of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) were read on 10 December 2026 and are quoted. Annex 18/4 of the ministerial decree of 28 December 2018 is archived as flemish-epb-annex-18-4-ventilation-gazette (the version valid from 1 July 2025, which art. 9 of the ministerial decree of 29 October 2024 put in place under its art. 14, 3°), but its text layer is glyph codes, so the minimum ventilation provisions of part IX.2 could not be quoted; its amendment from 1 July 2026 by the ministerial decree of 15 December 2025 is not archived. Annex IX of the Energiebesluit (air supply requirements) was not read. For a window contractor the practical point is the content of its invoice (ventilation system or grilles); the duty to prove lies with the applicant.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-52699fd6-9fa2-4721-ba48-77cb25549ed6

- inputSha256: `ce759cee2e0e12496bef47071f2fbb020f4050f1f4141ad24720e1d7b11ada56`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-d73d8c1abccf90ba661c9214 (context), brussels-renovation-premiums-decree-2022/p-5490fce5345c71c9d4b035cc (cited), brussels-renovation-premiums-decree-2022/p-93687573c08f9517076718b1 (cited), brussels-renovation-premiums-decree-2022/p-35ce44ffc205433413c358df (cited), brussels-renovation-premiums-decree-2022/p-aab62368f6258944dae64663 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-52699fd6-9fa2-4721-ba48-77cb25549ed6","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 2 to 4: within the available budget the minister grants a premium for improving the housing environment; applicants are occupying owners or long-leaseholders, occupying incidental or voluntary co-owners, non-occupying owners or managers with a social rental agency contract of at least nine years, social rental agencies, and, for common parts, forced co-owners through their owners' association; social housing companies, the regional development company, land agencies, municipalities, public social welfare centres, collective residences and care homes, and public authorities may not apply","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-5490fce5345c71c9d4b035cc","quote":"Art. 2. Binnen de grenzen van de hiervoor beschikbare kredieten in de begroting van het Brussels Hoofdstedelijk Gewest, kent de Minister, in overeenstemming met de in dit besluit bepaalde voorwaarden, een premie ter verbetering van het woonmilieu en, desgevallend, een energiepremie toe."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"Art. 3. In het Brussels Hoofdstedelijk Gewest, mogen een aanvraag indienen tot een premie voor renovatiewerken of voor gevelverfraaiingswerken betreffende een woning, een voor huisvesting bestemd gebouw of de gevel van een woning of van een voor huisvesting bestemd gebouw:"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"a) de eigenaar bewoner of de erfpachter bewoner;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"b) de toevallige of vrijwillige mede-eigenaars bewoners;"},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"c) de eigenaar niet-bewoner of de beheerder niet-bewoner die een huurcontract of een beheermandaat heeft gesloten met een sociaal verhuurkantoor (SVK), voor een minimumtermijn van negen jaar na de werken;"},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"d) het sociaal verhuurkantoor, dat ofwel eigenaar ofwel geregistreerd erfpachter is, of dat, overeenkomstig de reglementering, van toepassing in het Brussels Hoofdstedelijk Gewest, tot organisatie van de sociale verhuurkantoren, een geregistreerde huurovereenkomst of een mandaat van beheer heeft gesloten voor een minimumduur van negen jaar na het uitvoeren van werken."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-93687573c08f9517076718b1","quote":"Voor werken met betrekking tot gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, die, via hun vereniging van mede-eigenaars, desgevallend door de syndicus worden vertegenwoordigd."},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:"},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17"},{"id":"e10","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;"},{"id":"e11","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de gemeentelijke en gewestelijke grondregie"},{"id":"e12","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de gemeenten;"},{"id":"e13","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de openbare centra voor maatschappelijk welzijn;"},{"id":"e14","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;"},{"id":"e15","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-35ce44ffc205433413c358df","quote":"de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten."}],"actor":{"text":"The minister grants the premium; the applicant is the customer of the contractor.","evidenceIds":["e1","e2"]},"action":{"text":"Within the available budget, a premium for renovation or façade-embellishment works may be requested by the persons listed in art. 3 and not by those listed in art. 4.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Private parts: occupying owner or long-leaseholder; occupying incidental or voluntary co-owners; non-occupying owner or manager with a lease or management mandate with a social rental agency for at least nine years after the works; a social rental agency that owns, holds a registered long lease or has a registered lease or management mandate for at least nine years after the works.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Common parts of a building owned by forced co-owners: the co-owners through their owners' association, represented by the syndic where applicable.","evidenceIds":["e7"]}],"exceptions":[{"text":"Excluded: social housing companies, the regional development company, municipal and regional land agencies, municipalities, public social welfare centres, collective residences (except those supervised by a student social rental agency), elderly and care homes and similar homes, and federal, regional, community, European, international or supranational public services.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: arts. 2, 3 and 4 (p-5490fce5345c71c9d4b035cc, p-93687573c08f9517076718b1, p-35ce44ffc205433413c358df). Some quotes stop before a U+FFFD character the extractor put in place of a degree sign or accented letter.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The premium depends on the available budget ('binnen de grenzen van de hiervoor beschikbare kredieten'); a correct file does not guarantee payment.","For Flie: A public-sector customer (municipality, public social welfare centre, social housing company) cannot apply under this decree; the office should not promise such a customer this premium. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."]}
```

## lk-6f77973c-2efe-4c90-be0d-a0bf3676c999

- inputSha256: `02b5427c860440c999c0174a23ead2a37d1af7ed387b61418803980af42f4be0`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-5a70408ba277ba7fcefa3b02 (cited), mvp-technical-ministerial-decree-2026/p-323910925b8c4d43a9782584 (cited), mvp-technical-ministerial-decree-2026/p-7e3376ce720750c15229d546 (context), mvp-technical-ministerial-decree-2026/p-c513345c6251cedab046f276 (context), mvp-technical-ministerial-decree-2026/p-c74da19f7d08e35c0cc05983 (cited), mvp-technical-ministerial-decree-2026/p-45779266db614dbeccc59c88 (cited), mvp-technical-ministerial-decree-2026/p-7663b6b1b853ccb496f6e27b (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (context), flemish-housing-code-government-decree-2021/p-70e6b034a182ec8b5277bc78 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (cited), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f77973c-2efe-4c90-be0d-a0bf3676c999","kind":"obligation","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 3, 1° and art. 6, 1° (from 1 March 2026): for newly placed roof or attic-floor insulation the Rd of an existing layer and of the finishing layer is not counted towards the minimum; lambda values come from ETA guidelines or the CE marking and declaration of performance; the premium is based on the insulated area and never exceeds the square metres of insulation bought; only spaces heated directly or indirectly after insulation count; roof or attic floor within the same protected volume, not both; attic-floor insulation counts only for an unheated attic; a pitched roof also needs a vapour barrier on the inside; the contractor's signed certificate, invoices and other proof together state date, kind, brand and type, cost, area, thickness and Rd, roof or attic floor, and declarations on these points","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"6) de Rd-waarde van het geplaatste isolatiemateriaal;"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"5) de dikte van het geplaatste isolatiemateriaal;"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-323910925b8c4d43a9782584","versionId":"1539777","versionStart":"2026-03-01","quote":"12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;"},{"id":"e14","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 5.189, §2, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021"},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"o) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-45779266db614dbeccc59c88","versionId":"1539780","versionStart":"2026-03-01","quote":"11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt."},{"id":"e18","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-bb91f6ed55f4cdc5f47e27bb","versionId":"1535853","versionStart":"2026-01-01","quote":"a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;"},{"id":"e19","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a70408ba277ba7fcefa3b02","versionId":"1539777","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e20","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-c74da19f7d08e35c0cc05983","versionId":"1539780","versionStart":"2026-03-01","quote":"De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:"}],"actor":{"text":"The contractor who places the roof or attic-floor insulation and fills in and signs the certificate, together with the applicant.","evidenceIds":["e1","e9"]},"action":{"text":"Places and documents the insulation so that the application file together states the date, kind, brand and type, cost, area, thickness and Rd value, whether roof or attic floor, and declarations that existing layers were not counted, the lambda values follow ETA or CE/DoP, only heated spaces are invoiced, an attic floor is that of an unheated attic and a pitched roof has an inner vapour barrier.","evidenceIds":["e9","e10","e11","e12","e13","e16"]},"conditions":[{"text":"Scope of the two articles: art. 3 sets its rules for the Energiebesluit premiums of art. 6.4.1/2, § 2 read with art. 6.4.1/1, § 1 (premiums for apartment buildings), and art. 6 sets them for the housing premium works of art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021. Neither article is a rule for every Mijn VerbouwPremie application.","evidenceIds":["e19","e20"]},{"text":"Rd calculation: existing insulation and finishing layers are not counted; lambda values from ETA guidelines or the CE marking and declaration of performance.","evidenceIds":["e2","e3"]},{"text":"Only spaces heated directly or indirectly after the insulation; roof or attic floor in the same protected volume, not both; attic-floor insulation only for the floor of an unheated attic.","evidenceIds":["e5","e6","e7"]},{"text":"A pitched roof also has a vapour barrier on the inside of the building.","evidenceIds":["e8","e15"]},{"text":"The same rules apply for the housing premium under art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (art. 6, 1°).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Premium area = roof or attic-floor area insulated with the newly bought material, never more than the square metres of insulation bought.","evidenceIds":["e4"]},{"text":"Minimum thermal resistance of the newly placed roof or attic-floor insulation: Rd ≥ 4.5 m²K/W (Energiebesluit art. 6.4.1/1, § 1, first paragraph, 1°, to which art. 5.189, § 2, 1°, a) of the Besluit Vlaamse Codex Wonen van 2021 refers).","evidenceIds":["e17","e18"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Art. 6 sets the same rules for the housing premium under art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen van 2021, with differently lettered and numbered points (the extraction shows letters continuing from earlier points, for example i)-p) for roofs and items 11)-20) for cavity walls); the parallel is read from the wording, not from an official concordance.","Follow-up 10 December 2026: the minimum values are quoted from art. 6.4.1/1, § 1, first paragraph of the Energiebesluit (flemish-energy-decree-2010, Codex version from 1 January 2026). In that version the article's premium rows cover applications filed up to 28 February 2026; for the housing premium art. 5.189, § 2, first paragraph of the Besluit Vlaamse Codex Wonen van 2021 (flemish-housing-code-government-decree-2021, version from 1 January 2026) refers to the criteria 'door of krachtens artikel 6.4.1/1, §1, eerste lid', and art. 6.4.1/2, § 2 of the Energiebesluit keeps the energy premiums for common parts of apartment buildings applied for from 1 March 2026. Which premium an application falls under depends on the applicant and the application date and was not established here.","Second reading by Fable, 10 December 2026: art. 6.4.1/2, § 2 of the Energiebesluit (flemish-energy-decree-2010, version from 1 January 2026, p-2a6a4f4d9a382749bbaf7847, read but not quoted) concerns apartment buildings and, for applications filed from 1 March 2026, investments in the common parts of residential buildings; the opening words of art. 3, now quoted, tie its rules to those premiums. For other applicants from 1 March 2026 the rules of art. 6 (housing premium) are the relevant ones.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf

- inputSha256: `2c3cd50b24501b89317ce09fdf38bfa3b71f9832874842959c3bcf94ce70b4e6`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-a5ff236877c8af4ef25ac4e4 (context), brussels-renovation-premiums-annex-1-2023/p-631839d06efe212727cee28f (cited), brussels-renovation-premiums-annex-1-2023/p-0384f160c3163b62e5988786 (cited), brussels-renovation-premiums-annex-1-2023/p-1127551080d00b8cf8c0a8c3 (cited), brussels-renovation-premiums-annex-1-2023/p-71ba1921667d3838641408db (context), brussels-renovation-premiums-annex-1-2023/p-5b10c5e73b3e44fbdb7d4f7c (context), brussels-renovation-premiums-annex-1-2023/p-8df80e29370d913567e38001 (cited), brussels-renovation-premiums-annex-1-2023/p-cf978dc7f890f115355f7493 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf","kind":"amendment","title":"Brussels ministerial decree of 19 December 2022: annex I (list of eligible works and regional contribution) of the ministerial decree implementing the Brussels renovation-premium decree of 31 March 2022 is replaced from 1 January 2023, to give more support to dwelling insulation and heat pumps instead of fossil-fuel installations; the new annex applies to applications filed from that date and to contractor final-account invoices for eligible works dated 2023 or later","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-631839d06efe212727cee28f","quote":"Considérant qu’il y a lieu de réactualiser l’annexe I au regard de la Overwegende dat bijlage I aan een update moet worden onderwor-\ncrise énergétique actuelle et à partir du 1er janvier 2023, de soutenir pen in het licht van de heersende energiecrisis om vanaf\ndavantage les travaux tendant à isoler les logements ou à l’installation 1 januari 2023 meer steun te verlenen aan werken voor woningisolatie\nde pompes à chaleur en lieu et place des interventions liées aux en voor de installatie van warmtepompen ter vervanging van tegemoet-\ninstallations fonctionnant aux énergies fossiles ; komingen voor installaties die werken op fossiele energie;"},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-0384f160c3163b62e5988786","quote":"Article 1er. Dans l’arrêté ministériel portant exécution de l’arrêté du Artikel 1. In het ministerieel besluit houdende uitvoering van het\nGouvernement de la Région de Bruxelles-Capitale du 31 mars 2022 rela- besluit van de Brusselse Hoofdstedelijke Regering van\ntif à l’octroi de primes à l’amélioration de l’habitat, l’annexe I est 31 maart 2022 betreffende de toekenning van premies voor de\nremplacée par l’annexe I jointe au présent arrêté. verbetering van het woonmilieu wordt bijlage I vervangen door de\nbijlage I in bijlage bij dit besluit."},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-1127551080d00b8cf8c0a8c3","quote":"Art. 2. 1° Le présent arrêté entre en vigueur le 1er janvier 2023. Art. 2. 1° Dit besluit treedt in werking op 1 januari 2023.\n2° Le présent arrêté s’applique aux demandes introduites à dater de 2° Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn\nson entrée en vigueur et aux factures contenant le décompte final des inwerkingtreding en op de facturen die voorzien in de eindafrekening\ntravaux éligibles réalisés par l’entrepreneur datées de 2023 ou plus. voor de in aanmerking komende werken uitgevoerd door de aannemer\nin 2023 of later."},{"id":"e4","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-8df80e29370d913567e38001","quote":"BIJLAGE I: Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming"}],"actor":{"text":"Applicants for a Brussels housing-improvement (renovation) premium and the contractors whose final invoices support the application.","evidenceIds":["e3"]},"action":{"text":"The new annex I list of eligible works and regional contribution governs premium applications and final invoices within its scope; according to the recital, the update aims to give more support from 1 January 2023 to insulating dwellings and installing heat pumps instead of contributions for installations running on fossil fuels.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The decree applies to applications filed from its entry into force (1 January 2023) and to invoices containing the final account of the eligible works carried out by the contractor, dated 2023 or later (French text).","evidenceIds":["e3"]}],"timing":[{"text":"Entry into force on 1 January 2023.","evidenceIds":["e3"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","The annex itself (pages 8558-8584) is not extractable: the archived PDF yields glyph sequences, not text, so the eligible works, amounts, technical conditions and invoice requirements could not be read or quoted. Use the authentic publication or Brussels Housing (Renolution) information.","Later replacements of annex I (the Brussels premium regime has been revised since, including for 2024-2026) were not verified; this proposition only shows what the 19 December 2022 decree did. The archived Justel consolidation of the ministerial decree of 31 March 2022 (brussels-renovation-premiums-ministerial-decree-2022) confirms the change ('MB 2022-12-19/12, art. 1, 002; Inwerkingtreding : 01-01-2023') and lists no later amendment, but it does not reproduce the annex either (image not included); that side is recorded in lk-782921fa, which this proposition complements with the scope rule of art. 2. The Government decree of 31 March 2022 (brussels-renovation-premiums-decree-2022) was not read here.","The two language versions of art. 2, 2° do not read the same: the French text speaks of invoices 'datées de 2023 ou plus', the Dutch text of invoices for the final account of eligible works 'uitgevoerd door de aannemer in 2023 of later', which can also be read as works carried out in 2023 or later. The title and the condition follow the French wording. Whether the two criteria (application date, invoice date) are cumulative or alternative is not settled by the wording either.","Contractor relevance: the dating of the final invoice can decide which annex applies; this is the decree's wording, not a check of how the administration applies it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d

- inputSha256: `71bb8bae1c7de5cd13377afd949b57b3559f8f439e8d19a7c32227cd6dbe241d`
- dependencyDigests: `{}`
- passages: adaptation-premium-ministerial-decree-2019/p-547b43d41f10503436800627 (context), adaptation-premium-ministerial-decree-2019/p-70df999158c29880dba449b4 (cited), adaptation-premium-ministerial-decree-2019/p-fa01aa29f3df68c358ce4c47 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d","kind":"obligation","title":"Flemish adaptation premium ministerial decree (2019), art. 7 (version from 1 January 2021): the applicant must, on simple request of the agency, submit the original invoices referred to in art. 5.203, second paragraph, of the Besluit Vlaamse Codex Wonen van 2021","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"adaptation-premium-ministerial-decree-2019","passageId":"p-70df999158c29880dba449b4","versionId":"1415393","versionStart":"2021-01-01","quote":"De aanvrager is verplicht op eenvoudig verzoek van het agentschap de originelen van de facturen, vermeld in artikel 5.203, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, aan het agentschap voor te leggen."}],"actor":{"text":"The applicant for the Flemish adaptation premium.","evidenceIds":["e1"]},"action":{"text":"Submits the original invoices referred to in art. 5.203, second paragraph, of the Besluit Vlaamse Codex Wonen van 2021 to the agency on simple request.","evidenceIds":["e1"]},"timing":[{"text":"On simple request of the agency; the text sets no time limit or retention period.","evidenceIds":["e1"]}],"limitations":["Source: Flemish ministerial decree of 26 February 2019 on the conditions of the adaptation premium (aanpassingspremie), Codex Vlaanderen open-data JSON archived with SHA-256 d12c0821…; the passage's own article version is used.","In-force status on 9 December 2026 not verified: the Flemish adaptation premium is understood to have been integrated into Mijn VerbouwPremie under other rules (date and transitional rules not checked here); this decree may now govern only older applications or have been amended or repealed after the archived version.","Which invoices art. 5.203, second paragraph, BVCW 2021 covers and any retention period were not read. For Flie this supports keeping the contractor's invoices for adaptation works retrievable for the client; it does not make the contractor the applicant.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e04b32e1-8d02-4850-b84f-c20135304f9a

- inputSha256: `1ad3f1e0312c72bfb174ef5704d9e370ea9bf41e28df89101276e337e816bea1`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-fd6bf2aa795b4c80d94a7264 (context), mvp-contractor-information-sheet/p-a736bdfcb1d95dad4cb74267 (cited), mvp-contractor-information-sheet/p-694bd42d193569c5c8132947 (context), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (context), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (cited), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-guidance-windows-doors/p-22df52f0f244a7c5126deda3 (context), mvp-guidance-windows-doors/p-37f9873a98d50f618aeeaf7b (cited), mvp-guidance-windows-doors/p-404256a5f613849e7f17f9b9 (cited), mvp-guidance-windows-doors/p-f1ecb80745ee662252f2a9ba (context), flemish-housing-code-government-decree-2021/p-8570c1348485bbb5715fb9ec (cited), flemish-housing-code-government-decree-2021/p-1459c0367d2506cff31218ce (cited), flemish-housing-code-government-decree-2021/p-9bce90d1d83e76fdcab6ad29 (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (context), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), mvp-guidance-windows-doors/p-8d1eb12444c6e7c3f99c8da1 (context), mvp-guidance-windows-doors/p-a6d1b021564b826a16fdf09a (cited), mvp-guidance-windows-doors/p-98baf4dcc9f89c66a8c4e933 (context), flemish-housing-code-government-decree-2021/p-bb91f6ed55f4cdc5f47e27bb (context), mvp-technical-ministerial-decree-2026/p-f93bc197723d722760ce2cd6 (context), mvp-technical-ministerial-decree-2026/p-fddcf9c3f713787d95b6f22f (cited), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e04b32e1-8d02-4850-b84f-c20135304f9a","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026): for windows and doors with high-efficiency glazing the applicant must show that the minimum ventilation requirements are met, otherwise only the glazing and not the joinery qualifies (the agency's windows page gives this fallback only for applications up to 30 June 2025; for applications from 1 July 2025 the page, art. 5.189, § 2 of the Besluit Vlaamse Codex Wonen and art. 6.4.1/1 of the Energiebesluit make the ventilation requirement a condition, and the page grants no premium in the category); for works without a planning permit where windows in dry rooms are replaced, the proof is an invoice showing new windows with ventilation grilles or else proof of a ventilation system or an EPC showing sufficient ventilation; grilles not built into the new windows (for example in a roller-shutter box or outer wall) and glazing in verandas do not qualify","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt."},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-a736bdfcb1d95dad4cb74267","quote":"plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters"},{"id":"e11","sourceId":"mvp-guidance-windows-doors","passageId":"p-37f9873a98d50f618aeeaf7b","quote":"Voor aanvragen Mijn VerbouwPremie tot en met 30 juni 2025:"},{"id":"e12","sourceId":"mvp-guidance-windows-doors","passageId":"p-37f9873a98d50f618aeeaf7b","quote":"Als u niet aan die ventilatievoorwaarden voldoet, kunt u enkel een premie krijgen voor de nieuwe geplaatste hoogrendementsbeglazing"},{"id":"e13","sourceId":"mvp-guidance-windows-doors","passageId":"p-404256a5f613849e7f17f9b9","quote":"Voor aanvragen Mijn VerbouwPremie vanaf 1 juli 2025:"},{"id":"e14","sourceId":"mvp-guidance-windows-doors","passageId":"p-404256a5f613849e7f17f9b9","quote":"Voldoet uw woning niet aan de ventilatie-eisen? Dan krijgt u geen premie in deze categorie van werken."},{"id":"e15","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1459c0367d2506cff31218ce","versionId":"1535853","versionStart":"2026-01-01","quote":"Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:"},{"id":"e17","sourceId":"mvp-guidance-windows-doors","passageId":"p-a6d1b021564b826a16fdf09a","quote":"van de hoogrendementsbeglazing of de U-waarde van de transparante kunststofplaten of lichtkoepels mag maximaal 1,0W/m²K bedragen."},{"id":"e18","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;"},{"id":"e19","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8570c1348485bbb5715fb9ec","versionId":"1535853","versionStart":"2026-01-01","quote":"a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing"},{"id":"e20","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-fddcf9c3f713787d95b6f22f","versionId":"1539780","versionStart":"2026-03-01","quote":"6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021"}],"actor":{"text":"The premium applicant, supported by the window contractor's invoice or quote.","evidenceIds":["e2","e5"]},"action":{"text":"For windows and doors with high-efficiency glazing or transparent plastic sheets, shows that the minimum ventilation requirements are met, for example by an invoice showing new windows with ventilation grilles.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"For works not requiring a planning permit where windows in dry rooms are replaced: an invoice (and quote) showing new windows with ventilation grilles, or otherwise proof of a ventilation system (invoice, measurement report, or EPB declaration number with photo of the EPB cover page) or an EPC showing sufficient ventilation; for the loan, a sign of intent such as grilles in the window quote.","evidenceIds":["e4","e5","e6","e7","e10"]},{"text":"The Besluit Vlaamse Codex Wonen van 2021 lists joinery with glazing (art. 5.189, § 2, first paragraph, 3°, a)) and glazing placed in existing joinery (3°, d)) as separate works; the ventilation paragraph names only 3°, a) and b), and art. 6, 6° of the ministerial decree of 25 February 2026 sets its glazing rules for both a) and d). None of these texts says what happens to the glazing part of a) when the ventilation requirement is not met.","evidenceIds":["e19","e18","e20","e15"]}],"exceptions":[{"text":"If the minimum ventilation requirements are not met, only the glazing qualifies, not the joinery (the sheet's wording, published 1 June 2026). The agency's windows page gives this fallback for applications up to 30 June 2025 and, for applications from 1 July 2025, grants no premium in the category. The legal texts make the ventilation requirement a condition of joinery replacement in the listed rooms (housing premium) and of glazing placed with new joinery (energy premium, applications from 1 July 2025 to 28 February 2026); they do not state the fallback and do not expressly exclude it.","evidenceIds":["e3","e11","e12","e13","e14","e15","e16"]},{"text":"Not eligible: ventilation grilles not built into the new windows; glazing and joinery in a veranda as described.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Maximum Ug of the high-efficiency glazing, or U of transparent plastic sheets or roof domes: 1.0 W/m²K (agency windows page).","evidenceIds":["e17"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The ventilation proof rules are set by the ministerial decrees (see the propositions on art. 5 of the decree of 28 June 2022 and art. 4 of the decree of 25 February 2026); the guidance summary was not checked line by line against them.","Contradiction, not settled (second reading by Fable, 10 December 2026): the sheet published on 1 June 2026 keeps the glazing-only fallback; the agency's windows page (mvp-guidance-windows-doors) limits it to applications up to 30 June 2025 and grants no premium in the category afterwards. Art. 5.189, § 2, fourth paragraph of the Besluit Vlaamse Codex Wonen van 2021 (version from 1 January 2026) and art. 6.4.1/1, § 1 of the Energiebesluit (glazing with new joinery, applications 1 July 2025 to 28 February 2026) make one of the ventilation requirements a condition, but art. 5.189, § 2, first paragraph, 3° also lists glazing in existing joinery (d)) without that condition, and no saved text says whether glazing placed with new joinery may be treated as glazing only when the requirement is not met. Two official guidance documents therefore differ on the scope of the premium and the legal texts do not decide the point by their wording. An earlier note in this file called the point settled by the legal texts; that was a reading, not something the texts state. It is not recorded in the open-question register; whether to record it is left to a human reviewer.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-efea4d7b-4465-4963-80d7-16e3825658c2

- inputSha256: `bb788506dbc3c3062f1c5e7a7a4352909ea331dd1bdccf85f4d9b4f27a712b3f`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-5aad5a169ef4ab805f377136 (context), brussels-planning-code-cobat-2004/p-2512de123ec4d9030f21e1d1 (cited), brussels-planning-code-cobat-2004/p-0f8b7c11cea818a63367f25d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-efea4d7b-4465-4963-80d7-16e3825658c2","kind":"financial","title":"Brussels CoBAT art. 240 §§ 1 and 4: the Region and the municipality concerned may contribute to the cost of conservation works on protected heritage, including works required by a heritage management plan, and the Region may, within budget limits, contribute to the conservation of small heritage, on conditions set by the Government","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Indien werken tot behoud in de zin van artikel 206, 2�, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Binnen de perken van de begrotingskredieten, kan het Gewest tussenkomen in de kosten voor het behoud van klein erfgoed, volgens voorwaarden vastgesteld door de Regering."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2512de123ec4d9030f21e1d1","quote":"Ingeval de eigenaar weigert de nodige werken bedoeld in � 1 te doen uitvoeren, kan het Gewest of de gemeente in zijn plaats treden."}],"actor":{"text":"The Brussels-Capital Region and the municipality concerned (granting); the owner of protected heritage or small heritage (beneficiary).","evidenceIds":["e1","e2"]},"action":{"text":"May contribute to the cost of conservation works on protected heritage, or of conserving small heritage, on conditions set by the Government.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The works are conservation works within art. 206, 2° on a protected property, or works required by a heritage management plan.","evidenceIds":["e1","e3"]},{"text":"Small heritage contributions only within the limits of budget appropriations.","evidenceIds":["e2"]},{"text":"If the owner refuses to have the necessary works carried out, the Region or the municipality may act in its place.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The quoted text only empowers the Region and municipality; the subsidy rates, eligible costs and application procedure are in Government decrees that were not read. No entitlement follows from the article alone.","If the owner refuses necessary works, the Region or municipality may act in its place and recover costs (§ 2).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### mvp-technical-ministerial-decree-2026 p-7e3376ce720750c15229d546 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-7d58df3e39354d818e41cebc (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652)

```text
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-8df5cffd76635044c13ceb83 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-cd8986e39e69cf8f96d9bad2 (context by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04)

```text
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, §1, vijfde en zesde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-7663b6b1b853ccb496f6e27b (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
20) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, b), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 5.189, §2, 2°, c), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
g) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
```

### mvp-technical-ministerial-decree-2026 p-f93bc197723d722760ce2cd6 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
h) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
i) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
j) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
k) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal vierkante meter isolatiemateriaal;
15) de dikte van het geplaatste isolatiemateriaal;
16) de Rd-waarde van het geplaatste isolatiemateriaal;
17) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
18) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
20) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 5.189, §2, 4°, a), van het Besluit Vlaamse Codex Wonen 2021 juncto artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
f) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
g) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
h) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
i) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
```

### mvp-technical-ministerial-decree-2026 p-fddcf9c3f713787d95b6f22f (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
j) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
10) de datum waarop de werken werden uitgevoerd;
11) de soort, het merk en het type van het isolatiemateriaal;
12) de kostprijs van het materiaal en de plaatsing;
13) het aantal vierkante meter isolatiemateriaal;
14) de dikte van het geplaatste isolatiemateriaal;
15) de Rd-waarde van het geplaatste isolatiemateriaal;
16) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
17) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 5.189, §2, 3°, a) en d), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
g) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
h) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
i) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
j) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
k) beglazing geplaatst in veranda's komt niet in aanmerking;
l) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
13) de kostprijs van het materiaal en de plaatsing;
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (context by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### mvp-technical-ministerial-decree-2026 p-5a70408ba277ba7fcefa3b02 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
De nadere regels en technische vereisten, vermeld in artikel 6.4.1/2, §2, juncto artikel 6.4.1/1, §1, achtste en negende lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### mvp-technical-ministerial-decree-2026 p-323910925b8c4d43a9782584 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### mvp-technical-ministerial-decree-2026 p-c513345c6251cedab046f276 (context by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1/1, artikel 6.4.1/1/4 en artikel 6.4.1/2, §2 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
```

### mvp-technical-ministerial-decree-2026 p-c74da19f7d08e35c0cc05983 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
De nadere regels en technische vereisten, vermeld in artikel 5.189, §2, zesde lid, van het Besluit Vlaamse Codex Wonen van 2021, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 5.189, §2, 1°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
i) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
j) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
k) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
l) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
m) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
n) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
o) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
p) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### mvp-technical-ministerial-decree-2026 p-45779266db614dbeccc59c88 (cited by lk-012b15f9-cddc-447a-9c40-0af7eb26eb04, lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-243bac97-6d47-4970-8f25-32ddf403b652, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 5.189, §2, 2°, a), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/1, §1, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
j) de spouw heeft een minimale breedte van 50 millimeter;
k) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
l) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
m) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
n) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
o) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
p) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
q) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
r) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
11) de datum waarop de werken werden uitgevoerd;
12) de soort, het merk en het type van het isolatiemateriaal;
13) de kostprijs van het materiaal en de plaatsing;
14) het aantal opgevulde vierkante meter;
15) de dikte van het gebruikte isolatiemateriaal;
16) de lambdawaarde van het gebruikte isolatiemateriaal;
17) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
18) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context by lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited by lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context by lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-0f5b23f0-24a4-4c08-944e-728af591c98f)

```text
...
```

### flemish-housing-code-government-decree-2021 p-70e6b034a182ec8b5277bc78 (context by lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999)

```text
§1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
```

### flemish-housing-code-government-decree-2021 p-bb91f6ed55f4cdc5f47e27bb (cited by lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
§2. De werkzaamheden worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1,§1, eerste lid, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
g) de afwerking van buitenmuren met gevelsteen, gevelbekleding of bepleistering in materialen die daar speciaal voor bestemd zijn, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b);
h) ...;
i) ...;
j) ...;
```

### flemish-housing-code-government-decree-2021 p-8570c1348485bbb5715fb9ec (cited by lk-0f5b23f0-24a4-4c08-944e-728af591c98f, lk-35558040-4906-4204-ab1b-54d38afa8eba, lk-6f77973c-2efe-4c90-be0d-a0bf3676c999, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
3° renovatie van buitenschrijnwerk:
a) de afbraak en plaatsing van buitenschrijnwerk met beglazing samen met de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
d) de afbraak en plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, eerste lid, §1, 6°, van het Energiebesluit van 19 november 2010 in het bestaande buitenschrijnwerk;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, §1, eerste lid, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt a);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) ...;
f) ....
5° voorbereiding in functie van isolatie:
a) de behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met de producten die de muur waterdicht maken;
b) de behandeling van muren tegen kelder- of huiszwam;
c) de behandeling van draagvloeren tegen zwammen en insecten;
d) de behandeling van ondergrondse muren tegen insijpelend vocht;
6° voorbereidingswerken in functie van elektriciteit en sanitair:
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming waaronder ook vloer- of wandverwarming;
```

### mvp-technical-ministerial-decree-2022 p-6a406d1bd14a95be82359259 (context by lk-35558040-4906-4204-ab1b-54d38afa8eba)

```text
...
```

### mvp-technical-ministerial-decree-2022 p-9c60ca8940341fc657c1f8f0 (cited by lk-35558040-4906-4204-ab1b-54d38afa8eba)

```text
De aanvrager toont aan dat voldaan is aan één van de eisen vermeld in artikel 5.189, §2, vierde lid van het Besluit Vlaamse Codex Wonen, door bij de aanvraag , vermeld in artikel 5.190, §1, eerste lid, van hetzelfde besluit, één van de volgende bewijsstukken te voegen:
1° een factuur met vermelding van de plaatsing van een ventilatiesysteem of de plaatsing van aparte roosters waarmee wordt aangetoond dat voldaan is aan de luchttoevoereisen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° een energieprestatiecertificaat residentiële gebouwen, dat dateert vanaf 2 januari 2024 en van na de uitgevoerde werken, dat aantoont dat voldaan is aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
```

### mvp-technical-ministerial-decree-2022 p-a6a3a09ca4e7b7fb470e58d3 (context by lk-35558040-4906-4204-ab1b-54d38afa8eba)

```text
Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 6°, a), van het Besluit Vlaamse Codex Wonen van 2021, voegt de aanvrager bij de aanvraag, vermeld in artikel 5.190, § 1 eerste lid van hetzelfde besluit, het attest van een erkend keuringsorgaan dat de conformiteit van de installatie met het Algemeen Reglement op de Electrische Installaties aantoont.
```

### flemish-housing-code-government-decree-2021 p-1459c0367d2506cff31218ce (cited by lk-35558040-4906-4204-ab1b-54d38afa8eba, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
c) sanitaire uitrusting: het vernieuwen van leidingen en afvoeren;
7° sanitaire toestellen:
a) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning;
b) het plaatsen en vervangen van een regenwaterinstallatie;
8° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
d) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
De werkzaamheden, vermeld in het eerste lid, 1° tot en met 6°, komen in aanmerking voor een verbouwlening als vermeld in artikel 5.162/1, eerste lid, 2°.
Als de werkzaamheden, vermeld in het eerste lid, 3°, a) en b), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en het buitenschrijnwerk wordt geplaatst in een woonkamer, slaapkamer, studeerkamer, speelkamer of analoge ruimte wordt voldaan aan tenminste één van de volgende eisen:
1° aan de luchttoevoereisen vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
2° aan de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat aan de eisen vermeld in het vierde lid is voldaan.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
```

### flemish-housing-code-government-decree-2021 p-9bce90d1d83e76fdcab6ad29 (context by lk-35558040-4906-4204-ab1b-54d38afa8eba, lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
§3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en met g), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als:
1° ze samen worden uitgevoerd met de dakisolatie, vermeld in paragraaf 2, eerste lid 1°, a) en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, worden uitgevoerd aan hetzelfde constructieonderdeel van de premiewoning zodat dit constructieonderdeel voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010;
2° ze samen worden uitgevoerd met de zoldervloerisolatie, vermeld in paragraaf 2, eerste lid, 1°, a), en voor zover de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b) tot en g), betrekking hebben op het constructieonderdeel dat de geïsoleerde zoldervloer die voldoet aan het niveau van isolatie zoals vermeld in artikel 6.4.1/1, §1, eerste lid, 1° van het Energiebesluit van 19 november 2010, omhult.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) en f), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking voor een tegemoetkoming volgens dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a) of d).
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), komen alleen in aanmerking voor een tegemoetkoming conform dit hoofdstuk als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a).
```

### brussels-renovation-premiums-decree-2022 p-d73d8c1abccf90ba661c9214 (context by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
- de werken met als doel de woning of het voor huisvesting bestemde gebouw aan te passen aan de normen bepaald in de gewestelijke stedenbouwkundige verordening;
- de werken met betrekking tot het betrekken van de woning of van het voor huisvesting bestemde gebouw en die de kwaliteitsverbetering ervan nastreven, met inbegrip van deze die beogen een oorspronkelijke toestand weg te werken die de kwaliteit van de woning of van het voor huisvesting bestemde gebouw aanzienlijk bezwaart;
- de energiebesparingswerken met betrekking tot een woning of een voor huisvesting bestemd gebouw;
```

### brussels-renovation-premiums-decree-2022 p-5490fce5345c71c9d4b035cc (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 2. Binnen de grenzen van de hiervoor beschikbare kredieten in de begroting van het Brussels Hoofdstedelijk Gewest, kent de Minister, in overeenstemming met de in dit besluit bepaalde voorwaarden, een premie ter verbetering van het woonmilieu en, desgevallend, een energiepremie toe.
HOOFDSTUK II. - Hoedanigheden van de aanvrager
```

### brussels-renovation-premiums-decree-2022 p-93687573c08f9517076718b1 (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 3. In het Brussels Hoofdstedelijk Gewest, mogen een aanvraag indienen tot een premie voor renovatiewerken of voor gevelverfraaiingswerken betreffende een woning, een voor huisvesting bestemd gebouw of de gevel van een woning of van een voor huisvesting bestemd gebouw:
1� Voor werken aan de private delen:
a) de eigenaar bewoner of de erfpachter bewoner;
b) de toevallige of vrijwillige mede-eigenaars bewoners;
c) de eigenaar niet-bewoner of de beheerder niet-bewoner die een huurcontract of een beheermandaat heeft gesloten met een sociaal verhuurkantoor (SVK), voor een minimumtermijn van negen jaar na de werken;
d) het sociaal verhuurkantoor, dat ofwel eigenaar ofwel geregistreerd erfpachter is, of dat, overeenkomstig de reglementering, van toepassing in het Brussels Hoofdstedelijk Gewest, tot organisatie van de sociale verhuurkantoren, een geregistreerde huurovereenkomst of een mandaat van beheer heeft gesloten voor een minimumduur van negen jaar na het uitvoeren van werken.
2� Voor werken met betrekking tot gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, die, via hun vereniging van mede-eigenaars, desgevallend door de syndicus worden vertegenwoordigd.
```

### brussels-renovation-premiums-decree-2022 p-35ce44ffc205433413c358df (cited by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 4. Mogen geen aanvraag indienen tot een premie of geen premie genieten:
1� de huisvestingsmaatschappijen zoals bepaald in artikel 1, 17� ;
2� de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest;
3� de gemeentelijke en gewestelijke grondregie�n;
4� de gemeenten;
5� de openbare centra voor maatschappelijk welzijn;
6� de collectieve verblijven (zoals internaten en studentenkamers die eigendom zijn van een universiteit), behalve welke door een SVK voor studenten worden omkaderd, de bejaardentehuizen, rusthuizen, rust- en verzorgingstehuizen, evenals de homes en de gebouwen met een gelijkaardige functie;
7� de federale, gewestelijke, communautaire, Europese, internationale of supranationale overheidsdiensten.
HOOFDSTUK III. - Subsidieerbare werken
```

### brussels-renovation-premiums-decree-2022 p-aab62368f6258944dae64663 (context by lk-52699fd6-9fa2-4721-ba48-77cb25549ed6)

```text
Art. 5. Kunnen worden gesubsidieerd:
- de werken zoals bedoeld in artikel 1, 19� en 20�, uitgevoerd aan een woning, een voor huisvesting bestemd gebouw of een gevel van een woning of van een voor huisvesting bestemd gebouw dat werd gebouwd minstens 10 jaar voor het jaar van indiening van de premieaanvraag, en
- de werken waarvoor de noodzakelijke toelatingen, waaronder de stedenbouwkundige vergunningen, werden verkregen voorafgaand aan hun uitvoering en aan de indiening van de premieaanvraag.
```

### brussels-renovation-premiums-annex-1-2023 p-a5ff236877c8af4ef25ac4e4 (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 26. Le Ministre de l’Environnement est chargé de l’exécution du Art. 26. De minister van Leefmilieu is belast met de uitvoering van
présent arrêté. dit besluit.
Bruxelles, le 1er décembre 2022. Brussel, 1 december 2022.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président De Minister-President
du Gouvernement de la Région de Bruxelles-Capitale, van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT R. VERVOORT
Le Ministre de la Transition climatique, de l’Environnement, de De Minister bevoegd voor Klimaattransitie, Leefmilieu, Energie en
l’Energie et de la Démocratie participative, Participatieve Democratie,
A. MARON A. MARON
*
REGION DE BRUXELLES-CAPITALE BRUSSELS HOOFDSTEDELIJK GEWEST
[C − 2023/30167] [C − 2023/30167]
19 DECEMBRE 2022. — Arrêté ministériel modifiant l’arrêté minis- 19 DECEMBER 2022. — Ministerieel besluit tot wijziging van het
tériel portant exécution de l’arrêté du Gouvernement de la Région ministerieel besluit houdende de uitvoering van het besluit van de
de Bruxelles-Capitale du 31 mars 2022 relatif à l’octroi de primes à Brusselse Hoofdstedelijke Regering van 31 maart 2022 betreffende
l’amélioration de l’habitat de toekenning van premies voor de verbetering van het woonmi-
lieu
Le Ministre-Président du Gouvernement de la Région de De Minister-President van de Brusselse Hoofdstedelijke Rege-
Bruxelles-Capitale chargé de la Rénovation urbaine, ring, bevoegd voor Stadsvernieuwing,
```

### brussels-renovation-premiums-annex-1-2023 p-631839d06efe212727cee28f (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Considérant qu’il y a lieu de réactualiser l’annexe I au regard de la Overwegende dat bijlage I aan een update moet worden onderwor-
crise énergétique actuelle et à partir du 1er janvier 2023, de soutenir pen in het licht van de heersende energiecrisis om vanaf
davantage les travaux tendant à isoler les logements ou à l’installation 1 januari 2023 meer steun te verlenen aan werken voor woningisolatie
de pompes à chaleur en lieu et place des interventions liées aux en voor de installatie van warmtepompen ter vervanging van tegemoet-
installations fonctionnant aux énergies fossiles ; komingen voor installaties die werken op fossiele energie;
Vu les articles 162, § 1er, 163, 169, 184, et 186 de l’ordonnance du Gelet op de artikelen 162, § 1, 163, 169, 184 en 186 van de ordonnantie
17 juillet 2003 portant le Code bruxellois du logement ; van 17 juli 2003 houdende de Brusselse Huisvestingscode;
Vu l’arrêté du Gouvernement de la Région de Bruxelles-Capitale du Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van
31 mars 2022 relatif à l’octroi de primes à l’amélioration de l’habitat, 31 maart 2022 betreffende de toekenning van premies voor de
notamment son article 6 ; verbetering van het woonmilieu, inzonderheid op artikel 6;
Vu l’arrêté ministériel portant exécution de l’arrêté du Gouverne- Gelet op het ministerieel besluit houdende uitvoering van het besluit
ment de la Région de Bruxelles-Capitale du 31 mars 2022 relatif à van de Brusselse Hoofdstedelijke Regering van 31 maart 2022 betref-
l’octroi de primes à l’amélioration de l’habitat ; fende de toekenning van premies voor de verbetering van het
woonmilieu;
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8557
Vu l’avis de l’Inspecteur des Finances du 30 novembre 2022 ; Gelet op het advies van de Inspecteur van Financiën van 30 novem-
ber 2022;
Vu l’accord du Ministre du Budget du 19 décembre 2022, Gelet op het akkoord van de Minister van Begroting van 19 decem-
ber 2022,
Arrête : Besluit :
```

### brussels-renovation-premiums-annex-1-2023 p-0384f160c3163b62e5988786 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Article 1er. Dans l’arrêté ministériel portant exécution de l’arrêté du Artikel 1. In het ministerieel besluit houdende uitvoering van het
Gouvernement de la Région de Bruxelles-Capitale du 31 mars 2022 rela- besluit van de Brusselse Hoofdstedelijke Regering van
tif à l’octroi de primes à l’amélioration de l’habitat, l’annexe I est 31 maart 2022 betreffende de toekenning van premies voor de
remplacée par l’annexe I jointe au présent arrêté. verbetering van het woonmilieu wordt bijlage I vervangen door de
bijlage I in bijlage bij dit besluit.
```

### brussels-renovation-premiums-annex-1-2023 p-1127551080d00b8cf8c0a8c3 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 2. 1° Le présent arrêté entre en vigueur le 1er janvier 2023. Art. 2. 1° Dit besluit treedt in werking op 1 januari 2023.
2° Le présent arrêté s’applique aux demandes introduites à dater de 2° Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn
son entrée en vigueur et aux factures contenant le décompte final des inwerkingtreding en op de facturen die voorzien in de eindafrekening
travaux éligibles réalisés par l’entrepreneur datées de 2023 ou plus. voor de in aanmerking komende werken uitgevoerd door de aannemer
in 2023 of later.
```

### brussels-renovation-premiums-annex-1-2023 p-71ba1921667d3838641408db (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
Art. 3. Le ministre ayant la rénovation urbaine dans ses attributions Art. 3. De Minister bevoegd voor Stadsvernieuwing, wordt belast
est chargé de l’exécution du présent arrêté. met de uitvoering van dit besluit.
Bruxelles, le 19 décembre 2022. Brussel, 19 december 2022.
R. VERVOORT R. VERVOORT
8558 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
ANNEXE I : Liste des travaux subsidiables et intervention régionale
5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8559
5 212 8560
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
```

### brussels-renovation-premiums-annex-1-2023 p-5b10c5e73b3e44fbdb7d4f7c (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
f

$
b
C
&
A

5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8567
5 212 8568
z 
E k$ i
C #E
```

### brussels-renovation-premiums-annex-1-2023 p-8df80e29370d913567e38001 (cited by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
5 212
z 
E k$ i
C #E
D 8x67275 989261193w747w8 {|}~ 012345678989 012345678989 012345678989
688 9 688 9 688 9
Bruxelles, le 19 décembre 2022.
R. VERVOORT
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
8569
8570 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
BIJLAGE I: Lijst van de subsidieerbare werken en van de gewestelijke tegemoetkoming
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8571
8572 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8573
8574
Zq5W56
```

### brussels-renovation-premiums-annex-1-2023 p-cf978dc7f890f115355f7493 (context by lk-bc2b4cc7-12aa-4476-9e99-acc81be034bf)

```text


!"#
2&+!!

-"*,-*!'
+
"

-
+2"
+!'
"
7&3"
,!
,
"


!"+6/
```

### adaptation-premium-ministerial-decree-2019 p-547b43d41f10503436800627 (context by lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d)

```text
Het agentschap zal op basis van de gegevens van bewoning vermeld in het Rijksregister nagaan of de bewoner , vermeld in artikel 5.196, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, de premiewoning bewoont als hoofdverblijfplaats.
```

### adaptation-premium-ministerial-decree-2019 p-70df999158c29880dba449b4 (cited by lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d)

```text
De aanvrager is verplicht op eenvoudig verzoek van het agentschap de originelen van de facturen, vermeld in artikel 5.203, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, aan het agentschap voor te leggen.
```

### adaptation-premium-ministerial-decree-2019 p-fa01aa29f3df68c358ce4c47 (context by lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d)

```text
De volgende twee categorieën van werkzaamheden worden in aanmerking genomen:
1° technische en sanitaire uitrusting:
a) het maken van een badkamer (met minstens een douche en een wastafel) die aangepast is aan de noden van de 65-plusser. Een tweede badkamer kan alleen gesubsidieerd worden als ze zich bevindt op een andere woonverdieping dan de eerste badkamer;
b) het plaatsen van een toilet en zo nodig een tweede toilet op een andere woonverdieping dan het eerste toilet;
c) het installeren van een traplift of rolstoelplateaulift;
d) het aanbrengen van mechanische hulpmiddelen om zich te verplaatsen in de woning voor zover het elementen zijn die vast verankerd zijn aan het gebouw;
e) het aanbrengen van handgrepen en steunmiddelen in de sanitaire lokalen;
f) het automatiseren van de bestaande toegangsdeur, garagepoort of rolluiken;
2° verbouwingswerkzaamheden met het oog op het creëren van voldoende ruimte en veilig beloopbare vloeren en trappen in de woning:
a) het toegankelijk maken van de woning door het aanbrengen van hellende vlakken, het verbreden van de toegangsdeur (al dan niet met automatische bediening) en het wegwerken van hinderlijke toegangsdrempels;
b) het creëren van voldoende ruimte in de woning door het aanpassen van de gangbreedte en de deuropeningen of het vergroten of functioneel herschikken van woonvertrekken of sanitaire lokalen;
c) het overbruggen van niveauverschillen in de woning door het verhogen of verlagen van vloeren zodat er geen niveauverschillen meer zijn op de woonverdieping;
d) het overbruggen van de verdiepingshoogte door het plaatsen van veilig beloopbare trappen;
e) verbouwings- en inrichtingswerkzaamheden om in de woning een entiteit in te richten waarin de 65-plusser zelfstandig en afzonderlijk kan wonen.
```

### mvp-contractor-information-sheet p-fd6bf2aa795b4c80d94a7264 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
- vloer- en wanddrainage, incl. plaatsing van pompinstallaties of pompputten.
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- isolatiemateriaal: merk en type, lambdawaarde, Rd-waarde, geïsoleerde oppervlakte
5
Komt niet in aanmerking voor MVP, komt wel in aanmerking voor MVL.
instructies voor aannemers SNELSTARTKAART 6/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Ramen en deuren
KOMT IN AANMERKING
enkel ramen en deuren van (in)direct verwarmde ruimtes
vermeld op offertes en facturen afzonderlijk de prijzen voor rolluiken, vliegenramen, zonwering, sierluiken,
garagepoorten, ventilatieroosters die niet in de nieuwe ramen verwerkt zijn
beglazing:
- plaatsing van hoogrendementsglas, transparante kunststofplaten (polycarbonaat) en lichtkoepels met een
U(g) waarde van maximum 1 W/m²K
- beglazing van voorzetramen die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
buitenschrijnwerk
```

### mvp-contractor-information-sheet p-a736bdfcb1d95dad4cb74267 (cited by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
plaatsing van ramen en deuren met hoogrendementsglas/transparante kunststofplaten, eventueel met
ventilatieroosters in de ramen
de aanvrager moet aantonen dat aan de minimale ventilatie-eisen is voldaan. Als er niet aan minimale
ventilatie-eisen is voldaan, kan de aanvrager enkel een premie voor de beglazing krijgen, en niet voor het
schrijnwerk. Zie voor meer informatie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-
verbouwpremie/mijn-verbouwpremie-voor-ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
- https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
- plaatsing van volle buitendeuren
- plaatsing van borstweringen of balustrades bij lage ramen mits plaatsing hoogrendementsglas
- voorzetramen met beglazing die voldoet aan de maximale U(g)-waarde
- ventilatieroosters indien ze verwerkt zijn in de nieuwe ramen
- afbraak en afvoer van oude ramen, vensters en buitendeuren en van oude borstweringen en balustrades bij
lage ramen
- plaatsing van nieuwe venstertabletten en dorpels bij nieuw schrijnwerk (met hoogrendemenstglas of volle
buitendeur)
- bijwerken van pleisterwerk en terugplaatsen van rolluiken
KOMT NIET IN AANMERKING
- ventilatieroosters die niet in de nieuwe ramen verwerkt zijn (bv. in rolluikkast of buitenmuur geplaatst)
- plaatsing beglazing en buitenschrijnwerk in veranda (dakbedekking voor minstens de helft transparant en de
toegevoegde wanden voor minstens de helft uit glas + kan volledig afgesloten worden van de rest van de
```

### mvp-contractor-information-sheet p-694bd42d193569c5c8132947 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
woning)
- deuren of schuiframen die de hoofdwoning scheiden van een bijbouw behalve als die bijbouw een veranda
is
- schilderwerken buitenschrijnwerk
- plaatsing (garage)poorten, vliegenramen en -deuren, rolluiken, zonwering, sierluiken,…
- toegangsdeuren van een appartement die zich niet bevinden aan de buitenkant van het gebouw (=
binnendeuren).
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- glas: merk, type en oppervlakte, Ug-waarde
- volle buitendeur: type en oppervlakte, U-waarde
Voorbereidingswerken isolatie
KOMT IN AANMERKING
Vochtbestrijding:
- behandeling van muren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te
injecteren met producten die de muur waterdicht maken
- behandeling van ondergrondse muren tegen insijpelend vocht
- behandeling van muren tegen kelder- of huiszwam (zoals verwijderen van het aangetaste hout, reinigen van
de aangetaste delen, chemisch behandelen van de oppervlakken, vervangen van het verwijderde hout)
- afkappen van pleisterwerk i.f.v. injectiewerken
- natte of droge bepleistering (gips - bv. gyproc, kalk of leem) i.f.v de werken voor vochtbestrijding
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (cited by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### mvp-contractor-information-sheet p-dac76564cedcc262e0f06524 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem.
Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de
verantwoordelijkheid van de aanvrager.
Voor meer informatie over de ventilatie-eisen bij plaatsing ramen en deuren:
▪ https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-
ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
▪ https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
Elektriciteit en sanitair
• indien van toepassing: bewijs dat de elektrische installatie AREI-conform is via een geldig keuringsattest3
o dat van toepassing is op de woning waarvoor de aanvraag MVP gebeurt,
o dat dateert van na de elektriciteitswerken en van voor de aanvraagdatum MVP,
o dat aangeeft dat de elektrische installatie conform het AREI is
o uitgeschreven is door een erkend keuringsorgaan
Warmtepompboiler
• aannemersattest i.v.m. de warmtepompboiler3:
https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf
• Europees productlabel van het toestel (indien reeds gekend ook voor aanvraag MVL)
Warmtepomp
• aannemersattest i.v.m. de warmtepomp3:
o in een woongebouw: https://assets.vlaanderen.be/image/upload/v1772529604/repositories-
```

### mvp-guidance-windows-doors p-22df52f0f244a7c5126deda3 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
vloerisolatie;
warmtepomp;
zonneboiler
komt in aanmerking voor de BENO-pass als er voor de woning of het appartement reeds een BENO-pass werd geactiveerd. Indien voor de woning of het appartement voor 1 juli 2022 geen premie werd aangevraagd en goedgekeurd bij Fluvius voor een eerste investering waarvan de laatste factuur dateert van 2021, kan de BENO-pass niet meer geactiveerd worden.
Wat als ik niet aan de ventilatievoorwaarde voldoe?
```

### mvp-guidance-windows-doors p-37f9873a98d50f618aeeaf7b (cited by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
Voor aanvragen Mijn VerbouwPremie tot en met 30 juni 2025:
Eigenaar-bewoners uit de laagste of middelste inkomenscategorie en verhuurders aan een woonmaatschappij kunnen Mijn VerbouwPremie aanvragen voor het afbreken en het plaatsen van ramen en buitendeuren met hoogrendementsbeglazing (glas + schrijnwerk) als aan een aantal ventilatievoorwaarden zijn voldaan op het moment van de premieaanvraag. Als u niet aan die ventilatievoorwaarden voldoet, kunt u enkel een premie krijgen voor de nieuwe geplaatste hoogrendementsbeglazing, zoals deze geldt voor eigenaar-bewoners uit de hoogste inkomenscategorie. In plaats van een 35% of 25% van het factuurbedrag (met een maximum van 5.500 euro) krijgt u dan enkel de premie voor de hoogrendementsbeglazing van 16 euro per m² glas.
```

### mvp-guidance-windows-doors p-404256a5f613849e7f17f9b9 (cited by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
Voor aanvragen Mijn VerbouwPremie vanaf 1 juli 2025:
Bij het plaatsen van nieuw buitenschrijnwerk met hoogrendementsbeglazing in een eengezinswoning of een appartement moet de premiewoning voldoen aan de ventilatievoorwaarde op het moment van de premieaanvraag. Dit geldt voor aanvragen van alle inkomenscategorieën/doelgroepen. Voldoet uw woning niet aan de ventilatie-eisen? Dan krijgt u geen premie in deze categorie van werken.
Voor aanvragen vanaf 1 juli 2025 geldt de ventilatievoorwaarde niet bij:
enkel het plaatsen van hoogrendementsbeglazing in bestaand schrijnwerk in een eengezinswoning of appartement;
plaatsen van hoogrendementsbeglazing met nieuw schrijnwerk in de gemeenschappelijke delen van een appartementsgebouw
plaatsen van hoogrendementsbeglazing met nieuw schrijnwerk in een niet-woongebouw.
Moet ik renovatiewerken melden aan het kadaster?
Sommige renovatiewerken moet u spontaan en verplicht melden aan het kadaster (aangifteformulier 43B). Informeer u grondig over welke renovatiewerken u moet melden en wanneer u dit moet doen. Mijn VerbouwPremie stuurt geen gegevens door naar het kadaster.
```

### mvp-guidance-windows-doors p-f1ecb80745ee662252f2a9ba (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
Spontane aangifte is verplicht
Als u een bestaande woning grondig verbouwt, dan wordt het kadastraal inkomen van de woning (her)berekend. U moet zelf het Kadaster op de hoogte brengen binnen de 30 dagen na de voltooiing van de verbouwingswerken (vergroting, transformatie, samenvoeging met of splitsing van een ander onroerend goed).
```

### mvp-guidance-windows-doors p-8d1eb12444c6e7c3f99c8da1 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw (open definitie) moet aangesloten zijn op het elektriciteitsdistributienet voor 1 januari 2006.
Elk gebouw (open definitie) (zowel woon- als niet-woongebouw) dat aan deze ouderdomsvoorwaarde voldoet, komt in aanmerking voor een premie voor het plaatsen van hoogrendementsbeglazing.
Voor de andere werken (zoals afbreken en plaatsen van schrijnwerk en volle buitendeuren, lichtkoepels en dakvlakramen, ballustrades en borstweringen) komen enkel woningen (open definitie) , appartementen (open definitie) en gemeenschappelijke delen van appartementsgebouwen van eigenaar-bewoners (open definitie) uit de laagste inkomenscategorieën (categorie 3 en 4) of verhuurders aan een woonmaatschappij (open definitie) in aanmerking.
Vanaf 1 maart 2026 komt een niet-woongebouw niet meer in aanmerking.
```

### mvp-guidance-windows-doors p-a6d1b021564b826a16fdf09a (cited by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
Voorwaarden
Ventilatievoorwaarde
Voor de werken in de categorie ramen en deuren in een eengezinswoning of een appartement moet de premiewoning voldoen aan de ventilatievoorwaarde op het moment van de premieaanvraag. Voldoet uw woning niet aan de ventilatie-eisen? Dan is een premie niet mogelijk in deze categorie van werken. Enkel bij plaatsing van hoogrendementsbeglazing in bestaand schrijnwerk geldt de ventilatievoorwaarde niet voor de eengezinswoning of het appartement.
Lees hier alles over de ventilatievoorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd. U heeft hiervan een eindfactuur op het moment van de aanvraag.
Enkel werken uitgevoerd door een aannemer komen in aanmerking. Dat mag ook een buitenlandse aannemer zijn mits aanrekening van de Belgische btw.
U kunt slechts om de 5 jaar (na aanvraagdatum (open definitie) van een eerdere goedgekeurde Mijn VerbouwPremie voor deze categorie) een premie krijgen voor eenzelfde woning voor de categorie ramen en deuren. Vroeg u de voormalige renovatiepremie voor de categorie ramen en deuren aan tussen 7 mei en 30 juni 2022 (de dag na de bekendmaking van het besluit in het Belgisch staatsblad)? Dan begint de periode van 5 jaar reeds te lopen. Deze voorwaarde is woning- en persoonsgebonden (dus dezelfde eigenaar(s) en voor dezelfde woning):
Bij verandering van eigenaar kan de nieuwe eigenaar wel opnieuw een aanvraag doen, ook al zijn de 5 jaren nog niet verstreken.
U kunt wel voor een andere woning of gebouw een aanvraag doen binnen de 5 jaar.
Plaatst u enkel nieuwe hoogrendementsbeglazing in bestaande schrijnwerk? Dan kunt u enkel een forfaitaire premie krijgen voor de nieuwe geplaatste hoogrendementsbeglazing (zie Premiebedrag).
Technische voorwaarden
De Ug-waarde (open definitie) van de hoogrendementsbeglazing of de U-waarde van de transparante kunststofplaten of lichtkoepels mag maximaal 1,0W/m²K bedragen.
De Ug-waarde van het geplaatste glas moet berekend zijn volgens NBN EN 673 in overeenstemming met de CE-markering.
De U-waarde van de transparante kunststofplaat (polycarbonaat of acrylaat) moet bepaald zijn volgens NBN EN 16153 in overeenstemming met de CE-markering.
De U-waarde van de lichtkoepel, moet bepaald zijn volgens NBN EN 1873, overeenstemming met de CE-markering.
De hoogrendementsbeglazing moet geplaatst zijn in ruimtes die na het plaatsen van de beglazing direct (open definitie) of indirect (open definitie) verwarmd worden.
De U-waarde van nieuw geplaatste volle buitendeuren (open definitie) mag maximaal 2,0 W/m²K bedragen.
De Ug-waarde geeft de isolatiewaarde van het glas zelf aan, terwijl de U-waarde de isolatiewaarde van het hele raam weergeeft (glas + kozijn).
Voorwaarden voor facturen
```

### mvp-guidance-windows-doors p-98baf4dcc9f89c66a8c4e933 (context by lk-e04b32e1-8d02-4850-b84f-c20135304f9a)

```text
U kunt de aanvraag pas indienen vanaf de datum van de eindfactuur. De eindfactuur voegt u altijd aan uw aanvraag toe. Heeft u voorschotten betaald, dan voegt u deze tussentijdse facturen ook toe.
De facturen die u bij de aanvraag moet bijvoegen, mogen op de aanvraagdatum (open definitie) van de premie maximaal 2 jaar oud zijn (24 maanden). Dit geldt zowel voor tussentijdse facturen als voor de eindfactuur. Is de eindefactuur ouder dan 2 jaar, dan komt u niet meer in aanmerking voor een premie. Is enkel een tussentijdse factuur ouder dan 2 jaar, maar niet de eindfactuur, dan telt deze tussentijdse factuur niet mee voor de premieberekening.
Het totale factuurbedrag (van de uitgevoerde werken per categorie) moet minimaal 1000 euro (exclusief btw) zijn om in aanmerking te komen voor de premie.
Facturen zijn in het Nederlands, maar mogen ook in het Frans zijn.
Facturen mogen van een buitenlandse aannemer zijn als de Belgische btw op de factuur toegepast wordt.
```

### brussels-planning-code-cobat-2004 p-5aad5a169ef4ab805f377136 (context by lk-efea4d7b-4465-4963-80d7-16e3825658c2)

```text
Art. 239/2. [1 Eenieder kan kennis nemen van het register van het onroerend erfgoed via de website die daartoe door de administratie wordt gecre�erd en bijgehouden.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 194, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V. - Beheer, werken en toelagen.
```

### brussels-planning-code-cobat-2004 p-2512de123ec4d9030f21e1d1 (cited by lk-efea4d7b-4465-4963-80d7-16e3825658c2)

```text
Art. 240.� 1. Indien werken tot behoud in de zin van artikel 206, 2�, moeten worden uitgevoerd aan een beschermd goed dat tot het onroerende erfgoed behoort, kan het Gewest en de gemeente die erbij betrokken zijn bijdragen in de kosten van deze werken, volgens de voorwaarden die door de Regering worden vastgesteld.
[1 Hetzelfde geldt als de [2 in de zin van hoofdstuk VIbis]2 door een plan voor erfgoedbeheer bedoelde werken aan een beschermd goed noodzakelijk zijn.]1
� 2. Ingeval de eigenaar weigert de nodige werken bedoeld in � 1 te doen uitvoeren, kan het Gewest of de gemeente in zijn plaats treden. De gemeente krijgt de toelagen die door het Gewest worden toegekend.
Bij gebrek aan overeenstemming met de eigenaar, kunnen het Gewest, de provincie of de gemeente de gedane kosten terugvorderen.
De terugbetaling van deze kosten wordt door het Bestuur gevraagd bij een ter post aangetekende brief.
[4 Wanneer de eigenaar in gebreke van betaling blijft, kan de invordering van de kosten door de door de regering aangewezen ambtenaar worden verder gezet. Deze ambtenaar kan dan een dwangbevel uitvaardigen. Het uitgevaardigde dwangbevel wordt door voornoemde ambtenaar geviseerd en uitvoerbaar verklaard.]4
� 3. [5 Wanneer het op de bewaarlijst ingeschreven of beschermde goed eigendom is van een natuurlijke persoon of privaatrechtelijke rechtspersoon, kan die, in plaats van de werkzaamheden uit te voeren die nodig zijn voor het behoud van de integriteit van het goed, eisen dat het Gewest zijn goed onteigent. Het onderhavige lid is slechts van toepassing indien de natuurlijke persoon of privaatrechtelijke rechtspersoon vaststelt dat de werken niet het gevolg zijn van het niet-naleven van de verplichtingen die door artikel 214 worden opgelegd.
Tenzij anders is overeengekomen tussen de betrokken partijen, geldt de onteigening voor het gehele goed, ook al is het slechts voor een deel op de bewaarlijst ingeschreven of beschermd, voor zover het op de bewaarlijst ingeschreven of beschermde deel een wezenlijk bestanddeel van het onroerende erfgoed uitmaakt, en voor het terrein dat er noodzakelijk bij behoort.]5
[1 � 4. Binnen de perken van de begrotingskredieten, kan het Gewest tussenkomen in de kosten voor het behoud van klein erfgoed, volgens voorwaarden vastgesteld door de Regering.]1
[3 � 5. Binnen de perken van de begrotingskredieten, kan het Gewest zelf iedere sensibiliseringsmaatregel organiseren in de zin van artikel 206, 12� of optreden ter ondersteuning van initiatieven die uitgaan van derden. De Regering kan bovendien subsidies toekennen voor enige andere sensibiliseringsmaatregel in de voormelde zin, georganiseerd door een natuurlijke of rechtspersoon. De Regering is gemachtigd zowel de inhoudelijke als de procedurele regels vast te leggen voor de toekenning van deze subsidies.]3
[5 � 6. Een schadevergoeding ten laste van het Gewest is aangewezen indien louter vanwege het goedkeuren van een definitief beschermingsbesluit van het goed als landschap in de zin van artikel 206, 1�, c), het gebruik wordt verhinderd van een niet-vervallen bouw- of verkavelingsvergunning die voorafgaandelijk werd afgeleverd aan de eigenaar van een voor de bouw bestemd goed. Onder definitief beschermingsbesluit moet worden verstaan, een beschermingsbesluit dat niet meer vatbaar is voor enig beroep of waarvan de beroepsmogelijkheid of -mogelijkheden door een definitieve beslissing zijn verworpen.
De waardevermindering die voor schadeloosstelling in aanmerking komt, dient te worden geraamd als het verschil tussen enerzijds de waarde van dat goed op het ogenblik van de verwerving, geactualiseerd tot op de dag van het ontstaan van het recht op schadevergoeding en verhoogd met de v��r het definitief van kracht worden van het beschermingsbesluit gedragen lasten en kosten, en anderzijds de waarde van dat goed op het ogenblik van het ontstaan van het recht op schadevergoeding.
Het recht op schadevergoeding ontstaat op de dag waarop het beschermingsbesluit van het goed als landschap definitief wordt. De Regering bepaalt de nadere regels voor de uitvoering van dit artikel, onder meer wat de vaststelling van de waarden van het goed en de actualisering ervan betreft. De waardevermindering van het goed volgend uit het bouw- of verkavelingsverbod, moet evenwel zonder vergoeding gedoogd worden ten belope van twintig ten honderd van die waarde.
Aan de verplichting tot schadevergoeding kan worden voldaan door een met redenen omkleed besluit van de Regering waarin de opheffing van de bescherming van het goed overeenkomstig artikel 239 beslist wordt.
De aanvragen tot betaling van vergoedingen, ongeacht het bedrag ervan, behoren tot de bevoegdheid van de rechtbanken van eerste aanleg. Alle op dat stuk gewezen vonnissen, behalve de voorbereidende, zijn vatbaar voor beroep.
De aanvragen vervallen ��n jaar na de dag waarop het recht op schadevergoeding ontstaat overeenkomstig het derde lid.
Elke schadeloosstelling die werd betaald in uitvoering van onderhavige bepaling zal moeten worden terugbetaald, verhoogd met de tegen het wettelijke tarief berekende interest, indien de bescherming van het goed zou worden opgeheven.]5
[5 � 7. Onverminderd de regels betreffende de bescherming van de persoonlijke levenssfeer, kunnen de goederen waarvoor werd beslist tot een financi�le tussenkomst overeenkomstig � 1 of � 4 het voorwerp uitmaken van publicaties in het kader van de sensibilisering die is bedoeld in artikel 206, 12�.]5
----------
(1)<ORD 2009-05-14/09, art. 110, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-0f8b7c11cea818a63367f25d (context by lk-efea4d7b-4465-4963-80d7-16e3825658c2)

```text
(2)<ORD 2013-03-15/02, art. 10, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2013-03-15/02, art. 11, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2012-12-21/59, art. 60, 012; Inwerkingtreding : 01-01-2013>
(5)<ORD 2017-11-30/19, art. 195, 025; Inwerkingtreding : 01-09-2019>
```

