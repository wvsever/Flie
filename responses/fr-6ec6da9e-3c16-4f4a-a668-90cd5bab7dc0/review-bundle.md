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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 }
]
```

## lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac

- inputSha256: `fa13c405184f22d06004a3e6485349ea910751de9b4d6e361d13a555ab09c22c`
- dependencyDigests: `{"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e": "0d0f2418ab03bdf12975c6f29151c29f4ab45d8f692c39d4f99a1004cc56a698"}`
- passages: flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (cited), flemish-integral-water-policy-decree-2018-codified/p-1d07296aa7072abb39b834fb (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-038ce67f10dff6c94c3455a6 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-17b20f96be145fbbbf2d5eaf (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-822db08c92b0ec348d5a46bc (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-485165e911da62258f8a7326 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac","kind":"reference","title":"Scope and context of VLAREM II art. 6.2.2.1.2 § 5 (version from 8 April 2025) on discharging dewatering water, whose cascade condition and discharge limits are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e: the limits bind dewatering water whose discharge is not classified; discharges that started before 8 April 2025 stay under the earlier wording of § 5 (art. 67 of the Flemish government decree of 21 June 2024); section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted; rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53, which outside protection zone type III exempts, among others, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres for at most fourteen days, the flows of all extractions of one environmental-technical unit counted together; rubric 3.8 classifies the discharge of dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5 but does not classify in that rubric four cases (no annex 2C hazardous substances above the assessment values; none above ten times those values at most 1,000 m³ a day for at most six months; water other than potentially polluted water at most 1,000 m³ a day for at most six months or for public line infrastructure for the duration of the works), which are therefore reached by the limits unless another subrubric classifies them or the discharge started before 8 April 2025, while a discharge classified under rubric 3.8 is not; the express consent of the sewage plant operator for discharging more than 10 m³ an hour into the public sewer is set by § 5, while the integral water policy decree ties the sanitation contract for water from a bronbemaling to a written permission of the Vennootschap under a VLAREM II provision that the current text no longer has","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e14","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e15","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-e00d013f49a9c02a4fff279b","versionStart":"2023-01-23","quote":"3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5."},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"De volgende inrichtingen zijn niet ingedeeld in deze rubriek:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit;"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden;"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden;"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-038ce67f10dff6c94c3455a6","versionId":"1553162","versionStart":"2026-11-03","quote":"d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken."},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e23","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-822db08c92b0ec348d5a46bc","versionStart":"2024-10-06","quote":"ART 67. (vanaf 2024-10-06)"},{"id":"e24","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0b1044a25c32b00e726f689d","versionStart":"2024-10-06","quote":"Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit."},{"id":"e25","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0927fee846853838b956c29c","versionStart":"2025-09-26","quote":"wordt paragraaf 5 vervangen door wat volgt:"},{"id":"e26","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"artikel 44 tot en met 47"},{"id":"e27","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;\n4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e29","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."}],"actor":{"text":"Whoever discharges dewatering water whose discharge is not classified; the paragraph names no specific person (on a building site this may be the contractor, a specialised dewatering company or the client, depending on who runs the dewatering).","evidenceIds":["e1","e2"]},"action":{"text":"Reads the cascade condition and discharge limits of art. 6.2.2.1.2 § 5, stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, together with the scope and context below: which dewatering discharges they reach, where section 6.2.2 applies, and how the plant operator's consent relates to the sanitation contract of the water policy decree.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"The rule itself (stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): dewatering water may be discharged only when the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allow it.","evidenceIds":["e1"]},{"text":"The limits of § 5 bind dewatering water whose discharge is not classified and did not start before 8 April 2025 (see the exception); the limits themselves (pH between 6.5 and 9 or the natural groundwater pH, BOD5 at most 25 mg/l, suspended solids at most 60 mg/l) are quoted here only to fix what the scope statements refer to and are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e.","evidenceIds":["e2","e3","e4","e5","e6","e24","e26","e27"]},{"text":"The rule itself (stated in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e): more than 10 m³ an hour may be discharged into the public sewer only if that sewer is connected to a sewage treatment plant, and after the express consent of that plant's operator. This is a condition for using the public sewer, not a ban on discharging more than 10 m³ an hour into surface water or a rainwater drain: the cascade puts those before the public sewer, and art. 5.53.6.1.3 § 5 has the same rule among its conditions for the public sewer.","evidenceIds":["e7","e1","e28","e29"]},{"text":"Section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted (this scope is stated as a rule in lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","evidenceIds":["e8","e9"]},{"text":"Context from the classification list: rubric 3 leaves unclassified the discharge of dewatering water exempted in rubric 53 (note 2 h), also stated in lk-a0aeede0-3e44-43cd-99b8-f90a41631124), and rubric 53 does not classify, outside protection zone type III, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres below ground level for at most fourteen days after start-up. These flow limits are not counted per extraction: the flows of all groundwater extractions that belong to one environmental-technical unit are added together. Several dewaterings in one unit that each stay below a limit but together exceed it are therefore classified; whether their discharge is classified then follows from rubric 3.8.","evidenceIds":["e10","e11","e12","e13","e22"]},{"text":"Context from the classification list, rubric 3.8 (version from 3 November 2026; its classes are stated in lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506): rubric 3.8 classifies the discharge of dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5, but does not classify in that rubric the discharge, with or without a treatment installation, of dewatering water that a) contains no annex 2C hazardous substances in concentrations above the assessment values of art. 4.2.9.1 § 3, 4°; b) contains none above ten times those values, at most 1,000 m³ a day for a dewatering of at most six months; c) is other than potentially polluted dewatering water, at most 1,000 m³ a day for a dewatering of at most six months; or d) is other than potentially polluted dewatering water, at most 1,000 m³ a day for a dewatering for public line infrastructure for the duration of the works. Such a discharge, unless another subrubric of rubric 3 classifies it, is dewatering water whose discharge is not classified and is reached by the limits of § 5 if it did not start before 8 April 2025; a discharge classified under rubric 3.8 is not.","evidenceIds":["e2","e16","e17","e18","e19","e20","e21","e24","e26","e27"]},{"text":"Context from the integral water policy decree (art. 2.6.2.1 §§ 1 and 2, 3°, stated as a rule in lk-84133a1c-d40c-4a0c-886d-54385754537d): the sanitation contract the Vennootschap concludes covers waste water from a bronbemaling for which its written permission was obtained under VLAREM II art. 5.53.6.1.1 § 2, and that water must be covered by a permit or by such a permission; the permission precedes the contract and is not the contract itself.","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Discharges of dewatering water that started before 8 April 2025: art. 6.2.2.1.2 § 5 keeps applying to them in its earlier wording (art. 67 of the Flemish government decree of 21 June 2024). The cascade condition, the limits and the 10 m³ rule of the present § 5 do not apply to them. What counts is when the discharge started, not when a permit or notification was filed.","evidenceIds":["e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Rubric 53 exception d (context): less than 1,000 m³ a day, less than 10,000 m³ a year, lowering at most 4 m, at most 14 days. The flows are the total of all extractions of one environmental-technical unit.","evidenceIds":["e13","e22"]},{"text":"Rubric 3.8 exceptions (context): b) to d) at most 1,000 m³ a day; b) and c) for a dewatering of at most six months.","evidenceIds":["e19","e20","e21"]}],"limitations":["Force: the archive shows this version of art. 6.2.2.1.2 (from 8 April 2025) as current, also in the archived copy with the versions in force on 13 December 2026. The authentic Belgian Official Gazette text was not checked. None of three later amending decrees in the archive (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends this article.","Rubric 3 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 (Codex article version 1553162, from 3 November 2026, current on 9 December 2026). That version follows the industrial emissions decree of 1 October 2026 (art. 41, from 3 November 2026), which in rubric 3 changes column 6 of 3.4, 3° and 3.5, 3° and replaces 3.6 (41° to 43°, passage p-3c778e731f9b934ca7954a82), besides the column changes for the whole list (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007); it does not name note 2 h) on dewatering water. Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); until round 3 (10 December 2026) it was read from the old plain-text copy of VLAREM II (p-e81a5ebb6b77c37ef6410193), whose quoted wording is the same. The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, FUTURE_EFFECTIVE, passages p-2401220003f4a1da2fe91e35 and p-f912e455fc910fd6a3557208), the only future version Codex listed on 10 December 2026, was compared line by line with the current one: it changes only subrubric 53.3 (drainage: 3° split into a) near a habitat directive area, class 2, and b) other, class 3; 4° covers all other drainage near the protected areas it names instead of only new drainage), and every rubric 53 quote here occurs unchanged in it, so the rubric 53 exceptions and the subrubric 53.2 thresholds read the same from 26 September 2027 unless a later amendment changes them. The version from 3 November 2026 follows the Flemish government decree of 1 October 2026 on industrial emissions (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41, from 3 November 2026): in rubric 53 it only removes ', 53.9' from 53.3, repeals 53.9 and removes the letter P from column 6 of 53.11 (198° to 200°, passage p-02e49d3263ad2bafba30f754), and for the whole list it renames column 6 and repeals column 7 (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007, with art. 40 for the legend); rubric 53's exceptions and subrubric 53.2 are not named in it.","Earlier wording of § 5 (for discharges that started before 8 April 2025): the text is not archived, so this record does not state it as a rule. The archived code of good practice for sewer systems of 2012 (ciw-sewer-systems-code-of-good-practice-2012, passage p-2641f7abb2457d2e19267fb6; guidance, not the law) summarises the rule of that time: non-polluted dewatering water is preferably returned to the soil; where that is not possible it is discharged into surface water, an artificial rainwater drain or a rainwater pipe; the public sewer is allowed only where, under best available techniques, there is no other way to dispose of the water. Codex Vlaanderen open data, read on 25 December 2026 but not archived, shows the same content in art. 32 of the Flemish government decree of 9 May 2008 (article version 1109099), without pH, BOD5 or suspended-solids limits and without a 10 m³ rule. The archived amendments of art. 6.2.2.1.2 from 2014, 2015 and 2019 change only §§ 1 to 4. Archive the decree of 9 May 2008 before relying on this.","Art. 67 keeps only the earlier § 5 in force. It does not say whether the cascade articles themselves (such as arts. 5.53.6.1.3 and 6.9.1.4) apply to a dewatering that was already running on 8 April 2025; that is not decided here.","The 10 m³ sentence of § 5, read on its own, could also mean that larger volumes may go only to the public sewer. It is read here as a condition for the public sewer because of the order of the cascade and the place of the same sentence in art. 5.53.6.1.3 § 5. No official explanation of the sentence was found in the texts read.","The Codex text of the decree of 21 June 2024 dates its art. 47 from 26 September 2025, but the ministerial decree of 30 September 2024 sets 8 April 2025, and the consolidated article gives the same date.","Scope of the limits: § 5 binds dewatering water 'dat voor de lozing niet ingedeeld is'. In the rubric 3 text read (version from 3 November 2026), two provisions leave such a discharge unclassified: note 2 h) (dewatering water exempted in rubric 53) and the four cases a) to d) that rubric 3.8 does not classify 'in deze rubriek' (p-038ce67f10dff6c94c3455a6). A discharge classified under rubric 3.8 (class 3, 2 or 1 according to flow, duration and hazardous-substance content; see lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506) is outside these limits; its own conditions were not analysed here. What stays open: whether another subrubric of rubric 3 (such as 3.4 on industrial waste water) can classify a discharge that rubric 3.8 leaves unclassified, which the texts read do not state; whether dewatering water within exception a) or b) is 'niet-verontreinigd bemalingswater' within section 6.2.2 (art. 6.2.2.1.1 § 1, 4°), a term not defined in the texts read; and how a given dewatering is assessed as 'potentieel verontreinigd bemalingswater', which art. 1.1.2 defines (read in the Codex copy flemish-vlarem-ii-1995-codex-2026-12-13, not quoted here) by reference to extraction points on or within twenty metres of a parcel that is risk land, has had a decree soil investigation or a damage case, or is under official groundwater-use restrictions. Rubric 53 exception d applies only outside protection zone type III; in water-catchment areas and protection zones the 1985 decrees (archived as flemish-water-catchment-activities-decree-1985 and flemish-water-catchment-delineation-decree-1985) apply and were not analysed for dewatering.","The cascade itself is stated for subrubric 53.2 in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c; arts. 5.53.6.1/1.3 (subrubric 53.5, dewatering of constructions and grounds) and 5.53.6.5.2 (pumping tests) are only named here. Whether several dewaterings on or around a site form one environmental-technical unit depends on the facts and is not decided here; the definition in art. 1.1.2 is not quoted.","Plant operator's consent and the sanitation contract (round 3, 10 December 2026): art. 2.6.2.1 of the integral water policy decree as coordinated on 15 June 2018 (flemish-integral-water-policy-decree-2018-codified, version from 23 January 2023, passages p-638b4e6340bf9254e701d353 and p-e00d013f49a9c02a4fff279b) has the Vennootschap of art. 2.6.1.1.1 (which the 2014 decree names as nv Aquafin) conclude a sanitation contract with the operator at the operator's request or where the permit imposes one; the contract covers the treatment of waste water from a 'bronbemaling' for which a written permission (schriftelijke toelating) of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1 § 2, and § 2, 3° requires the water to be covered by a permit or by such a permission. What the text shows: the permission and the contract are two different things, the permission coming first and the contract covering the treatment of the water discharged under it, so the consent is not itself the sanitation contract. What it does not show: the current art. 5.53.6.1.1 (version from 8 April 2025, quoted as e1 in lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c) has a single paragraph on scope and no § 2; the consent is now in art. 5.53.6.1.3 § 5 and art. 6.2.2.1.2 § 5 as the 'uitdrukkelijke toelating van de exploitant van die installatie'. The water-decree version predates that change, so whether its reference now means that express consent, and whether the plant operator is always the Vennootschap, is not stated in the texts read. The 2014 decree on discharging industrial wastewater onto a public sewage treatment plant (flemish-sewage-plant-discharge-decree-2014) defines 'bronbemaling' as subrubric 53.2 dewatering (art. 1, 18°, p-c19928d3461a2b074766f8d5) and lists what an application to nv Aquafin for a sanitation contract for a bronbemaling contains: the operator's identification, location, estimated flow, make and serial number of the flow meters, start and end date and the acknowledgement of the notification (art. 22, p-e37d94f053dd73f3715687cc).","Section 6.2.2 applies only where the municipal zoning plan is definitively adopted (lk-a0aeede0-3e44-43cd-99b8-f90a41631124). Whether water is 'non-polluted' is not defined here.","The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) differs from the current cascade and is repealed: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, from 31 March 2012 according to Codex; see the limitations of lk-a0aeede0-3e44-43cd-99b8-f90a41631124.","For Flie: a site that uses dewatering could carry company-entered data on the discharge point (surface water, rainwater drain, separate rainwater sewer or public sewer), the start and end dates and the reference of the plant operator's consent where the sewer receives more than 10 m³ an hour. Flie must not decide that water is non-polluted, that a step of the cascade was impossible, that a discharge meets the limits or that consent was obtained; it may keep what the company enters and show the text as unvalidated research.","The cascade condition and the discharge limits are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e. This record is a reference record and holds only the scope of the section, the classification context of rubrics 3 and 53 and the context of the integral water policy decree.","The table of contents of the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists 'Rubriek 2.3.4.2. tot 3.7.' (which holds rubric 3.8) as 03/11/2026 - ..., art. 6.2.2.1.1 as 04/10/2014 - ... and art. 6.2.2.1.2 as 08/04/2025 - ..., with no later or future version.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e","evidenceIds":["e1","e2"],"note":"The cascade condition and discharge limits of art. 6.2.2.1.2 § 5 are stated as a rule in lk-7b940a3b-d70e-4225-92d9-29eb66c0892e; this record holds only their scope and context."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e10","e11","e16","e1","e8","e14","e22","e26","e27","e24"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubrics 3 and 53) is quoted in its version from 3 November 2026. Art. 6.2.2.1.2 stands in the archived Codex Vlaanderen in its version from 8 April 2025, so for the main rule the date is later than strictly necessary. The scope article 6.2.2.1.1 dates from 4 October 2014 and the quoted Art. 2.6.2.1 of the integral water policy decree from 23 January 2023. The present § 5 started on 8 April 2025 (art. 47 of the Flemish government decree of 21 June 2024, start set by the ministerial decree of 30 September 2024). Discharges of dewatering water that started before that day stay under the earlier § 5, also after it (art. 67 of the decree of 21 June 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of rubrics 46 to 56 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f

- inputSha256: `f6918796d799f8273e6f099ba3e07d2517bb0976d033bb95a1b813e41c7cf1e4`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036"}`
- passages: flemish-vlarebo-2007/p-9e3bbdc0888727de57f67ca8 (context), flemish-vlarebo-2007/p-7bc8552186f976ebb4474bf3 (cited), flemish-vlarebo-2007/p-a8ca442caf8b92d029def3b1 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), ovam-vlarem-i-annex1-2015-05-31/p-b07a67014297a069141cbec8 (context), ovam-vlarem-i-annex1-2015-05-31/p-59e918ff339cca14bf8ab17c (cited), ovam-vlarem-i-annex1-2015-05-31/p-47fb6ee60e565957fb295137 (cited), ovam-vlarem-i-annex1-2015-05-31/p-2bc3e3075fb363b8476392d4 (context), ovam-vlarem-i-annex1-2015-05-31/p-de61d24bacfc9d955047fd83 (context), ovam-vlarem-i-annex1-2015-05-31/p-b25fad8d1be79e7c9c4613e2 (cited), ovam-vlarem-i-annex1-2015-05-31/p-acce95bfba7816ccf4b8e573 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f","kind":"reference","title":"VLAREBO Annex I: historical rubric 29.2.2. category B","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-7bc8552186f976ebb4474bf3","versionId":"1356683","versionStart":"2019-04-01","quote":"29.2.2."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-7bc8552186f976ebb4474bf3","versionId":"1356683","versionStart":"2019-04-01","quote":"Staaldraadtrekkerijen"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-7bc8552186f976ebb4474bf3","versionId":"1356683","versionStart":"2019-04-01","quote":"B"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e15","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-59e918ff339cca14bf8ab17c","quote":"Uitzondering:\nHet mechanisch, thermisch of\nfysisch bewerken van metaal,\nalsook het stralen met zand of\nandere producten gekoppeld aan de\nuitvoering van eigenlijke bouw- of\nsloopwerken, is niet in deze rubriek"},{"id":"e16","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-47fb6ee60e565957fb295137","quote":"ingedeeld."},{"id":"e17","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-b25fad8d1be79e7c9c4613e2","quote":"29.2.2. Staaldraadtrekkerijen 1 M A P J B"}],"actor":{"text":"Installation matching archived rubric 29.2.2.: Staaldraadtrekkerijen","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The archived table lists category B for this rubric.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Operation began before 1 June 2015. Actual installation, scope and historical rubric exceptions must match.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"The classification is subject to Article 21 VLAREBO (version from 12 February 2024): Annex I is the list for risk installations whose operation began before 1 June 2015; for operations begun after 31 May 2015 the list is column 8 of the classification list of DABM art. 5.2.1, § 1, not this historical row. Under Annex I footnote (1) the rubric number is only indicative; under footnote (4) the explanations, remarks and exceptions in the description of the corresponding rubric of the VLAREM I classification list as in force on 31 May 2015 apply. In the unofficial consolidation of that list, row 29.2.2 has no remark of its own, but rubric 29 as a whole has an exception for metalworking linked to building or demolition works (see the exceptions).","evidenceIds":["e4","e6","e7","e8","e9","e15","e17"]}],"exceptions":[{"text":"Article 21, second paragraph, VLAREBO: for the Soil Decree and VLAREBO the following are not risk installations: installations closed before 11 February 1946; temporary installations and activities (DABM art. 5.1.1, 11°); mobile or movable installations or activities (DABM art. 5.1.1, 10°); the use of waste for functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; and installations within soil-remediation works for which the conformity certificate of the (limited) soil-remediation project counts as notification or environmental permit.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Exception of rubric 29 in the VLAREM I list of 31 May 2015, applied by Annex I footnote (4): mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the carrying out of actual building or demolition works, is not classified under rubric 29. Read in the unofficial consolidation of that list.","evidenceIds":["e7","e15","e16"]}],"timing":[{"text":"Annex I legend: exploratory soil investigation at transfer, closure and bankruptcy, and every ten years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Draft from archived Codex version 1356683. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Physical HTML table 26, row 16 (global row 585); direct three-cell classification. Rubric numbers are indicative under Annex I footnote (1).","Row, description and category follow Annex I (version 1356683, from 1 April 2019); the scope before 1 June 2015 and the five exclusions follow VLAREBO art. 21 (version 1494946, from 12 February 2024). The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived.","LR5 improvement 2026-12-25: the exception of rubric 29 for metalworking linked to building or demolition works was added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had called not archived; a start date was added."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e8","e9","e10"],"note":"VLAREBO art. 21 (record lk-5ad870ce) makes Annex I the risk-installation list only for operations begun before 1 June 2015 and sets the exclusions of its second paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-02-12","evidenceIds":["e8","e10","e11","e12","e13","e14"],"note":"Latest dated start among the quoted parts: art. 21 of VLAREBO, which decides which installations are on the list and which are excluded, is archived in the version from 12 February 2024. Annex I with this row is archived from 1 April 2019, so the classification probably applied earlier. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04

- inputSha256: `34dd722b72d44ea2f5f85cbbaa3733a2af3f88e7767deda54cd0e3ad77ad3643`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036", "lk-7016b71a-2f4a-42a2-af92-000000000004": "03aeeda88b0121eeee11d4f6dbaee4abd23755ddfd34f2a5181f14304e49aa01", "lk-7f3e39cc-e918-4491-a7e2-f38299378b16": "43b9dd200ac007238fb6d3b172fbad2cc273176f0aba81495357acc919d55d9c"}`
- passages: flemish-vlarebo-2007/p-9723218f4fa006bb1b43e109 (context), flemish-vlarebo-2007/p-70d53f886007e65e35b939fd (cited), flemish-vlarebo-2007/p-58b4efd727e27563f01c87bc (context), flemish-vlarebo-2007/p-35a38358699402ccf52ef2b4 (context), flemish-vlarebo-2007/p-6a6bbefe1a5dee5e9f26f2ec (cited), flemish-vlarebo-2007/p-b8f120b80aa7e25e8b3d5f39 (context), flemish-vlarebo-2007/p-3a3cdf867b23d11a83f77919 (context), flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (cited), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (context), flemish-vlarebo-2007/p-b1f580e7776e7b703968adb6 (cited), flemish-vlarebo-2007/p-864ee21f1c7656767cdd93b1 (cited), flemish-vlarebo-2007/p-ed03268162a6e284f069ec81 (context), flemish-vlarebo-2007/p-3cd2049d10a34e66593de49b (context), flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (cited), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (context), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-5c46604dca28804611dffb53 (cited), flemish-soil-decree-2006/p-62457d9634bc24cb84cc34b9 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-soil-decree-2006/p-5a965ced4a7aaf553ada727d (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (cited), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (context), flemish-soil-decree-2006/p-588b4b5b6e80eff19d825e68 (context), flemish-soil-decree-2006/p-409966f54ae2115b642d6c8b (cited), flemish-soil-decree-2006/p-1bf364c815944e0491f4cc2e (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarebo-2007/p-addaf2df4fbf97acae5881f1 (context), flemish-vlarebo-2007/p-689a5098b8e5d5d439f1601d (cited), ovam-vlarem-i-annex1-2015-05-31/p-e8927e5b7f1f2065c06f7b6a (context), ovam-vlarem-i-annex1-2015-05-31/p-c071c72be889963d6d2cd669 (cited), ovam-vlarem-i-annex1-2015-05-31/p-b39f9caca83ab5eeea53d686 (context), ovam-vlarem-i-annex1-2015-05-31/p-1cb9e8389b55678beb1987a4 (context), ovam-vlarem-i-annex1-2015-05-31/p-0fba26945ce5940abec23440 (cited), ovam-vlarem-i-annex1-2015-05-31/p-7d0c7c382adf80a2f7016b99 (context), ovam-vlarem-i-annex1-2015-05-31/p-6bd2e9d57ad59ec2e5ad08e0 (context), ovam-vlarem-i-annex1-2015-05-31/p-66d95a0d8f2c7af3339b8b1c (cited), ovam-vlarem-i-annex1-2015-05-31/p-da34eb8cfe5c655d0b759a41 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04","kind":"threshold","title":"VLAREBO annex I, rubric 2.2.8 (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 2, such as provisional storage at the place of production in function of an organised removal): storage of dredged material awaiting treatment, and its mechanical, physico-chemical or biological treatment, are category A at any capacity (exploratory soil investigation on transfer, closure and bankruptcy, and every twenty years)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-70d53f886007e65e35b939fd","versionId":"1540429","versionStart":"2016-02-01","quote":"2.2.8. Opslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:\na) opslag in afwachting van behandeling A\nb) mechanische, fysisch-chemisch en/of biologische behandeling A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-6a6bbefe1a5dee5e9f26f2ec","versionId":"1356683","versionStart":"2019-04-01","quote":"2.2.8.\nOpslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:\na)\nopslag in afwachting van behandeling\nA\nb)\nmechanische, fysisch-chemisch en/of biologische behandeling\nA"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2. Afvalstoffen\ninrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-b1f580e7776e7b703968adb6","versionId":"1540429","versionStart":"2016-02-01","quote":"2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-864ee21f1c7656767cdd93b1","versionId":"1540429","versionStart":"2016-02-01","quote":"a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I\nc) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I\nd) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-7c728a530bf1d49eef8e78a9","versionId":"1553778","versionStart":"2026-12-06","quote":"De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :\n1° een eerste maal :\na) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;\nb) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;\nc) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;\nd) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;\n2° vervolgens periodiek om de twintig jaar."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-5c46604dca28804611dffb53","versionId":"1505113","versionStart":"2024-06-22","quote":"35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;\n36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e19","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e22","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e24","sourceId":"flemish-soil-decree-2006","passageId":"p-495fa598aba771ad91d1021b","versionId":"1124453","versionStart":"2009-02-14","quote":"Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond."},{"id":"e25","sourceId":"flemish-soil-decree-2006","passageId":"p-409966f54ae2115b642d6c8b","versionId":"1248661","versionStart":"2015-01-01","quote":"§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"Kolom 7 “VLAREBO”"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-69d966f71da0e8828495b495","versionId":"1540429","versionStart":"2016-02-01","quote":"2.2 Opslag en nuttige toepassing van afvalstoffen"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-70d53f886007e65e35b939fd","versionId":"1540429","versionStart":"2016-02-01","quote":"2.3 Opslag en verwijdering van afvalstoffen"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-689a5098b8e5d5d439f1601d","versionId":"1381321","versionStart":"2019-01-01","quote":"2° gronden waarop uitsluitend inrichtingen, vermeld in artikel 21, tweede lid, 1°, gevestigd waren die in de lijst in bijlage 1 van dit besluit in de kolom \"Categorie\" met de letter I worden aangeduid."},{"id":"e30","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-c071c72be889963d6d2cd669","quote":"Uitzonderingen:\nDe voorlopige opslag en het demonteren,\nklieven, knippen, persen en / of zagen\nvan afvalstoffen op de plaats van de\nproductie, voorafgaand aan elke\ninzameling, zijn geen inrichtingen voor\nhet verwerken van afvalstoffen indien de\nopslag en de mechanische behandeling\ngebeuren in functie van een\ngeorganiseerde afvoer van afvalstoffen,\ntenzij anders bepaald in deze bijlage."},{"id":"e31","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-0fba26945ce5940abec23440","quote":"afvalstoffen overeenkomstig het decreet\nvan 23 december 2011 betreffende het\nduurzaam beheer van\nmateriaalkringlopen en afvalstoffen\n(Materialendecreet)"},{"id":"e32","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-66d95a0d8f2c7af3339b8b1c","quote":"a) opslag in afwachting van behandeling 3 A\nb) mechanische, fysisch-chemisch en/of 3 A\nbiologische behandeling"}],"actor":{"text":"The operator (exploitant) of the storage or treatment installation for dredged material, and the transferor of risk land on which it is or was located. On bankruptcy of a trader or company that owns the risk land, the investigation is carried out on the initiative of the curator, who takes that initiative within sixty days after establishing that the bankrupt owns risk land (Soil Decree arts. 34 and 123, § 1).","evidenceIds":["e1","e2","e15","e22","e7","e24","e25"]},"action":{"text":"The installation is category A: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy, and every twenty years. The operator carries out the periodic investigation at its own cost (VLAREBO art. 62).","evidenceIds":["e1","e2","e4","e7"]},"conditions":[{"text":"The dredged material (baggerspecie) comes from clearing, deepening and/or widening navigable and non-navigable watercourses of the public hydrographic network and/or from building new water infrastructure.","evidenceIds":["e1","e2"]},{"text":"The installation is a) storage awaiting treatment, or b) mechanical, physico-chemical and/or biological treatment. Both are category A.","evidenceIds":["e1","e2"]},{"text":"The rubric belongs to rubric 2, installations for processing waste in accordance with the decree of 2 July 1981 on waste. That is the wording of annex I; the VLAREM I list of 31 May 2015 names the Materials Decree of 23 December 2011 instead.","evidenceIds":["e3","e31"]},{"text":"Rubric 2.2.8 stands under heading 2.2 'Opslag en nuttige toepassing van afvalstoffen' (storage and useful application of waste). Rubric 2.3.7, under heading 2.3 'Opslag en verwijdering van afvalstoffen' (storage and disposal of waste), is a different row for the same kind of material: mono-landfills for dredged or cleared sediment, and the storage awaiting treatment and the treatment of the material meant in its item a). Annex I marks those rows \"A, I\": the same category A, plus the letter I, which VLAREBO art. 22, first paragraph, 2°, uses to put in the municipal inventory land on which only installations closed before 11 February 1946 (art. 21, second paragraph, 1°) marked I were located.","evidenceIds":["e5","e6","e27","e28","e29"]},{"text":"The Soil Decree today defines baggerspecie by navigable watercourses, new water infrastructure, canals, harbours and docks, and ruimingsspecie by other surface waters. The rubric has its own, wider description that includes non-navigable watercourses.","evidenceIds":["e8","e1"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e9","e10"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°). In the VLAREM II classification list as consolidated from 3 November 2026, the legend heads that column 'Kolom 7 “VLAREBO”'; art. 21 still says column 8.","evidenceIds":["e11","e26"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e15","e16"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e22"]}],"exceptions":[{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e12"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e14","e13"]},{"text":"Exceptions of rubric 2 in the VLAREM I list of 31 May 2015, applied by annex I footnote (4) and read in the unofficial consolidation of that list: provisional storage, and dismantling, splitting, cutting, pressing and/or sawing, of waste at the place of production, before any collection, are not installations for processing waste if the storage and the mechanical treatment take place in function of an organised removal of the waste, unless that list provides otherwise. Row 2.2.8 itself has no remark or exception there. The other exceptions of rubric 2 concern waste taken back by sellers or producers, portable batteries and electrical appliances.","evidenceIds":["e17","e30","e32"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e21"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e23"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e20"]}],"timing":[{"text":"First periodic investigation (VLAREBO art. 62, version from 6 December 2026): before 31 December 2013 if operation began before 29 October 1995; before 31 December 2017 if it began between that date and the entry into force of VLAREBO.","evidenceIds":["e7"]},{"text":"If operation began after VLAREBO entered into force: within twelve years after the start if no exploratory investigation was carried out on the land in the ten years before the start, and within twenty years after the start if one was.","evidenceIds":["e7"]},{"text":"After that, every twenty years.","evidenceIds":["e7","e4"]},{"text":"One-off term for the owner of risk land without an exploratory investigation according to the land information register, on which a category A installation (none of category B) was operated from before 29 October 1995: before 31 December 2023 (art. 31, § 1, 2°, and § 2, 2°, b)). That date has passed.","evidenceIds":["e18","e19"]}],"quantities":[{"text":"The row states no storage or treatment capacity threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. Whether a deposit of dredged material on a bank counts as provisional storage at the place of production in function of an organised removal is not decided here.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","For installations that began after 31 May 2015 the current classification list has its own row and exceptions; it is not part of this claim. An exception in the current list, such as one for a temporary bank deposit, must not be read into this row: the unofficial consolidation of the list of 31 May 2015 does not have it in row 2.2.8. The later 120-day rule for such a deposit is recorded in lk-90f0dda3-905c-4ef8-b819-af9953f85f5c.","UNKNOWN: whether material that is reused as a soil material and is not waste falls under this waste rubric. The text gives no rule for it.","Which row, 2.2.8 or 2.3.7, applies to a site that combines treatment and landfill is not stated; the headings point to useful application against disposal, but both give category A, so only the letter I differs.","Negative scenario: a temporary depot on a building site is outside annex I only if it meets the full definition of a temporary installation, including designation by the Flemish Government.","LR5 improvement 2026-12-24: Soil Decree art. 31 also has an archived future version (Codex 1429116, publisher start 3000-01-01, condition 'DateToBeDeterminedByFlemishGovernment'), so its commencement is unknown and it is not current law; in that version §§ 1 and 2 read the same as in the current version 1329949. The one-off terms quoted here may still change when it commences.","LR5 improvement 2026-12-24: the actor now names the curator, who takes the initiative on bankruptcy of a trader or company owning the risk land (arts. 34 and 123, § 1); the column 8 condition notes that the current classification list numbers the VLAREBO column 7.","LR5 improvement 2026-12-24: the art. 31 owner term (§ 1, 2°, and § 2, 2°, b)), the art. 31, § 3 owner exemption and the VLAREBO art. 64, § 1 transfer cases are separate rules with their own actor and trigger; they are quoted here only as context for category A. No separate record of the art. 31, § 2, 2°, b) owner term was found to link to.","LR5 improvement 2026-12-24: condition 3 now quotes headings 2.2 and 2.3 of annex I and the meaning of the letter I (VLAREBO art. 22, first paragraph, 2°, version from 1 January 2019).","LR5 improvement 2026-12-25: the exceptions of rubric 2 were added from the archived consolidation of the VLAREM I list of 31 May 2015, which the record had called not archived; a start date was added.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000004","evidenceIds":["e4"],"note":"Meaning of category A."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e10","e11"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-7f3e39cc-e918-4491-a7e2-f38299378b16","evidenceIds":["e7"],"note":"Schedule of the periodic investigation for category A."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e7"],"note":"Latest start among the quoted parts: art. 62 of VLAREBO, which sets the periodic duty for category A, is archived in the version from 6 December 2026. Row 2.2.8 is archived from 1 February 2016 and in the consolidated annex I from 1 April 2019, art. 21 of VLAREBO from 12 February 2024, so the classification probably applied earlier. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6c27854f-1936-45ac-9565-3daf96a8d58e

- inputSha256: `014471e2c745a51b7859c69204647692499722f8839ecc0a3fc3a869844b6c23`
- dependencyDigests: `{"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650": "287f5ea9d19853f698de7659a8fbe31f9421bd0c6c35e8edc2e94d0ea285a036", "lk-68560b7a-ee04-474c-8c26-c877d10d2a05": "810a3eeef0a114ee77cfdde6de722925952505a299ab2938ce31c16962b0038d", "lk-7016b71a-2f4a-42a2-af92-000000000003": "6b771e2ad339a469ced4bd8113a2b31facba4dedf6a6072a12f2d3d3c301bfa2"}`
- passages: flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (context), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (cited), flemish-vlarebo-2007/p-cf0b7b9f6252e91e27aeb1ba (context), flemish-vlarebo-2007/p-bfdf4b4ceb02273c4f8ed5d6 (context), flemish-vlarebo-2007/p-22816d4edede6200c82a2a4e (cited), flemish-vlarebo-2007/p-c81a2455c3fa037b4d5e4138 (context), flemish-vlarebo-2007/p-4b0fa2eb5058836d02b7a1ee (context), flemish-vlarebo-2007/p-cb728d0ab4e198c709a5925f (cited), flemish-vlarebo-2007/p-d23f48e03108987045f06718 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-vlarebo-2007/p-6bcb27c7cf08b2caff54e0ef (context), flemish-vlarebo-2007/p-403138232dbe0e5bd7f90790 (cited), flemish-vlarebo-2007/p-5a697b216c87cb46fc87513c (context), flemish-soil-decree-2006/p-d6f426300e5d99da503f20f1 (context), flemish-soil-decree-2006/p-5ec9643f4e6c5838931d3e99 (cited), flemish-soil-decree-2006/p-ebd4450c8c76bf131a38bf47 (cited), flemish-soil-decree-2006/p-bb2dea57996875406ae9a152 (cited), flemish-soil-decree-2006/p-9b269763a12d276b4dec9e91 (context), flemish-soil-decree-2006/p-c384dca2577112959bf4efd0 (context), flemish-soil-decree-2006/p-1525021332a20f911ba28f64 (cited), flemish-soil-decree-2006/p-7c94da8cc001eb7a90ac2eec (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-vlarebo-2007/p-5cade6f85b76336e5eb0d9e0 (context), flemish-vlarebo-2007/p-7070783f5b21753df632941f (cited), flemish-vlarebo-2007/p-3f2d99b657b6a45f74ca1c09 (context), flemish-soil-decree-2006/p-5a965ced4a7aaf553ada727d (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (cited), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (context), flemish-soil-decree-2006/p-588b4b5b6e80eff19d825e68 (context), flemish-soil-decree-2006/p-409966f54ae2115b642d6c8b (cited), flemish-soil-decree-2006/p-1bf364c815944e0491f4cc2e (context), flemish-vlarem-ii-1995/p-c4bee0f9e7e53cc4cea14e48 (context), flemish-vlarem-ii-1995/p-37b7a3974f7eb33e52dd0c1d (cited), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), ovam-vlarem-i-annex1-2015-05-31/p-72e5a738b91f4b82d9fff046 (cited), ovam-vlarem-i-annex1-2015-05-31/p-bff8c138a6da30620272ba66 (cited), ovam-vlarem-i-annex1-2015-05-31/p-ad332716d4b93dac7d5e1cde (cited), ovam-vlarem-i-annex1-2015-05-31/p-7dd1b69084909f67a562d6d5 (context), ovam-vlarem-i-annex1-2015-05-31/p-9d6301d1a7c3f48fb1806d55 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c27854f-1936-45ac-9565-3daf96a8d58e","kind":"threshold","title":"VLAREBO annex I, rubric 52.1.1, 2° (risk installations whose operation began before 1 June 2015, subject to the art. 21 exclusions and to the exceptions of rubric 52.1): inside water abstraction areas and protection zones, indirect discharge into groundwater of industrial waste water, for the dangerous substances of VLAREM I annex 2B, is category O (exploratory soil investigation on transfer, closure and bankruptcy)","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.1 Binnen de waterwingebieden en beschermingszones\n52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2° indirecte lozing van bedrijfsafvalwater in grondwater O"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-22816d4edede6200c82a2a4e","versionId":"1356683","versionStart":"2019-04-01","quote":"52.1\nBinnen de waterwingebieden en beschermingszones\n52.1.1.\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:\n2°\nindirecte lozing van bedrijfsafvalwater in grondwater\nO"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:\nIndirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-99e973e7180e48e80a4900cf","versionId":"1540341","versionStart":"2014-10-04","quote":"O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-cb728d0ab4e198c709a5925f","versionId":"1356683","versionStart":"2019-04-01","quote":"Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :\n1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;\n2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;\n4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;\n5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e9","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO."},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be)."},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-403138232dbe0e5bd7f90790","versionId":"1356683","versionStart":"2019-04-01","quote":"(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel."},{"id":"e14","sourceId":"flemish-soil-decree-2006","passageId":"p-5ec9643f4e6c5838931d3e99","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:\n1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;\n2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.\nDe bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM."},{"id":"e15","sourceId":"flemish-soil-decree-2006","passageId":"p-ebd4450c8c76bf131a38bf47","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:\n1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;\n2° voor de risicogronden, vermeld in paragraaf 1, 2° :\na) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;\nb) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;\nc) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027."},{"id":"e16","sourceId":"flemish-soil-decree-2006","passageId":"p-bb2dea57996875406ae9a152","versionId":"1329949","versionStart":"2018-02-12","versionEnd":"2999-12-31","quote":"§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:\n1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;\n2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;\n3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;\n4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°."},{"id":"e17","sourceId":"flemish-soil-decree-2006","passageId":"p-1525021332a20f911ba28f64","versionId":"1376530","versionStart":"2019-06-29","quote":"In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten."},{"id":"e18","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-7070783f5b21753df632941f","versionId":"1520649","versionStart":"2025-01-23","quote":"§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;\n2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.\nIn de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :\n1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :\na) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;\nb) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;\n2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;\n3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;\n4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.\nHet nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet."},{"id":"e20","sourceId":"flemish-soil-decree-2006","passageId":"p-495fa598aba771ad91d1021b","versionId":"1124453","versionStart":"2009-02-14","quote":"Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond."},{"id":"e21","sourceId":"flemish-soil-decree-2006","passageId":"p-409966f54ae2115b642d6c8b","versionId":"1248661","versionStart":"2015-01-01","quote":"§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond."},{"id":"e22","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37b7a3974f7eb33e52dd0c1d","versionStart":"2026-11-03","quote":"Kolom 7 “VLAREBO”"},{"id":"e23","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-bff8c138a6da30620272ba66","quote":"52.1. Handelingen binnen de\nwaterwingebieden en de\nbeschermingszone type I, II of III,\nvoor zover ze niet verboden zijn\nkrachtens het decreet van 24\njanuari 1984 houdende\nmaatregelen inzake het\ngrondwaterbeheer en zijn\nuitvoeringsbesluiten, met"},{"id":"e24","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-ad332716d4b93dac7d5e1cde","quote":"uitzondering van de uitspreiding\nvan meststoffen en andere stoffen\nvoor gebruik in land- en tuinbouw\nmits de opgelegde normen of\ntoegelaten hoeveelheden worden\nnageleefd."},{"id":"e25","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-72e5a738b91f4b82d9fff046","quote":"Elke directe lozing in grondwater\nvan gevaarlijke stoffen bedoeld in\nde bijlage 2B bij titel I van het\nVLAREM, alsmede elke indirecte\nlozing van gevaarlijke stoffen\nbedoeld in lijst 1 van dezelfde\nbijlage, is verboden krachtens het\ndecreet van 24 januari 1984"}],"actor":{"text":"The operator (exploitant) of an indirect discharge of industrial waste water (bedrijfsafvalwater) into groundwater under rubric 52.1.1, 2°, and the transferor of risk land on which it takes or took place. On bankruptcy of a trader or company that owns the risk land, the investigation is carried out on the initiative of the curator, who takes that initiative within sixty days after establishing that the bankrupt owns risk land (Soil Decree arts. 34 and 123, § 1).","evidenceIds":["e1","e2","e11","e18","e20","e21"]},"action":{"text":"The activity is category O: an exploratory soil investigation is compulsory, in accordance with the Soil Decree and VLAREBO, on transfer, closure and bankruptcy.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The discharge takes place inside the water abstraction areas (waterwingebieden) and protection zones and is an indirect discharge into groundwater of the dangerous substances of annex 2B to title I of VLAREM.","evidenceIds":["e1","e2"]},{"text":"Outside these areas rubric 52.2 applies instead. Annex I prints the exception for spreading fertilisers and other substances in agriculture and horticulture only in rubric 52.2, but the VLAREM I list of 31 May 2015 has it for rubric 52.1 too, and footnote (4) applies it here (see the exceptions).","evidenceIds":["e3","e13","e24"]},{"text":"Annex I is the list of risk installations whose operation began before 1 June 2015 (VLAREBO art. 21, first paragraph, 1°; annex I heading).","evidenceIds":["e5","e6"]},{"text":"If operation began after 31 May 2015, column 8 of the classification list of DABM art. 5.2.1, § 1, applies instead of annex I (art. 21, first paragraph, 2°). In the VLAREM II classification list as consolidated from 3 November 2026, the legend heads that column 'Kolom 7 “VLAREBO”'; art. 21 still says column 8.","evidenceIds":["e7","e22"]},{"text":"Legislation that a rubric refers to is the legislation in force on 31 May 2015, unless expressly stated otherwise; the rubric number is only indicative (annex I footnotes (1) and (2)).","evidenceIds":["e11","e12"]},{"text":"Risk land is land on which a risk installation is or was located (Soil Decree art. 2, 13°), so the category stays relevant for a transfer after the activity has ended.","evidenceIds":["e18"]}],"exceptions":[{"text":"Not regarded as risk installations (VLAREBO art. 21, second paragraph): installations closed before 11 February 1946; temporary installations and activities; mobile or movable installations or activities; use of waste for a functional hard surface on top of existing soil; and installations within soil remediation works for which the certificate of conformity counts as notification or environmental permit.","evidenceIds":["e8"]},{"text":"DABM art. 5.1.1 defines the two exclusions that matter on a building site. Temporary: designated by the Flemish Government, used for at most one year if linked to a building site and at most three months otherwise, without lasting effects. Mobile or movable: designated installations that by their nature can be used at different locations.","evidenceIds":["e10","e9"]},{"text":"Description of rubric 52.1 in the VLAREM I list of 31 May 2015, whose remarks and exceptions annex I footnote (4) applies; read in the unofficial consolidation of that list. The spreading of fertilisers and other substances for use in agriculture and horticulture is excepted if the imposed standards or permitted quantities are observed. The rubric covers activities in the water abstraction areas and protection zones type I, II or III only as far as they are not prohibited under the decree of 24 January 1984 on groundwater management and its implementing decrees. Its introduction names as prohibited: every direct discharge into groundwater of the dangerous substances of annex 2B, and every indirect discharge of those in list 1 of that annex.","evidenceIds":["e13","e23","e24","e25"]},{"text":"Art. 164: in connection with arts. 9 to 135 and 160 the Flemish Government may, among other things, grant derogations and conclude agreements. Whether it did so for a given case was not checked.","evidenceIds":["e17"]},{"text":"On a transfer, no new exploratory investigation is needed in the two cases of VLAREBO art. 64, § 1, unless one of the four situations listed there requires one all the same.","evidenceIds":["e19"]},{"text":"An owner does not have to carry out the investigation of art. 31 if OVAM finds that the cumulative conditions of art. 31, § 3, 1° to 4°, are met.","evidenceIds":["e16"]}],"timing":[{"text":"Transfer, closure and bankruptcy are the moments for category O; the legend sets no periodic investigation for O.","evidenceIds":["e4"]},{"text":"One-off term, only for risk land without an exploratory investigation according to the land information register: if a category O installation is operated there and its operation began before 29 October 1995, the operator has the investigation carried out and reported before 31 January 2027 (art. 31, § 1, 1°, and § 2, 1°).","evidenceIds":["e14","e15"]},{"text":"Same register condition, for the owner of risk land on which risk installations, all of category O, were operated from before 29 October 1995: also before 31 January 2027 (art. 31, § 1, 2°, and § 2, 2°, c)).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"The row states no volume or concentration threshold.","evidenceIds":["e1","e2"]}],"limitations":["The consolidated annex I (version from 1 April 2019) repeats this row with the same wording; the row, heading and footnotes are quoted from the archived fragment and from the consolidated annex. No end date is given for either.","The VLAREM I list of 31 May 2015 was read in an unofficial consolidation (EMIS, published by OVAM); the official text of that list is not archived. It does not say whether land with a discharge that was prohibited under the decree of 24 January 1984 counts as risk land; do not conclude from this record that it does not.","The Flemish Government designations of temporary and mobile installations were not checked for this rubric.","UNKNOWN: annex 2B to title I of VLAREM, which lists the dangerous substances, is not archived in the version of 31 May 2015. Whether a given waste water contains them cannot be decided from this record. The meaning of \"indirect discharge\" and \"industrial waste water\" at that date was not verified either.","Item 1° of the rubric does not appear in annex I. Item 3° (activities not classified elsewhere that could cause an indirect discharge) is a separate row with category A and is not recorded here.","This record gives the soil category only. It does not say that such a discharge is allowed. The introduction to rubric 52 in the list of 31 May 2015 says that direct discharge into groundwater of the substances of annex 2B, and indirect discharge of those of its list 1, are prohibited.","Negative scenario: a discharge whose operation began after 31 May 2015 is not classified by this row but by column 8 of the current list.","LR5 improvement 2026-12-24: Soil Decree art. 31 also has an archived future version (Codex 1429116, publisher start 3000-01-01, condition 'DateToBeDeterminedByFlemishGovernment'), so its commencement is unknown and it is not current law; in that version §§ 1 and 2 read the same as in the current version 1329949. The one-off terms quoted here may still change when it commences.","LR5 improvement 2026-12-24: the actor now names the curator, who takes the initiative on bankruptcy of a trader or company owning the risk land (arts. 34 and 123, § 1); the column 8 condition notes that the current classification list numbers the VLAREBO column 7.","LR5 improvement 2026-12-25: the exception and the limit of rubric 52.1 were added from the archived consolidation of the VLAREM I list of 31 May 2015; the earlier statement that rubric 52.1.1 does not have the exception for fertilisers was removed; a start date was added.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. No executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000003","evidenceIds":["e4"],"note":"Meaning of category O."},{"type":"DEPENDS_ON","target":"lk-5ad870ce-8a2c-4fe2-ae17-16438461e650","evidenceIds":["e6","e7"],"note":"Which list applies, by start of operation."},{"type":"DEPENDS_ON","target":"lk-68560b7a-ee04-474c-8c26-c877d10d2a05","evidenceIds":["e14","e15"],"note":"Term for category O installations operated since before 29 October 1995."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e9","e10","e22"],"note":"Latest start among the quoted parts: art. 5.1.1 of the Flemish decree of 5 April 1995 on environmental policy (definitions of temporary and mobile installations) and the legend of the VLAREM II classification list are archived in versions from 3 November 2026. Row 52.1.1, 2°, is archived from 4 October 2014, the consolidated annex I from 1 April 2019 and art. 21 of VLAREBO from 12 February 2024, so the classification probably applied earlier. The row is not ended: art. 21 still makes annex I the list of risk installations whose operation began before 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text for the classification. The one-off terms of art. 31 of the Soil Decree stated under timing run out on their own date (before 31 January 2027); that does not end the category."},"verifiedOn":"2026-12-25"}}
```

## lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06

- inputSha256: `58b10a55e65d2b36519af20931f6c5c89048170180fb8115cc2c66b7c3f60f1c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a16ab65609c3a35481795600 (cited), flemish-vlarem-ii-1995/p-d657040b2ecca8ba919f03ff (cited), flemish-vlarem-ii-1995/p-fcc06d362265375889d07314 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-b757187bc15609654ca50251 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-bc18d7a1d5af757a2bebec70 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4bc63fdea77236223e7f850e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-5353781ffd25a425dae5e4d5 (context), flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (context), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (cited), flemish-vlarem-ii-1995/p-3f8e12cc0872ee0ce846c621 (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (context), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (cited), flemish-vlarem-ii-1995/p-c5fd880d4397da222221ded9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06","kind":"obligation","title":"VLAREM II annex 5.17.5 (corrosion and corrosion protection), point 3.4.1, part of the annex's summary of codes of good practice for cathodic protection: if a check shows that the cathodic protection of an underground metal storage tank does not meet the requirements, the cathodic protection system must be repaired, replaced or readjusted immediately (equivalent guidelines are accepted; addressee and binding scope not established)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d657040b2ecca8ba919f03ff","quote":"Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"3.4. FUNCTIONELE CONTROLE EN ONDERHOUD"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"3.4.1. Criteria"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a16ab65609c3a35481795600","quote":"De bereikte potentiaal van de metalen opslagtank is het doorslaggevende criterium dat zal gehanteerd worden voor het bepalen van de goede werking en het effect van de kathodische bescherming."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4bc63fdea77236223e7f850e","versionStart":"2015-06-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4bc63fdea77236223e7f850e","versionStart":"2015-06-01","quote":"Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-4bc63fdea77236223e7f850e","versionStart":"2015-06-01","quote":"Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een\ncorrecte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.\nDe verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8502942c46fd4781339d9502","versionStart":"2025-01-01","quote":"De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b54b1d97a35ba5f336799e0","versionStart":"2025-01-01","quote":"De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV."}],"actor":{"text":"Not named: point 3.4.1 of annex 5.17.5 is worded passively. It concerns the cathodic protection system of an underground metal storage tank; who must act depends on the provision that makes this point applicable, which was not established. Art. 5.17.3.1.7, for underground gas reservoirs placed after 1 January 2009, refers to annex 5.17.5 for the methods of determining soil corrosivity and itself sets the protection potential. Arts. 5.6.1.2.4 § 4 and 5.17.4.2.4 § 4 set the same potential for the cathodic protection of the tanks buried directly in the ground that they cover.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8","e11","e12"]},"action":{"text":"Under the annex's summarised guidance: immediately repair, replace or readjust the cathodic protection system if a check shows that the protection does not meet the requirements set.","evidenceIds":["e1","e10"]},"conditions":[{"text":"A check of the cathodic protection (functional control and maintenance, point 3.4 of annex 5.17.5) shows that the protection does not meet the requirements set; under point 3.4.1 the potential reached by the metal storage tank is the decisive criterion for its proper functioning.","evidenceIds":["e1","e3","e4","e5"]},{"text":"Point 3.1 presents section 3, to which point 3.4.1 belongs, as a summary of guidelines and requirements from international standards or codes of good practice that can serve as guidance ('kunnen als leiddraad dienen'). They are acceptable under VLAREM as code of good practice for designing, installing and maintaining cathodic protection. The mandatory checks and their frequency are in the main text of VLAREM.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"An equivalent guideline accepted as code of good practice may be followed instead of this summary (point 3.1). The potentials that the main text of VLAREM sets, such as in arts. 5.6.1.2.4 § 4, 5.17.4.2.4 § 4 and 5.17.3.1.7, apply in any case to the tanks those articles cover.","evidenceIds":["e10","e11","e12","e8"]}],"timing":[{"text":"Immediately after adverse inspection finding.","evidenceIds":["e1"]}],"limitations":["Annex 5.17.5 is a technical annex. The archived text shows it as replaced by the Flemish government decree of 19 January 1999, art. 299, in force on 1 May 1999, and gives its text no version start date. In the Codex copy of 13 December 2026 the articles that refer to annex 5.17.5 (arts. 5.6.1.2.4, 5.17.3.1.7 and 5.17.4.2.4) do so for the methods of determining and categorising soil corrosivity; a search of that copy for references to annex 5.17.5 found none to point 3.4.1. Whether, and for which installations, this sentence binds on its own is UNKNOWN.","For underground gas reservoirs placed after 1 January 2009, art. 5.17.3.1.7 itself sets the protection potential (-850 mV or more negative against a Cu/CuSO4 reference electrode, at least -950 mV in anaerobic soils); arts. 5.6.1.2.4 § 4 and 5.17.4.2.4 § 4 (versions from 1 January 2025) do so for tanks buried directly in the ground. This record does not state the duties of those articles; when cathodic protection falls short of them, those articles, not only this annex, call for action. The passage index labels the annex passage 'Art. 2.3.7.9.1'; that label is mechanical and the sentence belongs to annex 5.17.5, point 3.4.1.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts and the codes of good practice were not read.","LR5 improvement 2026-12-25: the annex and its point 3.4.1, the functional-control context, the version information and the provisions that refer to the annex were added; the actor is no longer an undefined party and the binding scope is marked UNKNOWN.","LR5 improvement 2026-12-25: the context of point 3.1 (summary of codes of good practice, equivalent guidelines accepted) and the potentials of arts. 5.6.1.2.4 § 4 and 5.17.4.2.4 § 4 were added; a start date was added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e11","e12","e2"],"note":"Latest start among the quoted parts: arts. 5.6.1.2.4 and 5.17.4.2.4 of VLAREM II, quoted for the potential to be reached, are archived in versions from 1 January 2025. The annex itself was replaced from 1 May 1999, so the text of point 3.4.1 probably applied earlier. The date says nothing about its binding force, which the record leaves open."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14

- inputSha256: `9de6b13263aed183fdae5fbb0c5f55faf2ac25bacffeb0f2ac3303ae74bd7072`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-65f639a1b1ec43407f768e65 (cited), flemish-vlarem-ii-1995/p-943f3f258c6c29561a4585b4 (cited), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-c939918421ef9bebe9b391cb (cited), flemish-vlarem-ii-1995/p-2a6390ca842e34f737d71419 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-a8fec272f66736192619896c (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-84fccee3cabcc65314793c8b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4489c3258c5589cad24d9b43 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ed5b2bce4eaaf66d570353be (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e0788fff6733d6c7cafc4f1e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f826c99e0a4e823d541da369 (context), flemish-vlarem-ii-1995/p-5ffe2d1b69f436e179c1ad73 (context), flemish-vlarem-ii-1995/p-2ac979e5ae409381a6746aa3 (cited), flemish-vlarem-ii-1995/p-196c2d0d36d04e9eb60668c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14","kind":"obligation","title":"VLAREM II art. 2.12.0.2 (chapter 2.12, waste from extractive industries, version from 25 August 2008): under § 3 an inventory of the closed facilities for extractive waste (gesloten afvalvoorzieningen; not landfills for other waste) that have a serious negative impact on the environment, or that may in the medium or short term become a serious threat to human health or the environment, is drawn up, periodically updated and made public, first by 1 May 2012 (a date that has passed), taking account of the methodologies of art. 21 of Directive 2006/21/EC on waste from extractive industries where available; § 1 designates the division competent for natural resources to keep the inventory and § 2 makes the Databank Ondergrond Vlaanderen responsible for publishing it; a task of the Flemish administration, not a duty of operators","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-943f3f258c6c29561a4585b4","versionStart":"2008-08-25","quote":"§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c939918421ef9bebe9b391cb","versionStart":"2008-08-25","quote":"ART. 2.12.0.2. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a6390ca842e34f737d71419","versionStart":"2008-08-25","quote":"§ 1. De afdeling, bevoegd voor natuurlijke rijkdommen, wordt aangewezen als bevoegde instantie om de inventaris van de gesloten afvalvoorzieningen bij te houden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65f639a1b1ec43407f768e65","versionStart":"2008-08-25","quote":"§ 2. De Databank Ondergrond Vlaanderen zorgt voor de openbaarmaking van de inventaris, vermeld in § 1, en dit via geschikte toepassingen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-84fccee3cabcc65314793c8b","versionStart":"2008-08-25","quote":"ART. 2.12.0.2. (vanaf 2008-08-25)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e0788fff6733d6c7cafc4f1e","versionStart":"2008-08-25","quote":"§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ac979e5ae409381a6746aa3","quote":"[HOOFDSTUK 2.12. BELEIDSTAKEN INZAKE HET BEHEER VAN AFVAL VAN WINNINGSINDUSTRIEËN]"}],"actor":{"text":"The Flemish administration: § 1 designates the division competent for natural resources (afdeling, bevoegd voor natuurlijke rijkdommen) as the competent body to keep the inventory, and under § 2 the Databank Ondergrond Vlaanderen makes it public through suitable applications. § 3 itself is worded passively and does not say who draws up the inventory.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Draw up, periodically update and make public an inventory of the closed facilities for waste from extractive industries that have a serious negative impact on the environment or may in the medium or short term become a serious threat to human health or the environment, taking account of the methodologies of art. 21 of Directive 2006/21/EC where available.","evidenceIds":["e1","e3","e4","e7"]},"conditions":[{"text":"Only facilities for waste from extractive industries (winningsafval): the article stands in chapter 2.12, on the policy tasks for managing that waste. Closed landfills for other waste are not covered.","evidenceIds":["e7","e1"]}],"timing":[{"text":"Historical initial deadline 1 May 2012 for drawing up the inventory; afterwards periodic updates, with no interval stated.","evidenceIds":["e1"]},{"text":"Article in its version from 25 August 2008; the Codex consolidation of 13 December 2026 shows the same version and § 3 wording.","evidenceIds":["e2","e5","e6"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen plain-text copy and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 2.12.0.2 in its version from 25 August 2008 with no end date. The Belgian Official Gazette text was not read, and the methodologies of art. 21 of Directive 2006/21/EC were not read.","Applicability: an administrative task of the Flemish authorities; the article places no duty on an operator, a site owner or a construction company. Flie has nothing to record or compute for it.","Historical date or transition, not a new future compliance deadline.","LR5 improvement 2026-12-25: actor named from § 1 and § 2 of the same article (inventory kept by the division competent for natural resources, publication by the Databank Ondergrond Vlaanderen); title, action and timing restated with the article number, version and the 13 December 2026 consolidation.","LR5 improvement 2026-12-25 (dating round): limited to facilities for extractive waste in the title, action and conditions, from the chapter heading; the first deadline is marked as passed; start date added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-08-25","evidenceIds":["e2","e1","e3","e4","e5"],"note":"Start of the archived version of VLAREM II art. 2.12.0.2. The chapter heading carries no start date in the Codex. The date of 1 May 2012 was the deadline for the first inventory, not an end date: the duty to update it periodically continues."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-878ac20b-a193-446b-bf32-7089b8d51c11

- inputSha256: `4f6b9cd2cbe89f13d289bd79f5acc137b838f2af8300a9362953e48d773d2101`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (context), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (cited), flemish-vlarem-ii-1995/p-7342487f745b6fe9297611e4 (context), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (cited), flemish-vlarem-ii-1995/p-2eb61809fb5745631e5d644d (context), flemish-vlarem-ii-1995/p-8786652f7f162a1500019892 (cited), flemish-vlarem-ii-1995/p-b40130dc14432f85fcc2b473 (cited), flemish-vlarem-ii-1995/p-769507f84b034630248afc91 (context), flemish-vlarem-ii-1995/p-3b7febc7834c3e5e2f2a09cc (cited), flemish-vlarem-ii-1995/p-de7c264f1883a93a698b69e6 (context), flemish-vlarem-ii-1995/p-bac9655d73b7a06f5f25f927 (context), flemish-vlarem-ii-1995/p-9f7cbb6acb8603031a222b6b (cited), flemish-vlarem-ii-1995/p-e0a268e1fb586c12b5a395f2 (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-7cc766fe0a4334822966952c (context), flemish-vlarem-ii-1995/p-1e0f6f9db646da6b40ef1695 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-878ac20b-a193-446b-bf32-7089b8d51c11","kind":"obligation","title":"VLAREM II art. 4.2.2.3.2 (chapter 4.2, version from 1 August 2008): in a municipality whose zoning plan has been finally adopted, a classified discharge of company wastewater without dangerous substances in the outlying area to be optimised individually meets the general conditions of art. 4.2.2.1.1, except where annex 5.3.2 sets emission limits for that type of activity, which then replace the general limits (art. 5.3.2.4, § 1); for existing permitted or notified discharges, stricter conditions take effect on the first day of the 29th month after the final adoption (art. 4.2.2.3.3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:\n- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1313a067a5d2c7e6b91dfc78","versionStart":"2012-03-31","quote":"De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40130dc14432f85fcc2b473","versionStart":"2022-11-26","quote":"§ 1. In afwijking van de algemene emissiegrenswaarden vastgesteld in hoofdstuk 4.2, gelden voor de lozingen van bedrijfsafvalwaters in functie van de aard van de bedrijvigheid voor de lozingen :"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b40130dc14432f85fcc2b473","versionStart":"2022-11-26","quote":"2° in oppervlaktewater, respectievelijk een individueel te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor de lozing in oppervlaktewater."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3b7febc7834c3e5e2f2a09cc","versionStart":"2022-11-26","quote":"§ 3. De vergunningverlenende overheid kan op basis van vergaande waterbesparende maatregelen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor bepaalde parameters hogere emissiegrenswaarden toestaan dan de emissiegrenswaarden, vermeld in paragraaf 1"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f7cbb6acb8603031a222b6b","versionStart":"2019-10-01","quote":"§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-feb5ff32856e85da5a15671c","versionId":"1553162","versionStart":"2026-11-03","quote":"3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8786652f7f162a1500019892","versionStart":"2022-11-26","quote":"ART. 5.3.2.4. (vanaf 2022-11-26)"}],"actor":{"text":"Operator of a discharge of company wastewater within chapter 4.2 of VLAREM II (art. 4.2.1.1: among others company wastewater, dewatering water and cooling water as referred to in rubrics 3.4, 3.5, 3.7 and 3.8 of the classification list). The sentence is worded passively ('moet de lozing ... beantwoorden') and does not name the person.","evidenceIds":["e1","e2"]},"action":{"text":"Ensures that the discharge meets the general conditions of art. 4.2.2.1.1, which are the general conditions for discharging company wastewater without dangerous substances into ordinary surface water or in the outlying area still to be optimised individually. Where annex 5.3.2 sets emission limits for the type of activity, those limits apply instead of the general limits (see exceptions).","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"Chapter 4.2 applies to the discharges listed in art. 4.2.1.1, among them company wastewater, dewatering water and cooling water as referred to in rubrics 3.4, 3.5, 3.7 and 3.8 of the classification list.","evidenceIds":["e2"]},{"text":"The municipal zoning plan of the municipality has been finally adopted.","evidenceIds":["e1"]},{"text":"The discharge is located in the outlying area still to be optimised individually (individueel te optimaliseren buitengebied).","evidenceIds":["e1"]},{"text":"The company wastewater contains no dangerous substances: under art. 4.2.2.1 the company wastewater of this section may contain no substances in concentrations above the classification criteria in the column 'indelingscriterium GS (gevaarlijke stoffen)' of art. 3 of annex 2.3.1 that are to be regarded as dangerous substances under annex 2C or belong to the families and groups of substances listed there, nor any other substance in a level that could be directly or indirectly harmful to human health, flora or fauna.","evidenceIds":["e1","e4"]},{"text":"Subsection 4.2.2.3 is headed 'Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering' (discharge into the public sewer). Art. 4.2.2.3.2 itself does not repeat that limit. Art. 4.2.2.1.1 sets the same conditions for discharges into ordinary surface water and for discharges in this area.","evidenceIds":["e10","e1","e5"]},{"text":"Discharges that are not in any treatment zone of the zoning plans follow the conditions of parts 4 and 5 for this same area, unless the environmental permit provides otherwise (art. 4.2.1.3, § 6).","evidenceIds":["e9"]}],"exceptions":[{"text":"Sector limits: by way of derogation from the general emission limits of chapter 4.2, discharges of company wastewater follow, according to the type of activity, the emission limits of annex 5.3.2. In this area those are the annex limits for discharge into surface water (art. 5.3.2.4, § 1, 2°, version from 26 November 2022). Check annex 5.3.2 for the activity first.","evidenceIds":["e6","e7","e14"]},{"text":"The permit authority may allow higher limits for certain parameters on the basis of far-reaching water-saving measures, under the conditions of art. 5.3.2.4, § 3.","evidenceIds":["e8"]},{"text":"Discharges that rubric 3 of the classification list does not classify are not discharges of the rubrics to which chapter 4.2 applies. Examples are dewatering water excluded in rubric 53 and washing water from cleaning tunnel walls with fully biodegradable detergents (rubric 3, note 2, version from 3 November 2026; the full list is longer). Part 6 can apply to them.","evidenceIds":["e11","e12","e13","e2"]}],"timing":[{"text":"For existing permitted or notified discharges, the conditions of subsection 4.2.2.3 that are stricter than the situation before the final adoption of the municipal zoning plan take effect on the first day of the 29th month after that final adoption (art. 4.2.2.3.3).","evidenceIds":["e3"]},{"text":"Art. 4.2.2.3.2 is archived in its version from 1 August 2008.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 4.2.2.3.2 and 4.2.2.3.3 in their versions from 1 August 2008, art. 4.2.2.1.1 from 31 March 2012, art. 4.2.2.1 from 23 February 2017 and art. 4.2.1.1 from 8 April 2025, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists arts. 4.2.1.1, 4.2.2.1.1, 4.2.2.3.2 and 4.2.2.3.3 in the same open-ended versions and shows art. 4.2.2.3.2 with the same wording. The authentic Belgian Official Gazette text, the municipal zoning plans, annexes 2C, 2.3.1 and 5.3.2 and permit conditions were not checked.","Art. 4.2.2.1.1 sets, among others, a pH between 6.5 and 9, a five-day biochemical oxygen demand of at most 25 mg/l, a temperature of at most 30 °C and at most 60 mg/l suspended solids; its conditions are not restated in full here. The deferred effect of art. 4.2.2.3.3 is also stated in lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12. A discharge in the central area or the collectively optimised or to-be-optimised outlying area falls under art. 4.2.2.3.1 instead.","LR5 improvement 2026-12-25: article, chapter 4.2 scope (art. 4.2.1.1), the meaning of 'no dangerous substances' (art. 4.2.2.1) and the deferred effect for existing discharges (art. 4.2.2.3.3) added with quotations; 'individueel te optimaliseren buitengebied' rendered as the outlying area still to be optimised individually.","LR5 improvement 2026-12-25 (dating round): the sector limits of annex 5.3.2 (art. 5.3.2.4), the exclusions of rubric 3, the discharges outside the zones (art. 4.2.1.3, § 6) and the subsection heading were added; start date added.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e11","e12","e13","e1","e2","e3","e4","e5","e6","e7","e14"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 3 of the classification list is archived in the version from 3 November 2026. Art. 4.2.2.3.2 itself starts on 1 August 2008, art. 5.3.2.4 is archived from 26 November 2022 and the scope article 4.2.1.1 from 8 April 2025. For existing discharges in a given municipality the stricter conditions start on the first day of the 29th month after the final adoption of its zoning plan."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10

- inputSha256: `364c2d7c265d08f32393d7b7a2fbed7dfe24d3c9a8d96992a2c29fcfad4fa298`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (cited), flemish-vlarem-ii-1995/p-d3f9e0a5bf0e10eb91aef969 (cited), flemish-vlarem-ii-1995/p-24c934246efdd847667575d5 (cited), flemish-vlarem-ii-1995/p-d03b634d01b0d16ad2f819b9 (context), flemish-vlarem-ii-1995/p-bd79acb8b16ec50968d6c9bf (context), flemish-vlarem-ii-1995/p-e8b83401d97fa00c81dfe5af (cited), flemish-vlarem-ii-1995/p-a0649d6b6fa10acd6ef4d3a1 (context), flemish-vlarem-ii-1995/p-f56c4d71e20a7ddb7a5234b2 (context), flemish-vlarem-ii-1995/p-f5c36cd1fcec142f7ef44543 (cited), flemish-vlarem-ii-1995/p-0e9db84cb237e9642be7e03e (context), flemish-vlarem-ii-1995/p-c3abc7ad3902d7fc9b3b6fa4 (context), flemish-vlarem-ii-1995/p-c608d367eeaccc16ad48542e (cited), flemish-vlarem-ii-1995/p-a0b74376fdcf3c78108c966e (context), flemish-vlarem-ii-1995/p-291f901eb8866f8f2efb11ff (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-38a7810f60b05bad2e4408fa (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd80f0ade0773ec46a574d8a (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bf2a3d108e46d82c59dbecac (context), flemish-vlarem-ii-1995/p-dd80d0b977ea1a66a5b73c85 (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (cited), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (cited), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-ad806de9b3d556aa9cc9dd4a (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-5a21df2a304171c44103cddb (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-feb5ff32856e85da5a15671c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10","kind":"obligation","title":"VLAREM II art. 5.2.4.6.1, §§ 1 and 2 (section 5.2.4, landfills of rubrics 2.3.6 and 2.4.4, not mono-landfills for dredged material; special transitional rules for landfills permitted before 16 July 2001, whose parts finished by 31 December 2005 can fall outside the aftercare conditions): the landfill operator carries out a control and supervision programme in the operation and aftercare phases, whose control procedures check at least waste acceptance, the landfill processes, the environmental protection systems and the permit conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de processen op de stortplaats naar wens verlopen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d3f9e0a5bf0e10eb91aef969","versionStart":"2008-05-21","quote":"- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-24c934246efdd847667575d5","versionStart":"2008-05-21","quote":"§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8b83401d97fa00c81dfe5af","versionStart":"2013-09-20","quote":"De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5c36cd1fcec142f7ef44543","quote":"Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c608d367eeaccc16ad48542e","quote":"[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-68ca1dfd2e8d66f27330c037","versionStart":"2008-05-21","quote":"ART. 5.2.4.6.1. (vanaf 2008-05-21)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd80f0ade0773ec46a574d8a","quote":"5.2.4.6.1. (21/05/2008 - ...)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.\nDe voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:\n- worden ingericht na 16 juli 2001, of\n- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of\n- niet definitief zijn afgewerkt op 31 december 2005."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6518232bcec7a36ed158dfcb","versionStart":"2017-02-23","quote":"De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6518232bcec7a36ed158dfcb","versionStart":"2017-02-23","quote":"Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden."},{"id":"e17","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"ART. 5.2.4.0.3. (vanaf 2017-02-23)"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-ad806de9b3d556aa9cc9dd4a","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit."},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-4bc47cd66237cba60e49a3bd","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-5a21df2a304171c44103cddb","versionId":"1553162","versionStart":"2026-11-03","quote":"2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen"}],"actor":{"text":"Operator (exploitant) of a landfill under section 5.2.4 of VLAREM II, which applies to installations of rubrics 2.3.6 and 2.4.4 of the classification list (art. 5.2.4.0.1).","evidenceIds":["e6","e7","e8"]},"action":{"text":"Carries out a control and supervision programme in the operation and aftercare phases, as further laid down in subsection 5.2.4.6. Under § 1 the control procedures of that subsection are the minimum needed to check that the waste is accepted for disposal in line with the criteria for the landfill class concerned, that the processes on the landfill run as intended, that the environmental protection systems work fully as expected and that the permit conditions for the landfill are met.","evidenceIds":["e6","e1","e2","e3","e4","e5","e9"]},"conditions":[{"text":"Landfill within section 5.2.4: an installation of rubric 2.3.6 or 2.4.4 of the classification list (art. 5.2.4.0.1). Rubric 2.3.6 covers landfills other than those of rubric 2.3.7. Rubric 2.4.4 covers landfills that receive more than 10 tonnes a day or have a total capacity of more than 25,000 tonnes, except landfills for inert waste (annex 1, version from 3 November 2026).","evidenceIds":["e7","e8","e19","e21","e22"]}],"exceptions":[{"text":"Not landfilling, and so not under rubric 2.3.6: putting materials or substances in their natural state directly back at the place of extraction, if they come from Tertiary or Quaternary deposits (sand, clay, loam, marl and gravel).","evidenceIds":["e19"]},{"text":"Mono-landfills for dredged or cleared sediment belong to rubric 2.3.7, a), not to rubric 2.3.6.","evidenceIds":["e19","e20"]},{"text":"Landfills permitted before 16 July 2001 (art. 5.2.4.0.3, point 2): the conditions on finishing and aftercare apply only to parts laid out after 16 July 2001, or taken into use after publication of the amending decree in the Belgian Official Gazette, or not definitively finished on 31 December 2005. A part that meets none of these is outside those conditions. The article does not name subsection 5.2.4.6; that its aftercare checks belong to the conditions on aftercare is a reading. Conditions on layout and infrastructure apply only to landfills or parts laid out after 16 July 2001. Conditions on operation and on accepting waste have applied to all existing landfills since the first day of the fourth month after that publication.","evidenceIds":["e12","e13","e14"]},{"text":"Landfills that got no permission to continue had to close by 31 December 2005 at the latest under the closure and aftercare rules of their earlier permit. Landfills whose operator filed no adaptation plan in time had to close by the same date and be finished under the permit conditions (art. 5.2.4.0.3, point 2).","evidenceIds":["e15","e16"]},{"text":"Older transition (art. 5.2.4.0.3, point 1): the provisions on the aftercare period and activities (then art. 5.2.4.4.6) applied from 1 January 1996 to landfills not definitively finished on 31 December 1995.","evidenceIds":["e17"]}],"timing":[{"text":"During the operation phase and the aftercare phase of the landfill.","evidenceIds":["e6","e9"]},{"text":"Art. 5.2.4.6.1 in the version from 21 May 2008, listed with no end date in the Codex copy of 13 December 2026 (21/05/2008 - ...); art. 5.2.4.0.1 in the version from 20 September 2013.","evidenceIds":["e10","e11","e7"]},{"text":"Art. 5.2.4.0.3 (version from 23 February 2017) holds the transitional provisions; its dates have passed, but they still decide which old landfills or parts are covered (see exceptions).","evidenceIds":["e12","e14","e18"]}],"limitations":["Paragraph 1 sets out what the control procedures of subsection 5.2.4.6 must at least check and imposes no duty by itself; the duty to carry out the programme is in § 2. The procedures themselves are in the further articles of subsection 5.2.4.6 (from art. 5.2.4.6.2), which were not read for this record. Paragraphs 3 (notifying significant adverse environmental effects and following the corrective measures decided by the supervising authority) and 4 (analyses by a recognised laboratory) are not stated here.","Transitional art. 5.2.4.0.3 was read. The publication date of the amending decree and the individual adaptation plans, which can set their own transition up to 16 July 2009, were not checked. Point 3 of that article concerns waste acceptance (subsection 5.2.4.1) and the category of existing landfills, not this programme.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); rubrics 2.3.6, 2.3.7 and 2.4.4 are quoted from annex 1 in the version from 3 November 2026; the Official Gazette texts and the permit were not read.","LR5 improvement 2026-12-25: the actor (landfill operator, § 2), the operation and aftercare phases, the section scope (art. 5.2.4.0.1), the transitional article and the dated version check were added; § 1 is now stated as the minimum content of the programme, not as a duty of an unnamed party.","LR5 improvement 2026-12-25 (dating round): the transitional rules for old landfills and the limits of rubrics 2.3.6 and 2.4.4 are now stated instead of left open; start date added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e19","e20","e21","e22","e7","e18","e10","e1","e6"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubrics 2.3.6, 2.3.7 and 2.4.4 of the classification list are archived in the version from 3 November 2026. Art. 5.2.4.6.1 itself starts on 21 May 2008, the scope article 5.2.4.0.1 on 20 September 2013 and the archived version of art. 5.2.4.0.3 on 23 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10

- inputSha256: `04b9df0db2019b3b7ca62a8b1295d50f10ce7dfba793fc54162b53c09d193fbd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context), flemish-vlarem-ii-1995/p-ddf2acf31cd476ccdc04d058 (cited), flemish-vlarem-ii-1995/p-1991621b8bbbadb164d30096 (context), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-16a809f212b3d35a4fe16c72 (cited), flemish-vlarem-ii-1995/p-955c4ae9f76315cbd948e178 (cited), flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (cited), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (context), flemish-vlarem-ii-1995/p-e3b259889d8b41eb4b62671d (context), flemish-vlarem-ii-1995/p-7d34be821ce8d29350b201c6 (cited), flemish-vlarem-ii-1995/p-8e17f33505cf159ab6990cfa (context), flemish-vlarem-ii-1995/p-bafafebf4adb1e49a3e2e706 (context), flemish-vlarem-ii-1995/p-45d850d575a5309bdf13ea51 (cited), flemish-vlarem-ii-1995/p-fcd145bacb30f3341b9b5ba3 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b97e1e7f2f88bda7bf35fb29 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3b4f15f6e4e91547a616f526 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-66200e048a640e2254cbcc43 (context), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-4bc47cd66237cba60e49a3bd (context), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-f37a045ffd60f80f30ffa8c5 (cited), flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03/p-1ecd083a4a2928bc193ca3b2 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (cited), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10","kind":"obligation","title":"VLAREM II art. 5.2.6.4.1 (section 5.2.6, extractive waste; installations of rubric 2.3.11, which does not cover unpolluted soil and non-marketable fractions of surface minerals; transitional rules for facilities from before 1 May 2008): when extractive waste is put back into excavation voids created by surface or underground extraction for rehabilitation and construction purposes, appropriate measures are taken to secure its stability, prevent soil and water pollution and monitor the waste and the void","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16a809f212b3d35a4fe16c72","versionStart":"2008-08-25","quote":"§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-955c4ae9f76315cbd948e178","versionStart":"2008-08-25","quote":"§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2bda0b5ecc44a133874b14b","versionStart":"2008-08-25","quote":"Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7d34be821ce8d29350b201c6","versionStart":"2019-01-01","quote":"§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-45d850d575a5309bdf13ea51","quote":"[Subafdeling 5.2.6.4. Uitgegraven ruimten]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3b4f15f6e4e91547a616f526","quote":"5.2.6.4.1. (25/08/2008 - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater"},{"id":"e23","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen"},{"id":"e24","sourceId":"flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03","passageId":"p-f37a045ffd60f80f30ffa8c5","versionId":"1553162","versionStart":"2026-11-03","quote":"maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden."},{"id":"e25","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."},{"id":"e26","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb07b75d63add8055124b2e7","versionStart":"2008-08-25","quote":"§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn."},{"id":"e27","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7cf6a7aff8539eb6f486a972","versionStart":"2008-08-25","quote":"§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn."},{"id":"e28","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ddf2acf31cd476ccdc04d058","versionStart":"2008-08-25","quote":"ART. 5.2.6.4.1. (vanaf 2008-08-25)"}],"actor":{"text":"Operator (exploitant) of an installation of rubric 2.3.11 of the classification list, to which section 5.2.6 applies (art. 5.2.6.0.1, § 1); art. 5.2.6.4.1 is worded passively and names no addressee.","evidenceIds":["e1","e5","e9"]},"action":{"text":"Take appropriate measures to ensure stability, prevent soil and water pollution and monitor the waste and excavated space.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Installation of rubric 2.3.11 of the classification list (art. 5.2.6.0.1, § 1): collecting or depositing extractive waste on a site for the periods of the rubric (annex 1, version from 3 November 2026). There is no minimum period for category A facilities and for facilities for waste that the waste management plan characterises as hazardous. The period is more than six months for hazardous waste that is generated unexpectedly, more than one year for non-hazardous non-inert waste, and more than three years for non-hazardous prospecting waste, waste from the extraction, treatment and storage of peat, and inert waste.","evidenceIds":["e5","e12","e13","e14","e15","e16"]},{"text":"Rubric 2.3.11 says that excavation voids in which waste is put back after extraction for rehabilitation and construction purposes do not count as waste facilities. Art. 5.2.6.4.1 sets separate measures for exactly those voids, but section 5.2.6 applies only to installations of that rubric. Whether the article also applies where there is only a backfilled void and no other facility of the rubric is not settled by the text.","evidenceIds":["e1","e5","e24"]},{"text":"Extractive waste is put back, for rehabilitation and construction purposes, into excavation voids created by surface or underground extraction; the provisions referred to in points 1° to 3° apply mutatis mutandis.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"Not under rubric 2.3.11: 1° waste generated by prospecting, extracting and treating minerals and working quarries that does not come directly from those activities; 2° waste from offshore prospecting, extraction and treatment; 3° as far as not prohibited and if permitted, certain injections of water into geological formations, and re-injection of groundwater pumped from mines and quarries or associated with civil engineering construction or maintenance works; 4° unpolluted soil and non-marketable fractions of surface minerals (annex 1, version from 3 November 2026).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]},{"text":"Art. 5.2.6.0.1, § 2 disapplies art. 5.2.6.6.1 as a whole for inert waste and for waste from the extraction, treatment and storage of peat, and art. 5.2.6.6.1, §§ 3 and 4 for non-hazardous non-inert waste, in each case unless the waste is deposited in a category A waste facility. Art. 5.2.6.4.1 itself is not listed there. Whether these exclusions also remove the monitoring measure of point 3°, which applies art. 5.2.6.6.1, § 3 mutatis mutandis, is not settled by the text and remains UNKNOWN; no reading is adopted here.","evidenceIds":["e6","e7","e4","e8"]},{"text":"Transition (art. 5.2.6.10.1, §§ 1 and 2): a waste facility that was permitted or already operating on 1 May 2008 had to comply with the section by 1 May 2012, a facility of art. 5.2.6.8.1, § 1, by 1 May 2014 and a facility of art. 5.2.6.7.1, § 4, within the periods set there. The dates of 2012 and 2014 have passed. § 1 does not apply to facilities that were closed on 1 May 2008; the text does not say whether the section otherwise applies to them.","evidenceIds":["e11","e25","e26"]},{"text":"Facilities that stopped accepting waste before 1 May 2006, or that complete closure under the applicable Community or national legislation or programmes approved by OVAM, and that were effectively closed by 31 December 2010, are exempt from listed provisions (art. 5.2.6.10.1, § 3). Art. 5.2.6.4.1 is not on that list, and neither are the provisions it refers to.","evidenceIds":["e27"]}],"timing":[{"text":"Art. 5.2.6.4.1 in the version from 25 August 2008, listed with no end date in the Codex copy of 13 December 2026 (25/08/2008 - ...). The transitional dates are under the exceptions.","evidenceIds":["e28","e10"]}],"limitations":["Points 1° and 2° refer to art. 5.2.6.5.1, §§ 1 and 2 and art. 5.2.6.7.1, §§ 1 and 3, which are not among the provisions disapplied by art. 5.2.6.0.1, § 2 (that list names art. 5.2.6.5.1, § 3 and art. 5.2.6.7.1, § 4). Those texts were read but are not restated here; art. 5.2.6.7.1, § 3, is itself about voids that may flood after closure. Art. 5.2.6.6.1, § 3 places maintenance, monitoring, control and corrective measures in the after-closure phase on the operator for at least thirty years, and how that applies mutatis mutandis to a backfilled void is not settled by the text.","Section 5.2.6 governs only installations of rubric 2.3.11; backfilling outside such an installation, for example with other material from building works, is not governed by this article.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); rubric 2.3.11 is quoted from annex 1 in the version from 3 November 2026; the Official Gazette texts and the permit were not read.","LR5 improvement 2026-12-25: the section scope (rubric 2.3.11), the operator as actor, the exclusions of art. 5.2.6.0.1, § 2 with the open question on point 3°, the transitional rule and the dated version check were added.","LR5 improvement 2026-12-25 (dating round): the periods and exclusions of rubric 2.3.11, its note on backfilled voids and all groups of the transitional art. 5.2.6.10.1 were added; start date added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e12","e24","e28","e1","e5","e8"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 2.3.11 of the classification list is archived in the version from 3 November 2026. Arts. 5.2.6.0.1, 5.2.6.4.1 and 5.2.6.10.1 stand in their versions from 25 August 2008 and art. 5.2.6.6.1 in that from 1 January 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6

- inputSha256: `15859fe5d6cec13868fc72c401b18c6c6fbb45b0e9141fa5749b40b907e419e5`
- dependencyDigests: `{"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20": "2d108c8ad14d8469ec8ce2d543ce837fb895503af392476c1c5ae37cb34912e0"}`
- passages: flemish-vlarem-ii-1995/p-35dde60243971620ec7f2878 (context), flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (cited), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (cited), flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-49d7101e816df36556b85cd6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2973c5eaed66ca4a36073450 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-37f9987095d3a082fcaec4b6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4e571e4b993a7b35a5243af9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-262753c76ea263c435b3da72 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ed92cc1e1a696c6c2c8891ad (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6dc65ca762d819d0660b58fc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a249681be0da670d987ce75 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8e1245ccf55aecae0323775 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-e5ca982197ccde158177b23f (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-e589999519d0f5401ab02d14 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-37c7ca19bfb27e376a197f9e (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), ovam-vlarem-i-annex1-2015-05-31/p-75432141990adb134aaae29e (context), ovam-vlarem-i-annex1-2015-05-31/p-719f1f1c4562efe8314868bf (cited), ovam-vlarem-i-annex1-2015-05-31/p-e889dd21761d0dd311efb4e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 4, first sentence (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): in an installation within art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 where vehicles or their parts are coated for repair, protection or decoration outside the factory; subrubric 4.3 starts at 5 kW installed power and excludes coating with a roller, aerosol can or brush; not spraying directly linked to new-vehicle production in the same installation), receptacles containing solvent-containing products or waste are kept tightly closed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93babcbeab799e994ba730f9","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9901f32affe21d748a0012f5","versionStart":"2006-08-01","quote":"§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2973c5eaed66ca4a36073450","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-262753c76ea263c435b3da72","versionStart":"2006-08-01","quote":"§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9a249681be0da670d987ce75","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken))"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | a) | 1° | | | i) | | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A\n4.3. | a) | 1° | | | ii) | | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | b) | 1° | | | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A\n4.3. | b) | 1° | | | ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-a9bf651e42ad60929745d4da","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A\n4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-37c7ca19bfb27e376a197f9e","versionId":"1553172","versionStart":"2026-11-03","quote":"59.3. | overspuiten van voertuigen alle industriële of commerciële activiteiten en daarmee verband houdende ontvettingsactiviteiten waaronder:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-37c7ca19bfb27e376a197f9e","versionId":"1553172","versionStart":"2026-11-03","quote":"59.3. | 2° | | | het aanbrengen van een coating op aanhangwagens (met inbegrip van opleggers)"},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-719f1f1c4562efe8314868bf","quote":"2° het aanbrengen van de\noorspronkelijke coating op\nvoertuigen, of een deel\ndaarvan, met voor het\noverspuiten gebruikelijke\ncoatings op een andere plaats\ndan de oorspronkelijke"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1): an installation of subrubric 59.3, 2°, of the classification list, or of subrubric 4.3 insofar as it coats vehicles or vehicle parts as part of their repair, protection or decoration outside the factory; not where the spraying is directly linked to the production of new vehicles in the same installation. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Keeps receptacles that contain solvent-containing products or waste tightly closed.","evidenceIds":["e2"]},"conditions":[{"text":"The installation falls within subsection 5.4.3.2 under art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 with the activity of coating vehicles or vehicle parts as part of their repair, protection or decoration outside the factory); the subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e4"]},{"text":"Subrubric 4.3 covers the mechanical, pneumatic or electrostatic application of coatings. In each of its groups a), b) and c) the lowest class starts at 5 kW of total installed power, so smaller installations are not classified under it (annex 1, version from 3 November 2026).","evidenceIds":["e8","e9","e10","e11"]},{"text":"Subrubric 59.3, 2°, in the version from 3 November 2026 is the coating of trailers, semi-trailers included. In the unofficial consolidation of the VLAREM I list as in force on 31 May 2015 the same number stood for applying the original coating with refinishing materials away from the original production line. The scope article 5.4.3.2.1 dates from 7 September 2009; which activity its reference means today is not settled. Coating of a trailer for repair can also fall under subrubric 4.3.","evidenceIds":["e12","e13","e14","e3"]}],"exceptions":[{"text":"Not where the spraying activities are directly linked to the production of new vehicles in the same installation.","evidenceIds":["e3"]},{"text":"Subrubric 4.3 does not cover applying coatings with a roller, aerosol can or brush, coating a building or another fixed structure, road markings, or the printing activities of rubric 11.","evidenceIds":["e8"]}],"timing":[{"text":"Art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e1","e5","e6","e7"]}],"limitations":["Source: VLAREM II, Codex Vlaanderen plain-text copy, and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 5.4.3.2.4 (version from 1 August 2006) and art. 5.4.3.2.1 (version from 7 September 2009) with no end date and the same wording. Subrubrics 59.3 and 4.3 are quoted from annex 1 in the version from 3 November 2026. The Belgian Official Gazette text was not read.","Applicability: a sectoral condition for vehicle-refinishing installations only. It is not a general duty for other users of solvent-containing products, such as painting on a construction site; a construction company is concerned only if it operates such an installation. The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20.","The other sentence of § 4 is stated in lk-5e135bd3-7916-4d34-b943-f86b48c7016a. §§ 1 to 3 of the article are in other records.","LR5 improvement 2026-12-25: split from lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04, which stated both sentences of art. 5.4.3.2.4 § 4 without the article number or the subsection scope; this record states one sentence with the scope of art. 5.4.3.2.1. The original keeps its text and history.","LR5 improvement 2026-12-25 (dating round): the 5 kW threshold and the exclusions of subrubric 4.3 and the present and earlier meaning of subrubric 59.3, 2°, were added; start date added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.4.3.2.4 § 4."},{"type":"DEPENDS_ON","target":"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20","evidenceIds":["e3"],"note":"Art. 5.4.3.2.1 sets the installations to which subsection 5.4.3.2, and so this paragraph, applies; the target states that scope."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8","e9","e10","e11","e12","e13","e1","e3","e5"],"note":"Later than strictly necessary. Latest start among the quoted parts: subrubrics 4.3 and 59.3 of the classification list are archived in the version from 3 November 2026. Art. 5.4.3.2.4 itself starts on 1 August 2006 and the scope article 5.4.3.2.1 on 7 September 2009."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5e135bd3-7916-4d34-b943-f86b48c7016a

- inputSha256: `3dcd6a5fab0ae97721ee8c2bb9a283ae9a2525e8213747506b8577d5f2f79bf6`
- dependencyDigests: `{"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20": "2d108c8ad14d8469ec8ce2d543ce837fb895503af392476c1c5ae37cb34912e0"}`
- passages: flemish-vlarem-ii-1995/p-35dde60243971620ec7f2878 (context), flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (cited), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (cited), flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-49d7101e816df36556b85cd6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2973c5eaed66ca4a36073450 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-37f9987095d3a082fcaec4b6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4e571e4b993a7b35a5243af9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-262753c76ea263c435b3da72 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ed92cc1e1a696c6c2c8891ad (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6dc65ca762d819d0660b58fc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a249681be0da670d987ce75 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8e1245ccf55aecae0323775 (context), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-e5ca982197ccde158177b23f (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-a9bf651e42ad60929745d4da (cited), flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03/p-c91c23bcbc4e1b8c95d727cb (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-e589999519d0f5401ab02d14 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-37c7ca19bfb27e376a197f9e (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), ovam-vlarem-i-annex1-2015-05-31/p-75432141990adb134aaae29e (context), ovam-vlarem-i-annex1-2015-05-31/p-719f1f1c4562efe8314868bf (cited), ovam-vlarem-i-annex1-2015-05-31/p-e889dd21761d0dd311efb4e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e135bd3-7916-4d34-b943-f86b48c7016a","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 4, second sentence (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): in an installation within art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 where vehicles or their parts are coated for repair, protection or decoration outside the factory; subrubric 4.3 starts at 5 kW installed power and excludes coating with a roller, aerosol can or brush; not spraying directly linked to new-vehicle production in the same installation), cleaning cloths soaked with organic solvents are kept in closed containers after use","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93babcbeab799e994ba730f9","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9901f32affe21d748a0012f5","versionStart":"2006-08-01","quote":"Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2973c5eaed66ca4a36073450","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-262753c76ea263c435b3da72","versionStart":"2006-08-01","quote":"Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9a249681be0da670d987ce75","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken))"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | a) | 1° | | | i) | | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A\n4.3. | a) | 1° | | | ii) | | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-e5ca982197ccde158177b23f","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | b) | 1° | | | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A\n4.3. | b) | 1° | | | ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03","passageId":"p-a9bf651e42ad60929745d4da","versionId":"1553163","versionStart":"2026-11-03","quote":"4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A\n4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-37c7ca19bfb27e376a197f9e","versionId":"1553172","versionStart":"2026-11-03","quote":"59.3. | overspuiten van voertuigen alle industriële of commerciële activiteiten en daarmee verband houdende ontvettingsactiviteiten waaronder:"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-37c7ca19bfb27e376a197f9e","versionId":"1553172","versionStart":"2026-11-03","quote":"59.3. | 2° | | | het aanbrengen van een coating op aanhangwagens (met inbegrip van opleggers)"},{"id":"e14","sourceId":"ovam-vlarem-i-annex1-2015-05-31","passageId":"p-719f1f1c4562efe8314868bf","quote":"2° het aanbrengen van de\noorspronkelijke coating op\nvoertuigen, of een deel\ndaarvan, met voor het\noverspuiten gebruikelijke\ncoatings op een andere plaats\ndan de oorspronkelijke"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1): an installation of subrubric 59.3, 2°, of the classification list, or of subrubric 4.3 insofar as it coats vehicles or vehicle parts as part of their repair, protection or decoration outside the factory; not where the spraying is directly linked to the production of new vehicles in the same installation. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Keeps cleaning cloths soaked with organic solvents in closed containers after use.","evidenceIds":["e2"]},"conditions":[{"text":"The installation falls within subsection 5.4.3.2 under art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 with the activity of coating vehicles or vehicle parts as part of their repair, protection or decoration outside the factory); the subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e4"]},{"text":"Subrubric 4.3 covers the mechanical, pneumatic or electrostatic application of coatings. In each of its groups a), b) and c) the lowest class starts at 5 kW of total installed power, so smaller installations are not classified under it (annex 1, version from 3 November 2026).","evidenceIds":["e8","e9","e10","e11"]},{"text":"Subrubric 59.3, 2°, in the version from 3 November 2026 is the coating of trailers, semi-trailers included. In the unofficial consolidation of the VLAREM I list as in force on 31 May 2015 the same number stood for applying the original coating with refinishing materials away from the original production line. The scope article 5.4.3.2.1 dates from 7 September 2009; which activity its reference means today is not settled. Coating of a trailer for repair can also fall under subrubric 4.3.","evidenceIds":["e12","e13","e14","e3"]},{"text":"The cloths are soaked with organic solvents and have been used.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not where the spraying activities are directly linked to the production of new vehicles in the same installation.","evidenceIds":["e3"]},{"text":"Subrubric 4.3 does not cover applying coatings with a roller, aerosol can or brush, coating a building or another fixed structure, road markings, or the printing activities of rubric 11.","evidenceIds":["e8"]}],"timing":[{"text":"Art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e1","e5","e6","e7"]}],"limitations":["Source: VLAREM II, Codex Vlaanderen plain-text copy, and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 5.4.3.2.4 (version from 1 August 2006) and art. 5.4.3.2.1 (version from 7 September 2009) with no end date and the same wording. Subrubrics 59.3 and 4.3 are quoted from annex 1 in the version from 3 November 2026. The Belgian Official Gazette text was not read.","Applicability: a sectoral condition for vehicle-refinishing installations only. It is not a general duty for other users of solvent-containing products, such as painting on a construction site; a construction company is concerned only if it operates such an installation. The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20.","The other sentence of § 4 is stated in lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6. §§ 1 to 3 of the article are in other records.","LR5 improvement 2026-12-25: split from lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04, which stated both sentences of art. 5.4.3.2.4 § 4 without the article number or the subsection scope; this record states one sentence with the scope of art. 5.4.3.2.1. The original keeps its text and history.","LR5 improvement 2026-12-25 (dating round): the 5 kW threshold and the exclusions of subrubric 4.3 and the present and earlier meaning of subrubric 59.3, 2°, were added; start date added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.4.3.2.4 § 4."},{"type":"DEPENDS_ON","target":"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20","evidenceIds":["e3"],"note":"Art. 5.4.3.2.1 sets the installations to which subsection 5.4.3.2, and so this paragraph, applies; the target states that scope."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e8","e9","e10","e11","e12","e13","e1","e3","e5"],"note":"Later than strictly necessary. Latest start among the quoted parts: subrubrics 4.3 and 59.3 of the classification list are archived in the version from 3 November 2026. Art. 5.4.3.2.4 itself starts on 1 August 2006 and the scope article 5.4.3.2.1 on 7 September 2009."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d6490f0a-b94a-4793-a849-f163d1e83caf

- inputSha256: `a15e9fd0d9bdeac811b1815dd7473360d30c269b5956b82186472596fe3bc9c5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (cited), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (context), flemish-vlarem-ii-1995/p-48dca84373f809b9a8933643 (context), flemish-vlarem-ii-1995/p-df84cddf1c3fa24c484aeb57 (cited), flemish-vlarem-ii-1995/p-df2e975d65e2473406885f0c (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-432deb3289d9f7977a22b3e8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7b65af48da4eb66b8d6bf2f2 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ee0fe76b5c0553a5cfea86c9 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c1dd714caafd0ba0040a022b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26/p-8f5924e363a60debd39f7491 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26/p-cabd4d34e4f6447b9aacce00 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26/p-2401220003f4a1da2fe91e35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6490f0a-b94a-4793-a849-f163d1e83caf","kind":"obligation","title":"VLAREM II art. 5.51.2.2, first paragraph (chapter 5.51, contained use of genetically modified and/or pathogenic organisms, installations of rubric 51, with the exclusions of rubric 51.1 for certain GMOs, version from 1 August 2006): the user appoints a biosafety coordinator, who must have the competences needed to carry out the task, in particular experience in contained use of GMOs and/or pathogenic organisms, and the time and means needed to carry it out","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"ART. 5.51.2.2. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df84cddf1c3fa24c484aeb57","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-7b65af48da4eb66b8d6bf2f2","versionId":"1533300","versionStart":"2026-12-12","quote":"- \"gebruiker\" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26","passageId":"p-cabd4d34e4f6447b9aacce00","versionId":"1517813","versionStart":"2027-09-26","quote":"51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden."}],"actor":{"text":"The user ('gebruiker': any natural or legal person responsible for the contained use of GMOs or pathogenic organisms, art. 1.1.2) of an installation of rubric 51, to which chapter 5.51 applies (art. 5.51.1.1).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Appoints a biosafety coordinator who has the competences needed to carry out the task, in particular experience in the field of contained use of GMOs and/or pathogenic organisms, and who has the time and means needed to carry out the task.","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 5.51 of VLAREM II, whose provisions apply to the installations of rubric 51 of the classification list (art. 5.51.1.1).","evidenceIds":["e3"]},{"text":"Rubric 51 has two parts. Rubric 51.1 covers installations where organisms are genetically modified or where such GMOs are cultured, stored, transported, destroyed, removed or otherwise used. Rubric 51.2 covers other installations for activities in which pathogenic organisms are deliberately cultured, stored, transported, destroyed, removed or otherwise used (annex 1, version from 3 November 2026).","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Rubric 51.1 does not apply to installations: (1) where micro-organisms arise through the techniques or methods listed in annex 1.5.1.1.B; (2) where contained use concerns only types of genetically modified micro-organisms that are harmless to human health and the environment under the criteria of annex 1.5.1.2.A and listed in annex 1.5.1.2.B; (3) for GMOs placed on the market under Directive 2001/18/EC or other Community legislation with a comparable specific environmental risk assessment, provided that the contained use meets any conditions of that consent or authorisation.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 August 2006.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.51.2.2 in its version from 1 August 2006, without end date, and art. 5.51.1.1 (no start date printed); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 5.51.2.2 as (01/08/2006 - ...) with the same wording. The definition of 'gebruiker' was read in the archived art. 1.1.2 version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12), under the definitions for genetically modified and/or pathogenic organisms. The authentic Belgian Official Gazette text was not checked.","The coordinator's tasks (second and third paragraphs of art. 5.51.2.2) are in lk-033af11d-8303-4b6c-994d-0fa73cc8b823. The article does not say how the appointment is made or recorded.","Rubric 51 is quoted from annex 1 in the version from 3 November 2026; that version ends on 25 September 2027, and the archived version from 26 September 2027 has the same text for rubric 51. Annexes 1.5.1.1.B, 1.5.1.2.A and 1.5.1.2.B were not read. An installation that rubric 51.1 excludes can still fall under rubric 51.2 for pathogenic organisms.","LR5 improvement 2026-12-25: split from the compound record lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00; this record states the first paragraph of art. 5.51.2.2 (appointment of a coordinator with the required competence, experience, time and means). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25 (dating round): the content of rubric 51 and the exclusions of rubric 51.1 were added; start date added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00","evidenceIds":["e2"],"note":"Atomic successor: art. 5.51.2.2, first paragraph (appointment of the biosafety coordinator)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e4","e5","e6","e7","e1","e2"],"note":"Later than strictly necessary. Latest start among the quoted parts: the definition of 'gebruiker' in art. 1.1.2 of VLAREM II is quoted from the version from 12 December 2026, and rubric 51 from the version from 3 November 2026. Art. 5.51.2.2 itself starts on 1 August 2006. The Codex prints art. 5.51.1.1 without a start date; its amendment note gives 1 April 2004."},"applicationUntil":{"status":"OPEN_ENDED","evidenceIds":["e8"],"note":"No end date for the article in the archived text. The quoted version of rubric 51 ends on 25 September 2027, but the archived version from 26 September 2027 repeats it; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-033af11d-8303-4b6c-994d-0fa73cc8b823

- inputSha256: `5bda390ca5feddfe656deff92207336edd784a9d137d10a1818531a1faaca1a0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-b31c1f705e8d840ec5d0accc (cited), flemish-vlarem-ii-1995/p-6b841231ef82b75dd3b26f5c (context), flemish-vlarem-ii-1995/p-48dca84373f809b9a8933643 (context), flemish-vlarem-ii-1995/p-df84cddf1c3fa24c484aeb57 (cited), flemish-vlarem-ii-1995/p-df2e975d65e2473406885f0c (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c1dd714caafd0ba0040a022b (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26/p-8f5924e363a60debd39f7491 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26/p-cabd4d34e4f6447b9aacce00 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26/p-2401220003f4a1da2fe91e35 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-033af11d-8303-4b6c-994d-0fa73cc8b823","kind":"obligation","title":"VLAREM II art. 5.51.2.2, second and third paragraphs (chapter 5.51, contained use of genetically modified and/or pathogenic organisms, installations of rubric 51, with the exclusions of rubric 51.1 for certain GMOs, version from 1 August 2006): the biosafety coordinator supervises the risk assessment of the contained use carried out by the users and coordinates the notifications or authorisation applications of chapter 5.51, and also has as tasks: training the staff involved in the contained use, waste management, seeing to it that all necessary measures are taken when an accident occurs, a quality registration of the data on the GMOs and/or pathogens used, supervising storage of GMOs and/or pathogenic organisms, internal transport and disinfection of the premises, organising and taking part in company inspections, maintenance and checking of the equipment, generally ensuring the biosafety of the installation, giving the users the support they need and supervising the compilation of the biosafety files","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"ART. 5.51.2.2. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b31c1f705e8d840ec5d0accc","versionStart":"2006-08-01","quote":"Daarnaast heeft de bioveiligheidscoördinator nog als taak:\n1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;\n2° voor het afvalbeheer te zorgen;\n3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;\n4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;\n5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;\n6° bedrijfsinspecties te organiseren en eraan deel te nemen;\n7° te waken over het onderhoud en de controle van de apparatuur;\n8° in het algemeen de bioveiligheid van de inrichting te verzekeren;\n9° aan de gebruikers de nodige ondersteuning te bie­den;\n10° supervisie te houden over het samenstellen van de\nbioveiligheidsdossiers."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-df84cddf1c3fa24c484aeb57","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-7fc0aeceae4d5d3fa56e8cda","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26","passageId":"p-cabd4d34e4f6447b9aacce00","versionId":"1517813","versionStart":"2027-09-26","quote":"51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden."}],"actor":{"text":"The biosafety coordinator appointed under the first paragraph of art. 5.51.2.2 for an installation of rubric 51 (chapter 5.51, art. 5.51.1.1).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Supervises the risk assessment of the contained use carried out by the users and coordinates the notifications or authorisation applications described in chapter 5.51; in addition: 1° provides training for the staff involved in the contained use; 2° takes care of waste management; 3° sees to it that all necessary measures are taken when an accident occurs; 4° watches over a quality registration of the data on the GMOs and/or pathogens used; 5° supervises the way GMOs and/or pathogenic organisms are stored, internal transport and the disinfection of the premises; 6° organises and takes part in company inspections; 7° watches over the maintenance and checking of the equipment; 8° in general ensures the biosafety of the installation; 9° gives the users the support they need; 10° supervises the compilation of the biosafety files.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies within chapter 5.51 of VLAREM II, whose provisions apply to the installations of rubric 51 of the classification list (art. 5.51.1.1).","evidenceIds":["e4"]},{"text":"Rubric 51 has two parts. Rubric 51.1 covers installations where organisms are genetically modified or where such GMOs are cultured, stored, transported, destroyed, removed or otherwise used. Rubric 51.2 covers other installations for activities in which pathogenic organisms are deliberately cultured, stored, transported, destroyed, removed or otherwise used (annex 1, version from 3 November 2026).","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Rubric 51.1 does not apply to installations: (1) where micro-organisms arise through the techniques or methods listed in annex 1.5.1.1.B; (2) where contained use concerns only types of genetically modified micro-organisms that are harmless to human health and the environment under the criteria of annex 1.5.1.2.A and listed in annex 1.5.1.2.B; (3) for GMOs placed on the market under Directive 2001/18/EC or other Community legislation with a comparable specific environmental risk assessment, provided that the contained use meets any conditions of that consent or authorisation.","evidenceIds":["e6"]}],"timing":[{"text":"Article version from 1 August 2006.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.51.2.2 in its version from 1 August 2006, without end date, and art. 5.51.1.1 (no start date printed); the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists art. 5.51.2.2 as (01/08/2006 - ...) with the same wording. The authentic Belgian Official Gazette text was not checked.","The user's duty to appoint the coordinator, with the required competence, experience, time and means (first paragraph), is in lk-d6490f0a-b94a-4793-a849-f163d1e83caf. The article assigns these tasks to the coordinator and does not say how their performance is documented or checked.","Rubric 51 is quoted from annex 1 in the version from 3 November 2026; that version ends on 25 September 2027, and the archived version from 26 September 2027 has the same text for rubric 51. Annexes 1.5.1.1.B, 1.5.1.2.A and 1.5.1.2.B were not read. An installation that rubric 51.1 excludes can still fall under rubric 51.2 for pathogenic organisms.","LR5 improvement 2026-12-25: split from the compound record lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00; this record states the second and third paragraphs of art. 5.51.2.2 (all tasks of the biosafety coordinator, including the ten tasks of the third paragraph). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25 (dating round): the content of rubric 51 and the exclusions of rubric 51.1 were added; start date added.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b31c1f70-5e8d-440e-a5d0-acccc9e62d00","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.51.2.2, second and third paragraphs (tasks of the biosafety coordinator)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e5","e6","e7","e1","e2","e3"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubric 51 of the classification list is archived in the version from 3 November 2026. Art. 5.51.2.2 itself starts on 1 August 2006. The Codex prints art. 5.51.1.1 without a start date; its amendment note gives 1 April 2004."},"applicationUntil":{"status":"OPEN_ENDED","evidenceIds":["e8"],"note":"No end date for the article in the archived text. The quoted version of rubric 51 ends on 25 September 2027, but the archived version from 26 September 2027 repeats it; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25

- inputSha256: `54d835b8f0dcc2e6bd6072ddcd7924ab9988025ec2598a837c006e0d29d7a0d5`
- dependencyDigests: `{"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07": "d725c01ca42de0a8458dfa4875d320db991b330c954a29aa4c6c9ba939b190a1"}`
- passages: flemish-vlarem-ii-1995/p-ad30a20f6025448d136739c9 (context), flemish-vlarem-ii-1995/p-8baa740c3c3505d5fe1cc54b (cited), flemish-vlarem-ii-1995/p-18d02a4e9fe22d487735f4f0 (context), flemish-vlarem-ii-1995/p-6c350a43fa02988eb67a60c7 (context), flemish-vlarem-ii-1995/p-a139f31467f71f14fda83059 (cited), flemish-vlarem-ii-1995/p-cf033635967c00564125098f (context), flemish-vlarem-ii-1995/p-74a5f7c63978ac49c1dd2210 (context), flemish-vlarem-ii-1995/p-6ed2c2c1a5ff86665f3982d6 (cited), flemish-vlarem-ii-1995/p-2f725a91dfe35a4f57c26d2e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25","kind":"obligation","title":"VLAREM II art. 5.7.3.3 (section 5.7.3, rubric 7 installations for the production of sulphur dioxide, sulphur trioxide, sulphuric acid or oleum, version from 7 September 2009): to detect an abnormal increase in sulphur dioxide emissions as soon as possible, suitable process parameters are monitored continuously on the operator's initiative and at the operator's cost; the data are kept for at least three years under this article, while the general art. 4.1.4.2 requires at least five years for data of measurement duties, and are held available to the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8baa740c3c3505d5fe1cc54b","versionStart":"2009-09-07","quote":"Om een abnormale toename van de emissies van zwaveldioxide zo snel mogelijk vast te stellen, wordt een continue monitoring van geschikte procesparameters uitgevoerd op initiatief en kosten van de exploitant. De gegevens worden voor minstens drie jaar bijgehouden en ter beschikking gehouden van de toezichthoudende overheid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a139f31467f71f14fda83059","versionStart":"2009-09-07","quote":"§ 1. De bepalingen van deze afdeling zijn van toepas­sing op de in ru­briek 7 van de inde­lingslijst bedoelde inrichtingen voor de produktie van zwavel­dioxyde, zwavel­trioxyde, zwavel­zuur of oleum."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8baa740c3c3505d5fe1cc54b","versionStart":"2009-09-07","quote":"ART. 5.7.3.3. (vanaf 2009-09-07)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6ed2c2c1a5ff86665f3982d6","versionStart":"2017-02-23","quote":"ART. 4.1.4.2. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of an installation referred to in rubric 7 of the classification list for the production of sulphur dioxide, sulphur trioxide, sulphuric acid or oleum (art. 5.7.3.1 § 1).","evidenceIds":["e1","e2"]},"action":{"text":"Has suitable process parameters monitored continuously, on own initiative and at own cost, to detect an abnormal increase in sulphur dioxide emissions as soon as possible, and keeps the data available to the supervising authority for at least three years under this article and at least five years under the general art. 4.1.4.2.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Section 5.7.3 applies only to the installations referred to in rubric 7 of the classification list for the production of sulphur dioxide, sulphur trioxide, sulphuric acid or oleum (art. 5.7.3.1 § 1).","evidenceIds":["e2"]}],"timing":[{"text":"Continuous monitoring; data kept for at least three years (art. 5.7.3.3).","evidenceIds":["e1"]},{"text":"Art. 4.1.4.2 (version from 23 February 2017) requires the operator to keep the data of the measurement and registration duties imposed by VLAREM II or the environmental permit for at least five years.","evidenceIds":["e4","e5"]},{"text":"Article version from 7 September 2009.","evidenceIds":["e3"]}],"quantities":[{"text":"Retention: at least 3 years (art. 5.7.3.3) and at least 5 years (art. 4.1.4.2). Both are minimum periods, so keeping the data for five years meets both.","evidenceIds":["e1","e4"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.7.3.1 and 5.7.3.3 in their versions from 7 September 2009, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists both in the same open-ended versions and shows them with the same wording. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 7 and permit conditions were not checked.","Sources of sulphur dioxide outside the art. 5.7.3.1 § 1 scope, such as combustion plants or building sites, are not covered by this article. Monitoring and retention are kept in one record: the retention concerns the data of that monitoring and has no separate trigger. The article does not say which process parameters are suitable.","VLAREM II does not say how the three years of art. 5.7.3.3 and the five years of art. 4.1.4.2 relate. That the continuous monitoring is a measurement duty in the sense of art. 4.1.4.2 is a reading of its words.","LR5 improvement 2026-12-25: article number, version and the section 5.7.3 scope (art. 5.7.3.1 § 1) added with quotations; actor no longer circular.","LR5 improvement 2026-12-25 (dating round): the general five-year retention of art. 4.1.4.2 was added next to the three years of this article; start date added.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-ad3e1b94-394b-447d-a5f3-f3181d59fe07","evidenceIds":["e4"],"note":"The monitoring is a measurement duty imposed by VLAREM II; the general retention of at least five years of art. 4.1.4.2 is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e5","e4","e3","e1","e2"],"note":"Latest start among the quoted parts: art. 4.1.4.2 of VLAREM II, the general retention of at least five years, is archived in the version from 23 February 2017. The monitoring duty and its scope, arts. 5.7.3.3 and 5.7.3.1, start on 7 September 2009, so they applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dd581538-131f-4379-b027-87c8b8d51c1b

- inputSha256: `a185c7cc14ad8ca20b2153f5bb3303d06da5b5b764c4ec3feb5a2d93bbb82c47`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-9e36bb5ba682e445a3b4b41e (cited), flemish-vlarem-ii-1995/p-dd581538131ff379102787c8 (cited), flemish-vlarem-ii-1995/p-481470b23c2c3003af4328e0 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-8338d6c5bf7e885f921630eb (context), flemish-vlarem-ii-1995/p-6a66051fed10cef1619dca2e (cited), flemish-vlarem-ii-1995/p-f6bdfd88eced5cdfa1908858 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-782ce479f1ad7ea19f0ab8f4 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-e7fb8ed43c6d5f0885c7a6f8 (context), flemish-vlarem-ii-1995/p-0d99a9b0ea761f5340d79af9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-efd846f913183ea82fadf814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0d454e3acd2dd706f556b876 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-26df22d3015c712d624ae196 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-88669e4c6c96039907cee8b6 (context), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-b963a884e940e8a68df37c88 (cited), flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03/p-e124f6fbafc4cc1bfc6c1c48 (context), flemish-vlarem-ii-1995/p-f0205d4e3a8188f227d0ee04 (context), flemish-vlarem-ii-1995/p-177ef3b38459a606f3451472 (cited), flemish-vlarem-ii-1995/p-d9bd884cb76ac9a5eb268ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd581538-131f-4379-b027-87c8b8d51c1b","kind":"prohibition","title":"VLAREM II art. 5.9.8.3, § 1 (chapter 5.9, animal installations of sub-rubrics 9.1 to 9.9 and attached manure stores of sub-rubric 28.2): spreading or storing solid animal manure or slurry within the installation outside the storage spaces specially provided for it is prohibited; grazing meadows are not part of the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd581538131ff379102787c8","versionStart":"2009-03-01","quote":"§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a66051fed10cef1619dca2e","quote":"HOOFDSTUK 5.9. DIEREN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-782ce479f1ad7ea19f0ab8f4","quote":"5.9.8.3. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e36bb5ba682e445a3b4b41e","versionStart":"2009-03-01","quote":"ART. 5.9.8.3. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0d454e3acd2dd706f556b876","versionStart":"2026-11-03","quote":"9. | Dieren Opmerking: graasweiden die gebruikt worden om de dieren te laten grazen, maken geen onderdeel uit van de inrichting."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03","passageId":"p-b963a884e940e8a68df37c88","versionId":"1553168","versionStart":"2026-11-03","quote":"28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-177ef3b38459a606f3451472","versionStart":"2017-02-23","quote":"dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit."}],"actor":{"text":"Operator of an installation within chapter 5.9 of VLAREM II (art. 5.9.1.1); § 1 states a prohibition without naming an addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Do not spread or store solid animal manure or slurry within the facility outside specially designated storage spaces.","evidenceIds":["e1"]},"conditions":[{"text":"Installation within chapter 5.9 (animals) of VLAREM II: installations of sub-rubrics 9.1 to 9.9 of the classification list and the animal-manure stores of sub-rubric 28.2 attached to them (art. 5.9.1.1).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Grazing meadows used to let the animals graze are not part of the installation (rubric 9, note, version from 3 November 2026), so this paragraph does not cover manure there. Other rules on manure, such as the decree of 22 December 2006, can apply.","evidenceIds":["e6"]},{"text":"Rubric 28.2 does not classify the storage of solid animal manure or other fertilisers on farmland in an agricultural area if all these conditions are met: it is stored to be spread on the plot where it lies, at least 10 metres from the plot boundary and surface water and at least 100 metres from homes of third parties. The rubric adds that storing solid manure is prohibited from 16 November to 15 January and lasts at most two months before spreading. Such a field store is not an attached store of rubric 28.2 under art. 5.9.1.1. If the plot itself belongs to the installation, the text does not say whether § 1 still prohibits the store.","evidenceIds":["e7","e2"]}],"timing":[{"text":"Art. 5.9.8.3 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); art. 5.9.1.1 in the version from 26 November 2022.","evidenceIds":["e5","e4","e2"]},{"text":"Existing stables and manure stores had one year from the entry into force of VLAREM II to meet sections 5.9.7 to 5.9.9, which include this article (art. 5.9.10.1, version from 23 February 2017). That period has long passed.","evidenceIds":["e8"]}],"limitations":["'Within the installation' (binnen de inrichting) refers to an installation within chapter 5.9; spreading of manure outside the installation is not governed by this paragraph. Art. 5.9.8.3, § 3 (disposal under the decree of 22 December 2006) is a separate rule; § 2 is shown only as '...' in the archived text.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the notes of rubrics 9 and 28.2 are quoted from annex 1 in the version from 3 November 2026; the animal numbers and storage volumes from which an installation is classified differ by sub-rubric and are not restated; the Official Gazette texts and the permit were not read.","LR5 improvement 2026-12-25: the article, the scope of chapter 5.9 (art. 5.9.1.1) and the dated version check were added, and the actor names that scope instead of referring to the article.","LR5 improvement 2026-12-25 (dating round): grazing meadows, the field-storage exclusion of rubric 28.2 and the past transitional period were added; start date added.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e7","e2","e5","e1"],"note":"Later than strictly necessary. Latest start among the quoted parts: rubrics 9 and 28.2 of the classification list are archived in the version from 3 November 2026. The prohibition itself, art. 5.9.8.3, § 1, starts on 1 March 2009 and the scope article 5.9.1.1 on 26 November 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7b940a3b-d70e-4225-92d9-29eb66c0892e

- inputSha256: `0d0f2418ab03bdf12975c6f29151c29f4ab45d8f692c39d4f99a1004cc56a698`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e97fbcab68be4500a9040df6 (context), flemish-vlarem-ii-1995/p-27ddae99831f2ceaf0d166c7 (cited), flemish-vlarem-ii-1995/p-9fa488ce669974468b0ae124 (context), flemish-vlarem-ii-1995/p-09787f3f20b4f9d28d51b5c5 (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (cited), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (context), flemish-vlarem-ii-1995/p-b34b3832274f2c53aba4cbe1 (context), flemish-vlarem-ii-1995/p-6faa975d393413120da213da (cited), flemish-vlarem-ii-1995/p-bd925775a03119aa2c496c7f (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-17b20f96be145fbbbf2d5eaf (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-822db08c92b0ec348d5a46bc (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0b1044a25c32b00e726f689d (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d4396a3fdaa7e9fac50b3c3c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-485165e911da62258f8a7326 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b940a3b-d70e-4225-92d9-29eb66c0892e","kind":"threshold","title":"VLAREM II art. 6.2.2.1.2 § 5 (part 6, version from 8 April 2025): dewatering water may only be discharged when the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2 allows it; dewatering water not classified for its discharge must have a pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l and suspended solids at most 60 mg/l; more than 10 m³ per hour may go into the public sewer only if it is connected to a sewage treatment plant and with that plant operator's express consent; discharges that started before 8 April 2025 stay under the earlier wording of § 5","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27ddae99831f2ceaf0d166c7","versionStart":"2025-04-08","quote":"ART. 6.2.2.1.2. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:\n1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\n2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\n3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-070110455d009df6ac93da7e","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"4° niet-verontreinigd bemalingswater;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6faa975d393413120da213da","versionStart":"2014-10-04","quote":"Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld."},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-822db08c92b0ec348d5a46bc","versionStart":"2024-10-06","quote":"ART 67. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0b1044a25c32b00e726f689d","versionStart":"2024-10-06","quote":"Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit."},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-0927fee846853838b956c29c","versionStart":"2025-09-26","quote":"wordt paragraaf 5 vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"artikel 44 tot en met 47"},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;\n4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."}],"actor":{"text":"Party discharging dewatering water whose discharge is not itself a classified activity.","evidenceIds":["e3"]},"action":{"text":"Discharges dewatering water only as far as the dewatering cascade allows and within the listed limits.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 6.2.2 covers the discharge of non-polluted dewatering water in municipalities whose municipal zoning plan is definitively adopted (art. 6.2.2.1.1 § 1; see lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","evidenceIds":["e5","e6"]},{"text":"The pH, BOD5 and suspended-solids limits apply to dewatering water whose discharge is not classified. Which discharges those are is described in lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac.","evidenceIds":["e3"]}],"exceptions":[{"text":"Discharges of dewatering water that started before 8 April 2025: art. 6.2.2.1.2 § 5 keeps applying to them in its earlier wording (art. 67 of the Flemish government decree of 21 June 2024). The cascade condition, the limits and the 10 m³ rule of the present § 5 do not apply to them. What counts is when the discharge started, not when a permit or notification was filed.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that pH may be used to set the limits.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; suspended solids at most 60 mg/l.","evidenceIds":["e3"]},{"text":"More than 10 m³ an hour may be discharged into the public sewer only if that sewer is connected to a sewage treatment plant, and after the express consent of that plant's operator. This is a condition for using the public sewer, not a ban on discharging more than 10 m³ an hour into surface water or a rainwater drain: the cascade puts those before the public sewer, and art. 5.53.6.1.3 § 5 has the same rule among its conditions for the public sewer.","evidenceIds":["e4","e2","e12","e13"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), art. 6.2.2.1.2 in its version from 8 April 2025. The archived copy with the versions in force on 13 December 2026 has the same text of § 5. Later amendments and the Belgian Official Gazette text were not checked.","Earlier wording of § 5 (for discharges that started before 8 April 2025): the text is not archived, so this record does not state it as a rule. The archived code of good practice for sewer systems of 2012 (ciw-sewer-systems-code-of-good-practice-2012, passage p-2641f7abb2457d2e19267fb6; guidance, not the law) summarises the rule of that time: non-polluted dewatering water is preferably returned to the soil; where that is not possible it is discharged into surface water, an artificial rainwater drain or a rainwater pipe; the public sewer is allowed only where, under best available techniques, there is no other way to dispose of the water. Codex Vlaanderen open data, read on 25 December 2026 but not archived, shows the same content in art. 32 of the Flemish government decree of 9 May 2008 (article version 1109099), without pH, BOD5 or suspended-solids limits and without a 10 m³ rule. The archived amendments of art. 6.2.2.1.2 from 2014, 2015 and 2019 change only §§ 1 to 4. Archive the decree of 9 May 2008 before relying on this.","Art. 67 keeps only the earlier § 5 in force. It does not say whether the cascade articles themselves (such as arts. 5.53.6.1.3 and 6.9.1.4) apply to a dewatering that was already running on 8 April 2025; that is not decided here.","The 10 m³ sentence of § 5, read on its own, could also mean that larger volumes may go only to the public sewer. It is read here as a condition for the public sewer because of the order of the cascade and the place of the same sentence in art. 5.53.6.1.3 § 5. No official explanation of the sentence was found in the texts read.","The Codex text of the decree of 21 June 2024 dates its art. 47 from 26 September 2025, but the ministerial decree of 30 September 2024 sets 8 April 2025, and the consolidated article gives the same date.","Part 6 of VLAREM II holds the general conditions for non-classified installations; that this paragraph applies only to non-classified dewatering is read from its wording ('dat voor de lozing niet ingedeeld is') and the part it sits in, and was not verified against the authentic text.","The rules of art. 6.9.1.4 on dewatering that is not classified (recognised drilling company, cascade, maximum of fourteen days) are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e10","e11","e9","e1","e2","e8","e6"],"note":"Art. 47 of the Flemish government decree of 21 June 2024 replaced § 5, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Discharges of dewatering water that started before that day stay under the earlier § 5, also after it (art. 67 of the decree of 21 June 2024). The scope article 6.2.2.1.1 is archived in its version from 4 October 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex texts, the latest with the versions in force on 13 December 2026, show no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-09787f3f20b4f9d28d51b5c5 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§4. Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b34b3832274f2c53aba4cbe1 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART. 6.2.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-6faa975d393413120da213da (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de lozing van :
1° huishoudelijk afvalwater afkomstig van woongelegenheden;
2° huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt;
3° niet-verontreinigd hemelwater;
4° niet-verontreinigd bemalingswater;
alsook op de werking en het onderhoud van individuele voorbehandelingsinstallaties.
Deze bepalingen gelden voor lozingen in die gemeenten waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld.
```

### flemish-vlarem-ii-1995 p-bd925775a03119aa2c496c7f (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§2. Voor de lozingen van huishoudelijk afvalwater die niet zijn opgenomen in een van de zuiveringszones, die zijn aangeduid op de zoneringsplannen, gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor de lozingen gelegen in het individueel te optimaliseren buitengebied, tenzij aansluiting mogelik is op het centrale gebied of het collectief geoptimaliseerde buitengebied. In dit geval gelden de lozingsvoorwaarden die in deze afdeling zijn vastgesteld voor lozingen gelegen in het centrale gebied of het collectief geoptimaliseerde buitengebied.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-5a21df2a304171c44103cddb (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
| | 1° | | | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | | | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | | | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | | | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.4. | b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | | | | | | | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | | | | | | | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | | | | | | | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
3. | Opmerkingen:
3. | 1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
3. | 2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
3. | 2. | a) | | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
3. | 2. | b) | | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
3. | 2. | c) | | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
3. | 2. | d) | | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
3. | 2. | e) | | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
3. | 2. | f) | | een septische put die hoort bij de lozing van huishoudelijk afvalwater
3. | 2. | g) | | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-feb5ff32856e85da5a15671c (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
3. | | h) | | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
3. | | i) | | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
3. | | j) | | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | 3. | Voor de toepassing van deze rubriek wordt:
3. | 3. | a) | | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
3. | 3. | b) | | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
3.2. | 1° | […]
3.2. | 2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
3.2. | 2° | a) | | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | | | | 3
3.2. | 2° | b) | | het lozingspunt ligt in een collectief te optimaliseren buitengebied | | | | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.4. | 1° | tot en met 2 m3/h:
3.4. | | a) | | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.4. | | b) | | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.4. | 2° | van meer dan 2 m³/h tot en met 100 m3/h | | | | | | 2 | M,T
3.4. | 3° | van meer dan 100 m3/h | | | | | | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-7cc766fe0a4334822966952c (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
3.5. | 1° | tot en met 2 m3/h | | | | | | 3
3.5. | 2° | van meer dan 2 m3/h tot en met 100 m3/h | | | | | | 2 | M,T
3.5. | 3° | van meer dan 100 m3/h | | | | | | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
3.6. | 1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | | | | | | 3
3.6. | 2. | […]
3.6. | 3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
3.6. | 3. | 1° | | tot en met 5 m3/h:
3.6. | 3. | a) | | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | | | | 3
3.6. | 3. | b) | | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | | | | 2 | M,T
3.6. | 3. | 2° | | van meer dan 5 m3/h tot en met 50 m3/h | | | | 2 | M,T | | | A
3.6. | 3. | 3° | | van meer dan 50 m3/h | | | | 1 | M | A | M2 | B
3.6. | 4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
3.6. | 4. | 1° | | […]
3.6. | 4. | 2° | | van meer dan 20 tot 500 inwonerequivalenten | | | | 2 | M,T
3.6. | 4. | 3° | | met een capaciteit van 500 tot 100.000 inwonerequivalenten | | | | 1 | M | A | M2 | O
3.6. | 4. | 4° | | met een capaciteit van 100.000 inwonerequivalenten of meer | | | | 1 | M | A | M1 | A
3.6. | 5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | | | | | | 3
3.6. | 6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | | | | | | 1 | M,X | A | M1 | A,S
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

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

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-integral-water-policy-decree-2018-codified p-1d07296aa7072abb39b834fb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
§3. De Vlaamse Regering legt nadere regels vast inzake:
1° de vorm van de saneringscontracten, dit op voorstel van de Vlaamse Milieumaatschappij;
2° de voorwaarden voor het sluiten van een contract indien dit niet verplicht is in de lozings- of omgevingsvergunning;
3° de te volgen procedure voor het sluiten van een saneringscontract;
4° de inhoudelijke vermeldingen van het contract;
5° de verwerkbaarheid van het afvalwater op een rioolwaterzuiveringsinstallatie.
Hierbij zullen de bepalingen van het contract inhoudelijk minstens bevatten:
1° in hoofde van de Vennootschap, een opsomming en de berekeningswijze van de specifieke investeringskosten of exploitatiekosten, noodzakelijk voor de verwerking van het afvalwater;
2° de meldingsprocedure voor de lozing;
3° een tijdschema van de geplande lozing en de vuilvrachten die conform de vergunning verwerkt kunnen worden;
4° voor lozingen ten gevolge van een bronbemaling de wijze waarop de vergoeding V berekend wordt.
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-038ce67f10dff6c94c3455a6 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac)

```text
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
3.7. | 1° | tot en met 2 m3/h | | | | | | 3
3.7. | 2° | van meer dan 2 m3/h tot 100 m3/h | | | | | | 2 | M
3.7. | 3° | van meer dan 100 m3/h | | | | | | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | | | | | | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | | | | | | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | | | | | | 1 | M, T
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-17b20f96be145fbbbf2d5eaf (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
Artikel 5.54.2, §1, derde lid, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals gewijzigd bij artikel 38, 1°, van dit besluit, is alleen van toepassing op peilputten die aangelegd zijn na de inwerkingtreding van artikel 38, 1°, van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-822db08c92b0ec348d5a46bc (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 67. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0b1044a25c32b00e726f689d (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
Artikel 6.2.2.1.2, §5, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals van kracht vóór de inwerkingtreding van artikel 47 van dit besluit, blijft van toepassing op lozingen van bemalingswater als vermeld in dat artikel, die gestart zijn voor de inwerkingtreding van artikel 47 van dit besluit.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d4396a3fdaa7e9fac50b3c3c (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 68. (vanaf 2024-10-06)
Een aanvraag van een omgevingsvergunning of een melding die ingediend is voor de datum van de inwerkingtreding van een relevante wijzigingsbepaling van dit besluit, wordt behandeld en beslist op basis van de indelingslijst die opgenomen is in bijlage 1 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, zoals die geldig was op het tijdstip waarop de aanvraag of melding is ingediend.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-485165e911da62258f8a7326 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 46. (vanaf 2025-09-26)
In het opschrift van afdeling 6.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “Lozing van niet-verontreinigd hemelwater en of bemalingswater” vervangen door de zinsnede “Niet-ingedeelde lozingen van hemelwater, van bemalingswater”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0927fee846853838b956c29c (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 47. (vanaf 2025-09-26)
In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:
“§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c53f779b0b9e2a8d918c1732 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 48. (vanaf 2024-10-06)
In artikel 6.9.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;
2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;
3° er wordt een derde lid toegevoegd, dat luidt als volgt:
“De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.”.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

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

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac, lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarebo-2007 p-9e3bbdc0888727de57f67ca8 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A,I
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B,I
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B,I
29.1.2.
Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1°
1 tot en met 10 ha
A
2°
meer dan 10 ha
A
29.2.
De verwerking van ferro-metalen:
```

### flemish-vlarebo-2007 p-7bc8552186f976ebb4474bf3 (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
29.2.1.
Walserijen
1°
warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur
B
2°
overige walserijen
B
29.2.2.
Staaldraadtrekkerijen
B
29.3.
Non-ferrometalen:
29.3.1.
Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1°
a)
5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied
A
b)
```

### flemish-vlarebo-2007 p-a8ca442caf8b92d029def3b1 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
A
2°
a)
meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
3°
a)
meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied
B
b)
meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied
B
29.4.
Metaalgieterijen en metaalpoeders:
29.4.1.
Gieterijen
```

### flemish-vlarebo-2007 p-4b0fa2eb5058836d02b7a1ee (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Het verzoek tot toepassing van de bevoegdheden, vermeld in artikelen 164 en 165 van het Bodemdecreet, wordt bij brief bij de Vlaamse Regering ingediend, per adres van de OVAM.
In verband met de toepassing van artikel 160 van het Bodemdecreet kan de minister beslissen om af te zien van kostenverhaal.
```

### flemish-vlarebo-2007 p-cb728d0ab4e198c709a5925f (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Overeenkomstig artikel 21, eerste lid, 1°, van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming wordt de lijst van risico-inrichtingen waarvan de exploitatie voor 1 juni 2015 is aangevat, in de onderstaande tabel vastgesteld.
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1)
Omschrijving en Subrubrieken (2) (3) (4)
Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1.
Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.)
B
1.2.
Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg
A
1.3.
Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt
B
1.4.
Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer
```

### flemish-vlarebo-2007 p-d23f48e03108987045f06718 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
B
1.5.
Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond
B
Rubriek 2. AFVALSTOFFEN
2.
Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1
Opslag en overslag van afvalstoffen
2.1.1.
Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden
A
2.1.2.
Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b)
meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten
A
c)
meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is
```

### flemish-vlarebo-2007 p-6bcb27c7cf08b2caff54e0ef (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
B
59.16
Extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën
1°
met een jaarlijks oplosmiddelverbruik van meer dan 10 ton
A
59.17
Vervaardiging van geneesmiddelen
1°
met een jaarlijks oplosmiddelverbruik van meer dan 50 ton
B
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60
Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2°
met een capaciteit van meer dan 10.000 m³
O
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m® O
Toelichting
```

### flemish-vlarebo-2007 p-403138232dbe0e5bd7f90790 (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-5a697b216c87cb46fc87513c (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Bijlage II
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f, lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### ovam-vlarem-i-annex1-2015-05-31 p-b07a67014297a069141cbec8 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
van meer dan 100 m 3 tot
en met 1.000 m3
3° 1 N
van meer dan 1.000 m 3
c) in een agrarisch gebied:
1° 3
van 10 m3 tot en met
5.000 m3
2° 2 N
van meer dan 5.000 m 3
Rubriek 28.3. Mestbewerking of -verwerking
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
28.3. Inrichtingen waar dierlijke mest
bewerkt of verwerkt wordt, met
uitzondering van de installaties
voor de bewerking en/of
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 112/199
verwerking van dierlijke mest zoals
```

### ovam-vlarem-i-annex1-2015-05-31 p-59e918ff339cca14bf8ab17c (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
bedoeld in de rubrieken 9.3 tot en
met 9.8, met een bewerkings- of
verwerkingscapaciteit op jaarbasis
van:
a) 2 ton tot en met 1.000 ton 2
mest
b) 1.000 ton tot en met 25.000 1 B
ton mest
c) meer dan 25.000 ton mest 1 B P J B
Rubriek 29. METALEN (zie ook rubriek 20.2)
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29. Metalen (zie ook rubriek 20.2)
Uitzondering:
Het mechanisch, thermisch of
fysisch bewerken van metaal,
alsook het stralen met zand of
andere producten gekoppeld aan de
uitvoering van eigenlijke bouw- of
sloopwerken, is niet in deze rubriek
```

### ovam-vlarem-i-annex1-2015-05-31 p-47fb6ee60e565957fb295137 (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
ingedeeld.
De in deze rubriek vermelde
gebieden betreffen de gebieden
zoals bepaald door de
stedenbouwkundige voorschriften
van een goedgekeurd plan van
aanleg, een ruimtelijk
uitvoeringsplan of een behoorlijk
vergunde, niet vervallen
verkavelingsvergunning.
Als de bestemming is vastgelegd in
een ruimtelijk uitvoeringsplan,
wordt onder “industriegebied” de
categorie van gebiedsaanduiding
“bedrijvigheid” verstaan, met
uitzondering van de volgende
gebiedsaanduidingen die onder deze
categorie vallen:
- specifiek regionaal
bedrijventerrein voor kantoren;
```

### ovam-vlarem-i-annex1-2015-05-31 p-2bc3e3075fb363b8476392d4 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
- specifiek regionaal
bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Rubriek 29.1. Ertsen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1
begrepen inrichtingen
voor het behandelen
van ertsen met een
geïnstalleerde totale
drijfkracht van:
1° a) 5 kW tot en 3 O
met 200 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
```

### ovam-vlarem-i-annex1-2015-05-31 p-de61d24bacfc9d955047fd83 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
de inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
industriegebied
29.1.2. Inrichtingen voor de
opslag of overslag van
ertsen, met
uitzondering van die,
vermeld in rubriek 48,
met een oppervlakte
van:
1° 1 tot en met 2 T A
10 ha
2° meer dan 10 1 B
A
ha
Rubriek 29.2. De verwerking van ferro-metalen
```

### ovam-vlarem-i-annex1-2015-05-31 p-b25fad8d1be79e7c9c4613e2 (cited by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.2. De verwerking van ferro-metalen:
(De productie van ijzer en staal: zie
rubriek 20.2.2.)
29.2.1. Walserijen
1° warmwalsen met een 1 M,X A P J,R B,S
capaciteit van meer dan
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 114/199
20 ton ruwstaal per uur
2° overige walserijen 1 M A P J B
29.2.2. Staaldraadtrekkerijen 1 M A P J B
Rubriek 29.3. Non-ferrometalen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
29.3. Non-ferrometalen:
(Inrichtingen voor de productie
van non-ferro metalen: zie
rubriek 20.2.4.)
```

### ovam-vlarem-i-annex1-2015-05-31 p-acce95bfba7816ccf4b8e573 (context by lk-a1e0bca8-f378-47fe-a9e9-0a519f1cb29f)

```text
29.3.1. Walserijen of
trekkerijen met een
geïnstalleerde totale
drijfkracht van:
1° a) 5 kW tot en 3 A
met 200 kW,
wanneer de
inrichting
volledig is
gelegen in een
industriegebied
b) 5 kW tot en 3 A
met 100 kW,
wanneer de
inrichting
volledig of
gedeeltelijk is
gelegen in een
gebied ander
dan
```

### flemish-vlarebo-2007 p-9723218f4fa006bb1b43e109 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
b) Intermediair categorie 3-bedrijf A
c) Intermediair categorie 1- of categorie 2-bedrijf A
d) Verwerkingsbedrijf van categorie 3-materiaal A
e) Verwerkingsbedrijf van categorie 2-materiaal A
f) Verwerkingsbedrijf van categorie 1-materiaal A
2.2.5. Opslag en fysisch-chemische behandeling al of niet in combinatie met een mechanische behandeling, van:
a) niet gevaarlijke slibs, met een opslagcapaciteit van:
1° tot en met 1 ton O
2° meer dan 1 ton B
b) gevaarlijke slibs, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
c) afgewerkte olie, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
d) organische oplosmiddelen, met een opslagcapaciteit van:
1° tot en met 1 ton A
2° meer dan 1 ton B
e) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
```

### flemish-vlarebo-2007 p-70d53f886007e65e35b939fd (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
f) andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
2.2.6. Opslag en reiniging van recipiënten (verpakkingen en containers) door inwendig wassen van:
a) recipiënten die stoffen hebben bevat die als afvalstoffen bij de inerte afvalstoffen zijn gerangschikt A
b) recipiënten die biologische stoffen hebben bevat die als afvalstoffen bij de niet-gevaarlijke biologische afvalstoffen zijn gerangschikt A
c) recipiënten die stoffen hebben bevat die als afvalstoffen bij de andere niet-gevaarlijke afvalstoffen zijn gerangschikt B
d) recipiënten die stoffen hebben bevat die als afvalstoffen bij de gevaarlijke afvalstoffen zijn gerangschikt B
2.2.8. Opslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:
a) opslag in afwachting van behandeling A
b) mechanische, fysisch-chemisch en/of biologische behandeling A
2.3 Opslag en verwijdering van afvalstoffen
2.3.1. Opslag en mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
a) niet-gevaarlijke afvalstoffen A
b) gevaarlijke afvalstoffen B
2.3.2. Opslag en fysisch-chemische behandeling, al of niet in combinatie met mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
a) niet-gevaarlijke slibs A
b) gevaarlijke slibs A
c) afgewerkte olie A
d) organische oplosmiddelen B
e) andere niet-gevaarlijke afvalstoffen A
```

### flemish-vlarebo-2007 p-58b4efd727e27563f01c87bc (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
g) andere gevaarlijke afvalstoffen B
2.3.3. Opslag en biologische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van :
c) andere gevaarlijke afvalstoffen B
2.3.4. Opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van :
2.3.4.1 Opslag en verbranding van:
b) verontreinigd behandeld houtafval A
c) afgewerkte olie A
e) niet-gevaarlijke huishoudelijke afvalstoffen A
f) niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen A
h) risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval A
j) andere niet-gevaarlijke afvalstoffen A
k) andere gevaarlijke afvalstoffen A
l) dierlijk afval met uitzondering van krengen in dierencrematoria A
m) waterzuiveringsslib A
2.3.4.2 Opslag en medeverbranding van:
b) verontreinigd behandeld houtafval A
c) afgewerkte olie A
d) andere niet-gevaarlijke afvalstoffen A
e) andere gevaarlijke afvalstoffen A
f) dierlijk afval met uitzondering van krengen in dierencrematoria A
```

### flemish-vlarebo-2007 p-35a38358699402ccf52ef2b4 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
A
2°
meer dan 1 ton
B
e)
andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2°
meer dan 1 ton
B
f)
andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2°
meer dan 1 ton
B
2.2.6.
Opslag en reiniging van recipiënten (verpakkingen en containers) door inwendig wassen van:
a)
recipiënten die stoffen hebben bevat die als afvalstoffen bij de inerte afvalstoffen zijn gerangschikt
A
b)
```

### flemish-vlarebo-2007 p-6a6bbefe1a5dee5e9f26f2ec (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
recipiënten die biologische stoffen hebben bevat die als afvalstoffen bij de niet-gevaarlijke biologische afvalstoffen zijn gerangschikt
A
c)
recipiënten die stoffen hebben bevat die als afvalstoffen bij de andere niet-gevaarlijke afvalstoffen zijn gerangschikt
B
d)
recipiënten die stoffen hebben bevat die als afvalstoffen bij de gevaarlijke afvalstoffen zijn gerangschikt
B
2.2.8.
Opslag en behandeling van baggerspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur:
a)
opslag in afwachting van behandeling
A
b)
mechanische, fysisch-chemisch en/of biologische behandeling
A
2.3
Opslag en verwijdering van afvalstoffen
2.3.1.
Opslag en mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
```

### flemish-vlarebo-2007 p-b8f120b80aa7e25e8b3d5f39 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
a)
niet-gevaarlijke afvalstoffen
A
b)
gevaarlijke afvalstoffen
B
2.3.2.
Opslag en fysisch-chemische behandeling, al of niet in combinatie met mechanische behandeling, andere dan deze bedoeld in rubriek 2.3.7., van:
a)
niet-gevaarlijke slibs
A
b)
gevaarlijke slibs
A
c)
afgewerkte olie
A
d)
organische oplosmiddelen
B
```

### flemish-vlarebo-2007 p-3a3cdf867b23d11a83f77919 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 60. GROEVEN, GRAVERIJEN, UITGRAVINGEN EN ANDERE PUTTEN OPVULLEN
60 Geheel of gedeeltelijk opvullen met niet-verontreinigde uitgegraven bodem en niet verontreinigde bagger- en ruimingspecie van groeven, graverijen, uitgravingen en andere putten, met inbegrip van waterplassen en vijvers
2° met een capaciteit van meer dan 10.000 m³ O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 2. AFVALSTOFFEN
2. Afvalstoffen
inrichtingen voor de verwerking van afvalstoffen overeenkomstig het decreet van 2 juli 1981 betreffende de voorkoming en het beheer van afvalstoffen en zijn uitvoeringsbesluiten.
2.1 Opslag en overslag van afvalstoffen
2.1.1. Opslag van afvalstoffen niet aan een verwerking van de afvalstoffen verbonden A
2.1.2. Opslag en overslag van afvalstoffen die niet aan verwerking verbonden zijn, met een opslagcapaciteit van:
b) meer dan 1 ton voor afvalstoffen die ook asbestafval als bedoeld sub c) kunnen omvatten A
c) meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is A
2.1.3. Tussentijdse opslagplaats voor uitgegraven bodem die niet voldoet aan een toepassing als vermeld in het Bodemdecreet en het Vlarebo.
1° met een capaciteit van maximaal 10.000 m3 O
2° met een capaciteit van meer dan 10.000 m3 A
2.2 Opslag en nuttige toepassing van afvalstoffen
2.2.1. Opslag en sortering van:
a) inerte afvalstoffen A
b) selectief ingezamelde huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen, met inbegrip van gevaarlijk afval (containerpark).
```

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Het is een inrichting van een exploitant die belast is met de inzameling van huishoudelijke afvalstoffen A
c) niet gevaarlijke afvalstoffen bestaande uit papier en karton, hout, textiel, kunststoffen, metaal, glas, rubber, bouw en sloopafval, met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
d) andere niet gevaarlijke afvalstoffen, met een opslagcapaciteit van :
1° maximaal 100 ton A
2° meer dan 100 ton A
e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:
2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B
2.2.2. Opslag en mechanische behandeling van:
a) inerte afvalstoffen, met een opslagcapaciteit van:
1° maximaal 1.000 m³ A
2° meer dan 1.000 m³ A
b) niet gevaarlijke afvalstoffen uit 2.2.1.c., met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton B
c) niet gevaarlijk schroot, met een opslagcapaciteit van:
1° maximaal 10 ton O
2° meer dan 10 ton tot en met 100 ton A
```

### flemish-vlarebo-2007 p-b1f580e7776e7b703968adb6 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
g) waterzuiveringsslib A
2.3.5. Opslag en reiniging van metalen recipiënten door uitbranden B
2.3.6. Stortplaatsen, andere dan die vermeld in rubriek 2.3.7, van:
Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voorzover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen) is geen stortactiviteit0
a) Categorie 3: stortplaats voor inerte afvalstoffen
1) stortplaats voor inerte afvalstoffen A, I
2) monostortplaats voor inerte afvalstoffen A, I
b) Categorie 2: stortplaats voor niet gevaarlijke afvalstoffen
1) stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval B, I
2) stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen B, I
3) stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte B, I
4) monostortplaats voor niet-gevaarlijke afvalstoffen, andere dan inerte afvalstoffen B, I
5) stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet gevaarlijk afval (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
6) stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bij voorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de onder 5° vermelde niet gevaarlijke afvalstoffen, en die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van titel II van het VLAREM); die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet gevaarlijke afvalstoffen bestemd zijn B, I
c) Categorie 1: stortplaats voor gevaarlijke afvalstoffen
1) stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van titel II van het VLAREM) B, I
2) monostortplaats voor gevaarlijke afvalstoffen B, I
3) monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B, I
4) Ondergrondse opslagplaats voor gevaarlijke afvalstoffen B, I
2.3.7. Opslag, behandeling en verwijdering van baggerspecie met uitzondering van het ter plaatse uitspreiden van niet-verontreinigde ruimingsspecie
```

### flemish-vlarebo-2007 p-864ee21f1c7656767cdd93b1 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
a) monostortplaatsen voor baggerspecie en/of ruimingsspecie afkomstig van het ruimen, verdiepen en/of verbreden van bevaarbare en onbevaarbare waterlopen behorende tot het openbaar hydrografisch net en/of van de aanleg van nieuwe waterinfrastructuur A, I
c) opslag van sub a) bedoelde baggerspecie en/of ruimingsspecie in afwachting van behandeling A, I
d) mechanische, fysisch-chemische en/of biologische behandeling van sub a) bedoelde baggerspecie en/of ruimingsspecie A, I
2.3.9. Installaties voor de verwijdering van niet-gevaarlijke afvalstoffen, met een capaciteit van meer dan 50 ton per dag, met uitzondering van de installaties, vermeld in 2.4.3, a), i en ii. A
2.3.11. Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
a) geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval; A, I
b) een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd; A, I
2.4. Afvalbeheer in het kader van industriële emissies
2.4.1. De verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
a) biologische behandeling;
b) fysisch-chemische behandeling;
c) mengen of vermengen voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
d) herverpakking voorafgaand aan een van de onder rubriek 2.4.1 en 2.4.2 vermelde behandelingen;
e) terugwinning/regeneratie van oplosmiddelen;
f) recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen;
g) regeneratie van zuren of basen;
h) terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan;
i) terugwinning van bestanddelen uit katalysatoren;
j) herraffinage van olie en ander hergebruik van olie;
k) opslag in waterbekkens.
```

### flemish-vlarebo-2007 p-ed03268162a6e284f069ec81 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
B
2.4.2. De verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
a) niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur; A
b) gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag. B
2.4.3. a) de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
1° biologische behandeling; A
2° fysisch-chemische behandeling; A
3° voorbehandeling van afval voor verbranding of meeverbranding; A
4° behandeling van slakken en as; B
5° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
b) nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
(Als de behandeling van het afval beperkt blijft tot anaërobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
1° biologische behandeling; A
2° voorbehandeling van afval voor verbranding of meeverbranding; A
3° behandeling van slakken en as; B
4° behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en autowrakken en de onderdelen daarvan. B
2.4.4. Stortplaatsen die meer dan 10 ton per dag ontvangen of een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen. B
2.4.5. Tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4. vallen, in afwachting van de behandelingen, vermeld onder rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6 , met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van productie die aan inzameling voorafgaat. B
2.4.6. Ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton. B
2.4.7. De destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag. A
```

### flemish-vlarebo-2007 p-3cd2049d10a34e66593de49b (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
29.5.8. Inrichting voor het uitstampen van metalen door middel van springstoffen O
29.5.9. Installaties voor de verwerking van ferrometalen door:
- warmwalsen;
- koudwalsen van vlakke platen;
- smeden met hamers;
- het aanbrengen van deklagen van gesmolten metaal;
met een productiecapaciteit van 100.000 ton per jaar of meer. B
29.5.10. Thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
2° Overige:
a) tot en met 0,2 MW, waarbij wel een of meer van de in 29.5.10.2.1° vermelde verwijderingsactiviteiten plaatsvinden; O
b) meer dan 0,2 MW. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-soil-decree-2006 p-5c46604dca28804611dffb53 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
34° uitgegraven bodem: bodemmateriaal dat afkomstig is van de uitgraving van de bodem;
35° baggerspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van bevaarbare waterlopen die behoren tot het openbare hydrografische net, of van de aanleg van nieuwe waterinfrastructuur, met inbegrip van kanalen, havens en dokken;
36° ruimingsspecie: bodemmateriaal dat afkomstig is van het verdiepen, verbreden of onderhouden van oppervlaktewateren als vermeld in het decreet van 18 juli 2003 betreffende het integraal waterbeleid en geen baggerspecie is;
37° grondbrij: bodemmateriaal dat afkomstig is van het triëren en het wassen van gewassen uit de volle grond;
38° bentonietslib: mengsel van uitgegraven bodem en bentoniet dat afkomstig is van toepassingen bij grond- en putboringen en grondwerken.
39° algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming);
40° beheerder van de waterbodem:
a) de rechtspersoon die door of krachtens een wet of een decreet verantwoordelijk is voor het beheer van het oppervlaktewater, zoals gedefinieerd in artikel 1.1.3, §2, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, waarvan de bodem de waterbodem vormt;
b) bij gebrek aan rechtspersoon als vermeld in punt a), of als die rechtspersoon op basis van artikel 133 vrijstelling van de verplichting tot bodemsanering heeft bekomen: de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar.
Als de rechtspersoon, vermeld in punt a), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering heeft bekomen, wordt de natuurlijke persoon of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op de waterbodem, met uitzondering van de eigenaar, voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd;
c) bij gebrek aan rechtspersoon als vermeld in punt a) en gebruiker als vermeld in punt b), of als die personen vrijstelling van de verplichting tot bodemsanering hebben bekomen: de eigenaar van de waterbodem.
Als de rechtspersoon, vermeld in punt a), en de persoon, vermeld in punt b), voor een deel van de bodemverontreiniging vrijstelling van de verplichting tot bodemsanering hebben bekomen, wordt de eigenaar van de waterbodem voor dat deel van de bodemverontreiniging als beheerder van de waterbodem beschouwd.
```

### flemish-soil-decree-2006 p-62457d9634bc24cb84cc34b9 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
§1. De OVAM maakt informatie uit het grondeninformatieregister en informatie over zorgzaam beheer van bodems via een bodemverontreinigingsverkenner en bodemverontreinigingsfiches toegankelijk.
De informatie uit het grondeninformatieregister, vermeld in het eerste lid, heeft onder meer betrekking op de volgende elementen:
1° de ligging van gronden;
2° de bodemkwaliteit van gronden;
3° informatie over de bescherming van mens en milieu tegen de risico’s van bodemverontreiniging;
4° de onderliggende data van de informatie, vermeld in punt 2° en 3°.
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-d6f426300e5d99da503f20f1 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
...
```

### flemish-soil-decree-2006 p-5ec9643f4e6c5838931d3e99 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 1. Voor de volgende risicogronden waarop volgens de informatie in het grondeninformatieregister nog geen oriënterend bodemonderzoek is uitgevoerd, moet op initiatief en op kosten van de volgende personen een oriënterend bodemonderzoek worden uitgevoerd:
1° risicogronden waarop een of meer risico-inrichtingen, aangeduid in bijlage 1 van het VLAREBO-besluit van 14 december 2007 met kenletter `O', worden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de exploitant van de risico-inrichting;
2° risicogronden waarop een of meer risico-inrichtingen, vermeld in bijlage 1 van het VLAREBO-besluit van 14 december 2007, werden geëxploiteerd met aanvang van de exploitatie vóór 29 oktober 1995: de eigenaar van de risicogrond.
De bodemsaneringsdeskundige onder wiens leiding het oriënterend bodemonderzoek werd uitgevoerd, dient het verslag in bij de OVAM.
```

### flemish-soil-decree-2006 p-ebd4450c8c76bf131a38bf47 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 2. Het oriënterend bodemonderzoek moet worden uitgevoerd en het verslag ervan bij de OVAM worden ingediend voor het volgende tijdstip:
1° voor de risicogronden, vermeld in paragraaf 1, 1° : vóór 31 januari 2027;
2° voor de risicogronden, vermeld in paragraaf 1, 2° :
a) als het gaat om een of meer risico-inrichtingen waarvan minstens één met kenletter `B': vóór 31 december 2021;
b) als het gaat om een risico-inrichting met kenletter `A', meerdere risico-inrichtingen met allemaal kenletter `A' of meerdere risico-inrichtingen waarvan minstens één met kenletter `A' en geen enkele met kenletter `B': vóór 31 december 2023;
c) als het gaat om een risico-inrichting met kenletter `O' of meerdere risico-inrichtingen met allemaal kenletter `O': vóór 31 januari 2027.
```

### flemish-soil-decree-2006 p-bb2dea57996875406ae9a152 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 3. De eigenaar is niet verplicht om het oriënterend bodemonderzoek uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat cumulatief voldaan is aan de volgende voorwaarden:
1° de eigenaar heeft de risico-inrichtingen niet zelf geëxploiteerd;
2° de risico-inrichtingen werden op de grond geëxploiteerd voor hij eigenaar werd van de grond;
3° sinds de verwerving heeft de eigenaar de grond alleen aangewend voor particulier gebruik;
4° als de eigenaar het eigendomsrecht op de risicogrond door vererving heeft verworven: in hoofde van de erflater is voldaan aan de vrijstellingsvoorwaarden, vermeld in punt 1° tot en met 3°.
De eigenaar dient zijn aanvraag tot vrijstelling van de plicht tot het uitvoeren van het oriënterend bodemonderzoek met gemotiveerd standpunt in bij de OVAM. Dit kan op elk tijdstip, maar moet op straffe van niet-ontvankelijkheid van de aanvraag gebeuren uiterlijk binnen een termijn van negentig dagen na ontvangst van de brief waarin de OVAM de eigenaar wijst op zijn zelfstandige verplichting om het oriënterend bodemonderzoek uit te voeren. De OVAM onderzoekt het gemotiveerd standpunt van de ontvankelijke aanvraag en oordeelt of de eigenaar voldoet aan de vrijstellingsvoorwaarden. De OVAM stelt de eigenaar in kennis van haar beslissing binnen een termijn van negentig dagen na ontvangst van de aanvraag.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9b269763a12d276b4dec9e91 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 4. Als de eigenaar van de risicogrond vrijstelling van de bodemonderzoeksplicht heeft verkregen, gaat die vrijstelling op het moment van de overdracht van de grond van rechtswege over op de verwerver als die de risico-inrichtingen niet zelf heeft geëxploiteerd op de grond.
```

### flemish-soil-decree-2006 p-c384dca2577112959bf4efd0 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 4. Voorzorgsmaatregelen worden uitgevoerd onder leiding van een bodemsaneringsdeskundige.
```

### flemish-soil-decree-2006 p-1525021332a20f911ba28f64 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In verband met de toepassing van de bepalingen van artikelen 9 tot en met 135 en artikel 160 kan de Vlaamse Regering alle schikkingen, voorstellen tot concordaat inbegrepen, aannemen, dadingen sluiten, schuldvorderingen en zekerheden overdragen, derden in haar rechten subrogeren, van verhaal afzien, afwijkingen toestaan en overeenkomsten sluiten.
De verbintenis tot uitvoering van een bodemonderzoek, bodemsanering en eventuele nazorg die in het kader van een overeenkomst met toepassing van het eerste lid wordt aangegaan, moet worden uitgevoerd conform de voorwaarden en de termijn van de voormelde overeenkomst.
```

### flemish-soil-decree-2006 p-7c94da8cc001eb7a90ac2eec (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd:
1° in dat privatieve deel is of was een risico-inrichting gevestigd;
2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel.
Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of desgevallend de gemandateerde.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-vlarebo-2007 p-5cade6f85b76336e5eb0d9e0 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Met behoud van de toepassing van artikel 76 van de Vlaamse Codex Overheidsfinanciën van 29 maart 2019, kan de OVAM in de volgende gevallen de uitbetaalde cofinanciering geheel of gedeeltelijk terugvorderen:
1° bij vaststelling dat de cofinanciering uitbetaald is op basis van onjuiste of onvolledige gegevens, opgenomen in de aanvraag tot cofinanciering;
2° bij vaststelling dat de bepalingen, vastgesteld bij of krachtens het Bodemdecreet, niet zijn nageleefd bij de uitvoering van het beschrijvend bodemonderzoek.
In geval van terugvordering wordt de Europese referentievoet voor terugvordering van onrechtmatig verleende staatssteun toegepast.
```

### flemish-vlarebo-2007 p-7070783f5b21753df632941f (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 1. Voor de overdracht van risicogrond, vermeld in artikel 29, 30 en 102 van het Bodemdecreet, moet in de volgende gevallen geen nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek is of was op de te onderzoeken grond geen risico-inrichting gevestigd;
2° als sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek wel een risico-inrichting op de te onderzoeken grond gevestigd is of was : de voormelde ondertekening dateert van minder dan een jaar voor de overdracht van de risicogrond.
In de gevallen, vermeld in het eerste lid, moet in de volgende situaties toch een nieuw oriënterend bodemonderzoek worden uitgevoerd :
1° de ruimtelijke omschrijving van de onderzochte grond of gronden stemt niet overeen met de ruimtelijke omschrijving van de grond waarop de onderzoeksplicht rust, tenzij er voldaan is aan een van de volgende voorwaarden :
a) de te onderzoeken grond ligt volledig binnen de ruimtelijke omschrijving van de onderzochte grond of gronden;
b) de te onderzoeken grond wordt gevormd door een onderzochte grond en een grond waarop geen risico-inrichting gevestigd is of was;
2° de bestemming van de te onderzoeken grond conform de vigerende plannen van aanleg of de ruimtelijke uitvoeringsplannen is sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek gewijzigd, waardoor een bestemmingstype met een lagere bodemsaneringsnorm van toepassing is;
3° sinds de datum van de ondertekening van het meest recente verslag van oriënterend bodemonderzoek heeft er zich een schadegeval op de grond voorgedaan;
4° voor de datum van het meest recente verslag van oriënterend bodemonderzoek was op de grond een risico-inrichting als vermeld in artikel 21, eerste lid, 3°, aanwezig, uitgenomen wanneer het voormeld oriënterend bodemonderzoek dateert van na de datum van 12 februari 2024.
Het nieuwe oriënterend bodemonderzoek wordt uitgevoerd conform de standaardprocedure, vermeld in artikel 28, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-3f2d99b657b6a45f74ca1c09 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 2. ...
```

### flemish-soil-decree-2006 p-5a965ced4a7aaf553ada727d (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
De bepalingen van dit decreet treden in werking op de data, die door de Vlaamse Regering worden bepaald.
```

### flemish-soil-decree-2006 p-495fa598aba771ad91d1021b (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
```

### flemish-soil-decree-2006 p-c13248e9a4fbf00dc1a55fb1 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld, op voorwaarde dat de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren zich schriftelijk akkoord verklaren met de uitvoering van de bodemsaneringswerken. De beperkte impact kan nader omschreven worden in de standaardprocedure, vermeld in artikelen 57 en 47, § 2.
```

### flemish-soil-decree-2006 p-588b4b5b6e80eff19d825e68 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
...
```

### flemish-soil-decree-2006 p-409966f54ae2115b642d6c8b (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 1. Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
```

### flemish-soil-decree-2006 p-1bf364c815944e0491f4cc2e (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-c4bee0f9e7e53cc4cea14e48 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-vlarem-ii-1995 p-37b7a3974f7eb33e52dd0c1d (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04, lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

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

### flemish-vlarebo-2007 p-addaf2df4fbf97acae5881f1 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
1,0
(1) De uitloogbaarheid wordt bepaald met de schudtest, methode CMA 2/II/A.19.
```

### flemish-vlarebo-2007 p-689a5098b8e5d5d439f1601d (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Een gemeente neemt de volgende gronden op in de gemeentelijke inventaris, vermeld in artikel 7 van het Bodemdecreet :
1° risicogronden;
2° gronden waarop uitsluitend inrichtingen, vermeld in artikel 21, tweede lid, 1°, gevestigd waren die in de lijst in bijlage 1 van dit besluit in de kolom "Categorie" met de letter I worden aangeduid.
Een gemeente neemt een grond op in de gemeentelijke inventaris op basis van relevante gegevens over de inrichtingen die op de grond gevestigd zijn of waren. Het gaat om gegevens die in haar bezit zijn of die haar worden bezorgd door bodemsaneringsdeskundigen, instrumenterende ambtenaren, politiediensten of overheidsinstanties als vermeld in artikel 13, 3°, b), van dit besluit. De gegevens die zijn opgenomen in de gemeentelijke inventaris worden vervolledigd of bijgewerkt op basis van relevante gegevens die afkomstig zijn van de voormelde personen, instanties en diensten.
```

### ovam-vlarem-i-annex1-2015-05-31 p-e8927e5b7f1f2065c06f7b6a (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen als
gevaarlijke afvalstoffen zijn gedefinieerd.
Niet gevaarlijke afvalstoffen zijn alle
afvalstoffen die overeenkomstig het
besluit van de Vlaamse Regering van 17
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen niet
als gevaarlijke afvalstoffen zijn
gedefinieerd.
Voor de begrippen verwijdering en
nuttige toepassing gelden de definities
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 4/199
van hetbesluit van de Vlaamse Regering
van 17 februari 2012 tot vaststelling van
```

### ovam-vlarem-i-annex1-2015-05-31 p-c071c72be889963d6d2cd669 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
het Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen.
[...]
Uitzonderingen:
De voorlopige opslag en het demonteren,
klieven, knippen, persen en / of zagen
van afvalstoffen op de plaats van de
productie, voorafgaand aan elke
inzameling, zijn geen inrichtingen voor
het verwerken van afvalstoffen indien de
opslag en de mechanische behandeling
gebeuren in functie van een
georganiseerde afvoer van afvalstoffen,
tenzij anders bepaald in deze bijlage.
De opslag van afvalstoffen die ontstaan
uit de aanvaardingsplicht of
terugnameplicht of de vrijwillige
terugname van stoffen, is geen inrichting
voor de verwerking van afvalstoffen
```

### ovam-vlarem-i-annex1-2015-05-31 p-b39f9caca83ab5eeea53d686 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
indien aan beide volgende voorwaarden is
voldaan :
de opslag gebeurt bij de
eindverkoper, tussenhandelaar,
producent of invoerder van de
stoffen;
de opslag gebeurt in functie van
een georganiseerde regelmatige
afvoer van de afvalstoffen, tenzij
anders bepaald in deze bijlage.
Deze opslag kan wel ingedeeld zijn
volgens een andere rubriek.
De opslag van afgedankte draagbare
batterijen, zoals gedefinieerd in het
besluit van de Vlaamse Regering van 17
februari 2012 tot vaststelling van het
Vlaams reglement betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen, op
een inzamelpunt waar alleen
```

### ovam-vlarem-i-annex1-2015-05-31 p-1cb9e8389b55678beb1987a4 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
Vlarebo
kingen nator verslag
1.2. Opslagplaats voor aardpek, teer, asfalt, 2 A
pek en dergelijke stoffen van meer dan
5.000 kg
Uitzondering : de tijdelijke opslag op een
bouwplaats is niet ingedeeld.
Rubriek 1.3. Commerciële winning van aardolie
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.3. Commerciële winning van aardolie 1 E,N A P J B
wanneer de gewonnen hoeveelheid meer
dan 500 ton aardolie per dag bedraagt
Rubriek 1.4. Opslag van aardolie, petrochemische of chemische producten
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 3/199
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.4. Installaties voor de opslag van aardolie, 1 A P J B
petrochemische of chemische producten
```

### ovam-vlarem-i-annex1-2015-05-31 p-0fba26945ce5940abec23440 (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
met een opslagcapaciteit van 100.000 ton
of meer
Rubriek 1.5. Winning vloeibare koolwaterstoffen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar- Vlarebo
kingen nator verslag
1.5. Winning van andere dan in 1.3 genoemde 1 E,N A P J B
vloeibare koolwaterstoffen, zoals
gedefinieerd in artikel 2, 2°, van het
decreet van 8 mei 2009 betreffende de
diepe ondergrond
Rubriek 2. AFVALSTOFFEN
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
2. Afvalstoffen
inrichtingen voor de verwerking van
afvalstoffen overeenkomstig het decreet
van 23 december 2011 betreffende het
duurzaam beheer van
materiaalkringlopen en afvalstoffen
(Materialendecreet) en zijn
```

### ovam-vlarem-i-annex1-2015-05-31 p-7d0c7c382adf80a2f7016b99 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
uitvoeringsbesluiten.
Opmerkingen:
De hieronder genoemde drempelwaarden
hebben in het algemeen betrekking op de
productiecapaciteit, op het vermogen, of
op de opslagcapaciteit. Wanneer de
exploitant in dezelfde milieutechnische
eenheid verscheidene activiteiten van
dezelfde rubriek verricht, worden de
capaciteiten van de activiteiten bij elkaar
opgeteld.
Opslagcapaciteit : waar opslagcapaciteit
wordt gebruikt, wordt de som bedoeld
van alle capaciteiten voor opslag van de
verschillende soorten afvalstoffen (bv. de
gerecupereerde afvalstoffen, de
restfracties).
Gevaarlijke afvalstoffen zijn alle
afvalstoffen die overeenkomstig het
besluit van de Vlaamse Regering van 17
```

### ovam-vlarem-i-annex1-2015-05-31 p-6bd2e9d57ad59ec2e5ad08e0 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
hebben bevat die als afvalstoffen bij
de niet-gevaarlijke biologische
afvalstoffen zijn gerangschikt
c) recipiënten die stoffen hebben bevat 1 M,O,T A P J B
die als afvalstoffen bij de andere niet-
gevaarlijke afvalstoffen zijn
gerangschikt
d) recipiënten die stoffen hebben bevat 1 M,O,T A P J B
die als afvalstoffen bij de gevaarlijke
afvalstoffen zijn gerangschikt
Uitzondering: het wassen -bij de vuller of B
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 13/199
gebruiker- van verpakkingen die
bestemd en ontworpen zijn om binnen
hun levensduur een aantal omlopen te
maken, dat wil zeggen die opnieuw
gevuld of gebruikt worden voor hetzelfde
doel als waarvoor zij zijn ontworpen, is
geen inrichting voor de verwerking van
```

### ovam-vlarem-i-annex1-2015-05-31 p-66d95a0d8f2c7af3339b8b1c (cited by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
afvalstoffen.
[...] [...] [...]
2.2.8. Opslag en behandeling van baggerspecie
afkomstig van het ruimen, verdiepen
en/of verbreden van bevaarbare en
onbevaarbare waterlopen behorende tot
het openbaar hydrografisch net en/of
van de aanleg van nieuwe
waterinfrastructuur:
a) opslag in afwachting van behandeling 3 A
b) mechanische, fysisch-chemisch en/of 3 A
biologische behandeling
Rubriek 2.3. Opslag en verwijdering van afvalstoffen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit Jaar-
Vlarebo
kingen nator verslag
2.3 Opslag en verwijdering van
afvalstoffen
Alle inrichtingen onder 2.3. zijn
inrichtingen waarin handelingen
```

### ovam-vlarem-i-annex1-2015-05-31 p-da34eb8cfe5c655d0b759a41 (context by lk-1e6f87f5-1aba-41d9-8097-bc87bf474f04)

```text
gebeuren die leiden tot de
vernietiging of de definitieve opslag in
of op de bodem van afvalstoffen, met
uitzondering van subrubriek 2.3.11.
Het verbranden en meeverbranden
van afvalstoffen alsook het reinigen
van recipiënten door uitbranden zijn
ingedeeld onder deze rubriek 2.3.,
ook als die handeling als een nuttige
toepassing (terugwinning van energie
en/of stoffen) wordt beschouwd.
2.3.1. Opslag en mechanische behandeling,
andere dan deze bedoeld in rubriek
2.3.7., van:
Mechanisch behandelen is het
behandelen van de afvalstoffen met
werktuigen, zonder de chemische
eigenschappen van de afvalstoffen te
veranderen. Het is o.m. het breken,
demonteren, hakselen, klieven,
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 50. ZOUT (strooizout)
50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 52. LOZINGEN IN GRONDWATER
52.1 Binnen de waterwingebieden en beschermingszones
52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
52.1.2. Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II A
52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-cf0b7b9f6252e91e27aeb1ba (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 57. VLIEGVELDEN
57.1. Terreinen voor vliegvelden met een start- en landingsbaan:
Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het Verdrag van Chicago van 1944 tot oprichting van de Internationale burgerlucht-vaartorganisatie (bijlage 14 begrip “aerodrome”)
1° minder dan 800 meter A
2° ten minste 800 meter A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-bfdf4b4ceb02273c4f8ed5d6 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Rubriek48. ZEEHAVENGEBIEDEN EN HAVENS
48.1.
Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1.
IMDG (International Maritime Dangerous Goods Code)-goederen
1°
Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a)
zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is)
A
b)
zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM)
A
2°
Overige opslagplaatsen voor IMDG-goederen
A
Rubriek50. ZOUT (strooizout)
50.
Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton
A
```

### flemish-vlarebo-2007 p-22816d4edede6200c82a2a4e (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
Rubriek52. LOZINGEN IN GRONDWATER
52.1
Binnen de waterwingebieden en beschermingszones
52.1.1.
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2°
indirecte lozing van bedrijfsafvalwater in grondwater
O
3°
niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben
A
52.1.2.
Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II
A
52.2.
Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2°
indirecte lozing van bedrijfsafvalwater in grondwater
O
```

### flemish-vlarebo-2007 p-c81a2455c3fa037b4d5e4138 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
3°
niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben
A
Rubriek57. VLIEGVELDEN
57.1.
Terreinen voor vliegvelden met een start- en landingsbaan:
Voor de toepassing van deze rubriek wordt onder vliegvelden verstaan de vliegvelden die beantwoorden aan de definitie van het Verdrag van Chicago van 1944 tot oprichting van de Internationale burgerlucht-vaartorganisatie (bijlage 14 begrip “aerodrome”)
1°
minder dan 800 meter
A
2°
ten minste 800 meter
A
Rubriek59. ACTIVITEITEN DIE GEBRUIKMAKEN VAN ORGANISCHE OPLOSMIDDELEN
59.1
Drukken
59.1.1
Installaties voor heatsetrotatie-offset: een rotatiedrukactiviteit waarbij gebruik wordt gemaakt van een beelddrager waarop de drukkende delen en de niet-drukkende delen in hetzelfde vlak liggen, waarbij rotatie inhoudt dat het te bedrukken materiaal niet als aparte vellen maar van een rol in de machine wordt gevoerd. Het niet-drukkende deel wordt zo behandeld dat het water aantrekt en derhalve de inkt afstoot. Het drukkende deel wordt zo behandeld dat het inkt opneemt en overbrengt op het te bedrukken oppervlak. De verdamping vindt plaats in een oven, waar het bedrukte materiaal met warme lucht wordt verwarmd.
1°
met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton
```

### ovam-vlarem-i-annex1-2015-05-31 p-72e5a738b91f4b82d9fff046 (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
van maximaal risiconiveau
4.
Rubriek 52. LOZINGEN IN GRONDWATER
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
52. Lozingen in grondwater
(Indirecte lozing in grondwater
alsmede andere niet-elders
ingedeelde handelingen die het
grondwater kunnen
verontreinigen.)
Elke directe lozing in grondwater
van gevaarlijke stoffen bedoeld in
de bijlage 2B bij titel I van het
VLAREM, alsmede elke indirecte
lozing van gevaarlijke stoffen
bedoeld in lijst 1 van dezelfde
bijlage, is verboden krachtens het
decreet van 24 januari 1984
houdende maatregelen inzake het
```

### ovam-vlarem-i-annex1-2015-05-31 p-bff8c138a6da30620272ba66 (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
grondwaterbeheer en zijn
uitvoeringsbesluiten. Elke directe
lozing in grondwater van andere
dan gevaarlijke stoffen wordt
beschouwd als een kunstmatige
aanvulling van het grondwater.
Rubriek 52.1. Binnen de waterwingebieden en beschermingszones
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 179/199
52.1. Handelingen binnen de
waterwingebieden en de
beschermingszone type I, II of III,
voor zover ze niet verboden zijn
krachtens het decreet van 24
januari 1984 houdende
maatregelen inzake het
grondwaterbeheer en zijn
uitvoeringsbesluiten, met
```

### ovam-vlarem-i-annex1-2015-05-31 p-ad332716d4b93dac7d5e1cde (cited by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
uitzondering van de uitspreiding
van meststoffen en andere stoffen
voor gebruik in land- en tuinbouw
mits de opgelegde normen of
toegelaten hoeveelheden worden
nageleefd.
52.1.1. Indirecte lozing in grondwater van
de gevaarlijke stoffen bedoeld in
de bijlage 2B bij titel I van het
VLAREM:
1° indirecte lozing van 2 A,W
huishoudelijk afvalwater in
grondwater
2° indirecte lozing van 1 M,W A P J O
bedrijfsafvalwater in
grondwater
3° niet-elders ingedeelde 1 M,O,W A P J A
handeling waarbij de
voormelde gevaarlijke stoffen
worden gebruikt, uitgestrooid
```

### ovam-vlarem-i-annex1-2015-05-31 p-7dd1b69084909f67a562d6d5 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
of verwijderd of met het oog
op de verwijdering ervan
worden gestort en die een
indirecte lozing tot gevolg zou
kunnen hebben
52.1.2. Binnen de beschermingszones 2 A,W A
type III: niet-elders ingedeelde
handelingen die krachtens artikel 3
van het besluit van de Vlaamse
Regering van 27 maart 1985
houdende reglementering van de
handelingen binnen de
waterwingebieden en de
beschermingszones verboden zijn
binnen de beschermingszones type
II
Rubriek 52.2. Buiten de waterwingebieden en beschermingszones
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
52.2. Handelingen buiten de
```

### ovam-vlarem-i-annex1-2015-05-31 p-9d6301d1a7c3f48fb1806d55 (context by lk-6c27854f-1936-45ac-9565-3daf96a8d58e)

```text
4° inrichtingen voor activiteiten 1 G A P J
van maximaal risiconiveau 4
Rubriek 51.2. Pathogene organismen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
51.2 Pathogene organismen
Andere inrichtingen dan bedoeld
in rubriek 51.1 voor activiteiten
waarbij doelbewust pathogene
organismen worden gekweekt,
opgeslagen, getransporteerd,
vernietigd, verwijderd of
anderszins gebruikt :
1° inrichtingen voor activiteiten 1 G N
van maximaal risiconiveau
2;
2° inrichtingen voor activiteiten 1 G A P J
van maximaal risiconiveau
3;
3° inrichtingen voor activiteiten 1 G A P J
```

### flemish-vlarem-ii-1995 p-a16ab65609c3a35481795600 (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
De ondergrondse kabels naar de anoden (positieve geleiders) moeten met bijzondere zorg worden geïnstalleerd, teneinde beschadiging van de isolatie te voorkomen, omdat aan deze elektrode snelle corrosie kan (zal) optreden.
Voor het aansluiten van voedingskabels op de kathodisch te beschermen tank, geldt verder hetzelfde als voor het aansluiten van meetdraden (cfr. 3.2.3.).
3.4. FUNCTIONELE CONTROLE EN ONDERHOUD
3.4.1. Criteria
Nadat de installatie is ingeschakeld moet worden nagegaan of deze doelmatig functioneert. Hiertoe
kunnen worden bepaald:
- potentiaal van de ondergrondse tank,
- beschermstroom,
- goede werking van de isolatie stukken,
- afwezig zijn van nadelige interferenties op andere ondergrondse constructies.
De bereikte potentiaal van de metalen opslagtank is het doorslaggevende criterium dat zal gehanteerd worden voor het bepalen van de goede werking en het effect van de kathodische bescherming.
In TABEL 3 zijn de grenswaarden van de potentiaal van verschillende metalen tén opzichte van de koper/kopersulfaat en de standaard waterstof (SHE) referentie-elektroden opgenomen. Een volledige bescherming wordt pas bereikt als op alle delen van de tank of de ondergrondse structuur de potentiaal gelijk is aan of negatiever is dan de waarden voor de bovengrens; voor aluminium geldt bovendien dat de potentiaal niet negatiever mag zijn dan de in Tabel 3 vermelde ondergrens.
Een te negatieve potentiaal moet hoe dan ook vermeden worden, omdat anders de uitwendige bekleding kan loskomen. Hierdoor kan de goede werking van de kathodische bescherming verloren gaan.
Tabel 3 Grenswaarden van de KB beschermingspotentiaal (in Volt)
Metaal of Legering | Koper/kopersulfaat (verzadigd) | Standaard waterstof-elektrode (SHE)
Staal/ijzer
bovengrens in:
* aërobe bodem | 0,85 | 0,53
* anaërobe bodem | 0,95 | 0,63
Koper/koperlegeringen
```

### flemish-vlarem-ii-1995 p-d657040b2ecca8ba919f03ff (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
bovengrens | -0,25 | + 0,07
Aluminium
bovengrens | 0,95 | 0,62
ondergrens | 1,20 | 0,88
Indien na een controle blijkt dat de bescherming niet aan de gestelde eisen voldoet, moet het kathodisch beschermingssysteem onmiddellijk worden hersteld, vervangen of bij geregeld.
3.4.2. Potentiaalmeting
De potentiaal van de ondergrondse metalen opslagtank wordt gemeten m.b.v. een gecalibreerde referentie -elektrode en een hoog-ohmige millivoltmeter.
Teneinde een voldoend nauwkeurige meting te kunnen uitvoeren moet de millivoltmeter normaliter een ingangsimpedantie bezitten van minstens 1 megaohm en geschikt zijn voor metingen in het veld.
De onnauwkeurigheid van de potentiaalaflezing Doet alleszins kleiner zijn dan 2% en de meter moet regelmatig op zijn nauwkeurigheid worden onderzocht.
De keuze van de referentie-elektrode voor de potentiaalmeting is in principe vrij. Veelal wordt voor metingen in de grond echter de (verzadigde) koper/kopersulfaat elektrode gebruikt, alhoewel de calomel elektrode (kwik/kwikchloride) of de zilver/zilver-chloride elektrode meer precies zijn (doch vaak ook minder robuust). De bevoegde corrosiedeskundige of het bevoegde corrosiebureau zal zorg dragen voor een regelmatige ijking van de referentie-elektrode (i.e. ten opzichte van de standaard waterstofelektrode) en voor de controle van de goede werking (minstens maandelijks). Een logboek van deze controles zal worden bijgehouden. Referentie-elektroden die een afwijking van meer dan 20 mV (koper/kopersulfaat) of 10 mV (calomel of zilver/zilver-chloride) t.o.v. de theoretische waarde vertonen zullen niet meer worden gebruikt. Theoretische waarden voor de verschillende referentieelektroden t.o.v. de standaard waterstof elektrode bij 25°C(SHE) worden gegeven in TABEL 4.
Tabel 4: Referentie-elektrode potentialen t.o.v. SHE (25°C)
Electrode | Potentiaal (in Volt vs.SHE)
Calomel (0,1 molair KCI) | + 0,334
Calomel (1 molair KCI) | + 0,280
Calomel (verzadigd KCI) | + 0,242
Zilver/Zilverchloride (0,1 molair KCI) | + 0,288
Zilver/Zilverchloride (1 molair KCI) | + 0,235
Zilver/Zilverchloride (3,6 molair KCI) | +0,211
Koper/Kopersulfaat (verzadigd CuS04) | + 0,32
Bij de meting van de potentiaal van een ondergrondse opslagtank dient de referentie-elektrode zo dicht mogelijk bij de tank te worden geplaatst. Tevens moet met het spanningsverlies in de bodem worden gerekend. In het algemeen blijkt het voldoende de referentie-elektrode recht boven de tank aan het grondoppervlak te plaatsen (Figuur 4). Een bruikbare methode voor het bepalen van het spanningsverlies is het voor korte tijd uitschakelen van de KB installatie. De toelaatbare onderbrekingsduur is afhankelijk van de zgn. depolarisatie, die o.m. door milieuomstandigheden wordt bepaald. Onder extreme omstandigheden (bv. zandgrond met hoge weerstand) moet die beperkt blijven tot max. 1 seconde per minuut.
```

### flemish-vlarem-ii-1995 p-fcc06d362265375889d07314 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
Afgezien van de verplichte controles, is het een goede praktijk bij wijze van onderhoud de KB installatie regelmatig te inspecteren: bv. een jaarlijkse inspectie bij installaties gelegen op rustige plaatsen, d.w.z. waar niet gegraven of gebouwd wordt, en een halfjaarlijkse inspectie -zonodig vakerop plaatsen met veel bouw- of graafwerk, evenals in die gevallen waarin de continuïteit van de kathodische bescherming, bv. door zwerfstromen, wordt bedreigd.
Figuur 4: Bepaling van de potentiaal van een ondergrondse opslagtank. (niet opgenomen)
BIJLAGE 5.20.2. (vanaf )
[… (opgeh. B.V.R. 23 april 2004, art. 13, I: 30 juni 2004)]
BIJLAGE 5.51.1. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.2. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.4. (tab 4.2) (vanaf )
Tabel 4.2 : Technische karakteristieken, veiligheidsuitrusting en werkpraktijken in animalaria
De onderstaande criteria zijn van toepassing op dierenverblijven voor genetisch gemodificeerde dieren en voor dieren die op experimentele wijze geïnfecteerd werden met pathogene en/of genetisch gemodificeerde micro-organismen of organismen.
Het animalarium is een gebouw of een aparte zone in een gebouw voorzien van lokalen of installaties die gebruikt worden voor huisvesting en manipulatie van proefdieren, inclusief andere lokalen of installaties zoals kleedkamers, douches, autoclaven, zones voor opslag van voeder, enz. In het bioveiligheidsdossier en in de toelating is het nodig in voorkomend geval de criteria te vermelden die enerzijds betrekking hebben op het animalarium als geheel en anderzijds op de lokalen of installaties die gebruikt worden voor huisvesting of manipulatie van proefdieren (verzorging, staalname, chirurgische ingrepen, necropsie enz.).
4.2.1 Inrichting en technische karakteristieken
Maatregelen | Inperkingsniveau
A1 | A2 | A3 | A4
1 | het animalarium is gescheiden van de andere werkzones in hetzelfde gebouw of is in een afzonderlijk gebouw gelegen | niet vereist | vereist | vereist | vereist
2 | toegang via sas | niet vereist | aanbevolen | vereist | vereist (met drie compartimenten)
3 | vergrendelbare toegangsdeur(en) | vereist | vereist | vereist | vereist
4 | zelfsluitende toegangsdeur(en) | niet vereist | vereist | vereist | vereist
5 | vaste ramen | niet vereist | niet vereist, maar aanbevolen om te sluiten tijdens de proefneming | vereist | vereist (en onbreekbaar)
```

### flemish-vlarem-ii-1995 p-e874801a24d931b5a507af4f (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
Bijlage 5.16.3.
5.16.3. (01/06/2015 - ...)
BIJLAGE 5.16.4.
Bijlage 5.16.4.
5.16.4. (01/03/2009 - ...)
BIJLAGE 5.16.5. Lijst van gefluoreerde broeikasgassen
Bijlage 5.16.5.
5.16.5. (03/05/2013 - ...)
BIJLAGE 5.16.6. Standaardcriteria en minimale technische eisen voor LPG-stations
Bijlage 5.16.6.
5.16.6. (05/09/2016 - ...)
BIJLAGE 5.16.7. Keuringsschema aardgastankstations
Bijlage 5.16.7.
5.16.7. (20/09/2013 - ...)
[BIJLAGE 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 12 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4° (ing. BVR 8 januari 2021, art. 4, I: 7 maart 2021)]
Bijlage 5.16.8.
5.16.8. (01/01/2026 - ...)
BIJLAGE 5.17.1. Afstandentabel voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
Bijlage 5.17.1.
5.17.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-2028f61479d1caa06b6fd320 (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
BIJLAGE 5.17.2. [Codes van goede praktijk inzake bouw en controle van vaste houders (verv. B.V.R. 15 juni 1999, art. 14, I: 1 mei 1999)]
Bijlage 5.17.2.
5.17.2. (01/01/2025 - ...)
BIJLAGE 5.17.3. Het permanent lekdetectiesysteem
Bijlage 5.17.3.
5.17.3. (01/01/2025 - ...)
BIJLAGE 5.17.4. Bepaling van water en slib in de houder en verontreiniging buiten de houder
Bijlage 5.17.4.
5.17.4. (... - ...)
BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.5.
5.17.5. (... - ...)
[BIJLAGE 5.17.6. Ontwerp en uitvoering van een groeve (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.6.
5.17.6. (23/02/2017 - ...)
BIJLAGE 5.17.7. Overvulbeveiliging
Bijlage 5.17.7.
5.17.7. (01/01/2025 - ...)
BIJLAGE 5.17.8. [Aanvraagformulier bevoegde deskundige (verv. BVR 3 mei 2019, art. 205, I: 1 oktober 2019)]
Bijlage 5.17.8.
```

### flemish-vlarem-ii-1995 p-59c7dd957a403bd65679a653 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
5.17.8. (01/10/2019 - ...)
BIJLAGE 5.17.9. Emissiebeperkingen VOS [- Damprecuperatie fase 1 (ing. B.V.R. 20 april 2001, art. 14, I: 10 september 2001)]
Bijlage 5.17.9.
5.17.9. (01/10/2019 - ...)
BIJLAGE 5.17.10. Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.10
5.17.10. (01/06/2015 - ...)
BIJLAGE 5.17.11 Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.11.
5.17.11. (01/06/2015 - ...)
BIJLAGE 5.17.12. Berekening van de emissies van vluchtige organische stoffen door op- en overslagactiviteiten
Bijlage 5.17.12.
5.17.12. (07/09/2009 - ...)
[BIJLAGE 5.17.13. Voorwaarden voor het meten van de damp-benzineverhouding door een hersteller (ing. BVR 1 maart 2013, art. 32)]
Bijlage 5.17.13.
5.17.13. (05/09/2016 - ...)
BIJLAGE 5.20.2.
Bijlage 5.20.2.
5.20.2. (... - ...)
BIJLAGE 5.20.6.1. Richtwaarden voor windturbinegeluid
```

### flemish-vlarem-ii-1995 p-b757187bc15609654ca50251 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06; excerpt; retrieve the complete passage with source.passages)

```text
Een galvanische anode (ook "opofferende anode" genoemd) bestaat uit een sterk onedel metaal, dat bij koppeling met de te beschermen structuur preferentieel door de corrosiereactie wordt aangetast. Door dergelijke koppeling met een onedel of elektronegatief materiaal, wordt de potentiaal van de te beschermen structuur verlaagd, waardoor zijn corrosie vertraagt. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk. Bij deze configuratie creëert men dus een galvanische cel, waarbij het onedele metaal fungeert als anode en de te beschermen structuur als kathode (vandaar de naam "kathodische bescherming") - zie Figuur 2.
Figuur 2: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. galvanische anode. (niet opgenomen)
Als galvanische anoden voor de bescherming van ondergrondse structuren kunnen magnesium- of zink-legeringen worden gebruikt.
De stroomafgifte door een galvanische anode wordt bepaald door de potentiaal t.o.v. de te beschermen constructie en de weerstand in de stroomkring (cfr. o.m. toestand van de bekleding en resistiviteit van de bodem). De levensduur van een anode bij een bepaalde stroomafgifte hangt af van het anodemateriaal en de anodemassa. Een typische levensduur voor een magnesiumanode van 10 kg is 15 jaar. De stroomafgifte van een dergelijke anode kan 15 à 200 mA bedragen, afhankelijk van de resistiviteit van de bodem. Het theoretische verbruik bedraagt voor magnesium 8 kg/A.jaar en voor zink 11,3 kg/A.jaar.
De stroomafgifte van galvanische anoden kan in de meeste grondsoorten worden verhoogd door een speciaal materiaal rond de anode te storten ("backfill"). Vaak worden galvanische anodes volledig geassembleerd verkocht, inclusief de vereiste aansluitingskabel en omringd met een geschikt backfill materiaal, aangebracht in een textiel zak rond de galvanische anode.
Galvanische anoden die met backfill en al worden geplaatst, worden ingebed met oorspronkelijke grond, die goed wordt aangestampt, zodat de overgangsweerstand laag blijft.
Indien de anode en het backfill materiaal afzonderlijk worden geleverd, moet de anode goed in dit materiaal worden gecentreerd en opgesloten. Tijdens het aanvullen dient er nauwkeurig op te worden gelet dat de draden van de anoden en de verbindingen met de constructie niet worden beschadigd.
3.3.3. Opgedrukte stroom
Bij opgedrukte-stroom technieken wordt de potentiaal van de te beschermen ondergrondse structuur artificieel verlaagd door een koppeling van de structuur met de negatieve (-) pool van een uitwendige gelijkstroombron. De positieve (+) pool van de gelijkstroombron wordt gekoppeld aan een (inerte) hulpelektrode. Men creëert hierbij een elektrolytische cel, waarbij de te beschermen structuur fungeert als kathode en de hulpelektrode als anode; zie Figuur 3. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk.
Figuur 3: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. opgedrukte
stroom. (niet opgenomen)
Teneinde een lange levensduur, met een miniumum aan onderhoud, te bekomen, moeten de anodematerialen voor een KB installatie met opgedrukte stroom, een zeer hoge corrosieresistentie hebben.
Traditioneel gebruikte men grafiet of siliciumgietijzer. Nieuwere materialen omvatten (geactiveerd) titanium of geleidende polymeren. De laatste materialen worden vaak in draad- of kabelvorm aangewend en kunnen daarbij als horizontale anode optimaal omheen de te beschermen structuur worden geplaatst. Dit geeft normaliter een verbeterde stroomverdeling en een meer optimale bescherming.
De levensduur van de anoden kan worden verlengd (en de stroomverdeling - verder - verbeterd) door er speciaal - elektrisch geleidend - materiaal omheen te storten ("grondbed" of "anodebed"). Cokes en grafiet worden hiervoor het meest gebruikt. Kant-en-klare systemen zijn beschikbaar, waarbij bv. anodekabels vervaardigd uit geleidend polymeer reeds omhuld zijn met het koolstofmateriaal en het geheel verpakt is in een doorlatende nylon hoes.
Omdat de opgedrukte-stroom anode elektrische stroom van een uitwendige bron afgeeft aan de te beschermen ondergrondse structuur, kan de stroomafgifte in principe vele malen groter zijn dan die van een galvanische anode (tot enkele amperes).
Anoden bestemd voor KB systemen met opgedrukte stroom kunnen verticaal of horizontaal worden geplaatst. Steeds moet de grond zodanig worden aangevuld, dat geen lucht bij de anoden wordt ingesloten. Waar ten gevolge van een anodische reactie gasontwikkeling kan worden verwacht (bv. zuurstofontwikkeling, of vorming van chloor bij hoge chloride-concentraties), moeten passende maatregelen worden genomen om dit gas te laten ontwijken. Er moet worden op gelet dat de grond omheen de anoden vochtig is en blijft. In droge gronden kiest men zo nodig meer dan één anode, of een horizontale. anode die een lagere anodestroomdichtheid geeft.
De gelijkrichterinstallaties moeten aan alle toepasselijke elektrische voorschriften voldoen. De uitgangsspanning van de gelijkrichter moet regelbaar zijn. De uitgaande stroom en spanning moeten gemakkelijk afleesbaar zijn met een meetfout van maximaal 2,5%. Het is aan te bevelen dat de wisselspanningscomponent (rimpel) van de secundaire spanning bij de ongunstigste belasting niet meer zou bedragen dan 10% van de afgegeven gelijkspanning dit met het oog op elektromagnetische storingen en beperking van de behoefte aan beschermstroom. Treden desondanks nog storingen op, bv. in communicatiesystemen, dan moeten deze worden geëlimineerd.
Voordat de stroom wordt ingeschakeld moet worden nagegaan of inderdaad de geleider naar de te beschermen ondergrondse opslagtank met de minpool (-) en de geleider naar het anodebed met de pluspool (+) is verbonden. Klemmen en draden moeten dienovereenkomstig duidelijk worden gemerkt.
3.3.4. Voedingskabels
Verbindingen in de voedingskabels moeten mechanisch voldoende sterk zijn, een goede elektrische geleiding waarborgen en b
[... 195 more characters]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bc18d7a1d5af757a2bebec70 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4bc63fdea77236223e7f850e (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5353781ffd25a425dae5e4d5 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-3f8e12cc0872ee0ce846c621 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§5. De houders worden met een laag aarde, zand of een ander aangepast inert materiaal van ten minste 50 cm dik, bedekt.
Er worden maatregelen getroffen om de doorgang van voertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (cited by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-c5fd880d4397da222221ded9 (context by lk-d657040b-2ecc-48ba-a19f-03ffc9e62d06)

```text
§5. De houders worden met een ten minste 50 cm dikke laag aarde, zand of een ander aangepast inert materiaal bedekt.
Er worden maatregelen getroffen om de doorgang van motorvoertuigen of het opslaan van vrachten boven de houders te beletten, tenzij deze door een niet-brandbare en voldoende weerstand biedende vloer worden beschut.
```

### flemish-vlarem-ii-1995 p-65f639a1b1ec43407f768e65 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 2. De Databank Ondergrond Vlaanderen zorgt voor de openbaarmaking van de inventaris, vermeld in § 1, en dit via geschikte toepassingen.
```

### flemish-vlarem-ii-1995 p-943f3f258c6c29561a4585b4 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14, lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14, lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-c939918421ef9bebe9b391cb (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
ART. 2.12.0.2. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-2a6390ca842e34f737d71419 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 1. De afdeling, bevoegd voor natuurlijke rijkdommen, wordt aangewezen als bevoegde instantie om de inventaris van de gesloten afvalvoorzieningen bij te houden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a8fec272f66736192619896c (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-84fccee3cabcc65314793c8b (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
ART. 2.12.0.2. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4489c3258c5589cad24d9b43 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 1. De afdeling, bevoegd voor natuurlijke rijkdommen, wordt aangewezen als bevoegde instantie om de inventaris van de gesloten afvalvoorzieningen bij te houden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ed5b2bce4eaaf66d570353be (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 2. De Databank Ondergrond Vlaanderen zorgt voor de openbaarmaking van de inventaris, vermeld in § 1, en dit via geschikte toepassingen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e0788fff6733d6c7cafc4f1e (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f826c99e0a4e823d541da369 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-5ffe2d1b69f436e179c1ad73 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
[Afdeling 2.10.6. Verslaggeving aan de Europese Commissie (ing. BVR 27 oktober 2017, art. 3, I: 21 december 2017)]
2.10.6.1.
2.10.6.1. (21/12/2017 - ...)
2.10.6.2.
2.10.6.2. (21/12/2017 - ...)
2.10.6.3.
2.10.6.3. (21/12/2017 - ...)
HOOFDSTUK 2.11. [BELEIDSTAKEN INZAKE BEPERKING VAN EMISSIES VAN NOx, SO2 EN STOF TEN GEVOLGE VAN DE UITSTOOT VAN [... (opgeh. BVR 27 oktober 2017, art. 4, I: 21 december 2017)] [STOOKINSTALLATIES (verv. BVR 7 juni 2013, art. 54, I: 20 september 2013)]
[Afdeling 2.11.1. Emissie-inventaris en verslaggeving aan de Europese Commissie]
2.11.1.1.
2.11.1.1. (20/09/2013 - ...)
2.11.1.2.
2.11.1.2. (20/09/2013 - ...)
2.11.1.3.
2.11.1.3. (20/09/2013 - ...)
[Afdeling 2.11.1bis. Register (ing. BVR 27 oktober 2017, art. 5, I: 21 december 2017)]
2.11.1bis.1.
2.11.1bis.1. (21/12/2017 - ...)
[Afdeling 2.11.2. Verslaggeving aan de Europese Commissie]
2.11.2.1.
```

### flemish-vlarem-ii-1995 p-2ac979e5ae409381a6746aa3 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
2.11.2.1. (03/11/2026 - ...)
2.11.2.2.
2.11.2.2. (20/09/2013 - ...)
2.11.2.3.
2.11.2.3. (21/12/2017 - ...)
[HOOFDSTUK 2.12. BELEIDSTAKEN INZAKE HET BEHEER VAN AFVAL VAN WINNINGSINDUSTRIEËN]
2.12.0.1.
2.12.0.1. (23/02/2017 - ...)
2.12.0.2.
2.12.0.2. (25/08/2008 - ...)
2.12.0.3.
2.12.0.3. (03/11/2026 - ...)
[HOOFDSTUK 2.13. (ing. BVR 16 januari 2009, art. 1)] [... (opgeh. BVR 7 juni 2013, art. 61, I: 20 september 2013)]
2.13.1.1.
2.13.1.1. (20/09/2013 - ...)
[HOOFDSTUK 2.14. MILIEUKWALITEITSNORMEN VOOR ELEKTROMAGNETISCHE GOLVEN EN BELEIDSTAKEN TER ZAKE (ing. BVR 19 november 2010, art.2, I: 23 januari 2011)]
[Afdeling 2.14.1 Algemene bepalingen (ing. BVR 19 november 2010, art. 2, I: 23 januari 2011)]
2.14.1.1.
2.14.1.1. (31/07/2022 - ...)
[Afdeling 2.14.2. Milieukwaliteitsnormen voor elektromagnetische golven met een frequentie tussen 100 kHz en 300 GHz (verv. BVR 10 juni 2022, art. 3, I: 31 juli 2022)]
```

### flemish-vlarem-ii-1995 p-196c2d0d36d04e9eb60668c8 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
2.14.2.1.
2.14.2.1. (31/07/2022 - ...)
[Afdeling 2.14.3. Beleidstaken (ing. BVR 19 november 2010, art. 2, I: 23 januari 2011)]
2.14.3.1.
2.14.3.1. (23/01/2011 - ...)
2.14.3.2.
2.14.3.2. (23/01/2011 - ...)
2.14.3.3.
2.14.3.3. (04/10/2014 - ...)
[HOOFDSTUK 2.15. BELEIDSTAKEN INZAKE INDUSTRIËLE EMISSIES (ing. BVR 7 juni 2013, art. 62, I: 20 september 2013)]
2.15.0.1.
2.15.0.1. (20/09/2013 - ...)
[HOOFDSTUK 2.16. BELEIDSTAKEN INZAKE ENERGIE-EFFICIENTIE (ing. BVR 16 mei 2014, art. 57, I: 4 oktober 2014)]
2.16.1.
2.16.1. (01/01/2021 - ...)
[HOOFDSTUK 2.17. BELEIDSTAKEN INZAKE LUCHTEMISSIES DOOR VEETEELT (ing. BVR 21 mei 2021, art. 2, I: 10 juni 2021)]
2.17.1.
2.17.1. (17/08/2026 - ...)
2.17.2.
2.17.2. (10/07/2021 - ...)
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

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

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-4411380cae45dd9afbe2dacc (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7731d5b223eff5621f830f7f (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.1. (vanaf 2017-02-23)
Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna. Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-7342487f745b6fe9297611e4 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.1.1. (vanaf 2012-03-31)
De algemene voorwaarden voor het lozen in de gewone oppervlaktewateren en/of voor lozingen gelegen in het individueel te optimaliseren buitengebied van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, luiden als volgt :
1° het te lozen bedrijfsafvalwater dat in zoda­nige hoe­veelheid pathogene kiemen bevat dat het ontvan­gende water er gevaar­lijk door kan worden besmet, moet ont­smet worden;
2° de pH van het geloosde bedrijfsafvalwa­ter mag niet meer dan 9 of niet minder dan 6,5 bedragen; indien het geloosde bedijf­safvalwater afkomstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwa­ter, kan voor de bepa­ling van de grens­waarden van de pH de natuur­lijke pH van het bedoel­de opper­vlak­tewa­ter en/of grondwa­ter aange­nomen worden indien die pH meer dan 9 of minder dan 6,5 bedraagt;
3° het biochemische zuurstofverbruik in vijf dagen bij 20°C in het geloosde bedijfsafval­wa­ter mag niet meer bedragen dan 25 mil­ligram zuurstofverbruik per liter;
4° de temperatuur van het geloosde bedrijfs­af­valwa­ter mag 30°C niet over­schrij­den; mits uitdrukkelijk in de vergunning opge­nomen, is bij een buitentempe­ratuur van 25°C of meer of bij een koelwaterinname met een temperatuur van 20°C of meer evenwel een over­schrijding tot 35°C toege­staan, in zoverre hier­door de temperatuur, vermeld in de milieukwaliteits­normen voor het ontvangende oppervlaktewa­ter niet wordt over­schreden;
5° in het geloosde bedijfsafvalwater mogen de vol­gende gehal­ten niet over­schre­den worden:
a) 0,5 milliliter per liter voor de bezink­bare stof­fen (tij­dens een stati­sche bezin­king van twee uur);
b) 60 milligram per liter voor de zweven­de stof­fen;
c) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen
d) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen
6° indien het geloosde bedrijfsafvalwater af­komstig is van het gebruik van een gewoon opper­vlaktewater en/of van grondwater kun­nen de waarden vastgelegd in sub 3° en sub 5° van dit ar­tikel vermeer­derd wor­den met het gehalte in het opgeno­men water;
7° een representatief monster van het ge­loosde be­drijfs­afval­water mag geen oliën, vetten of andere drijvende stoffen be­vatten in zulke hoeveelheden dat een drijven­de laag op ondub­bel­zinnige wijze kan vastgesteld wor­den; in geval van twij­fel, kan dit vast­ge­steld worden door het monster over te gieten in een scheit­rechter en door vervolgens na te gaan of twee fasen gescheiden kunnen wor­den.
```

### flemish-vlarem-ii-1995 p-2eb61809fb5745631e5d644d (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.2.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-8786652f7f162a1500019892 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 5.3.2.4. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-b40130dc14432f85fcc2b473 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 1. In afwijking van de algemene emissiegrenswaarden vastgesteld in hoofdstuk 4.2, gelden voor de lozingen van bedrijfsafvalwaters in functie van de aard van de bedrijvigheid voor de lozingen :
1° in openbare riolering in het centrale gebied, een collectief geoptimaliseerde buitengebied of een collectief te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor lozing in openbare riolering;
2° in oppervlaktewater, respectievelijk een individueel te optimaliseren buitengebied van een gemeente waarvoor een definitief gemeentelijk zoneringsplan is vastgesteld, de in bijlage 5.3.2 bepaalde emissiegrenswaarden voor de lozing in oppervlaktewater.
Bij overschrijding van de temperatuursdrempels, vermeld in artikel 4.2.2.1.1, 4° geldt eveneens de in dat artikel vermelde mogelijkheid om bij wege van uitdrukkelijke vergunning een afwijking toe te staan.
```

### flemish-vlarem-ii-1995 p-769507f84b034630248afc91 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 2. Indien dit nodig is om de voor het ontvangende oppervlak­tewater geldende kwaliteitsnormen te kun­nen bereiken, wor­den overeenkomstig het bepaalde in arti­kel 3.3.0.1. in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrens­waarden opgelegd die stren­ger zijn dan de algemene of sectorale voorwaarden. Voor de parameters die in de sectorale voorwaarden met de nota v.g.t.g. zijn aange­duid wor­den in de vergunning emissiegrens­waarden opgelegd.
```

### flemish-vlarem-ii-1995 p-3b7febc7834c3e5e2f2a09cc (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 3. De vergunningverlenende overheid kan op basis van vergaande waterbesparende maatregelen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit voor bepaalde parameters hogere emissiegrenswaarden toestaan dan de emissiegrenswaarden, vermeld in paragraaf 1, zo nodig in combinatie met emissiegrenswaarden uitgedrukt in de vorm van vrachten, als aan al de volgende voorwaarden is voldaan :
1° het betreffen parameters die aanleiding geven tot concentratieverhoging;
2° de exploitant stelt lozingsvoorwaarden voor, rekening houdend met het overeenstemmende debiet (waterbesparing);
3° de exploitant toont aan dat :
a) de BBT inzake preventie en waterzuivering wordt toegepast om de lozing van de parameters in kwestie te beperken;
b) technieken worden toegepast die op een intensieve wijze het waterverbruik beperken;
c) de milieukwaliteitsdoelstellingen van het ontvangende oppervlaktewater daardoor niet in het gedrang komen door de toepassing van de hogere emissiegrenswaarden;
d) er geen acute toxiciteit wordt veroorzaakt in het oppervlaktewater door de toepassing van hogere emissiegrenswaarden;
4° de exploitant maakt een waterbalans op.
```

### flemish-vlarem-ii-1995 p-de7c264f1883a93a698b69e6 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 4. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan het voorwerp van de vergunning worden beperkt door oplegging van de maximum hoeveelheid afvalwater die per uur, per dag, per maand en/of per jaar mag worden geloosd.
```

### flemish-vlarem-ii-1995 p-bac9655d73b7a06f5f25f927 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 5. Onverminderd andere wettelijke bepalingen, bijzondere milieuvoorwaarden in de omgevingsvergunning uit dit reglement of milieuvergunningsvoorwaarden, moet voor de afvoer van hemelwater de voorkeur gegeven worden aan de afvoerwijzen zoals hierna in afnemende graad van prioriteit vermeld :
1° opvang voor hergebruik;
2° infiltratie op eigen terrein;
3° buffering met vertraagd lozen in een oppervlaktewater of een kunstmatige afvoerweg voor hemelwater;
4° lozing in de regenwaterafvoerleiding (RWA) in de straat.
Slechts wanneer de beste beschikbare technieken geen van de voornoemde afvoerwijzen toelaten, mag het hemelwater overeenkomstig de wettelijke bepalingen worden geloosd in de openbare riolering.
```

### flemish-vlarem-ii-1995 p-9f7cbb6acb8603031a222b6b (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 6. Voor de lozingen van afvalwater die niet zijn opgenomen in een van de op de zoneringsplannen aangeduide zuiveringszones, gelden - tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit - de lozingsvoorwaarden die in deel 4 en 5 van dit besluit zijn vastgesteld voor lozingen gelegen in het individueel te optimaliseren buitengebied.
```

### flemish-vlarem-ii-1995 p-e0a268e1fb586c12b5a395f2 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART 4.2.3bis.1. (vanaf 2019-10-01)
Deze afdeling is van toepassing op koolwaterstofafscheiders die als voorwaarde zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-1ecd083a4a2928bc193ca3b2 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11, lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10, lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
| b) | fysisch-chemische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | | | | | | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | | | | | | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | | | biologische behandeling, , zoals anaerobe vergisting of covergisting | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | | | fysisch-chemische behandeling | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | | | voorbehandeling van afval voor verbranding of meeverbranding | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | | | behandeling van slakken en as | | | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | | | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | | | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
```

### flemish-vlarem-ii-1995 p-1e0f6f9db646da6b40ef1695 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
§ 7. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan een afwijking worden toegestaan van artikel 5.2.1.2, § 1, voor het toezicht van de exploitant of zijn bevoegde afgevaardigde op de afvoer van afvalstoffen buiten de reguliere openingsuren van het park. De exploitant maakt in dat geval de volgende richtlijnen over aan de inzamelaars, makelaars of handelaars die verantwoordelijk zijn voor de afvoer:
1° de richtlijnen over het beperken van lawaaihinder bij de manipulatie van de containers;
2° de richtlijnen over het ontoegankelijk maken van het recyclagepark voor particulieren op het moment dat de inzamelaars, makelaars of handelaars aanwezig zijn op het terrein.
```

### flemish-vlarem-ii-1995 p-68ca1dfd2e8d66f27330c037 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.6.1. (vanaf 2008-05-21)
```

### flemish-vlarem-ii-1995 p-d3f9e0a5bf0e10eb91aef969 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:
- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;
- of de processen op de stortplaats naar wens verlopen;
- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;
- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is.
```

### flemish-vlarem-ii-1995 p-24c934246efdd847667575d5 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 2. De exploitant van een stortplaats voert in de exploitatie- en nazorgfase een controle- en toezichtprogramma uit, als verder bepaald.
```

### flemish-vlarem-ii-1995 p-d03b634d01b0d16ad2f819b9 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
§ 3. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaat­schappij in kennis van alle significante nadelige milieueffecten die bij de controle- en toezichtprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de toezichthoudende overheid over de aard en het tijdstip van de uit te voeren corrigerende maatregelen. Deze maatregelen worden op kosten van de exploitant genomen.
```

### flemish-vlarem-ii-1995 p-bd79acb8b16ec50968d6c9bf (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.3bis.4.22. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-e8b83401d97fa00c81dfe5af (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.0.1. (vanaf 2013-09-20)
De afdeling is van toepassing op de inrichtingen, vermeld in rubriek 2.3.6 en rubriek 2.4.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a0649d6b6fa10acd6ef4d3a1 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.1.11/1. (vanaf 2013-09-20)
Criteria voor de tijdelijke opslag van metallisch kwik gedurende meer dan een jaar
```

### flemish-vlarem-ii-1995 p-f56c4d71e20a7ddb7a5234b2 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.3bis.4.14. (20/09/2013 - ...)
5.2.3bis.4.15.
5.2.3bis.4.15. (20/09/2013 - ...)
5.2.3bis.4.16.
5.2.3bis.4.16. (20/09/2013 - ...)
5.2.3bis.4.17.
5.2.3bis.4.17. (20/09/2013 - ...)
5.2.3bis.4.18.
5.2.3bis.4.18. (20/09/2013 - ...)
5.2.3bis.4.18bis.
5.2.3bis.4.18bis. (20/09/2013 - ...)
5.2.3bis.4.19.
5.2.3bis.4.19. (20/09/2013 - ...)
5.2.3bis.4.19bis.
5.2.3bis.4.19bis. (20/09/2013 - ...)
5.2.3bis.4.20.
5.2.3bis.4.20. (20/09/2013 - ...)
5.2.3bis.4.20bis.
5.2.3bis.4.20bis. (20/09/2013 - ...)
5.2.3bis.4.21.
```

### flemish-vlarem-ii-1995 p-f5c36cd1fcec142f7ef44543 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.3bis.4.21. (20/09/2013 - ...)
5.2.3bis.4.22.
5.2.3bis.4.22. (20/09/2013 - ...)
Afdeling 5.2.4. [Stortplaatsen van afvalstoffen in of op de bodem]
5.2.4.0.1.
5.2.4.0.1. (20/09/2013 - ...)
5.2.4.0.2.
5.2.4.0.2. (... - ...)
5.2.4.0.3.
5.2.4.0.3. (23/02/2017 - ...)
Subafdeling 5.2.4.1. [De aanvaarding van afvalstoffen op de stortplaats]
5.2.4.1.1.
5.2.4.1.1. (01/08/2006 - ...)
5.2.4.1.2.
5.2.4.1.2. (23/02/2017 - ...)
A. Procedure voor het aanvaarden van afvalstoffen op stortplaatsen
5.2.4.1.3.
5.2.4.1.3. (04/10/2014 - ...)
5.2.4.1.4.
5.2.4.1.4. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995 p-0e9db84cb237e9642be7e03e (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.1.5.
5.2.4.1.5. (04/10/2014 - ...)
B. Criteria voor de aanvaarding van afvalstoffen
5.2.4.1.6.
5.2.4.1.6. (04/10/2014 - ...)
5.2.4.1.7.
5.2.4.1.7. (08/04/2024 - ...)
5.2.4.1.8.
5.2.4.1.8. (08/04/2024 - ...)
5.2.4.1.9.
5.2.4.1.9. (01/10/2019 - ...)
5.2.4.1.10.
5.2.4.1.10. (01/10/2019 - ...)
5.2.4.1.11.
5.2.4.1.11. (04/10/2014 - ...)
5.2.4.1.11/1.
5.2.4.1.11/1. (20/09/2013 - ...)
C. Bemonsterings- en testmethoden
5.2.4.1.12
5.2.4.1.12. (14/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-c3abc7ad3902d7fc9b3b6fa4 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
Subafdeling 5.2.4.4. [De uitbating]
5.2.4.4.1.
5.2.4.4.1. (23/02/2017 - ...)
5.2.4.4.2.
5.2.4.4.2. (01/01/2019 - ...)
5.2.4.4.3.
5.2.4.4.3. (... - ...)
5.2.4.4.4.
5.2.4.4.4. (... - ...)
5.2.4.4.5.
5.2.4.4.5. (23/02/2017 - ...)
5.2.4.4.6.
5.2.4.4.6. (23/02/2017 - ...)
5.2.4.4.7.
5.2.4.4.7. (... - ...)
5.2.4.4.8.
5.2.4.4.8. (... - ...)
Subafdeling 5.2.4.5. [De afwerking en nazorg]
5.2.4.5.1.
5.2.4.5.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-c608d367eeaccc16ad48542e (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
```

### flemish-vlarem-ii-1995 p-a0b74376fdcf3c78108c966e (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
5.2.5.3.1.
5.2.5.3.1. (25/07/2009 - ...)
```

### flemish-vlarem-ii-1995 p-291f901eb8866f8f2efb11ff (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 4.4.5.5. (vanaf 2008-05-21)
De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-38a7810f60b05bad2e4408fa (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.3.8.
5.2.4.3.8. (... - ...)
Subafdeling 5.2.4.4. [De uitbating]
5.2.4.4.1.
5.2.4.4.1. (23/02/2017 - ...)
5.2.4.4.2.
5.2.4.4.2. (01/01/2019 - ...)
5.2.4.4.3.
5.2.4.4.3. (... - ...)
5.2.4.4.4.
5.2.4.4.4. (... - ...)
5.2.4.4.5.
5.2.4.4.5. (23/02/2017 - ...)
5.2.4.4.6.
5.2.4.4.6. (23/02/2017 - ...)
5.2.4.4.7.
5.2.4.4.7. (... - ...)
5.2.4.4.8.
5.2.4.4.8. (... - ...)
Subafdeling 5.2.4.5. [De afwerking en nazorg]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd80f0ade0773ec46a574d8a (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.5.1.
5.2.4.5.1. (23/02/2017 - ...)
5.2.4.5.2.
5.2.4.5.2. (23/02/2017 - ...)
5.2.4.5.3.
5.2.4.5.3. (23/02/2017 - ...)
5.2.4.5.4.
5.2.4.5.4. (20/09/2013 - ...)
[Subafdeling 5.2.4.6. Controle- en toezichtsprocedures in de exploitatie- en nazorgfase]
5.2.4.6.1.
5.2.4.6.1. (21/05/2008 - ...)
5.2.4.6.2.
5.2.4.6.2. (04/10/2014 - ...)
5.2.4.6.3.
5.2.4.6.3. (23/02/2017 - ...)
5.2.4.6.4.
5.2.4.6.4. (... - ...)
5.2.4.6.6.
5.2.4.6.6. (20/09/2013 - ...)
5.2.4.6.5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bf2a3d108e46d82c59dbecac (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
5.2.4.6.5. (01/10/2019 - ...)
[Subafdeling 5.2.4.7 Financiële zekerheid]
5.2.4.7.1.
5.2.4.7.1. (23/02/2017 - ...)
5.2.4.7.2.
5.2.4.7.2. (21/05/2008 - ...)
[Afdeling 5.2.5. Monostortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net (ing. BVR 19 september 2008)]
Subafdeling 5.2.5.1. Algemene bepalingen
5.2.5.1.1.
5.2.5.1.1. (23/02/2017 - ...)
5.2.5.1.2.
5.2.5.1.2. (01/03/2009 - ...)
Subafdeling 5.2.5.2. De aanvaarding van baggerspecie op de monostortplaats
5.2.5.2.1.
5.2.5.2.1. (01/06/2015 - ...)
5.2.5.2.2.
5.2.5.2.2. (01/06/2012 - ...)
5.2.5.2.3.
5.2.5.2.3. (01/03/2009 - ...)
Subafdeling 5.2.5.3. Criteria voor de aanvaarding van baggerspecie
```

### flemish-vlarem-ii-1995 p-dd80d0b977ea1a66a5b73c85 (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART 2.8.2.3. (vanaf 2017-02-23)
Er wordt een stuurgroep opgericht. Die stuurgroep wordt voorgezeten door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bestaat uit vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie. De stuurgroep bepaalt de richtlijnen en de werkwijze van de informatie-uitwisseling. De stuurgroep maakt een voorstel op van het werkprogramma van de door de Vlaamse Regering aangewezen onderzoeksinstelling om Vlaamse BBT-studies op te stellen of te herzien.
De stuurgroep consulteert jaarlijks de leden van de Milieu- en Natuurraad van Vlaanderen over het voorstel van het werkprogramma voor het komende jaar.
De stuurgroep legt het voorstel van het werkprogramma voor het komende jaar ter goedkeuring voor aan de Vlaamse minister.
```

### flemish-vlarem-ii-1995 p-e4b39dd5f777c1d214d91bc8 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 5.2.4.0.3. (vanaf 2017-02-23)
Overgangsbepalingen
1. Overgangsbepalingen d.d. 1 juni 1995 (samen te lezen met de tekst van het besluit van de Vlaamse regering van 1 juni 1995 B.S., 31 juli 1995).
In afwijking van het bepaalde in artikel 3.2.1.2. gelden voor bestaande stortplaatsen de volgende overgangsbepalingen:
1. de verbodsbepalingen van art. 5.2.4.1.2. en de aanvaardingscriteria van art. 5.2.4.1.3.§ 3 en van art. 5.2.4.1.4. § 2 voor afvalstoffen op stortplaatsen gelden voor alle bestaande stortplaatsen vanaf 1 januari 1997;
2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;
3. het jaarlijks rapport waarin verslag wordt uitgebracht van de stortexploitatie of de nazorgactiviteit (art. 5.2.4.4.8.) wordt voor alle bestaande stortplaatsen een eerste maal ingediend 18 maanden na de datum van in werking treden van dit besluit.
2. Overgangsbepalingen in het kader van de implementatie van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:
1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.
De voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad.
De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:
- worden ingericht na 16 juli 2001, of
- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of
- niet definitief zijn afgewerkt op 31 december 2005.
2. De exploitant stelt een aanpassingsplan op.
Dit aanpassingsplan dient volgende gegevens te bevatten:
° een toetsing van de bestaande exploitatievoorwaarden aan de bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en afdeling 5.2.4;
° de nodige corrigerende maatregelen om de bestaande exploitatie in overeenstemming te brengen met de nieuwe bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en van afdeling 5.2.4;
° een plan met de aanduiding van het gedeelte van de stortplaats dat zal worden afgewerkt volgens de oude voorwaarden en van het gedeelte dat volgens de nieuwe voorwaarden zal worden afgewerkt;
```

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-c0690100b031bffcc5725bad (context by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
ART. 4.1.7.2. (vanaf 2017-02-23)
Gevaarlijke vloeistoffen
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-ad806de9b3d556aa9cc9dd4a (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10)

```text
2.3.4.2. | opslag en meeverbranding van:
2.3.4.2. | a) | biomassa-afval :
2.3.4.2. | a) | 1° | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval onbehandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 1° | | 1° tot en met 5 MW | | | | 2 | O,T
2.3.4.2. | a) | 1° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | a) | 2° | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.2. | a) | 2° | | 1° tot en met 5 MW | | | | 2 | M,O,T
2.3.4.2. | a) | 2° | | 2° meer dan 5 MW | | | | 1 | M,O,T | B | M2
2.3.4.2. | b) | verontreinigd behandeld houtafval | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | c) | afgewerkte olie | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | d) | andere niet-gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.2. | e) | andere gevaarlijke afvalstoffen | | | | | | 1 | M,O,T | A | M2 | A
2.3.4.2. | f) | dierlijk afval, met uitzondering van krengen in dierencrematoria | | | | | | 1 | G,M,O,T | | | A
2.3.4.2. | g) | Waterzuiveringsslib | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.3. | experimentele verbranding of meeverbranding waar minder dan 50 ton afval per jaar wordt verbrand of meeverbrand. Als minder dan 50 ton afval per jaar wordt verbrand of meeverbrand, zijn de rubrieken 2.3.4.1 of 2.3.4.2 niet van toepassing. Als meer dan 50 ton afval per jaar wordt verbrand of meeverbrand, wordt de inrichting ingedeeld onder 2.3.4.1 of 2.3.4.2. | | | | | | | 1 | M,O,T | B | M2
2.3.4.4. | installaties voor het verbranden van stedelijk afval, met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW | | | | | | | 1 | Yk | | M1
2.3.5. | opslag en reiniging van metalen recipiënten door uitbranden | | | | | | | 1 | M,O,T | B | M2 | B
2.3.6. | andere stortplaatsen dan de stortplaatsen, vermeld in rubriek 2.3.7, van: Het rechtstreeks terugstorten op de plaats van ontginning, van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiare of het kwartaire tijdperk behoren (zand-, klei-, leem-, mergel- en grindafzettingen) is geen stortactiviteit.
2.3.6. | a) | categorie 3: stortplaats voor inerte afvalstoffen
2.3.6. | a) | 1° | | stortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-4bc47cd66237cba60e49a3bd (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10, lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
2.3.6. | a) | 2° | | monostortplaats voor inerte afvalstoffen | | | | 1 | O,W | B | M2 | A
2.3.6. | b) | categorie 2: stortplaats voor niet-gevaarlijke afvalstoffen
2.3.6. | b) | 1° | | stortplaats voor gemengde niet-gevaarlijke huishoudelijke vaste afvalstoffen met hoog gehalte aan organisch/bioafbreekbaar en anorganisch afval | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 2° | | stortplaats voor voornamelijk organisch niet-gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 3° | | stortplaats voor anorganische niet-gevaarlijke afvalstoffen met laag organisch/bioafbreekbaar gehalte | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 4° | | monostortplaats voor andere niet-gevaarlijke afvalstoffen dan inerte afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 5° | | stortplaats voor niet-gevaarlijke afvalstoffen van iedere andere oorsprong die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor niet-gevaarlijk afval (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | b) | 6° | | stortplaats voor stabiele, niet-reactieve gevaarlijke afvalstoffen (bijvoorbeeld verharde of verglaasde afvalstoffen) met een uitlooggedrag dat gelijkwaardig is aan dat van de niet-gevaarlijke afvalstoffen, vermeld in 5°, die voldoen aan de relevante aanvaardingscriteria (criteria: zie afdeling 5.2.4 van dit besluit) Die gevaarlijke afvalstoffen worden niet gestort in cellen die voor biologisch afbreekbare niet-gevaarlijke afvalstoffen bestemd zijn. | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | categorie 1: stortplaats voor gevaarlijke afvalstoffen
2.3.6. | c) | 1° | | stortplaats voor gevaarlijke afvalstoffen die voldoen aan de criteria voor de aanvaarding van afvalstoffen op stortplaatsen voor gevaarlijke afvalstoffen (criteria: zie afdeling 5.2.4 van dit besluit) | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 2° | | monostortplaats voor gevaarlijke afvalstoffen | | | | 1 | G,O,W | A | M2 | B
2.3.6. | c) | 3° | | monostortplaatsen voor gevaarlijke afvalstoffen die bestaan uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | 1 | G,O,W | B | M2 | B
2.3.6. | c) | 4° | | ondergrondse opslagplaats voor gevaarlijke afvalstoffen | | | | 1 | N,G,O,W | B | M2 | B
2.3.7. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.3.7. | a) | monostortplaatsen voor bagger- of ruimingsspecie | | | | | | 1 | N,O,W | B | M2 | A
2.3.7. | b) | terugstorten van bagger- of ruimingsspecie in de waterloop waaruit ze afkomstig is | | | | | | 2 | O,T
2.3.7. | c) | opslag van bagger- of ruimingsspecie in afwachting van behandeling | | | | | | 2 | O,T | | | A
2.3.7. | d) | mechanische, fysisch-chemische of biologische behandeling van bagger- of ruimingsspecie | | | | | | 2 | O,T | | | A
2.3.8. | […]
2.3.9. | ...
```

### flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03 p-f37a045ffd60f80f30ffa8c5 (cited by lk-d3f9e0a5-bf0e-40eb-b1ae-f969b8d51c10, lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
2.3.10. | […]
2.3.11. | Het verzamelen of storten van winningsafval op een terrein, ongeacht of dat afval zich in vaste vorm, in een oplossing, in een suspensie, of in vloeibare toestand bevindt, gedurende de volgende termijnen:
2.3.11. | uitzondering: Het volgende valt niet onder subrubriek 2.3.11:
2.3.11. | 1° | | afval dat wordt gegenereerd door de prospectie, winning en behandeling van mineralen en de exploitatie van groeven, maar dat niet rechtstreeks afkomstig is van die activiteiten
2.3.11. | 2° | | afval dat afkomstig is van de offshoreprospectie, -winning en behandeling van mineralen
2.3.11. | 3° | | de volgende handelingen voor zover ze niet verboden zijn en als ze vergund zijn, overeenkomstig dit besluit:
2.3.11. | 3° | | a) | | | injectie van water dat stoffen bevat ingevolge exploratie- en winningsactiviteiten van koolwaterstoffen of mijnbouw, en injectie van water om technische redenen, in geologische formaties waaruit koolwaterstoffen of andere stoffen zijn gewonnen, of in geologische formaties die van nature blijvend ongeschikt zijn voor andere doeleinden. Dergelijke injecties mogen geen andere stoffen bevatten dan die welke het gevolg zijn van de hierboven vermelde activiteiten
2.3.11. | 3° | | b) | | | herinjectie van uit mijnen en steengroeven gepompt grondwater of met civieltechnische bouw- of onderhoudswerkzaamheden geassocieerd grondwater
2.3.11. | 4° | | niet-verontreinigde bodem en niet-commercialiseerbare fracties oppervlaktedelfstoffen
2.3.11. | opmerking: De definities, vermeld in dit besluit onder “Afval van winningsindustrieën”, zijn ook van toepassing. Tot de hieronder vermelde voorzieningen worden dammen of andere structuren gerekend voor het bevatten, vasthouden, beperken of anderszins ondersteunen van een dergelijke voorziening, alsook, maar niet uitsluitend, afvalbergen en bekkens, maar met uitzondering van uitgravingen waarin afval wordt teruggeplaatst na extractie van het mineraal met het oog op rehabilitatie- en bouwdoeleinden.
2.3.11. | a) | | geen termijn voor afvalvoorzieningen van categorie A en voorzieningen voor in het afvalbeheersplan als gevaarlijk gekarakteriseerd afval | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | b) | | een termijn van meer dan zes maanden voor voorzieningen voor gevaarlijk afval dat onverwacht wordt gegenereerd | | | | | 1 | G,M,N,O | B | M2 | A
2.3.11. | c) | | een termijn van meer dan één jaar voor voorzieningen voor niet-gevaarlijk niet-inert afval | | | | | 2 | G,M,N,O
2.3.11. | d) | | een termijn van meer dan drie jaar voor voorzieningen voor niet-gevaarlijk afval uit prospectie, afval uit de winning, de behandeling en de opslag van turf en inert afval | | | | | 2 | G,M,N,O
2.3.12. | dierenbegraafplaatsen | | | | | | | 2 | O,W | N
2.3.13. | opslag en behandeling met vochtige hitte en mechanische verkleining van infectieuze afvalstoffen met uitzondering van dierlijke bijproducten | | | | | | | 1 | G,O,M,T | A | M2 | O
2.3.14. | Andere dan onder rubriek 2.2.9, 2.3.6, 2.3.7 en 2.3.11 vallende ingrepen in een stortplaats | | | | | | | 1 | G,O,M | A | M2
2.4. | afvalbeheer in het kader van industriële emissies Voor rubriek 2.4.1 en 2.4.3, a) en b), wordt de capaciteit bepaald op dit rubrieksniveau en niet op het niveau van de onderliggende opsplitsing van die rubrieken. (Er kan een overlapping zijn met andere subrubrieken van rubriek 2.)
2.4.1. | de verwijdering of nuttige toepassing van gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag door middel van een of meer van de volgende activiteiten:
| a) | biologische behandeling | | | | | | 1 | G,M,O,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-ddf2acf31cd476ccdc04d058 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.4.1. (vanaf 2008-08-25)
Als met het oog op rehabilitatie- en bouwdoeleinden winningsafval wordt teruggeplaatst in de door bovengrondse of ondergrondse winning ontstane uitgegraven ruimten, moeten passende maatregelen genomen te worden om :
1° de stabiliteit van het winningsafval veilig te stellen overeenkomstig, mutatis mutandis, artikel 5.2.6.5.1, § 1 en § 2;
2° de verontreiniging van bodem, oppervlaktewater en grondwater te voorkomen overeenkomstig, mutatis mutandis, artikel 5.2.6.7.1, § 1 en § 3;
3° te zorgen voor de monitoring van het winningsafval en de uitgegraven ruimte overeenkomstig, mutatis mutandis, artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-1991621b8bbbadb164d30096 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.8.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-16a809f212b3d35a4fe16c72 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 1. De bepalingen van deze afdeling zijn van toepassing op de inrichtingen, vermeld in rubriek 2.3.11 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-955c4ae9f76315cbd948e178 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 2. Artikel 5.2.1.6, artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, artikel 5.2.6.7.1, § 4, en artikel 5.2.6.8.1 zijn niet van toepassing op inert afval en afval uit de winning, de behandeling en de opslag van turf, tenzij deze worden gestort in een afvalvoorziening van categorie A.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-e3b259889d8b41eb4b62671d (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 2. Een afvalvoorziening mag pas als definitief gesloten worden beschouwd nadat zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling bevoegd, voor natuurlijke rijkdommen, zonder onnodig uitstel een eindinspectie heeft uitgevoerd op het terrein dat door de afvalvoorziening wordt aangetast, alle rapporten heeft beoordeeld die door de exploitant zijn ingediend, officieel heeft verklaard dat het terrein is gerehabiliteerd en aan de exploitant heeft medegedeeld dat ze de sluiting goedkeurt.
Die goedkeuring doet niets af aan de verplichtingen van de exploitant die volgen uit de vergunningsvoorwaarden of andere wettelijke bepalingen.
```

### flemish-vlarem-ii-1995 p-7d34be821ce8d29350b201c6 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 3. De exploitant is verantwoordelijk voor het onderhoud, de monitoring, de controle en corrigerende maatregelen van de afvalvoorziening in de fase na de sluiting. Die periode bedraagt ten minste dertig jaar.
Om te voldoen aan de relevante milieuvoorwaarden, vermeld in dit besluit en het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 en de uitvoeringsbesluiten ervan, zal de exploitant onder meer de fysische en chemische stabiliteit van de voorziening onder controle houden en eventuele negatieve milieueffecten tot een minimum beperken, in het bijzonder met betrekking tot het oppervlaktewater en grondwater, door te verzekeren dat :
1° alle structuren die deel uitmaken van de voorziening, worden gemonitord en in stand gehouden, met controle en meetapparatuur die altijd gebruiksklaar is;
2° als dat van toepassing is, overloopkanalen en afvoerkanalen schoon en vrij worden gehouden.
```

### flemish-vlarem-ii-1995 p-8e17f33505cf159ab6990cfa (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 4. Na de sluiting van de afvalvoorziening brengt de exploitant zowel de afdeling, bevoegd voor milieuhandhaving, als de afdeling, bevoegd voor natuurlijke rijkdommen, onmiddellijk op de hoogte van alle gebeurtenissen of ontwikkelingen die van invloed kunnen zijn op de stabiliteit van een voorziening, alsook van alle belangrijke nadelige milieueffecten die bij de relevante controle- en monitoringsprocedures aan het licht komen. De exploitant voert het interne noodplan, indien van toepassing, uit en volgt alle overige instructies van de toezichthoudende overheid voor de te treffen correctieve maatregelen.
De exploitant betaalt de kosten van de te treffen maatregelen.
Alle monitoringsresultaten die zijn opgesteld op basis van verzamelde gegevens, moeten met een frequentie die is opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, gerapporteerd worden aan de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, dit om aan te tonen dat wordt voldaan aan de voorschriften van de vergunning en om de kennis van het gedrag van afval en afvalvoorzieningen te vergroten.
```

### flemish-vlarem-ii-1995 p-bafafebf4adb1e49a3e2e706 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.5.6.6. (01/10/2019 - ...)
5.2.5.6.7.
5.2.5.6.7. (01/10/2019 - ...)
[Subafdeling 5.2.5.7. Financiële zekerheid (ing. BVR 23 december 2011, art. 63, I: 31 maart 2012)]
5.2.5.7.1.
5.2.5.7.1. (23/02/2017 - ...)
5.2.5.7.2.
5.2.5.7.2. (31/03/2012 - ...)
[Afdeling 5.2.6. Afval van winningsindustrieën]
5.2.6.0.1.
5.2.6.0.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.1. Algemene voorschriften]
5.2.6.1.1.
5.2.6.1.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.2. Afvalbeheersplan]
5.2.6.2.1.
5.2.6.2.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.3. Preventie van zware ongevallen]
5.2.6.3.1.
5.2.6.3.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-45d850d575a5309bdf13ea51 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
```

### flemish-vlarem-ii-1995 p-fcd145bacb30f3341b9b5ba3 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
5.3.1.3.
5.3.1.3. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b97e1e7f2f88bda7bf35fb29 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.5.6.5. (01/10/2019 - ...)
5.2.5.6.6.
5.2.5.6.6. (01/10/2019 - ...)
5.2.5.6.7.
5.2.5.6.7. (01/10/2019 - ...)
[Subafdeling 5.2.5.7. Financiële zekerheid (ing. BVR 23 december 2011, art. 63, I: 31 maart 2012)]
5.2.5.7.1.
5.2.5.7.1. (23/02/2017 - ...)
5.2.5.7.2.
5.2.5.7.2. (31/03/2012 - ...)
[Afdeling 5.2.6. Afval van winningsindustrieën]
5.2.6.0.1.
5.2.6.0.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.1. Algemene voorschriften]
5.2.6.1.1.
5.2.6.1.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.2. Afvalbeheersplan]
5.2.6.2.1.
5.2.6.2.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.3. Preventie van zware ongevallen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3b4f15f6e4e91547a616f526 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.6.3.1.
5.2.6.3.1. (25/08/2008 - ...)
5.2.6.3.2.
5.2.6.3.2. (03/11/2026 - ...)
[Subafdeling 5.2.6.4. Uitgegraven ruimten]
5.2.6.4.1.
5.2.6.4.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.5. Bouw en beheer van afvalvoorzieningen]
5.2.6.5.1.
5.2.6.5.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.6. Procedures voor de sluiting van de afvalvoorzieningen en de fase na de sluiting]
5.2.6.6.1.
5.2.6.6.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.7. Preventie van de verslechtering van de toestand van het water, van lucht- en bodemverontreiniging]
5.2.6.7.1.
5.2.6.7.1. (01/01/2019 - ...)
[Subafdeling 5.2.6.8. Financiële zekerheid]
5.2.6.8.1.
5.2.6.8.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.9. Inspecties door de bevoegde autoriteit]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-66200e048a640e2254cbcc43 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
5.2.6.9.1.
5.2.6.9.1. (25/08/2008 - ...)
[Subafdeling 5.2.6.10. Overgangsbepalingen]
5.2.6.10.1.
5.2.6.10.1. (25/08/2008 - ...)
[Afdeling 5.2.7. Dierenbegraafplaatsen (ing. BVR 23 december 2011, art. 64, I: 31 maart 2012)]
5.2.7.1.
5.2.7.1. (20/09/2013 - ...)
5.2.7.2.
5.2.7.2. (31/03/2012 - ...)
5.2.7.3.
5.2.7.3. (31/03/2012 - ...)
HOOFDSTUK 5.3. HET LOZEN VAN AFVALWATER EN KOELWATER
5.3.0.1.
5.3.0.1. (... - ...)
Afdeling 5.3.1. Stedelijk afvalwater
5.3.1.1.
5.3.1.1. (... - ...)
5.3.1.2.
5.3.1.2. (... - ...)
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (cited by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (context by lk-ddf2acf3-1cd4-46cc-ac04-d058a7c49b10)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-35dde60243971620ec7f2878 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.2.4.3.2. (vanaf 2006-08-01)
...
```

### flemish-vlarem-ii-1995 p-93babcbeab799e994ba730f9 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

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

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-549852d09f39c1d310b97a3c (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
5.4.1.5.
5.4.1.5. (23/02/2017 - ...)
5.4.1.6.
5.4.1.6. (01/06/2015 - ...)
5.4.1.7.
5.4.1.7. (01/06/2015 - ...)
Afdeling 5.4.2. Produktie van lak, verf, drukinkten, kleur¬stof¬fen en/of pigmenten
5.4.2.1.
5.4.2.1. (... - ...)
5.4.2.2.
5.4.2.2. (01/06/2015 - ...)
5.4.2.3.
5.4.2.3. (05/09/2016 - ...)
5.4.2.3bis.
5.4.2.3bis. (23/02/2017 - ...)
5.4.2.4.
5.4.2.4. (... - ...)
5.4.2.5.
5.4.2.5. (... - ...)
Afdeling 5.4.3. Aanbrengen van bedekkingsmiddelen
```

### flemish-vlarem-ii-1995 p-53074d115df3ddf2b421fb00 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
[Subafdeling 5.4.3.1. Algemene bepalingen]
5.4.3.1.1.
5.4.3.1.1. (23/02/2017 - ...)
5.4.3.1.2.
5.4.3.1.2. (23/02/2017 - ...)
5.4.3.1.3.
5.4.3.1.3. (23/02/2017 - ...)
5.4.3.1.4.
5.4.3.1.4. (01/10/2019 - ...)
[Subafdeling 5.4.3.2 Overspuiten van voertuigen]
5.4.3.2.1.
5.4.3.2.1. (07/09/2009 - ...)
5.4.3.2.2.
5.4.3.2.2. (04/10/2014 - ...)
5.4.3.2.3.
5.4.3.2.3. (01/10/2019 - ...)
5.4.3.2.4.
5.4.3.2.4. (01/08/2006 - ...)
5.4.3.2.5.
5.4.3.2.5. (07/09/2009 - ...)
```

### flemish-vlarem-ii-1995 p-f67f4a01cf3861ebc94308f8 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
Afdeling 5.4.4. Thermisch behandelen van voorwerpen bedekt met bedekkingsmiddelen
5.4.4.1.
5.4.4.1. (... - ...)
5.4.4.2.
5.4.4.2. (23/02/2017 - ...)
HOOFDSTUK 5.5. [PESTICIDEN (verv. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.0.1.
5.5.0.1. (20/09/2013 - ...)
5.5.0.2.
5.5.0.2. (20/09/2013 - ...)
5.5.0.3.
5.5.0.3. (20/09/2013 - ...)
5.5.0.4.
5.5.0.4. (20/09/2013 - ...)
5.5.0.5.
5.5.0.5. (20/09/2013 - ...)
5.5.0.6.
5.5.0.6. (20/09/2013 - ...)
5.5.0.7.
5.5.0.7. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-49d7101e816df36556b85cd6 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.2.4.3.2. (vanaf 2006-08-01)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2973c5eaed66ca4a36073450 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-37f9987095d3a082fcaec4b6 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4e571e4b993a7b35a5243af9 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-262753c76ea263c435b3da72 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ed92cc1e1a696c6c2c8891ad (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6dc65ca762d819d0660b58fc (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9a249681be0da670d987ce75 (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c8e1245ccf55aecae0323775 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-e5ca982197ccde158177b23f (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
4.1. | 1° | 5 kW tot en met 10 kW | | | | | | 3
4.1. | 2° | meer dan 10 kW tot en met 200 kW | | | | | | 2 | T | | | B
4.1. | 3° | meer dan 200 kW | | | | | | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | | | | | | | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
4.3. | a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
4.3. | a) | 1° | | | i) | | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
4.3. | a) | 1° | | | ii) | | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
4.3. | a) | 2° | | | i) | | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
4.3. | a) | 2° | | | ii) | | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
4.3. | a) | 3° | | | meer dan 200 kW | | | 2 | T,G | B | | A
4.3. | b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
4.3. | b) | 1° | | | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | b) | 1° | | | ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | b) | 2° | | | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T,G | | | A
4.3. | b) | 2° | | | ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T,G | | | A
4.3. | b) | 3° | | | | meer dan 200 kW | | 2 | T,G | B | | A
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-a9bf651e42ad60929745d4da (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
4.3. | c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
4.3. | c) | 1° | | | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | | 3 | | | | A
4.3. | c) | 1° | | | ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 3 | | | | A
4.3. | c) | 2° | | | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | T | | | A
4.3. | c) | 2° | | | ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | | 2 | T | | | A
4.3. | c) | 3° | | | | meer dan 200 kW | | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | | | | | | | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | | | | | | | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
4.6. | a) meer dan 150 kg organisch oplosmiddel per uur | | | | | | | 1 | G,M,T,X | A | M1 | B,S
4.6. | b) meer dan 200 ton per jaar | | | | | | | 1 | G,M,T,X | A | M1 | B,S
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | | | | | | | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | | | | | | | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
5.3. | 1° | a) | | meer dan 0,5 ton tot en met 1 ton | | | | 3
5.3. | | b) | | meer dan 1 ton tot en met 2 ton | | | | 3 | | | | A
5.3. | 2° | meer dan 2 ton | | | | | | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | | | | | | | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-annex-1-rubrics-4-7-2026-11-03 p-c91c23bcbc4e1b8c95d727cb (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | | | | | | | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
6.1. | 1° | a) | | | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | | | 3 | | | | O
6.1. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3 | | | | O
6.1. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 2 | T | | | A
6.1. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | T | | | A
6.1. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | 1 | T | B | M2 | A
6.1. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
6.2. | 1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
6.2. | 1° | a) | | | maximaal 2,5 ha | | | 2 | | | | O
6.2. | 1° | b) | | | meer dan 2,5 ha | | | 1 | | B | M2 | A
6.2. | 2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
6.2. | 2° | a) | | | maximaal 10 ha | | | 2 | | | | O
6.2. | 2° | b) | | | meer dan 10 ha | | | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | | | | 3
| 2° | | meer dan 50.000 l tot en met 5.000.000 l | | | | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-e589999519d0f5401ab02d14 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
59.1.3.1. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.2. | inrichtingen voor lamineren, samenhangend met een drukproces: de samenhechting van twee of meer flexibele materialen tot een laminaat
59.1.3.2. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.2. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.3. | inrichtingen voor rotatiediepdruk: een drukactiviteit, waarbij wordt gebruikgemaakt van een cilindrische beelddrager, waarop de drukkende delen lager liggen dan de niet-drukkende delen, en vloeibare inkt die door verdamping droogt. De napjes worden met inkt gevuld en het overschot wordt van de niet-drukkende delen verwijderd voor het te bedrukken oppervlak contact met de cilinder maakt en de inkt uit de napjes trekt. Het gaat om andere inrichtingen dan de inrichtingen, vermeld in subrubriek 59.1.2.
59.1.3.3. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.3. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.4. | inrichtingen voor rotatiezeefdruk: een rotatiedrukactiviteit waarbij de inkt door een poreuze beelddrager wordt geperst, waarbij de drukkende delen open zijn en het niet-drukkende deel wordt afgedekt, en zo op het te bedrukken oppervlak wordt gebracht, waarbij wordt gebruikgemaakt van vloeibare inkt die uitsluitend door verdamping droogt. Bij een rotatief drukproces wordt het te bedrukken materiaal niet als aparte vellen maar van een rol in de machine gebracht.
59.1.3.4. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.4. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.1.3.5. | inrichtingen voor rotatiezeefdruk, zoals in rubriek 59.1.3.4 met als beelddrager textiel of karton
59.1.3.5. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 30 ton | 1 | | A | M2 | B
59.1.3.6. | Inrichtingen voor lakken: een proces waarbij een lak of een kleefstof, om later het verpakkingsmateriaal af te sluiten, op een flexibel materiaal wordt aangebracht
59.1.3.6. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | A
59.1.3.6. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.2. | oppervlaktereiniging Alle activiteiten, met uitzondering van chemisch reinigen, waarbij organische oplosmiddelen worden gebruikt om verontreiniging van het oppervlak van materialen te verwijderen, met inbegrip van ontvetting. Een uit meer dan een stap bestaande reinigingsactiviteit die niet wordt onderbroken door een andere stap, wordt als één oppervlaktereinigingsactiviteit beschouwd. Deze activiteit betreft niet het reinigen van apparatuur, maar het reinigen van het oppervlak van producten.
59.2.1. | oppervlaktereiniging die gebruikmaakt van de stoffen, vermeld in artikel 5.59.2.2, §1 en §3, van dit besluit
59.2.1. | 1° | | | met een jaarlijks oplosmiddelverbruik van 1 ton tot en met 5 ton | 2 | | | | B
59.2.1. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.2.2. | oppervlaktereiniging die niet gebruikmaakt van de stoffen, vermeld in artikel 5.59.2.2, §1 en §3, van dit besluit
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-37c7ca19bfb27e376a197f9e (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
59.2.2. | 1° | | | met een jaarlijks oplosmiddelverbruik van 2 ton tot en met 10 ton | 2 | | | | B
59.2.2. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | B
59.3. | overspuiten van voertuigen alle industriële of commerciële activiteiten en daarmee verband houdende ontvettingsactiviteiten waaronder: | | | | 3 | | | | A
59.3. | 1° | | | het aanbrengen van de oorspronkelijke coating op voertuigen, of een deel daarvan, met voor het overspuiten gebruikelijke coatings op een andere plaats dan de oorspronkelijke fabricagelijn
59.3. | 2° | | | het aanbrengen van een coating op aanhangwagens (met inbegrip van opleggers), gedefinieerd als categorie O in artikel 1, §1, 3°, van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto’s, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen
59.4. | Bandlakken elke activiteit waarbij band van staal, roestvrij staal, bekleed staal, koperlegeringen of aluminiumband in een continu procedé wordt bekleed met een filmvormende of laminaatcoating
59.4. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | A
59.5. | Coatingwerkzaamheden Hieronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen hier niet onder.
59.5.1 . | coating van motorvoertuigen Alle activiteiten waarbij een of meer ononderbroken lagen van een coating worden aangebracht op de volgende motorvoertuigen: 1° nieuwe personenwagens die in artikel 1, §1, 1°, van het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de personenwagens, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen worden gedefinieerd als motorvoertuigen van categorie M1, voor zover de coating plaatsvindt in dezelfde installatie als motorvoertuigen van categorie M1, van categorie N1, zoals gedefinieerd in artikel 1, §1, 2°, van het koninklijk besluit van 15 maart 1968 2° vrachtwagencabines, gedefinieerd als de behuizing voor de chauffeur en de daarmee geïntegreerde behuizing voor de technische apparatuur van motorvoertuigen die in artikel 1, §1, 2°, van het koninklijk besluit van 15 maart 1968 als motorvoertuigen van categorie N2 en N3 worden gedefinieerd 3° bestelwagens en vrachtwagens, in artikel 1, §1, 2°, van het koninklijk besluit van 15 maart 1968 gedefinieerd als motorvoertuigen van categorie N1, N2 en N3, met uitzondering van vrachtwagencabines 4° autobussen, in artikel 1, §1, 1°, van het koninklijk besluit van 15 maart 1968 gedefinieerd als motorvoertuigen van categorie M2 en M3.
59.5.1 . | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton of minder | 2 | | | | A
59.5.1 . | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | A
59.5.2. | coating van andere producten alle activiteiten waarbij een of meer ononderbroken lagen van een coating worden aangebracht op: 1° aanhangwagens, gedefinieerd in categorie O1, O2, O3 en O4 in artikel 1, §1, 3°, van het koninklijk besluit van 15 maart 1968 2° metalen en kunststofoppervlakken, met inbegrip van oppervlakken van vliegtuigen, schepen, treinen enzovoort 3° textiel, stoffen, film en papieroppervlakken
59.5.2. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.5.2. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.6. | coating van wikkeldraad elke coatingactiviteit van metalen geleiders die worden gebruikt om spoelen voor transformatoren, motoren enzovoort mee te wikkelen
59.6. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.7. | coating van houten oppervlakken. Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.7. | 1° | | | met een jaarlijks oplosmiddelverbruik van 15 ton tot en met 25 ton | 2 | | | | B
59.7. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.8. | chemisch reinigen alle industriële of commerciële activiteiten waarbij VOS worden gebruikt in een installatie voor het schoonmaken van kleren, meubelstoffen en soortgelijke consumptiegoederen, met uitzondering van het handmatig verwijderen van vlekken in de textiel- en de kledingindustrie | | | | 3 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### ovam-vlarem-i-annex1-2015-05-31 p-75432141990adb134aaae29e (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
5.59.2.2, § 1 en § 3, van titel II van
het VLAREM vermelde stoffen
1° met een jaarlijks 2 B
oplosmiddelverbruik van 2 ton
tot en met 10 ton
2° met een jaarlijks 1 B
VLAREM I + bijlage(n)
Geconsolideerde versie van 31-05-2015 Pagina 191/199
oplosmiddelverbruik van meer
dan 10 ton
Rubriek 59.3. Overspuiten van voertuigen
Rubriek Omschrijving en Subrubrieken Klasse Bemer- Coördi- Audit jaar- Vlarebo
kingen nator verslag
59.3 Overspuiten van voertuigen 3 A
Alle industriële of commerciële
activiteiten en daarmee verband
houdende ontvettingsactiviteiten
waaronder:
1° het aanbrengen van een
coating op voertuigen, of een
```

### ovam-vlarem-i-annex1-2015-05-31 p-719f1f1c4562efe8314868bf (cited by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
deel daarvan, als onderdeel
van de reparatie, de
bescherming of de decoratie
van voertuigen buiten de
fabriek;
Opmerking: dergelijke
activiteiten, vallend onder de
toepassing van rubriek 15.5,
zijn niet ingedeeld in
onderhavige rubriek.
Onderhavig punt 1° is
opgeheven met ingang van 1
januari 2007.
2° het aanbrengen van de
oorspronkelijke coating op
voertuigen, of een deel
daarvan, met voor het
overspuiten gebruikelijke
coatings op een andere plaats
dan de oorspronkelijke
```

### ovam-vlarem-i-annex1-2015-05-31 p-e889dd21761d0dd311efb4e5 (context by lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-5e135bd3-7916-4d34-b943-f86b48c7016a)

```text
fabricagelijn
3° het aanbrengen van een
coating op aanhangwagens
(met inbegrip van opleggers),
gedefinieerd als categorie O in
```

### flemish-vlarem-ii-1995 p-b31c1f705e8d840ec5d0accc (cited by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
ART. 5.51.2.2. (vanaf 2006-08-01)
De gebruiker moet een bioveilig­heidsco­ördinator aanwijzen. De bioveiligheidsco­­­­­­­­­­­­­­­­­­­­­­­­­rdi­nator moet over de nodige bekwaamheden be­schikken om zijn taak uit te voeren en in het bijzon­der moet hij ervaring opgedaan hebben op het gebied van ingeperkt gebruik van GGO's en/of pathogene orga­nismen. De bioveilig­heidscoördinator moet over de nodige tijd en middelen beschikken om zijn taak uit te voeren.
De bioveiligheidscoördinator heeft de supervisie over de risico-evaluatie van het ingeperkt gebruik dat door de gebruikers uit­gevoerd wordt en hij coördineert de kennisgevingen of toelatingsaanvragen die in dit hoofd­stuk zijn omschreven.
Daarnaast heeft de bioveiligheidscoördinator nog als taak:
1° de opleiding te verzorgen van de personeelsleden die betrokken zijn bij het ingeperkt gebruik;
2° voor het afvalbeheer te zorgen;
3° erop toe te zien dat alle nodige maatregelen wor­den genomen als er zich een ongeval voordoet;
4° te waken over een kwaliteitsvolle registratie van de gegevens m.b.t. de gebruikte ggo's en of patho­genen;
5° toezicht te houden op de wijze van opslag van GGO's en/of pathogene organismen, het intern trans­port en de ontsmetting van de lokalen;
6° bedrijfsinspecties te organiseren en eraan deel te nemen;
7° te waken over het onderhoud en de controle van de apparatuur;
8° in het algemeen de bioveiligheid van de inrichting te verzekeren;
9° aan de gebruikers de nodige ondersteuning te bie­den;
10° supervisie te houden over het samenstellen van de
bioveiligheidsdossiers.
```

### flemish-vlarem-ii-1995 p-6b841231ef82b75dd3b26f5c (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
ART. 2.5.7.2. (vanaf 2007-03-16 tot 2026-12-10)
```

### flemish-vlarem-ii-1995 p-48dca84373f809b9a8933643 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
ART. 5.49.0.3. (vanaf )
Wasserij
Onverminderd de andere reglementaire voorschriften van toepassing op de wasserij, moet het aangewende wasprocédé een volledige ontsmetting van het linnen en van het wasgoed waarborgen.
```

### flemish-vlarem-ii-1995 p-df84cddf1c3fa24c484aeb57 (cited by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
ART. 5.51.1.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, bedoeld in rubriek 51 van de indelingslijst. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-1995 p-df2e975d65e2473406885f0c (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
ART. 5.51.2.1. (vanaf )
[De gebruiker neemt steeds alle passende maatregelen ter voorkoming van eventuele schadelijke gevolgen van het ingeperkt gebruik van GGO's en pathogene organismen voor de menselijke gezondheid en het leefmilieu. (verv. B.V.R. 6 februari 2004, art. 9, I: 1 april 2004) ]
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-432deb3289d9f7977a22b3e8 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
-« muziek » : alle vormen van muziekemissie, elektronisch versterkt en voortkomend uit blijvende of tijdelijke geluidsbronnen;
- « muziekactiviteit » : elke activiteit, al dan niet ingedeeld, waarbij muziek wordt geproduceerd;
- « bijzondere gelegenheid » : zoals kermis, carnaval, muziekfestival, fuif, schoolfeest, jaarfeest van een vereniging, huwelijksfeest, jubileumviering en andere bijzondere feesten en festiviteiten;
-"drempelwaarde": waarde van Lden of Lnight, en waar passend Lday en Levening, als bepaald door de Vlaamse Regering, bij overschrijding waarvan de bevoegde instanties beperkingsmaatregelen in overweging nemen of opleggen; de drempelwaarden kunnen verschillend zijn voor verschillende typen lawaai (lawaai door weg-, spoorweg- of luchtverkeer, industrielawaai enz.), verschillende omgevingen en verschillende gevoeligheden van bevolkingsgroepen voor lawaai; zij kunnen ook verschillend zijn voor bestaande en nieuwe situaties (bij verandering van de situatie wat de geluidsbron of het omgevingsgebruik betreft);
Voorwaarden voor laad- en losverrichtingen voor bepaalde inrichtingen, ingedeeld volgens rubriek 16.3.1 (afdeling 4.5.7)
1° laad- en losverrichtingen : de verrichtingen die bestaan uit het laden en lossen van goederen én het manoeuvreren van de vrachtwagen om de inrichtingen, vermeld in artikel 4.5.7.0.1, te bevoorraden;
2° het laden en lossen van goederen : het laden en lossen van goederen uit een geparkeerde vrachtwagen aan de bedrijfseigen laad- en losplaats, inclusief de handelingen die dit mogelijk moeten maken, zoals het openen en sluiten van deuren en poorten. Pauzes en andere onderbrekingen worden hierbij niet omvat;
3° manoeuvreren van de vrachtwagen : de bewegingen en manoeuvres van de vrachtwagen op het perceel of de percelen, gebruikt door de inrichting, met als doel de bedrijfseigen laad- en losplaats te bereiken om goederen te laden en te lossen of het terrein na het laden en lossen van goederen aan de laad- en losplaats te verlaten, inclusief het stilleggen en het opstarten van de motor en het stationair draaien van de motor in afwachting van de uitvoering van bewegingen en manoeuvres;
4° dagrand :
a) ochtenddagrand : de periode van 6 tot 7 uur;
b) avonddagrand : de periode van 19 tot 23 uur;
5° een inpandige laad- en losplaats : een laad- en losplaats in een afgesloten gebouw, waarbij de volledige vrachtwagen in dat gebouw geparkeerd wordt en waarbij goederen alleen geladen en gelost worden als de toegangspoorten van het gebouw gesloten zijn;
6° een overdekte laad- en losplaats : een laad- en losplaats met een overkapping die altijd minstens de volledige laadruimte van de vrachtwagen overdekt;
7° een laad- en losplaats in open lucht : een laad- en losplaats die geen overdekte of inpandige laad- en losplaats is;
8° laad- en losverrichtingen met geluidsarm materieel : de laad- en losverrichtingen waarbij materiaal gebruikt wordt overeenkomstig de criteria, vermeld in bijlage 4.5.7.4;
9° één belevering : de uitvoering van laad- en losverrichtingen waarbij één vrachtwagen de inrichting bevoorraadt met één lading van goederen;
10° de dichtstbijzijnde woningen : de woningen waar ter hoogte van de ramen het hoogste geluidsniveau wordt verwacht ten gevolge van de laad- en losverrichtingen;
DEFINITIES GENETISCH GEMODIFICEERDE EN/OF PATHOGENE ORGANISMEN
- "pathogeen micro-organisme of organisme": het geheel van menselijke, fytopathogene en zoöpathogene agentia van risiconiveau 2, 3 en 4, bedoeld in artikel 5.51.3.1, § 2, van dit besluit;
- "organismen die zich actief kunnen verspreiden": de eukaryoten die behoren tot de insecten, de ongewervelde dieren, de vissen, de vogels, de knaagdieren, de lagomorfen en de planten die kunnen bestuiven;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7b65af48da4eb66b8d6bf2f2 (cited by lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
- "ongeval": elk incident tijdens het ingeperkt gebruik waarbij onbedoeld een significante hoeveelheid pathogene en/ of genetisch gemodificeerde micro-organismen of organismen vrijkomt waardoor de menselijke gezondheid of het milieu onmiddellijk of op termijn in gevaar kan worden gebracht.
- "gebruiker" : elke natuurlijke of rechtspersoon die verantwoordelijk is voor het ingeperkte gebruik van GGO's of pathogene organismen;
- "genetisch gemodificeerd micro-organisme (GGM) of organisme (GGO)" : een micro-organisme of een organisme waarvan het genetische materiaal gewijzigd is op een wijze die van nature of door voortplanting of natuurlijke recombinatie niet mogelijk is. Volgens deze definitie vindt genetische modificatie plaats als een van de technieken, vermeld in bijlage 1.5.1.1. A, deel 1, wordt toegepast, met uitzondering van de technieken, opgesomd in bijlage 1.5.1.1. A, deel 2;
- "technisch deskundige" : de sectie Bioveiligheid en Biotechnologie van het Wetenschappelijk Instituut voor Volksgezondheid (SBB), vermeld in artikel 4 van het samenwerkingsakkoord van 25 april 1997 tussen de Federale Staat en de Gewesten betreffende de administratieve en wetenschappelijke coördinatie inzake bioveiligheid, die conform artikel 12, § 2, van het voormelde samenwerkingsakkoord, op basis van een bevoegdheidsdelegatie de evaluatie van de bioveiligheid uitvoert;
- "bevoegde instantie" : de afdeling milieu, bevoegd voor de omgevingsvergunning.
DEFINITIES GEVAARLIJKE PRODUCTEN EN BRANDBARE VLOEISTOFFEN (Hoofdstukken 4.1., 5.17. en 6.5. en afdelingen 5.6.2 en 5.6.3)
- ALGEMENE DEFINITIES
1° brandbare vloeistoffen : de vloeistoffen die op basis van de etikettering niet gekenmerkt zijn door een gevarenpictogram volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C, of de vloeibare brandstoffen die op basis van de etikettering niet gekenmerkt zijn door gevarenpictogram GHS02 volgens de CLP-verordening met een vlampunt hoger dan 60 ° C tot maximaal 250 ° C;
2° CLP-verordening : verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006;
3° gevaarlijke gassen : de samengeperste, vloeibaar gemaakte, in oplossing gehouden of sterk gekoelde vloeibare gassen volgens de CLP-verordening;
4° gevaarlijke producten : de stoffen en mengsels, vermeld in artikel 3 van de CLP-verordening;
5° gevarencategorie : een onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse op basis van de criteria volgens de CLP-verordening;
6° gevarenklasse : de aard van het fysische, gezondheids- of milieugevaar, volgens de CLP-verordening;
7° gevarenpictogram : de grafische voorstelling die bestaat uit een symbool en andere grafische elementen, zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het gevaar in kwestie te verstrekken, volgens de CLP-verordening;
8° opslagplaats : de ruimten of plaatsen in gebouwen, ondergronds of in de openlucht, waarin de gevaarlijke producten of de brandbare vloeistoffen, vermeld in dit besluit, in vaste houders, in verplaatsbare recipiënten of onverpakt zijn opgeslagen in een hoeveelheid die het dagverbruik per 24 uur overschrijdt. Daarbij wordt verstaan onder :
a) vaste houders : de houders die worden gevuld of bijgevuld op de plaats van gebruik;
b) verplaatsbare recipiënten : de houders die worden gevuld of bijgevuld op een andere plaats dan de plaats van gebruik;
De volgende ruimten of plaatsen worden niet beschouwd als opslagplaats als vermeld in punt 8° :
a) transportvoertuigen;
b) fabricagetoestellen waarin de producten een bewerking moeten ondergaan, en de pompen en buffervaten, gekoppeld aan de productie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ee0fe76b5c0553a5cfea86c9 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf)

```text
c) winkelruimten, voor het publiek toegankelijk, voor de verkoop van gevaarlijke producten in verpakkingen met een inhoudsvermogen van maximaal 30 l of 30 kg, met uitzondering van producten, gekenmerkt door gevarenpictogram GHS01;
d) geïntegreerde brandstoftanks bij vast opgestelde motoren, zoals bij aggregaten, pompen, noodgeneratoren en dergelijke, met een maximale waterinhoud van 2000 l;
e) de vaste houders (onder andere bladdertanks) voor de opslag van blus- of schuimmiddelen, aangesloten op een blus- of sprinklerinstallatie;
Gevaarlijke gassen
- "open opslagplaats": een opslagplaats in open lucht of in een ruimte die maximum voor drie vierde van de omtrek van de opslagplaats gesloten is;
- "gesloten opslagplaats": een opslagplaats in een gesloten lokaal of in een ruimte die voor meer dan drie vierde van de omtrek van de opslagplaats gesloten is;
- "opslagcapaciteit": het totaal waterinhoudsvermogen van de recipiënten, zowel de volle als de ledige, die maximaal opgeslagen worden zoals opgegeven in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of in de melding;
- "stockeringszone": in de inrichting voorziene zone voor het stockeren van verplaatsbare recipiënten;
- "veiligheidsscherm (opslag van gassen in verplaatsbare recipiënten)": scherm dat tot doel heeft de opslagplaats voor een brand van buitenaf te beschermen; het gaat ofwel om een tussenmuur ofwel om één of meerdere muren van de opslagplaats of de stockeringszone.
- "inhoudsvermogen van de houders": hun waterinhoudsvermogen;
- "veiligheidsscherm (opslag van gassen in vaste houders)":
a) voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen van meer dan 3000 l: wand of muur ofwel van metselwerk met een dikte van tenminste 18 cm, ofwel van beton met een dikte van tenminste 10 cm, ofwel van enig ander materiaal met een dikte die een equivalente vuurweerstandscoëfficient heeft; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden;
b) Voor opslagplaatsen met een gezamenlijk waterinhoudsvermogen tot en met 3000 l: dicht en onbrandbaar scherm; dit scherm heeft een hoogte van minimaal 2 m en moet de maximale hoogte van de gashouder met minimaal 0,5 m overschrijden. “;
- “lpg-reservoir”: vaste houder voor de opslag van onder druk vloeibaar gemaakte petroleumgassen, zijnde gassen of mengsels van gassen die rechtstreeks kunnen gevormd worden uit de raffinage van ruwe olie.
Gevaarlijke vloeistoffen en vaste stoffen en brandbare vloeistoffen
- "vlampunt": temperatuur, bepaald volgens de voorschriften van de normen NBN T 52-900, NBN t 52-110 en NBN T 52.075;
- "niet-brandbare materialen": een materiaal wordt niet-brandbaar genoemd (NBN S21-201) wanneer het geen enkel uitwendig verschijnsel van merkbare warmte-ontwikkeling vertoont tijdens een genormaliseerde proef waarbij het aan een voorgeschreven verhitting blootgesteld wordt;
- "vloeistofdicht/ondoordringbaar": met een zodanig kleine doorlatendheid ten opzichte van de te weerhouden producten dat verontreiniging van bodem, grond- en oppervlaktewater uitgesloten is;
- "inkuiping": een kuipvormige uitgevoerde vloeistofdichte constructie uit niet-brandbare materialen, die in staat is om de lekvloeistof te weerhouden; onder deze definitie valt tevens de "opvanglade" bedoeld in het besluit van de Vlaamse regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones;
- "groeve": een ondergrondse constructie in metselwerk of beton die geen deel uitmaakt van een gebouw en die begrensd is door een vloer, wanden en eventueel een dakplaat, waarin houders zijn geplaatst en die in staat is om de lekvloeistof te weerhouden, derwijze opgevat dat:
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c1dd714caafd0ba0040a022b (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
46. | 1° | a) | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
46. | 1° | b) | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
46. | 2° | a) | | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | O
46. | 2° | b) | | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | O
46. | 3° | a) | | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | O
46. | 3° | b) | | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | O
47. | ...
47. | ...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
48.1.1. | 1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
48.1.1. | 1° | a) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | 2 | | | | A
48.1.1. | 1° | b) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | 1 | | A | M2 | A
48.1.1. | 2° | overige opslagplaatsen voor IMDG-goederen | | | | | | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | | | | | | | 3
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26 p-8f5924e363a60debd39f7491 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

```text
46. | Wasserijen Met een geïnstalleerde totale drijfkracht van:
46. | 1° | a) | | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | 3
46. | 1° | b) | | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
46. | 2° | a) | | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 2 | | | | O
46. | 2° | b) | | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | O
46. | 3° | a) | | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | 1 | | B | M2 | O
46. | 3° | b) | | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 1 | | B | M2 | O
47. | ...
47. | ...
48. | Zeehavengebieden en havens
48.1. | Doorvoeropslagplaatsen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. | IMDG (International Maritime Dangerous Goods Code)-goederen
48.1.1. | 1° | opslagplaatsen voor IMDG-goederen, waarbij gevaarlijke producten:
48.1.1. | 1° | a) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | 2 | | | | A
48.1.1. | 1° | b) | | | | in hoeveelheden gelijk aan of groter dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | 1 | | A | M2 | A
48.1.1. | 2° | overige opslagplaatsen voor IMDG-goederen | | | | | | 2 | | | | A
48.1.2. | opslagplaatsen voor andere goederen dan IMDG-goederen | | | | | | | 3
48.2. | ...
48.3. | ...
49. | Verzorgingsinstellingen
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26 p-cabd4d34e4f6447b9aacce00 (cited by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26 p-2401220003f4a1da2fe91e35 (context by lk-d6490f0a-b94a-4793-a849-f163d1e83caf, lk-033af11d-8303-4b6c-994d-0fa73cc8b823)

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
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2°
```

### flemish-vlarem-ii-1995 p-ad30a20f6025448d136739c9 (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
§ 3. De omzettingsgraad houdt rekening met het effect van eventuele nageschakelde technieken om de SO2-emissies te beperken.
```

### flemish-vlarem-ii-1995 p-8baa740c3c3505d5fe1cc54b (cited by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
ART. 5.7.3.3. (vanaf 2009-09-07)
Om een abnormale toename van de emissies van zwaveldioxide zo snel mogelijk vast te stellen, wordt een continue monitoring van geschikte procesparameters uitgevoerd op initiatief en kosten van de exploitant. De gegevens worden voor minstens drie jaar bijgehouden en ter beschikking gehouden van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-18d02a4e9fe22d487735f4f0 (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
ART. 5.19.2.2.2. (vanaf 2009-09-07)
```

### flemish-vlarem-ii-1995 p-6c350a43fa02988eb67a60c7 (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
ART. 5.7.3.1. (vanaf 2009-09-07)
```

### flemish-vlarem-ii-1995 p-a139f31467f71f14fda83059 (cited by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
§ 1. De bepalingen van deze afdeling zijn van toepas­sing op de in ru­briek 7 van de inde­lingslijst bedoelde inrichtingen voor de produktie van zwavel­dioxyde, zwavel­trioxyde, zwavel­zuur of oleum.
```

### flemish-vlarem-ii-1995 p-cf033635967c00564125098f (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
§ 2. Voor de toepassing van deze bepalingen wordt "omzettings­graad van SO2 naar SO3" gedefinieerd als volgt:
omzettingsgraad = | SO2 in - SO2 uit | x 100 (%)
SO2 in
In deze formule zijn SO2in en SO2uit de SO2-vrachten in respectievelijk de gasstroom voor conversie en na conversie.
```

### flemish-vlarem-ii-1995 p-74a5f7c63978ac49c1dd2210 (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
§ 2. Deze voorzieningen en hun toegangswegen zijn steeds gemakkelijk en veilig toegankelijk en maken het mogelijk de metingen en monsternames op veilige wijze te verrichten.
```

### flemish-vlarem-ii-1995 p-6ed2c2c1a5ff86665f3982d6 (cited by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
ART. 4.1.4.2. (vanaf 2017-02-23)
De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
```

### flemish-vlarem-ii-1995 p-2f725a91dfe35a4f57c26d2e (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
ART. 4.1.5.2. (vanaf 2017-02-23)
Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherming op het werk. Bij ontstentenis van deze beide organen worden de documenten en gegevens ter beschikking gesteld van de syndicale delegatie van de onderneming.
```

### flemish-vlarem-ii-1995 p-9e36bb5ba682e445a3b4b41e (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.8.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-dd581538131ff379102787c8 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden.
```

### flemish-vlarem-ii-1995 p-481470b23c2c3003af4328e0 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-8338d6c5bf7e885f921630eb (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.7.10.1.
5.7.10.1. (03/11/2026 - ...)
Afdeling 5.7.11. ...
5.7.11.1.
5.7.11.1. (04/10/2014 - 11/12/2026)
Afdeling 5.7.12. Productie van caprolactam
5.7.12.1.
5.7.12.1. (... - ...)
Afdeling 5.7.13. Productie van polyacrylonitril-kunststoffen
5.7.13.1.
5.7.13.1. (04/10/2014 - ...)
Afdeling 5.7.14. Productie en verwerking van viskose
5.7.14.1.
5.7.14.1. (04/10/2014 - 11/12/2026)
[Afdeling 5.7.15. Productie van email]
5.7.15.1.
5.7.15.1. (... - ...)
5.7.15.2.
5.7.15.2. (23/02/2017 - ...)
[Afdeling 5.7.16. Batchprocessen in de fijnchemie en de farmacie]
```

### flemish-vlarem-ii-1995 p-6a66051fed10cef1619dca2e (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.7.16.1.
5.7.16.1. (... - ...)
[Afdeling 5.7.17. Productie van soda (ing. BVR 16 mei 2014, art. 174, I: 4 oktober 2014)]
5.7.17.1.
5.7.17.1. (03/11/2026 - ...)
5.7.17.2.
5.7.17.2. (04/10/2014 - ...)
HOOFDSTUK 5.8. DIAMANTBEWERKING
5.8.0.1.
5.8.0.1. (04/10/2014 - ...)
HOOFDSTUK 5.9. DIEREN
Afdeling 5.9.1. Toepassingsgebied
5.9.1.1.
5.9.1.1. (26/11/2022 - ...)
5.9.1.2.
5.9.1.2. (01/03/2009 - ...)
Afdeling 5.9.2. [Bijkomende voorwaarden voor de beperking van ammoniakemissie (verv. BVR 18 maart 2016, art. 53, I: 5 september 2016)]
Stallen
5.9.2.1.
5.9.2.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-f6bdfd88eced5cdfa1908858 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
Bijkomende [constructie- en gebruiksvoorwaarden (verv. BVR 7 juni 2013, art. 133, I: 20 september 2013)] voor stallen met betrekking tot de beperking van ammoniakemissie
5.9.2.1bis.
5.9.2.1bis. (16/10/2023 - ...)
Opslagplaatsen voor vaste dierlijke mest buiten de stal
5.9.2.2.
5.9.2.2. (01/10/2019 - ...)
Opslagplaatsen voor mengmest
5.9.2.3.
5.9.2.3. (... - ...)
5.9.2.3. (23/02/2017 - ...)
[Plaatsen voorzien voor mestbewerkings of mestverwerkingsinstallaties]
5.9.2.4.
5.9.2.4. (... - ...)
Afdeling 5.9.3. Algemene voorwaarden met betrekking tot de ligging van stallen
5.9.3.1.
5.9.3.1. (01/03/2009 - ...)
Afdeling 5.9.4. Bijkomende voorwaarden met betrekking tot de ligging van varkensstallen
Waarderingspunten
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.4.2.
5.9.4.2. (... - ...)
Verbods- en afstandsregels
5.9.4.3.
5.9.4.3. (05/03/2010 - ...)
5.9.4.4.
5.9.4.4. (05/03/2010 - ...)
5.9.4.5.
5.9.4.5. (01/03/2009 - ...)
5.9.4.6.
5.9.4.6. (05/03/2010 - ...)
Afdeling 5.9.5. Bijkomende voorwaarden met betrekking tot de ligging van pluimveestallen
Waarderingspunten
5.9.5.1.
5.9.5.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.5.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-782ce479f1ad7ea19f0ab8f4 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
5.9.5.2. (01/10/2019 - ...)
Verbods- en afstandsregels
5.9.5.3.
5.9.5.3. (16/10/2023 - ...)
Afdeling 5.9.6. Bijkomende voorwaarden met betrekking tot de ligging van stallen, andere dan varkens- en pluimveestallen
5.9.6.1.
5.9.6.1. (01/10/2019 - ...)
Afdeling 5.9.7. Voorwaarden met betrekking tot controle-inrichtingen
5.9.7.1.
5.9.7.1. (06/10/2024 - ...)
Afdeling 5.9.8. Voorwaarden met betrekking tot de beperking van de milieuhinder
Voorkoming van geurhinder bij verluchting van stallen
5.9.8.1.
5.9.8.1. (... - ...)
Voorkoming van stofhinder afkomstig van droogvoeder
5.9.8.2.
5.9.8.2. (... - ...)
Dierlijke mest
5.9.8.3.
5.9.8.3. (01/03/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e7fb8ed43c6d5f0885c7a6f8 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
Algemene milieuhygiënische maatregelen
5.9.8.4.
5.9.8.4. (01/10/2019 - ...)
Afvalwaters
5.9.8.5.
5.9.8.5. (23/02/2017 - ...)
Afdeling 5.9.9. Voorwaarden met betrekking tot het toezicht
5.9.9.1.
5.9.9.1. (... - ...)
5.9.9.2.
5.9.9.2. (04/10/2014 - ...)
5.9.9.3.
5.9.9.3. (... - ...)
5.9.9.4.
5.9.9.4. (20/09/2013 - ...)
Afdeling 5.9.10. Voorwaarden met betrekking tot bestaande stallen en mestopslagplaatsen
5.9.10.1.
5.9.10.1. (23/02/2017 - ...)
[Afdeling 5.9.11. Bijkomende voorwaarden met betrekking tot mestbewerking en/of mestverwerking bij stallen (ing. B.V.R. 19 september 2003, art. 19)]
5.9.11.1.
```

### flemish-vlarem-ii-1995 p-0d99a9b0ea761f5340d79af9 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.4.5. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-efd846f913183ea82fadf814 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
2° | anorganisch-chemische producten, zoals:
| a) | van gassen, zoals ammoniak, chloor of chloorwaterstof, fluor of fluorwaterstof, kooloxiden, zwavelverbindingen, stikstofoxiden, waterstof, zwaveldioxide, carbonylchloride | 1 | G,M,X | A | M1 | B,S
| b) | van zuren, zoals chroomzuur, fluorwaterstofzuur, fosforzuur, salpeterzuur, zoutzuur, zwavelzuur, oleum, zwaveligzuur | 1 | G,M,X | A | M1 | B,S
| c) | van basen, zoals ammoniumhydroxide, kaliumhydroxide, natriumhydroxide | 1 | G,M,X | A | M1 | B,S
| d) | van zouten, zoals ammoniumchloride, kaliumchloraat, kaliumcarbonaat, natriumcarbonaat, perboraat, zilvernitraat | 1 | G,M,X | A | M1 | B,S
| e) | van niet-metalen, metaaloxiden of andere anorganische verbindingen, zoals calciumcarbide, silicium, siliciumcarbide, titaandioxide | 1 | G,M,X | A | M1 | B,S
3° | fosfaat-, stikstof- of kaliumhoudende meststoffen (enkelvoudige of samengestelde meststoffen) | 1 | G,M,X | A | M1 | B,S
4° | farmaceutische producten met inbegrip van tussenproducten | 1 | G,M,X | A | M1 | B,S
5° | explosieven | 1 | G,M,X | A | M1 | B,S
7.12. | [...]
7.13. | de productie van:
1° | salpeterzuur, adipinezuur, glyoxal of glyoxylzuur | 1 | Yk,Yd | A | M1 | B
2° | ammoniak, natriumcarbonaat of natriumbicarbonaat | 1 | Yk | A | M1 | B
3° | organische bulkchemicaliën door kraken, reforming, gedeeltelijke of volledige oxidatieve of vergelijkbare processen, met een productiecapaciteit van meer dan 100 ton per dag | 1 | Yk | A | M1 | B
4° | waterstof en synthesegas met een productiecapaciteit van meer dan 5 ton per dag | 1 | Yk | A | M1 | B
7.14. | De productie van roet, waarbij organische stoffen, zoals olie, teer en kraak- en destillatieresiduen worden verkoold, met een productiecapaciteit van meer dan 50 ton per dag | 1 | Yk | A | M1 | B
Art. Rubriek 8 tot 9.9. (vanaf 2026-11-03)
8. | Diamant (bewerking van) Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0d454e3acd2dd706f556b876 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | N
9. | Dieren Opmerking: graasweiden die gebruikt worden om de dieren te laten grazen, maken geen onderdeel uit van de inrichting.
9.1. | Dieren in een publiek toegankelijke inrichting
1. dierentuin | 1 | | B | M2
2. kinderboerderij en dieren gehouden op een openbaar domein (conform bijlage 1 en 2 bij het besluit van de Vlaamse Regering betreffende de erkenning van dierentuinen) | 2
3. opvangcentrum voor vogels en wilde dieren | 2
4. dierenasiel | 2
9.2 | Inrichtingen waarin amfibieën, reptielen of ongewervelden (insecten, spinachtigen en duizendpootachtigen) andere dan ingedeeld in rubriek 9.1 gefokt of gehouden worden
1° Inrichtingen waarin amfibieën, reptielen of ongewervelden (insecten, spinachtigen en duizendpootachtigen) gefokt of gehouden worden die door hun agressiviteit, giftigheid, invasief karakter (conform de `Unielijst' zoals opgenomen in de EU-verordening 1143/2014 van 22 oktober 2014 betreffende de preventie en beheersing van de introductie en verspreiding van invasieve uitheemse soorten) of die door hun gedrag een gevaar inhouden, zoals schorpioenen, zwarte weduwe, enz. vanaf 1 volwassen dier. | 2
2° inrichtingen waarin volwassen amfibieën of reptielen andere dan ingedeeld in rubriek 9.2.1. gefokt of gehouden worden
| a) tot en met 30 dieren, uitgezonderd schildpadden | 3
| b) meer dan 30 dieren | 2
9.3. | Gevogelte
1. | Inrichtingen waarin pluimvee gefokt of gehouden wordt (met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | in een ander gebied dan het gebied, vermeld in b) of c):
1° | met plaatsen voor 50 tot en met 20.000 kippen, stuks pluimvee of gevogelte ouder dan 1 week | 2 | | N
2° | met plaatsen voor meer dan 20.000 kippen, stuks pluimvee of gevogelte ouder dan 1 week | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | met plaatsen voor 500 tot en met 20.000 kippen, stuks pluimvee of gevogelte ouder dan 1 week | 2 | | N
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-26df22d3015c712d624ae196 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
2° | met plaatsen voor meer dan 20.000 kippen, stuks pluimvee of gevogelte ouder dan 1 week | 1 | | N
c) | in een agrarisch gebied:
1° | met plaatsen voor 1000 tot en met 20.000 kippen, stuks pluimvee of gevogelte ouder dan 1 week | 2 | | N
2° | met plaatsen voor meer dan 20.000 kippen, stuks pluimvee of gevogelte ouder dan 1 week | 1 | | N
d) | intensieve pluimveehouderij met meer dan 40.000 plaatsen voor pluimvee (Er kan overlapping zijn met een andere deelrubriek van rubriek 9.3.1) | 1 | X
2. | struisvogels, emoes en nandoes inrichtingen waarin struisvogels of emoes en dergelijke worden gefokt of gehouden met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | in een ander gebied dan het gebied, vermeld in b) en c):
1° | 5 tot en met 500 dieren ouder dan 3 weken | 2 | | N
2° | meer dan 500 dieren ouder dan 3 weken | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | 10 dieren tot en met 500 dieren ouder dan 3 weken | 2 | | N
2° | meer dan 500 dieren ouder dan 3 weken | 1 | | N
c) | in een agrarisch gebied:
1° | 20 dieren tot en met 500 dieren ouder dan 3 weken | 2 | | N
2° | meer dan 500 dieren ouder dan 3 weken | 1 | | N
3.Inrichtingen waarin roofvogels als vermeld op onderstaande lijst*, en andere dan ingedeeld in rubriek 9.1 gefokt of gehouden worden: - Orde Falconiformes Familie Falconidae (valken en caracaras) - Orde Accipitriformes Familie Sagittariidae (secretarisvogel) Familie Pandionidae (visarend) Familie Accipitridae (haviken, sperwers en arenden) - Orde Cathartiformes Familie Cathartidae (gieren van de Nieuwe Wereld) - Orde Strigiformes Familie Tytonidae (kerkuilen) Familie Strigidae (uilen)
| 1. met plaatsen vanaf 3 tot en met 10 roofvogels ouder dan 10 weken | 3
| 2. met plaatsen voor meer dan 10 roofvogels ouder dan 10 weken | 2
4. Inrichtingen waarin papegaaiachtigen als vermeld op onderstaande lijst*, en andere dan ingedeeld in rubriek 9.1 gefokt of gehouden worden: - Familie Psittacidae (Echte papegaaien) Genus Alipiopsitta Genus Amazona Genus Anodorhynchus Genus Ara Genus Diopsittaca Genus Eclectus Genus Orthopsittaca Genus Primolius Genus Psittacus - Familie Cacatuidae (Kaketoe's) Genus Cacatua Genus Callocephalon Genus Calyptorhynchus Genus Eolophus Genus Lophochroa Genus Probosciger Genus Zanda - Familie Strigopidae (Nieuw-Zeelandse papegaaien) Genus Nestor
| 1. met plaatsen vanaf 20 tot en met 50 papegaaiachtigen ouder dan 10 weken | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-88669e4c6c96039907cee8b6 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
26.3. | inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
26.3. | 1° | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 3 | | | | A
26.3. | 1° | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 3 | | | | A
26.3. | 2° | a) | | | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 2 | | | | B
26.3. | 2° | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 2 | | | | B
26.3. | 3° | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | 1 | M | A | M2 | B
26.3. | 3° | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | 1 | M | A | M2 | B
27. | Lucifers, toortsen en analoge producten
27.1. | inrichtingen voor het vervaardigen van lucifers, toortsen en analoge producten | | | | | | | | | 2 | T | B | | O
27.2. | opslagplaatsen voor lucifers, toortsen en analoge producten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, vanaf 1 ton | | | | | | | | | 2
28. | Mest of meststoffen
28.1. | kunstmest
28.1. | a) | productie van fosfaatmeststoffen, superfosfaten, fosforzuren en technische fosfaten met een geïnstalleerde totale drijfkracht van:
28.1. | a) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | a) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | b) | productie van stikstofmeststoffen met een geïnstalleerde totale drijfkracht van:
28.1. | b) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | b) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | c) | productie van samengestelde meststoffen met een geïnstalleerde totale drijfkracht van:
28.1. | c) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-b963a884e940e8a68df37c88 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
28.1. | c) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | d) | productie, verbonden aan of verwant met de productie, vermeld in subrubriek a), b) of c), die wegens haar speciale of afwijkende karakter er niet mee gelijkgesteld kan worden, met een geïnstalleerde totale drijfkracht van:
28.1. | d) | 1° | | | 5 kW tot en met 200 kW | | | | | 2 | | | | A
28.1. | d) | 2° | | | meer dan 200 kW | | | | | 1 | M | A | M2 | B
28.1. | e) | inrichtingen voor het behandelen en verpakken van kunstmest met een geïnstalleerde drijfkracht van meer dan 5 kW | | | | | | | | 2
28.1. | f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
28.1. | f) | 1° | | | meer dan 20 ton tot en met 100 ton | | | | | 3
28.1. | f) | 2° | | | meer dan 100 ton | | | | | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
28.2. | a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
28.2. | a) | 1° | | | van 2 m3 tot en met 10 m3 | | | | | 3
28.2. | a) | 2° | | | van meer dan 10 m3 tot en met 100 m3 | | | | | 2 | T | N
28.2. | a) | 3° | | | van meer dan 100 m3 tot en met 500 m3 | | | | | 2 | | N
28.2. | | 4° | | | van meer dan 500 m3 | | | | | 1 | | N
28.2. | b) | in een woongebied met een landelijk karakter:
28.2. | b) | 1° | | | van 5 m3 tot en met 100 m3 | | | | | 3
28.2. | b) | 2° | | | van meer dan 100 m3 tot en met 1000 m3 | | | | | 2 | T | N
28.2. | b) | 3° | | | van meer dan 1000 m3 | | | | | 1 | | N
28.2. | c) | in een agrarisch gebied:
28.2. | c) | 1° | | | van 10 m3 tot en met 5000 m3 | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 p-e124f6fbafc4cc1bfc6c1c48 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
28.2. | c) | 2° | | | van meer dan 5000 m3 | | | | | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
28.3. | a) | 2 ton tot en met 1000 ton mest | | | | | | | | 2
28.3. | b) | 1000 ton tot en met 25.000 ton mest | | | | | | | | 1 | | | | B
28.3. | c) | meer dan 25.000 ton mest | | | | | | | | 1 | | B | M2 | B
28.4 | Opslagplaats van andere meststoffen
28.4 | a) | in een gebied ander dan vermeld in b) en c):
28.4 | | 1° van 2 m3 tot en met 10 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 10 m3 tot en met 100 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 100 m3 | | | | | | | | 1 | | N
28.4 | b) | In een woongebied met een landelijk karakter
28.4 | | 1° van 5 m3 tot en met 100 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 100 m3 tot en met 1.000 m3 | | | | | | | | 2 | T | N
28.4 | | 3° van meer dan 1.000 m3 | | | | | | | | 1 | | N
28.4 | c) | In een agrarisch gebied of een industriegebied
28.4 | | 1° van 10 m3 tot en met 5.000 m3 | | | | | | | | 3
28.4 | | 2° van meer dan 5.000 m3 | | | | | | | | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | | | | | | | | | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
```

### flemish-vlarem-ii-1995 p-f0205d4e3a8188f227d0ee04 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
Voor nieuwe systemen, die niet in deze tabel voor­ko­men, kan de aanvra­ger, steunend op een gelijk­waar­dige benadering als deze van voormelde tabel, een gemoti­veerd voorstel doen van bepa­ling van het aan­tal pun­ten. Dit voorstel kan gevoegd worden, hetzij bij het dossier voor een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, hetzij bij een afwij­kingsaan­vraag op bepalin­gen van dit reglement.
```

### flemish-vlarem-ii-1995 p-177ef3b38459a606f3451472 (cited by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.10.1. (vanaf 2017-02-23)
Onverminderd de in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde voorwaarden dienen de bestaande stallen en mestopslagplaatsen binnen een termijn van 1 jaar vanaf de datum van inwerkingtreding van dit besluit te voldoen aan de voorwaarden bepaald in artikel 5.9.2.1., § 3, 5.9.2.2. § 1, 2 en 4 en 5.9.2.3., § 1 en in de afdelingen 5.9.7. tot en met 5.9.9. van dit besluit.
```

### flemish-vlarem-ii-1995 p-d9bd884cb76ac9a5eb268ef8 (context by lk-dd581538-131f-4379-b027-87c8b8d51c1b)

```text
ART. 5.9.12.2. (vanaf 2017-02-23)
De inrichting is voorzien van een omheining die de dieren belet te ontsnappen. Aan de zijkanten die uitgeven op andermans woning en op de openbare weg, moet die omheining uit ondoorzichtige elementen met een minimale hoogte van twee meter bestaan. Er moet in een afsluitpoort voorzien worden zodat onbevoegden geen toegang hebben.
De hokken moeten een afdoende geluidsisolatie hebben en rond de hokken en de speelweiden moet er een beplanting worden aangebracht zodat de dieren niet gestoord worden door de omgeving.
Het is verboden inrichtingen waarin meer dan tien honden worden gehouden te exploiteren die geheel gelegen zijn in een woongebied, ander dan een woongebied met een landelijk karakter, of in een woonuitbreidingsgebied.
Alle rustverstorende activiteiten zijn verboden tussen 22 en 7 uur.
De honden worden tussen 22 en 7 uur binnengehouden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
Kadavers van honden moeten door een destructiebedrijf verwijderd worden. In afwachting van ophaling worden ze in een gesloten recipiënt bewaard.
```

### flemish-vlarem-ii-1995 p-e97fbcab68be4500a9040df6 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART 5.65.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 65 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-27ddae99831f2ceaf0d166c7 (cited by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
ART. 6.2.2.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9fa488ce669974468b0ae124 (context by lk-7b940a3b-d70e-4225-92d9-29eb66c0892e)

```text
§1. De lozing van huishoudelijk afvalwater in de gewone oppervlaktewateren of in een kunstmatige afvoerweg voor hemelwater is verboden wanneer de openbare weg van openbare riolering is voorzien met uitzondering van lozingen gelegen in het individueel te optimaliseren buitengebied. Voor woningen gelegen in het centrale gebied, collectief geoptimaliseerd buitengebied of collectief te optimaliseren buitengebied kan hiervan worden afgeweken als de afstand tussen de woongelegenheid of het lozingspunt en de openbare riolering meer dan 250 meter bedraagt, of als de aansluiting moet uitgevoerd worden via een of meerdere percelen van derden. Bij afwijking worden de lozingsvoorwaarden voor lozingen in het individueel te optimaliseren buitengebied, vermeld in subafdeling 6.2.2.4, nageleefd.
```

