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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 3e1cdcc14b2ea566a6dc81f6a6a054b3481ae2dd"
 }
]
```

## lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d

- inputSha256: `aeb1c93611b20154e28ab5e88d15f4833151d817dee54a2928613b0581b61646`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (cited), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (context), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (cited), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (cited), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-integral-water-policy-decree-2018-codified/p-3b84570554dbd2835884b4b0 (context), flemish-integral-water-policy-decree-2018-codified/p-638b4e6340bf9254e701d353 (cited), flemish-integral-water-policy-decree-2018-codified/p-e00d013f49a9c02a4fff279b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","kind":"obligation","title":"Dewatering cascade for building-site dewatering (VLAREM II art. 5.53.6.1.3 §§ 1, 4 and 5, version from 8 April 2025, subrubric 53.2): the operator applies a cascade in order of priority (1 limit the pumped volume or return it to the ground, 2 useful use, 3 discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, 4 discharge into the public sewer); water not returned to the ground or used goes to surface water or a rainwater drain unless these cannot be reached with best available techniques; the public sewer is allowed only if no other way is possible with best available techniques, not where a rainwater drain or surface water can be reached via public land with a pipe of at most 200 m from the pump (unless the permit says otherwise), above 10 m³ an hour only into a sewer connected to a sewage treatment plant with the plant operator's express consent, and the discharge must not cause flooding for third parties","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fb9904cf6cac8210dfd71c00","versionStart":"2025-04-08","quote":"Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d44f5903010f804aab1e814","versionStart":"2025-04-08","quote":"Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fafaac3c3276ca2d8722b8b","versionStart":"2025-04-08","quote":"De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en"},{"id":"e16","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3"},{"id":"e17","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2"},{"id":"e18","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2"},{"id":"e19","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1"},{"id":"e20","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e21","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en"},{"id":"e23","sourceId":"flemish-integral-water-policy-decree-2018-codified","passageId":"p-638b4e6340bf9254e701d353","versionStart":"2023-01-23","quote":"Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem."}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or for laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification.","evidenceIds":["e1","e13"]},"action":{"text":"Applies the dewatering cascade in order of priority and discharges dewatering water that is not returned to the ground or usefully used into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, using the public sewer only as the last step under the conditions of § 5.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Step 1 is limiting the net pumped volume as far as possible or returning it to the ground, using best available techniques.","evidenceIds":["e3","e7"]},{"text":"Discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer applies to water not returned to the ground or usefully used, unless these cannot be reached with best available techniques.","evidenceIds":["e5","e8"]},{"text":"Discharge into the public sewer is allowed only if, with best available techniques, there is no other way to dispose of the water.","evidenceIds":["e6","e9"]},{"text":"Subrubric 53.2 classes (net pumped volume per classified installation or activity): up to 30,000 m³ class 3; more than 30,000 m³ up to 180,000 m³ class 3 if the lowering stays within 4 m below ground level and at most 1,000 m³ a day is pumped, class 2 above 1,000 m³ a day or where the lowering exceeds 4 m for at least part of the dewatering; more than 180,000 m³ class 1.","evidenceIds":["e13","e14","e15","e22","e16","e17","e18","e19"]},{"text":"Context from the integral water policy decree (art. 2.6.2.1 § 1): the Vennootschap concludes a sanitation contract that covers waste water from a bronbemaling for which its written permission was obtained under VLAREM II art. 5.53.6.1.1 § 2; the permission precedes the contract and is not the contract itself.","evidenceIds":["e23"]}],"exceptions":[{"text":"Unless the environmental permit says otherwise, dewatering water may not go into the public sewer where an artificial rainwater drain or surface water can be reached via public land with a pipe of at most 200 m from the dewatering pump.","evidenceIds":["e10"]},{"text":"Rubric 53 does not classify, outside protection zone type III, a dewatering technically necessary for works or utilities pumping less than 1,000 m³ a day and less than 10,000 m³ a year with a lowering of at most four metres for at most fourteen days after start-up; this subsection then does not apply through subrubric 53.2.","evidenceIds":["e20","e21"]}],"quantities":[{"text":"Public sewer: at most a 200 m pipe via public land to a rainwater drain or surface water excludes the sewer (unless the permit says otherwise).","evidenceIds":["e10"]},{"text":"More than 10 m³ an hour into the public sewer only where it is connected to a sewage treatment plant and with the plant operator's express consent.","evidenceIds":["e11"]},{"text":"No flooding for third parties from the discharge.","evidenceIds":["e12"]}],"limitations":["P1-079 phase 2 follow-up (9 December 2026), not an assigned passage: art. 6.2.2.1.2 § 5 (lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac) makes the discharge of dewatering water depend on this cascade. Passages p-284b0a5087c1acc8ee9a0d63 (art. 5.53.6.1.1), p-2cafc00278df0126aa3c5101, p-fb9904cf6cac8210dfd71c00, p-2d44f5903010f804aab1e814, p-3fafaac3c3276ca2d8722b8b (art. 5.53.6.1.3) and p-616080d736b9a0de54f47319 (rubric 53, per-rubric source since round 3). Round 3 (10 December 2026) added art. 2.6.2.1 of the integral water policy decree (p-638b4e6340bf9254e701d353).","Force (P1-079 phase 2, 9 December 2026): the archive shows this version of art. 5.53.6.1.3 (from 8 April 2025) as current; phase 1 found that every current-version heading of the copy matches the Codex Vlaanderen consolidation on 9 December 2026 and Codex lists no future version of this article. Official Gazette amending decrees not read, and the authentic Gazette text was not checked. Art. 5.53.6.1.1 (scope) is also a version from 8 April 2025. Round 3 (10 December 2026): the decree that produced the version from 8 April 2025 is not named in the archived copy and is not saved; none of the three amending decrees saved on main (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends this article.","Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); until round 3 (10 December 2026) it was read from the old plain-text copy of VLAREM II (p-e81a5ebb6b77c37ef6410193), whose quoted wording is the same. The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, FUTURE_EFFECTIVE, passages p-2401220003f4a1da2fe91e35 and p-f912e455fc910fd6a3557208), the only future version Codex listed on 10 December 2026, was compared line by line with the current one: it changes only subrubric 53.3 (drainage: 3° split into a) near a habitat directive area, class 2, and b) other, class 3; 4° covers all other drainage near the protected areas it names instead of only new drainage), and every rubric 53 quote here occurs unchanged in it, so the rubric 53 exceptions and the subrubric 53.2 thresholds read the same from 26 September 2027 unless a later amendment changes them. The version from 3 November 2026 follows the Flemish government decree of 1 October 2026 on industrial emissions (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, art. 41, from 3 November 2026): in rubric 53 it only removes ', 53.9' from 53.3, repeals 53.9 and removes the letter P from column 6 of 53.11 (198° to 200°, passage p-02e49d3263ad2bafba30f754), and for the whole list it renames column 6 and repeals column 7 (art. 41, 1° and 2°, p-817670bd7e2c3b9626974007, with art. 40 for the legend); rubric 53's exceptions and subrubric 53.2 are not named in it.","Not claimed: the quality conditions for returning water to the ground, and the duties to return part of the water for building pits active longer than thirty days where an infiltration facility can be reached within 200 m (500 m for class 1 pits active longer than six months) and to return at least 75% where the lowering exceeds six metres (§ 2, with a transitional exemption for activities permitted before 1 July 2025 and started by 31 December 2026); the conditions for useful use, signage and tapping hours (§ 3); and the flow-meter, observation-well and pump-control duties of art. 5.53.6.1.2. These deserve their own propositions.","The subsection on dewatering of constructions and grounds (subrubric 53.5, art. 5.53.6.1/1.3) has a similar cascade without the 200 m sewer rule; it is not claimed here.","Plant operator's consent and the sanitation contract (round 3, 10 December 2026): art. 2.6.2.1 of the integral water policy decree as coordinated on 15 June 2018 (flemish-integral-water-policy-decree-2018-codified, version from 23 January 2023, passages p-638b4e6340bf9254e701d353 and p-e00d013f49a9c02a4fff279b) has the Vennootschap of art. 2.6.1.1.1 (which the 2014 decree names as nv Aquafin) conclude a sanitation contract with the operator at the operator's request or where the permit imposes one; the contract covers the treatment of waste water from a 'bronbemaling' for which a written permission (schriftelijke toelating) of the Vennootschap was obtained under VLAREM II art. 5.53.6.1.1 § 2, and § 2, 3° requires the water to be covered by a permit or by such a permission. What the text shows: the permission and the contract are two different things, the permission coming first and the contract covering the treatment of the water discharged under it, so the consent is not itself the sanitation contract. What it does not show: the current art. 5.53.6.1.1 (version from 8 April 2025, quoted as e1 in lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d) has a single paragraph on scope and no § 2; the consent is now in art. 5.53.6.1.3 § 5 and art. 6.2.2.1.2 § 5 as the 'uitdrukkelijke toelating van de exploitant van die installatie'. The water-decree version predates that change, so whether its reference now means that express consent, and whether the plant operator is always the Vennootschap, is not stated in the texts read. The 2014 decree on discharging industrial wastewater onto a public sewage treatment plant (flemish-sewage-plant-discharge-decree-2014) defines 'bronbemaling' as subrubric 53.2 dewatering (art. 1, 18°, p-c19928d3461a2b074766f8d5) and lists what an application to nv Aquafin for a sanitation contract for a bronbemaling contains: the operator's identification, location, estimated flow, make and serial number of the flow meters, start and end date and the acknowledgement of the notification (art. 22, p-e37d94f053dd73f3715687cc).","The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 (another batch) differs from this cascade and is repealed: art. 197 of the Flemish government decree of 23 December 2011 (flemish-environment-technical-update-decree-2011-12-23, passage p-44b50ab7535ae4b0a658377d) repeals section 6.2.1, from 31 March 2012 according to Codex; see lk-a0aeede0-3e44-43cd-99b8-f90a41631124.","The text uses the passive voice; 'operator' is taken from the classified-activity regime (the permit or notification holder) and was not checked against the permit.","For Flie: a site with dewatering could carry company-entered data on the cascade step used, the discharge point, the pipe distance to the nearest rainwater drain or surface water as the company measured it, and the reference of the plant operator's consent. Flie must not decide that water is non-polluted, that a step of the cascade was impossible, that a discharge meets the limits or that consent was obtained; it may keep what the company enters and show the text as unvalidated research.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506

- inputSha256: `c3ae808e27f16240029fca90eefbd8514aed4f8fab0b10d277fecb100b78a9ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-675569884d4b840d086c4d44 (context), flemish-vlarem-ii-1995/p-dd3808e7ed91887bf250ed8b (cited), flemish-vlarem-ii-1995/p-c2e5a875ecacf82f577f2af0 (context), flemish-vlarem-ii-1995/p-9e6f5f0d0737485fcb5bdd6c (context), flemish-vlarem-ii-1995/p-ab5c9999bcfb83604d2c17bd (cited), flemish-vlarem-ii-1995/p-475c7bf15ca2c448428309a1 (context), flemish-vlarem-ii-1995/p-8e28970887ce9e132c77c25c (context), flemish-vlarem-ii-1995/p-975a0b4392c452bc6cb30d90 (cited), flemish-vlarem-ii-1995/p-46ffed6ad9bb343092fc0168 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 3.8 (version from 3 November 2026): discharging dewatering water from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5 is not classified when the water contains no annex 2C hazardous substances above the assessment values, when it contains none above ten times those values and at most 1000 m³ a day for a dewatering of at most six months, when it is not potentially polluted water at most 1000 m³ a day for at most six months, or when it is not potentially polluted water at most 1000 m³ a day for public line infrastructure for the duration of the works; otherwise discharge up to 2500 m³ a day is class 3 for a dewatering of at most twelve months within the concentration limits and class 2 for other dewaterings, and above 2500 m³ a day class 1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd3808e7ed91887bf250ed8b","versionStart":"2026-11-03","quote":"Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| 1° | met een geloosd debiet van maximaal 2500 m³ per dag"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab5c9999bcfb83604d2c17bd","versionStart":"2026-11-03","quote":"| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-975a0b4392c452bc6cb30d90","versionStart":"2026-11-03","quote":"| h) | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-975a0b4392c452bc6cb30d90","versionStart":"2026-11-03","quote":"2. | De hierna vermelde inrichtingen zijn niet ingedeeld:"}],"actor":{"text":"A contractor or dewatering company that discharges dewatering water (bemalingswater) from a construction-site or other dewatering classified in rubric 53.1, 1°, 53.2 or 53.5, with or without a wastewater treatment installation.","evidenceIds":["e2"]},"action":{"text":"Classifies the discharge of the dewatering water, including any treatment installation, under rubric 3.8 according to its hazardous-substance content, daily flow and the duration of the dewatering.","evidenceIds":["e2","e7","e8","e9","e10"]},"conditions":[{"text":"Up to 2500 m³ a day: class 3 when the dewatering lasts at most twelve months and hazardous substances of annex 2C stay at or below the assessment values of art. 4.2.9.1 § 3, 4° (priority hazardous substances) or ten times those values (other hazardous substances); class 2 (M, T) for any other dewatering.","evidenceIds":["e7","e8","e9"]},{"text":"More than 2500 m³ a day: class 1 (M, T).","evidenceIds":["e10"]}],"exceptions":[{"text":"Not classified: water without annex 2C hazardous substances above the assessment values.","evidenceIds":["e3"]},{"text":"Not classified: water without hazardous substances above ten times the assessment values, at most 1000 m³ a day, dewatering of at most six months.","evidenceIds":["e4"]},{"text":"Not classified: dewatering water other than potentially polluted dewatering water, at most 1000 m³ a day, dewatering of at most six months.","evidenceIds":["e5"]},{"text":"Not classified: dewatering water other than potentially polluted dewatering water, at most 1000 m³ a day, for building public line infrastructure, for the duration of the works.","evidenceIds":["e6"]},{"text":"Under remark 2, h), to rubric 3 as a whole, the discharge of dewatering water that is excepted in rubric 53 is not classified.","evidenceIds":["e12","e11"]}],"timing":[{"text":"Duration thresholds of six and twelve months of dewatering; for public line infrastructure, the duration of the works.","evidenceIds":["e4","e5","e6","e8"]},{"text":"Rubric block shown with a version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Flow thresholds of 1000 m³ a day (exclusions) and 2500 m³ a day (class 3 or 2 versus class 1).","evidenceIds":["e4","e5","e6","e7","e10"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 2.3.4.2. tot 3.7. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Rubric 3.8 follows the block heading 'Art. Rubriek 2.3.4.2. tot 3.7.', although its number lies outside that range. This is the publisher's block name, not an extraction fault: the separate copy of the same article version (flemish-vlarem-ii-annex-1-rubrics-2-3-2026-11-03) also holds rubric 3.8 after 3.7, with the same wording and classes. Which dewaterings rubric 53 excepts was not read here. The definition of potentially polluted dewatering water and the assessment values are in art. 1.1.2 and art. 4.2.9.1 § 3 (see the definition proposition of this batch and lk-ec4a8a8a-9b68-46b4-964a-097304c5c578); the dewatering itself is classified separately under rubric 53. 'lijninfrastructuur met openbaar karakter' is not defined in this passage.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be

- inputSha256: `5e53a6bce82af96907e7acd519345202a6e8003644c82d38a2261cbb4ba8e55f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (cited), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (cited), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (cited), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (cited), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.8 §§ 1-2 and 5.17.4.2.8 §§ 1-2 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): the installation undergoes a limited inspection at least every year inside water-catchment areas and protection zones and every two years elsewhere, and, except for reinforced thermosetting plastic tanks, a general inspection at least every ten years inside those zones and every fifteen years elsewhere; for tanks built from 1 January 2025 also at least every 50% of the calculated or expected service life under annex 5.17.2, whichever is shortest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;\n2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;\n3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;\n4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);\n5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;\n6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;\n7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;\n8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.\n9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;\n3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:\n1° het beperkte onderzoek, vermeld in paragraaf 1;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;\n3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified underground tank installation for flammable or dangerous liquids.","evidenceIds":["e2","e9"]},"action":{"text":"Has the installation undergo periodic limited and general inspections.","evidenceIds":["e2","e4","e9","e11"]},"conditions":[{"text":"The limited inspection covers, where relevant, the permit and construction and placement certificates and the previous inspection report (the operator gives access), the overfill system, water and sludge in single-walled liquid-fuel tanks (otherwise a tightness test), visible or organoleptic contamination outside the tank, the visible parts, cathodic protection or corrosion monitoring, the leak-detection system, a tightness test for existing tanks without leak detection, and the hydrocarbon separator; for dangerous liquids also vapour recovery.","evidenceIds":["e3","e10"]},{"text":"The general inspection includes the limited inspection and, among other things, a tightness test on directly buried single-walled tanks and non-accessible single-walled pipes carried out under a code of good practice accepted by the environmental-permit division.","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Reinforced thermosetting plastic tanks are excluded from the general inspection of the first subparagraph of § 2 (the ten- and fifteen-year rule).","evidenceIds":["e4","e11"]}],"timing":[{"text":"Limited inspection: at least every year inside water-catchment areas and protection zones, every two years elsewhere.","evidenceIds":["e2","e9"]},{"text":"General inspection: at least every ten years inside those zones, every fifteen years elsewhere.","evidenceIds":["e4","e11"]},{"text":"Tanks built from 1 January 2025: the general inspection takes place at least every ten or fifteen years (depending on location) and at least every 50% of the calculated or expected service life stated under annex 5.17.2; art. 5.6.1.2.8 says the shortest of these periods applies, art. 5.17.4.2.8 lists the same periods without the word 'shortest'.","evidenceIds":["e5","e12"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Not settled by the text: the second subparagraph of § 2 applies 'in derogation from the first subparagraph' to 'all tanks' built from 1 January 2025 and does not repeat the exclusion of reinforced thermosetting plastic tanks, so whether plastic tanks built from that date need a general inspection is open and needs a human reading. In art. 5.17.4.2.8 the 'shortest period' wording of art. 5.6.1.2.8 is missing; reading the three periods there as cumulative minimum frequencies gives the same result, but that is an interpretation.","Paragraph 4 of both articles (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; corrosion checks with a soil-corrosion expert; p-3b4c56c273ebedf1806dface, p-d015b3353cb10402ca09004f) was read as context and not quoted. Paragraph 3 (deviation and end of service life) is a separate proposition.","For Flie: an asset record could hold the last inspection date and the zone status entered by the office and show when the next inspection falls; it must not determine the zone or certify the tank.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92

- inputSha256: `72244cb7dea18b68c96bd2220f95bb60903955838ae801a5d8b6fa4f8cc0e76c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (cited), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (cited), flemish-vlarem-ii-1995/p-d1f185c01fc22afd4de66555 (context), flemish-vlarem-ii-1995/p-bc62252a70c9bd2a5f12ad17 (context), flemish-vlarem-ii-1995/p-d5d3a29ff1094f57c352f361 (cited), flemish-vlarem-ii-1995/p-23a7cb43c440f50a1fb0f521 (context), flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (cited), flemish-vlarem-ii-1995/p-77bb25f05e5556b37ad3644c (context), flemish-vlarem-ii-1995/p-02a2c95adbcd34c91222fc88 (context), flemish-vlarem-ii-1995/p-f9d0b6f5515eaa5a645745eb (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","kind":"obligation","title":"VLAREM II arts. 4.1.8.1 §§ 1, 2° and 2 and 4.1.8.2 § 2 (versions from 3 November 2026): the annual environmental report is also due for an installation whose total emission of a relevant pollutant exceeds the thresholds of the report's emission forms, but for waste-water discharges only from a permitted or actual flow of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month (an actual flow below that but a permitted flow above it must be proven by flow measurements); once a threshold is exceeded, the duty continues for the three following years unless a permanent remediation measure brought the emissions below it; a class 1 installation with permit self-monitoring files its first report in the first year after start-up, other newly started installations in the year after the first full calendar year of operation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6bd304a5dc71b13e1501ae1","versionStart":"2026-11-03","quote":"2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb3537e571214dd8a41c2adb","versionStart":"2026-11-03","quote":"§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5d3a29ff1094f57c352f361","versionStart":"2026-11-03","quote":"ART. 4.1.8.2. (vanaf 2026-11-03)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e470ba957c0325a64d136143","versionStart":"2026-11-03","quote":"§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9d0b6f5515eaa5a645745eb","versionStart":"2026-11-03","quote":"3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;"}],"actor":{"text":"The operator of a classified installation whose emissions, including waste-water discharges, exceed the thresholds of the integrated annual environmental report, or of a newly started installation covered by art. 4.1.8.1 § 1.","evidenceIds":["e2","e5"]},"action":{"text":"Files the annual environmental report (integraal milieujaarverslag) with the forms applicable to it; for waste water sent to an external treatment plant, the identification form and the water-emissions form.","evidenceIds":["e2","e6"]},"conditions":[{"text":"The total emission of at least one relevant pollutant in the year exceeds the thresholds in the 'air emissions' and 'water emissions' forms; for waste water the duty applies only from a permitted or actual discharge of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month; if only the actual flow is below that minimum, flow measurements must prove it; with an uncertainty margin the maximum within the margin is compared.","evidenceIds":["e2"]}],"exceptions":[{"text":"The three-year continuation does not apply if the reduction below the thresholds results from a permanent remediation measure, which the operator must be able to prove; the supervising authority can shorten the three-year period, but to no less than two years.","evidenceIds":["e3"]}],"timing":[{"text":"After a threshold is exceeded, the section keeps applying for the three following years.","evidenceIds":["e3"]},{"text":"First report: in the first year after start-up for a class 1 installation with permit self-monitoring duties (§ 1, 1°); for other newly started installations under § 1 in the year following the first full calendar year of operation.","evidenceIds":["e5"]},{"text":"Articles in their versions from 3 November 2026.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Waste-water minimum: more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.1.8.1 and 4.1.8.2 is shown in its version 'vanaf 2026-11-03'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Complements lk-481aff2f-35b0-4baa-b000-c1a54146f908 (scope §§ 1, 1° and 4°, yearly filing through the digital application), which cites the amending decree and already states the first-report timing of art. 4.1.8.2 § 2 repeated here; new in this proposition are the emission-threshold scope of § 1, 2°, the waste-water minimum flow, the three-year continuation of § 2 and the sub-forms of § 5, 3°; the emission thresholds themselves are in the annex to the decree of 2 April 2004 and were not read.","Whether a construction company's site discharges (for example dewatering water) are 'waste water' for this threshold was not established; dewatering water is defined separately from industrial waste water.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5e88b252-3e1f-437a-9957-8d23cd37c313

- inputSha256: `40ec29305f308b2523ffd133af3c5aa8774eac7a96d48d18095145035079dfdf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6062f4fe35b8a4bbcd18f141 (context), flemish-vlarem-ii-1995/p-8fd9bf1f5938e6455e0a5c59 (cited), flemish-vlarem-ii-1995/p-eaa4555c75b276f1ba6e29dc (context), flemish-vlarem-ii-1995/p-0e9d7bc21b66e92bc2bce96d (context), flemish-vlarem-ii-1995/p-daba1ad11a1c421daa62aa5a (cited), flemish-vlarem-ii-1995/p-f5d820cbdf247c4823fea65f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e88b252-3e1f-437a-9957-8d23cd37c313","kind":"deadline","title":"VLAREM II art. 4.1.6.3 (version from 23 February 2017): without prejudice to other rules and conditions, installations or parts that the operator has definitively taken out of service must, within 36 months of being taken out of use, be adapted so that environmental damage or nuisance is excluded","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fd9bf1f5938e6455e0a5c59","versionStart":"2017-02-23","quote":"Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8fd9bf1f5938e6455e0a5c59","versionStart":"2017-02-23","quote":"moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-daba1ad11a1c421daa62aa5a","versionStart":"2017-02-23","quote":"Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°"}],"actor":{"text":"The operator of a classified installation who definitively takes installations or parts out of service.","evidenceIds":["e2","e3"]},"action":{"text":"Adapts the decommissioned installations or parts so that environmental damage or nuisance is excluded.","evidenceIds":["e2"]},"conditions":[{"text":"Other legal provisions, VLAREM II conditions and special permit conditions apply without prejudice (for example specific rules for tanks taken out of use).","evidenceIds":["e1"]}],"timing":[{"text":"Within 36 months after the installation or part is taken out of use.","evidenceIds":["e2"]}],"limitations":["Research package rq-8f4beda718ca93cf4f8ba0a754dc463a (flemish-vlarem-ii-1995). Assigned passages p-8fd9bf1f5938e6455e0a5c59; context passages p-daba1ad11a1c421daa62aa5a.","Source: Codex Vlaanderen open-data consolidation of VLAREM II (decree of the Flemish Government of 1 June 1995), archived as plain text; the file mixes historical and current versions and the passages carry no version ID. The archived table of contents lists the version of art. 4.1.6.3 quoted here as applying from 23 February 2017 with no end date. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.1.6.3 and art. 3.1.1 (both from 23 February 2017) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.1.6.3 or art. 3.1.1. The version from 23 February 2017 of art. 4.1.6.3 comes from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 201 (p-766450e24a151cd65042b7d8) only replaces 'milieuvergunningsvoorwaarden' by 'bijzondere milieuvoorwaarden'; its art. 188 (p-3f9d82c13f468e2ab004e4d9) rewrites the references in art. 3.1.1 § 1. The decrees that wrote the rest of the wording were not traced in the archive, so that wording still rests on Codex.","Sector rules (for example for fuel tanks in chapters 5.6 and 5.17) may set shorter or more specific duties; they were not read in this batch.","For Flie: if the office records that a yard installation (for example a fuel tank) is taken out of service, Flie could show the 36-month date as an office reminder, labelled as the office's own unvalidated reading.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5eb64146-ae50-4668-8dc3-f6dac509f450

- inputSha256: `a47b5dd347003d212101316a21aced6dba420f0d391ea60980cf7124ee59c721`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (cited), flemish-vlarem-ii-1995/p-da22ed0b9544e428d3702f4d (context), flemish-vlarem-ii-1995/p-9133059840163eac5e6d5a88 (context), flemish-vlarem-ii-1995/p-78498d83e9de3a3fd789bb48 (cited), flemish-vlarem-ii-1995/p-48ead7d927e1c88ddc1ddafc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5eb64146-ae50-4668-8dc3-f6dac509f450","kind":"exception","title":"VLAREM II arts. 6.5.7.1 and 6.5.7.2 (private heating-oil storage, versions from 1 January 2025): tanks first filled before 1 August 1995 are existing tanks, to which the chapter's prohibition and distance rules and construction and installation methods do not apply, but a replacement tank must meet the chapter except for the prohibition and distance rules; installations with underground tanks put into use before 1 January 2025 keep the date of their next control, after which the five-yearly periodicity of art. 6.5.5.1 applies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"ART. 6.5.7.2. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fd31c82a7a5c35d1e4e534e7","versionStart":"2025-01-01","quote":"Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.\nNa de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78498d83e9de3a3fd789bb48","versionStart":"2025-01-01","quote":"§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle."}],"actor":{"text":"Owner or operator of a private heating-oil tank first filled before 1 August 1995, or of an underground-tank installation put into use before 1 January 2025.","evidenceIds":["e2","e6"]},"action":{"text":"Is exempt from the chapter's prohibition and distance rules and construction and installation methods for an existing tank, and keeps the next-control date of an underground installation put into use before 2025.","evidenceIds":["e3","e6"]},"conditions":[{"text":"When the existing tank is replaced, the new tank must meet the chapter, except the prohibition and distance rules.","evidenceIds":["e4"]},{"text":"After the retained next control, periodic controls follow the periodicity of art. 6.5.5.1.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Existing tanks: first filled before 1 August 1995; retained control date for underground installations in use before 1 January 2025; article versions from 1 January 2025.","evidenceIds":["e2","e6","e1","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.7.1 and 6.5.7.2 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Extraction anomaly: the passage p-fd31c82a7a5c35d1e4e534e7 is mechanically labelled art. 6.5.7.2 but continues with the start of annex 5.17.2; only the article sentences are used here. The same passage is cited by lk-deb5acad-1ee4-4256-906a-17370f0b9c32 and lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42 for annex 5.17.2.","For renovation work, the replacement rule matters: a new tank for an old installation must meet current chapter 6.5 rules.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a

- inputSha256: `7a4b999bbbd60d6ec60b61630900cf668bd3786e34f645a7d85b24df2fe783bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph 6° and second and third subparagraphs (storage of flammable liquids, version from 1 January 2025): the tanker standing place, grouped filling and emptying points and dispensing filling zones lie on the installation's own site, are load-bearing and liquid-resistant, with a fixed liquid-tight zone of at least 8 m² under the tanker pumps and connections when filling fixed tanks, a fully liquid-tight standing place when filling tankers, liquid-tight filling zones at the dispenser and collection of spilled liquids; the permit may allow equivalent measures, and 6° does not apply to storage solely for heating buildings or to class 3 storage of flammable liquids","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;\nf) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"}],"actor":{"text":"Operator of a classified storage of flammable liquids with tanker filling or a dispensing installation.","evidenceIds":["e1","e2"]},"action":{"text":"Places the tanker standing place, filling and emptying points and dispenser filling zones on the site, load-bearing and resistant, and equips them to collect and remove leaked liquids and limit fire spread.","evidenceIds":["e2","e3","e4","e6"]},"exceptions":[{"text":"The environmental permit may allow equivalent provisions or measures.","evidenceIds":["e5"]},{"text":"Point 6° does not apply to storage solely for heating buildings or to storage of flammable liquids classified in class 3.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 1 January 2025; no transition for existing installations was found in the assigned passages.","evidenceIds":["e1"]}],"quantities":[{"text":"Fixed liquid-tight zone of at least 8 m² above which the tanker pumps and connections must be, when filling fixed tanks.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.1.10 is shown in its version 'vanaf 2025-01-01'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, older version, read as context); whether a contractor's diesel tank at a depot is classified, and in which class, depends on VLAREM I thresholds not checked here.","Points b), c), d), f) and g) of 6° (full liquid-tight standing place for tanker filling, protection of couplings, collection-system capacity) were read but are summarised only; check the full text.","Whether a transitional period exists for installations permitted before 1 January 2025 elsewhere in VLAREM II was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-60220648-7111-4b3f-9a08-177ee1de28d3

- inputSha256: `3acc5cb53ee61615134c417229d93027ae6e0f5c35b20caec9da2152bc5d3b99`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-167dd16973c32b1952423b53 (context), flemish-vlarem-ii-1995/p-6f775a7b1c80c98cd68b276e (cited), flemish-vlarem-ii-1995/p-f310dbebf20a37d195126ee6 (context), flemish-vlarem-ii-1995/p-92c48c0277048e78c9669cc4 (context), flemish-vlarem-ii-1995/p-8c8f264b015cb7b2bd2c8552 (cited), flemish-vlarem-ii-1995/p-08645563aae154394cb7c3be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60220648-7111-4b3f-9a08-177ee1de28d3","kind":"reference","title":"VLAREM II art. 5.29.0.12: the storage of scrap metal classified under rubric 29.6 of the classification list must meet the criteria of Regulation (EU) No 333/2011 on when certain types of scrap metal cease to be waste under Directive 2008/98/EC","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f775a7b1c80c98cd68b276e","versionStart":"2013-09-20","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c8f264b015cb7b2bd2c8552","versionStart":"2019-10-01","quote":"De opslag van schroot, ingedeeld in rubriek 29.6 van de indelingslijst, moet voldoen aan de criteria, vermeld in verordening (EU) nr. 333/2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad."}],"actor":{"text":"Operator of a scrap-metal storage classified under rubric 29.6.","evidenceIds":["e1","e2"]},"action":{"text":"Store the scrap in accordance with the criteria of Regulation (EU) No 333/2011.","evidenceIds":["e2"]},"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)' but the archive records no effective dates and holds several historical versions. Force on 9 December 2026, later amendments and the authentic Belgian Official Gazette text were not verified.","The scope article 5.29.0.1 § 1 (archive version 'vanaf 2013-09-20', outside this batch) was read as context. Rubric 29.6 thresholds, and whether a construction or demolition company's metal skips or yard storage fall under it rather than under waste rules, were not checked. Regulation 333/2011 itself was not read; this proposition only records the cross-reference.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company's installation is classified, which class or rubric applies, or that it complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58

- inputSha256: `0ea08c5d1dd5410bd0b240e24e94f02270af842f5a8843220d630b0dd3ef5d80`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-854f1cd9bdea3018ad6722f7 (context), flemish-vlarem-ii-1995/p-807c9b4f2b37d04fbf5e4f9e (cited), flemish-vlarem-ii-1995/p-e40ba8319afc6f0d3790d8be (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-eabc25d3e1fbb31d3464472f (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-768b93a23df1679a7815870d (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-7cecbd5679aef46285dea741 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58","kind":"obligation","title":"VLAREM II art. 4.1.5.3, failure of treatment equipment or exceeded standards: if an installation's treatment equipment fails through a malfunction or any other cause, or emission or immission standards are exceeded for any other reason, the operator informs the supervising authority without delay","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-807c9b4f2b37d04fbf5e4f9e","versionStart":"2013-09-20","quote":"Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte."},{"id":"e2","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-768b93a23df1679a7815870d","versionId":"1533300","versionStart":"2026-12-12","quote":"\"toezichthouder\" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;"}],"actor":{"text":"The operator of a classified installation in Flanders.","evidenceIds":["e1"]},"action":{"text":"Informs the supervising authority (toezichthouder).","evidenceIds":["e1"]},"conditions":[{"text":"Treatment equipment fails for any reason, or emission or immission standards are exceeded for any other reason.","evidenceIds":["e1"]},{"text":"The supervising authority (toezichthouder) is the person appointed as supervisor under title XVI of the decree of 5 April 1995 on general provisions of environmental policy (DABM) (art. 1.1.2).","evidenceIds":["e2"]}],"timing":[{"text":"Without delay (onverwijld).","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-807c9b4f2b37d04fbf5e4f9e.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.5.3, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","'Toezichthouder' is defined in art. 1.1.2 by reference to title XVI of the DABM (now cited as a condition); who is appointed, and how to reach them, is set under the DABM and its implementing decree, not read. Sectoral chapters may set their own reporting rules (for example art. 5.2.3bis.4.12 for biomass incineration in this batch).","For Flie: example, an oil separator or a settling tank at a depot or wash bay that fails; Flie could hold a contact and a 'reported at' time in an incident record but must not send the report.","Art. 1.1.2 (definitions) is cited in its version from 12 December 2026; the versions for 11 December 2026 only and from 12 December 2026 are now saved, and the follow-up of 10 December 2026 found this definition unchanged in both (last limitation).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 1.1.2 is quoted from its version from 12 December 2026 (Codex article version 1533300, saved as flemish-vlarem-ii-art-1-1-2-2026-12-12, no end date when read on 10 December 2026). The follow-up of 10 December 2026 compared it word for word with the version from 3 November to 10 December 2026 (in flemish-vlarem-ii-1995) and with the version for 11 December 2026 only (flemish-vlarem-ii-art-1-1-2-2026-12-11): the definitions quoted here read the same in all three. The version of 11 December 2026 replaces only the air-quality definitions under \"Luchtverontreiniging: milieukwaliteitsnormen en beleidstaken (deel 2)\" (decree of 1 October 2026 on air quality); the version from 12 December 2026 also changes the fugitive-VOC definitions (section 4.4.6) and corrects the hyphenation typo \"uitge-voerd\" in the definition of \"locatie\". The one-day version of 11 December 2026 is not quoted separately; until 12 December 2026 the quoted version is not yet in force, and the wording that applies up to then is the same."]}
```

## lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7

- inputSha256: `624d9cdeb1d5891fa44df828ce7191423e9d46aee6910430dc48c3032968d8f8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context), flemish-vlarem-ii-1995/p-c2b1588c5d46554f59dd24b2 (cited), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (cited), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7","kind":"prohibition","title":"VLAREM II arts. 5.17.4.2.9 and 5.17.4.2.10 (underground tanks for dangerous liquids, versions from 1 January 2025): after the placement check or a periodic inspection the expert or recognised technician signs a certificate stating whether tank and installation comply and puts a green, orange or red sticker or plate on the filling pipe with the recognition number and the month and year of the last and next check; green-labelled tanks may be filled and operated, orange-labelled tanks for at most six months from the first of the following month (once for the same defects, extendable exceptionally in writing) until a new check, and filling or having filled a tank with a red label or without a label is prohibited; a red label is reported to the supervisor within fourteen days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.9. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.17.4.2.7, of de periodieke onderzoeken, vermeld in artikel 5.17.4.2.8, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"Ze brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2b1588c5d46554f59dd24b2","versionStart":"2025-01-01","quote":"De klever of plaat heeft de volgende kleur:\n1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;\n2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;\n3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.10. (vanaf 2025-01-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c7e271f764e626da1757b8b","versionStart":"2025-01-01","quote":"Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen."}],"actor":{"text":"Operator of a classified underground tank for dangerous liquids; the environmental expert, competent expert or recognised fuel-oil technician who checks it; anyone filling or ordering the filling of the tank.","evidenceIds":["e2","e9"]},"action":{"text":"Fills only tanks with a green label, fills orange-labelled tanks only during the transition period, and does not fill or have filled tanks with a red label or without a label.","evidenceIds":["e6","e7","e9","e10"]},"conditions":[{"text":"After the placement check or a periodic inspection the expert or technician issues a signed certificate stating unambiguously whether tank and installation comply, with name and recognition number.","evidenceIds":["e2"]},{"text":"The sticker or plate on the filling pipe shows the recognition number and the year and month of the last check and of the next check; green means compliant, orange non-compliant without risk of pollution outside the tank, red non-compliant with (risk of) pollution outside the tank or the same defects after at most six months of orange.","evidenceIds":["e3","e4"]},{"text":"With a red label the operator restores the installation according to the expert's certificate and has it checked again.","evidenceIds":["e9"]}],"exceptions":[{"text":"The six-month orange period may exceptionally be extended by the expert or technician for measures that cannot be done in time, with measures and terms set in writing; if defects remain afterwards, the label becomes red.","evidenceIds":["e8"]}],"timing":[{"text":"Orange: at most six months from the first day of the month after the month on the label, once for the same defects; a new check before the period ends.","evidenceIds":["e7"]},{"text":"Red label reported by the expert or technician to the supervisor within fourteen days, and to the drinking-water company for tanks in a water-catchment area or protection zone type I, II or III.","evidenceIds":["e9"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Six months; fourteen days.","evidenceIds":["e7","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.17.4.2.9 and 5.17.4.2.10 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.17.4 applies to stores of dangerous liquids classified under rubric 17 (scope in art. 5.17.4.1.1, see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4); subsection 5.17.4.2 covers underground tanks and 5.17.4.3 above-ground tanks. Groups 1, 2 and 3 of dangerous liquids are defined in art. 1.1.2, which was not re-read; whether a given tank is classified, and in which class, was not verified.","The same labelling scheme for flammable-liquid tanks (arts. 5.6.1.2.9-5.6.1.2.10, 5.6.1.3.15-5.6.1.3.16) is lk-6fdadc6a-677f-4814-8051-e6d010cd6126, and for above-ground dangerous-liquid tanks lk-9ade937a-2bd6-4335-a24d-b09763fd62d7.","For Flie: an office record could hold the label colour and next-check month as read from the tank; Flie must not decide the colour, tell a driver a tank may be filled, or block a worker.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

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

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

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

### flemish-integral-water-policy-decree-2018-codified p-3b84570554dbd2835884b4b0 (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
ART 2.6.2.1. (vanaf 2023-01-23)
```

### flemish-integral-water-policy-decree-2018-codified p-638b4e6340bf9254e701d353 (cited by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§1. De Vennootschap sluit in het kader van de aan haar toevertrouwde taken, vermeld in artikel 2.6.1.1.1., §2, en onder toezicht van de Vlaamse Milieumaatschappij, een saneringscontract met de exploitant op vraag van de exploitant zelf of wanneer dit als bijzondere voorwaarde in haar lozings- of omgevingsvergunning werd opgenomen en de exploitant aldus verplicht is een saneringscontract te sluiten.
Het saneringscontract heeft betrekking op de sanering van het geloosde afvalwater dat afkomstig is uit de normale bedrijfsactiviteiten, vermeld in de omgevings- of lozingsvergunning of dat afkomstig is uit een bronbemaling waarvoor een schriftelijke toelating van de Vennootschap verkregen werd overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
De lozing kan permanent of tijdelijk van aard zijn, maar vindt steeds plaats gedurende een op voorhand vastgelegde periode en is niet het gevolg van een calamiteit als vermeld in artikel 2.6.2.2., §1, tweede lid.
Het afvalwater kan afkomstig zijn van het water geleverd door een openbare watervoorzieningsmaatschappij of van een eigen waterwinning.
```

### flemish-integral-water-policy-decree-2018-codified p-e00d013f49a9c02a4fff279b (context by lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d)

```text
§2. Het afvalwater dat het voorwerp uitmaakt van dit saneringscontract:
1° is niet afkomstig uit huishoudelijke activiteiten. Het omvat dus alle afvalwater afkomstig van activiteiten als vermeld in de bijlage 5, met uitzondering van de activiteit 56 « lozingen uit huishoudelijke activiteiten »;
2° en wordt geloosd in:
a) een openbare riolering aangesloten op een operationele openbare rioolwaterzuiveringsinstallatie;
b) een operationele openbare rioolwaterzuiveringsinstallatie via een bestaande privaatrechtelijke of ten laste van de vergunde exploitant aan de Vennootschap voor uitvoering opgedragen toevoerleiding;
c) een openbare riolering waarvan de aansluiting op een operationele of overeenkomstig artikel 2.6.1.1.1., §2 ter uitvoering aan de Vennootschap opgedragen openbare waterzuiveringsinstallatie is voorzien op basis van het zoneringsplan, vermeld in artikel 10.2.3, §1, 20°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, geldig op 1 januari van het jaar in kwestie;
3° en maakt het voorwerp uit van een omgevings- of lozingsvergunning of een schriftelijke toelating van de Vennootschap voor het lozen van water afkomstig van een bronbemaling overeenkomstig artikel 5.53.6.1.1, §2, van titel II van het Vlarem.
```

### flemish-vlarem-ii-1995 p-675569884d4b840d086c4d44 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
f) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | 2 | O,T
g) | andere gevaarlijke afvalstoffen | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
a) | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
| 1° | maximaal 25 m³ | 2 | O,T | A
| 2° | meer dan 25 m³ | 1 | O,T | A | M2
b) | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | 2 | O,T
c) | andere gevaarlijke afvalstoffen | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
uitzondering: De volgende activiteiten zijn niet ingedeeld:
1. | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2. | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
3. | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
4. | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
5. | het verbranden van droog onbehandeld hout bij het maken van een open vuur
6. | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
7. | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
8. | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
a) | Biomassa-afval :
```

### flemish-vlarem-ii-1995 p-dd3808e7ed91887bf250ed8b (cited by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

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

### flemish-vlarem-ii-1995 p-c2e5a875ecacf82f577f2af0 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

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

### flemish-vlarem-ii-1995 p-9e6f5f0d0737485fcb5bdd6c (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
2° | van meer dan 2 m3/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M,T | B | M2
3.6. | afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijbehorende slibproductie:
1. | voor de behandeling van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar | 3
2. | […]
3. | voor de behandeling van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in hogere concentraties dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met uitzondering van de inrichtingen die in rubriek 3.6.5 ingedeeld zijn, met een effluent: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 bij dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 5 m3/h:
a) | als het effluentwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
b) | als het effluentwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 5 m3/h tot en met 50 m3/h | 2 | M,T | | | A
3° | van meer dan 50 m3/h | 1 | M | A | M2 | B
4. | voor de behandeling van afvalwater, aangevoerd via openbare riolen of collectoren met een zuiveringscapaciteit:
1° | […]
2° | van meer dan 20 tot 500 inwonerequivalenten | 2 | M,T
3° | met een capaciteit van 500 tot 100.000 inwonerequivalenten | 1 | M | A | M2 | O
4° | met een capaciteit van 100.000 inwonerequivalenten of meer | 1 | M | A | M1 | A
5. | voor de behandeling van kwikhoudend afvalwater, afkomstig van tandartspraktijken (amalgaamafscheiders) | 3
6. | [...]
| 7. | een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van deze lijst | 1 | M,X | A | M1 | A,S
3.7. | Het lozen van bedrijfsafvalwater afkomstig van het gebruik van oppervlaktewater uitsluitend voor thermische energieopslag en teruglozing in hetzelfde oppervlaktewater met een debiet:
```

### flemish-vlarem-ii-1995 p-ab5c9999bcfb83604d2c17bd (cited by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
1° | tot en met 2 m3/h | 3
2° | van meer dan 2 m3/h tot 100 m3/h | 2 | M
3° | van meer dan 100 m3/h | 1 | M
3.8 | | Het lozen van bemalingswater, afkomstig van een bemaling, ingedeeld in rubriek 53.1, 1°, 53.2 of 53.5. Opmerkingen: Het toepassen van een afvalwaterzuiveringsinstallatie is inbegrepen in deze rubriek. De volgende inrichtingen zijn niet ingedeeld in deze rubriek: a) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit; b) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van bemalingswater dat geen gevaarlijke stoffen bevat als vermeld in bijlage 2C, die bij dit besluit is gevoegd, in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit, met een maximaal debiet van 1000 m³ per dag bij een bemaling met een duur van maximaal zes maanden; c) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling van maximaal zes maanden; d) het, al dan niet via een afvalwaterzuiveringsinstallatie, lozen van ander bemalingswater dan potentieel verontreinigd bemalingswater van maximaal 1000m³ per dag bij een bemaling voor de aanleg van lijninfrastructuur met openbaar karakter voor de duur van de werken.
| 1° | met een geloosd debiet van maximaal 2500 m³ per dag
| | a) afkomstig van een bemaling met een duur van maximaal twaalf maanden, en de concentraties aan gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, zijn lager of gelijk aan 1) voor de prioritair gevaarlijke stoffen: de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit , en 2) voor de overige gevaarlijke stoffen tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van dit besluit | 3
| | b) afkomstig van een andere bemaling dan de bemaling, vermeld in 1°, a) | 2 | M, T
| 2° | met een geloosd debiet van meer dan 2500 m³ per dag | 1 | M, T
Art. Rubriek 4 tot 7.14. (vanaf 2026-11-03)
4. | Bedekkingsmiddelen (verven, vernissen, inkten, emails, metaalpoeders en analoge producten, afbijt- en beitsmiddelen, oppervlaktebehandeling)
| Opmerking: onder afbijtmiddelen vallen hier niet de beitsmiddelen, die vallen onder rubriek 29.5.7, die gebruikt worden voor het verwijderen van anorganische verontreinigingen van een metallisch substraat.
4.1. | inrichtingen voor de productie van lak, verf, drukinkten of pigmenten, alsook voor het bereiden van bedekkingsmiddelen, met een geïnstalleerde totale drijfkracht van:
1° | 5 kW tot en met 10 kW | 3
2° | meer dan 10 kW tot en met 200 kW | 2 | T | | | B
3° | meer dan 200 kW | 1 | M,T | A | M2 | B
4.2. | inrichtingen voor het aanbrengen van bedekkingsmiddelen door indompeling | 2 | | | | B
4.3. | inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen Uitzondering (uitgezonderd het aanbrengen van bedekkingsmiddelen met behulp van rol, spuitbus, kwast of borstel, het aanbrengen van bedekkingsmiddelen aan een gebouw of een andere vaste constructie, en het aanbrengen van wegmarkeringen en de activiteiten, vermeld in rubriek 11 (drukken)) Opmerking
a) | inrichtingen, voorzien van een filterinstallatie met gebruik van actieve kool voor de adsorptie van de afvalgassen of een gelijkwaardige installatie, alsook inrichtingen waar uitsluitend bedekkingsmiddelen met minder dan 150 g VOS/l worden aangebracht, met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied ander dan het industriegebied, vermeld in i) | 3 | | | | A
```

### flemish-vlarem-ii-1995 p-475c7bf15ca2c448428309a1 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | meer dan 200 kW | 2 | T,G | B | | A
b) | inrichtingen waarin bedekkingsmiddelen worden aangebracht met een maximaal gehalte aan vluchtige organische stoffen, zoals conform de EG-richtlijn 2004/42/EG, bepaald in bijlage 2A en 2B van het koninklijk besluit van 7 oktober 2005 inzake de reductie van het gehalte aan vluchtige organische stoffen in bepaalde verven en vernissen en in producten voor het overspuiten van voertuigen (voetnoot zie achteraan bijlage 1), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 60 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 25 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 60 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T,G | | | A
ii) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T,G | | | A
3° | | meer dan 200 kW | 2 | T,G | B | | A
c) | andere inrichtingen voor het mechanisch, pneumatisch of elektrostatisch aanbrengen van bedekkingsmiddelen dan de inrichtingen, vermeld in a) en b), met een geïnstalleerde totale drijfkracht van:
1° | i) | 5 kW tot en met 25 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
ii) | 5 kW tot en met 10 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 3 | | | | A
2° | i) | meer dan 25 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
ii) | meer dan 10 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in i) | 2 | T | | | A
3° | | meer dan 200 kW | 2 | T,G | A | | A
4.4. | inrichtingen voor het thermisch behandelen (bij een temperatuur van 100 °C of meer) van voorwerpen, bedekt met bedekkingsmiddelen, als het inwendige volume van de ovens groter is dan 0,25 m3 | 2 | | | | A
4.5. | opslagplaatsen voor meer dan 10 ton bedekkingsmiddelen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48 | 2 | T | | | A
4.6. | de oppervlaktebehandeling van stoffen, voorwerpen of producten met behulp van organische oplosmiddelen, in het bijzonder voor het appreteren, bedrukken, het aanbrengen van een laag, het ontvetten, het vochtdicht maken, lijmen, verven reinigen of impregneren, met een verbruikscapaciteit van : Er kan overlapping zijn met deelrubrieken van rubriek 29 en 41
a) meer dan 150 kg organisch oplosmiddel per uur | 1 | G,M,T,X | A | M1 | B,S
b) meer dan 200 ton per jaar | 1 | G,M,T,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-8e28970887ce9e132c77c25c (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
| c) | mengen of vermengen voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2
| d) | herverpakking, voorafgaand aan een van de behandelingen, vermeld in rubriek 2.4.1 en 2.4.2 | 1 | G,M,O,T,X | A | M1 | B,S
| e) | terugwinning/regeneratie van oplosmiddelen | 1 | G,M,O,T,X | A | M1 | B,S
| f) | recycling/terugwinning van andere anorganische materialen dan metalen of metaalverbindingen | 1 | G,M,O,T,X | A | M1 | B,S
| g) | regeneratie van zuren of basen | 1 | G,M,O,T,X | A | M1 | B,S
| h) | terugwinning van bestanddelen die worden gebruikt om vervuiling tegen te gaan | 1 | G,M,O,T,X | A | M1 | B,S
| i) | terugwinning van bestanddelen uit katalysatoren | 1 | G,M,O,T,X | A | M1 | B,S
| j) | herraffinage van olie en ander hergebruik van olie | 1 | G,M,O,T,X | A | M1 | B,S
| k) | opslag in waterbekkens | 1 | G,M,O,T,X | A | M1 | B,S
2.4.2. | de verwijdering of nuttige toepassing van afvalstoffen in afvalverbrandings- of afvalmeeverbrandingsinstallaties voor:
| a) | niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 3 ton per uur | 1 | E,G,O,M,T,X | A | M1 | A,S
| b) | gevaarlijke afvalstoffen met een capaciteit van meer dan 10 ton per dag | 1 | E,G,O,M,T,X | A | M1 | B,S
2.4.3. | a) | de verwijdering van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 50 ton per dag door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4:
| | 1° | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
| | 2° | fysisch-chemische behandeling | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 4° | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | A,S
| | 5° | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | A,S
| b) | nuttige toepassing, of een combinatie van nuttige toepassing en verwijdering, van niet-gevaarlijke afvalstoffen met een capaciteit van meer dan 75 ton per dag, door middel van een of meer van de volgende activiteiten, met uitzondering van de activiteiten, vermeld in rubriek 3.6.4: (Als de behandeling van het afval beperkt blijft tot anaerobe vergisting, bedraagt de capaciteitsdrempelwaarde voor die activiteit 100 ton per dag.)
| | 1° | biologische behandeling, , zoals anaerobe vergisting of covergisting | 1 | G,M,O,T,X | A | M1 | A,S
```

### flemish-vlarem-ii-1995 p-975a0b4392c452bc6cb30d90 (cited by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
| | 2° | voorbehandeling van afval voor verbranding of meeverbranding | 1 | G,M,O,T,X | A | M1 | A,S
| | 3° | behandeling van slakken en as | 1 | G,M,O,T,X | A | M1 | B,S
| | 4° | behandeling in shredders van metaalafval, met inbegrip van afgedankte elektrische en elektronische apparatuur en voertuigwrakken en de onderdelen daarvan | 1 | G,M,O,T,X | A | M1 | B,S
2.4.4. | a) stortplaatsen die meer dan 10 ton per dag ontvangen met uitzondering van stortplaatsen voor inerte afvalstoffen | 1 | G,O,T,X | A | M1 | B,S
b) stortplaatsen die een totale capaciteit van meer dan 25.000 ton hebben, met uitzondering van stortplaatsen voor inerte afvalstoffen | 1 | G,O,T,X | A | M1 | B,S
2.4.5. | tijdelijke opslag van gevaarlijke afvalstoffen die niet onder rubriek 2.4.4 vallen, in afwachting van de behandelingen, vermeld in rubriek 2.4.1, 2.4.2, 2.4.4 en 2.4.6, met een totale capaciteit van meer dan 50 ton, met uitsluiting van tijdelijke opslag op de plaats van de productie die aan de inzameling voorafgaat | 1 | G,O,T,X | A | M1 | B,S
2.4.6. | ondergrondse opslag van gevaarlijke afvalstoffen met een totale capaciteit van meer dan 50 ton | 1 | N,O,W,T,X | A | M1 | B,S
2.4.7. | de destructie of verwerking van kadavers of dierlijk afval met een verwerkingscapaciteit van meer dan 10 ton per dag | 1 | G,O,W,T,X | A | M1 | A,S
3. | Lozen van afvalwater en koelwater, op een andere wijze dan de wijze, vermeld in rubriek 52 en 54
Opmerkingen:
1. | Als de lozing niet kan worden ingedeeld volgens de debietsafhankelijke criteria, kunnen de volgende omrekeningseenheden worden toegepast om de klasse te bepalen : - indelingscriterium x 10 = m3/dag - indelingscriterium x 200 = m3/maand - indelingscriterium x 2000 = m3/jaar
2. | De hierna vermelde inrichtingen zijn niet ingedeeld:
a) | het lozen van huishoudelijk afvalwater, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover dat afvalwater afkomstig is van woongelegenheden
b) | het lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie, voor zover die niet meer bedraagt dan 600 m³/jaar
c) | het beheren van inrichtingsmaatregelen in een onbevaarbare waterloop of een kunstmatige afvoerweg voor hemelwater die tot doel hebben het zelfzuiverende vermogen van de waterloop te verbeteren
d) | het afscheiden van grove bestanddelen uit het waterige medium door middel van een zeef of een rooster
e) | het scheiden van bestanddelen die aanwezig zijn in het waterige medium, op basis van het verschil in dichtheid tussen de aanwezige vervuilde bestanddelen en het waterige medium (bijvoorbeeld KWS-afscheider, vetvanger), uitgezonderd centrifuges
f) | een septische put die hoort bij de lozing van huishoudelijk afvalwater
g) | het lozen van poriënwater in de waterloop vanwaaruit de te ontwateren specie afkomstig is, bij de tijdelijke oeverdeponie van bagger- of ruimingsspecie die wordt uitgevoerd conform de bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007, op voorwaarde dat dat poriënwater niet aangerijkt is met polluenten.
| h) | de lozing van bemalingswater dat uitgezonderd is in rubriek 53;
```

### flemish-vlarem-ii-1995 p-46ffed6ad9bb343092fc0168 (context by lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506)

```text
| i) | het lozen van de spui van het mechanisch regenereren van de grondwaterwinningen voor thermische energieopslag;
| j) | het lozen van waswater, afkomstig van de reiniging van wanden van tunnels, op voorwaarde dat de gebruikte detergenten volledig biologisch afbreekbaar zijn conform verordening 648/2004 van het Europees Parlement en de Raad van 31 maart 2004 betreffende de detergentia.
3. | Voor de toepassing van deze rubriek wordt:
a) | onder “het gemeentelijk zoneringsplan” verstaan, het zoneringsplan, vermeld in artikel 1, 6°, van het besluit van de Vlaamse Regering van 10 maart 2006 houdende de vaststelling van de regels voor de scheiding tussen de gemeentelijke en bovengemeentelijke saneringsverplichting en de vaststelling van de zoneringsplannen
b) | voor de definitie van het begrip “inwonersequivalent” verwezen naar artikel 1.1.2 van dit besluit onder de subtitel “Stedelijk afvalwater”.
3.1. | […]
3.2. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van ander huishoudelijk afvalwater dan huishoudelijk afvalwater dat afkomstig is van woongelegenheden, met een debiet van meer dan 600 m³/jaar:
1° | […]
2° | als het lozingspunt is gelegen in een gemeente waarvoor het gemeentelijke zoneringsplan definitief is vastgesteld:
a) | het lozingspunt ligt in een centraal gebied of een collectief geoptimaliseerd en individueel te optimaliseren buitengebied of buiten het zoneringsplan | 3
b) | het lozingspunt ligt in een collectief te optimaliseren buitengebied | 2 | T
3.3. | […]
3.4. | het, zonder behandeling in een afvalwaterzuiveringsinstallatie, lozen van bedrijfsafvalwater dat al of niet een of meer van de gevaarlijke stoffen, vermeld in bijlage 2C, bevat in concentraties die hoger zijn dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van dit besluit, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 2 m3/h:
| a) | als het bedrijfsafvalwater geen hogere concentratie van gevaarlijke stoffen dan de voormelde concentraties bevat | 3
| b) | als het bedrijfsafvalwater een of meer gevaarlijke stoffen in een hogere concentratie dan de voormelde concentraties bevat | 2 | M,T
2° | van meer dan 2 m³/h tot en met 100 m3/h | 2 | M,T
3° | van meer dan 100 m3/h | 1 | M | A | M2
3.5. | het lozen van koelwater, met een debiet: Opmerking: Als het indelingscriterium GS voor een lozingsparameter lager ligt dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van dit besluit, wordt voor deze parameter de rapportagegrens gehanteerd.
1° | tot en met 2 m3/h | 3
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.6.1.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.6.1.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
Voormelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag brandbare vloeistoffen, bestemd voor de verwarming van gebouwen van een erkend technicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.
9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen.
In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;
3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als dat technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor moet worden blootgelegd;
4° in geval van de situatie, vermeld in artikel 5.6.1.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.17.4.2.7. (vanaf 2025-01-01)
Vóór het plaatsen van de houder, hetzij rechtstreeks in de grond, hetzij in een groeve, wordt gecontroleerd of de houder en in voorkomend geval ook de groeve, beantwoorden aan de voorschriften van dit besluit.
Na de installatie, maar vóór de ingebruikname van de houder wordt gecontroleerd of de volgende zaken voldoen aan de voorschriften, vermeld in dit besluit:
1° de houder;
2° de leidingen en het toebehoren;
3° het overvulwaarschuwings- of overvulbeveiligingssysteem;
4° het lekdetectiesysteem;
5° in voorkomend geval, de kathodische bescherming;
6° in voorkomend geval, de vloeistofdichte piste;
7° in voorkomend geval, de KWS-afscheider of het opvangsysteem;
8° in voorkomend geval, de aanwezige voorzieningen voor damprecuperatie.
Vermelde controles worden uitgevoerd onder toezicht van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2, bestemd voor de verwarming van gebouwen van een erkende stookolietechnicus. De controle van de eventuele kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
Het geplaatste leidingwerk wordt onderworpen aan een dichtheidsbeproeving als vermeld in artikel 5.17.4.2.8, §2, derde lid, 5°.
De exploitant verleent inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de aktename of de aanvraag van de omgevingsvergunning of de melding.
```

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:
1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;
2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;
3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4.),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, overeenkomstig artikel 5.17.4.2.8, §2, 5°, uitgevoerd;
4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4.);
5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;
6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;
7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;
8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;
9° een dichtheidsbeproeving overeenkomstig paragraaf 2, 5°, van dit artikel op de houders, vermeld in artikel 5.17.4.2.11, §6.
10° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider.
```

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (cited by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen.
In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:
1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;
2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;
3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:
1° het beperkte onderzoek, vermeld in paragraaf 1;
2° de staat van de binnenwand bij een vastgestelde belangrijke aanwezigheid van water of slib. Als een inwendige inspectie vereist is, wordt de houder inwendig gereinigd. Als het technisch mogelijk is, worden de binnenwand en de inwendige delen van de houder onderzocht en wordt, waar dat nodig is, een niet-destructief onderzoek uitgevoerd om de wanddikte van de houder te bepalen;
3° de staat van de buitenbekleding, als dat technisch mogelijk is en zonder dat de houder daarvoor blootgelegd moet worden;
4° in geval van de situatie, vermeld in artikel 5.17.4.2.4, §3, de detectie van eventueel optredende corrosie aan de hand van een potentiaalmeting en een meting van de corrosiviteit van de aanpalende bodem;
5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk, die aanvaard is door de afdeling Milieu, bevoegd voor de omgevingsvergunning;
6° als de dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders niet toelaat om de kwaliteitstoestand en de resterende minimale levensduur van de houder in te schatten, de toepassing van een bijkomende controlemethode die wel de kwaliteitstoestand en de resterende minimale levensduur van de houder bepaalt. Voor ondergrondse, dubbelwandige houders wordt ook een controlemethode toegepast die de kwaliteit en de resterende minimale levensduur van de houder bepaalt. De voormelde controlemethode dient te zijn aanvaard door de afdeling Milieu, bevoegd voor de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (context by lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-2c9047916b07c128dbfefba0 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
```

### flemish-vlarem-ii-1995 p-0ab6e9ae32706fd01536c7e4 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
ART. 4.1.8.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-d6bd304a5dc71b13e1501ae1 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 1. De bepalingen van deze afdeling zijn getroffen ter gedeeltelijke uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De bepalingen van deze afdelingen zijn van toepassing op :
1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;
2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;
3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;
4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;
5° een ingedeelde inrichting of activiteit met een opslagcapaciteit voor stuivende stoffen van meer dan 50.000 m2 grondoppervlakte, inrichtingen met een gemiddelde overslaghoeveelheid van stuivende stoffen over de drie voorgaande kalenderjaren van meer dan 700 000 ton per jaar en inrichtingen met een verwachte overslaghoeveelheid van stuivende stoffen van meer dan 700 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-eb3537e571214dd8a41c2adb (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar.
```

### flemish-vlarem-ii-1995 p-d1f185c01fc22afd4de66555 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 3. De toezichthoudende over­heid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrich­ting of activiteit al of niet onder de toepassing van deze afdeling valt.
```

### flemish-vlarem-ii-1995 p-bc62252a70c9bd2a5f12ad17 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 6. ...
```

### flemish-vlarem-ii-1995 p-d5d3a29ff1094f57c352f361 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
ART. 4.1.8.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-23a7cb43c440f50a1fb0f521 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
```

### flemish-vlarem-ii-1995 p-e470ba957c0325a64d136143 (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.
```

### flemish-vlarem-ii-1995 p-77bb25f05e5556b37ad3644c (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
ART. 4.1.9.1.1. (vanaf 2026-11-03)
De bepalingen van deze afdeling zijn genomen ter uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
Ze zijn van toepassing op de ingedeelde inrichtingen of activiteiten die in de indelingslijst zijn ingedeeld in de eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-02a2c95adbcd34c91222fc88 (context by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 4. Bij de opmaak van het milieujaarver­slag wordt er optimaal gebruikgemaakt van de resultaten van emis­siemetingen die aan de ex­ploitant zijn opgelegd door dit reglement, door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en/of in het kader van de afvalwaterheffingen.
```

### flemish-vlarem-ii-1995 p-f9d0b6f5515eaa5a645745eb (cited by lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92)

```text
§ 5. Het milieujaarverslag wordt ingediend door middel van de volgende deelformulieren van het integrale milieujaarverslag waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, is gevoegd:
1° inrichtingen als 'vermeld in § 1, 2°, 4° en 5° : het deelformulier « Identificatiegegevens », het deelformulier «Luchtemissies », het relevante gedeelte van het deelformulier « Energiegegevens » , deelformulier « Wateremissies » en deelformulier « Bodememissies, verontreinigende stoffen uit afval »;
2° inrichtingen als vermeld in artikel 4.1.8.1, § 1, 3° : het deelformulier « Identificatiegegevens » en het relevante gedeelte van het deelformulier « Energiegegevens ».
3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;
4° inrichtingen als vermeld in paragraaf 1, tweede lid, 4°, die het deelformulier “Luchtemissies”, “Wateremissies” of “Afvalproducent” moeten indienen: het deelformulier “Productievolumes".
```

### flemish-vlarem-ii-1995 p-6062f4fe35b8a4bbcd18f141 (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 2. Om te kunnen voldoen aan de verwerkingshirarchie zoals beschreven in § 1 moeten afvalstromen die een verschillende verwerking dienen te ondergaan of kunnen ondergaan, gescheiden worden opgevangen of na ophaling mechanisch worden gescheiden.
```

### flemish-vlarem-ii-1995 p-8fd9bf1f5938e6455e0a5c59 (cited by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 4.1.6.3. (vanaf 2017-02-23)
Onverminderd andere wettelijke bepalingen, milieuvoorwaarden uit dit reglement of bijzondere milieuvoorwaarden, moeten de definitief door de exploitant buiten bedrijf gestelde installaties of onderdelen ervan, binnen de 36 maanden na de buitengebruikstelling zo zijn aangepast dat schade aan het milieu of hinder uitgesloten zijn.
```

### flemish-vlarem-ii-1995 p-eaa4555c75b276f1ba6e29dc (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 4.1.7.1. (vanaf 2017-02-23)
Vaste stoffen in bulk
Tenzij anders bepaald in de toepasselijke reglementering of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, moeten vaste stoffen in bulk, die uitloogbare stoffen van bijlage 2B en gevaarlijke producten volgens de CLP-verordening bevatten, worden opgeslagen op een vloeistofdichte ondergrond, voorzien van een opvangsysteem. Deze bepaling is niet van toepassing op afvalstortplaatsen.
```

### flemish-vlarem-ii-1995 p-0e9d7bc21b66e92bc2bce96d (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
ART. 3.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-daba1ad11a1c421daa62aa5a (cited by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 1. De bepalingen van de delen 3, 4 en 5 van dit besluit zijn getroffen ter uitvoering van het decreet van 28 juni 1985 betreffende de milieuvergunning, titel III of titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze zijn van toepassing alle ingedeelde inrichtingen of activiteiten, vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-f5d820cbdf247c4823fea65f (context by lk-5e88b252-3e1f-437a-9957-8d23cd37c313)

```text
§ 2. Voor nieuwe inrichtingen gelden ze onmiddellijk. Ze gelden eveneens onmiddellijk voor:
- inrichtingen of onderdelen ervan waarvan de exploitatie niet meer vergund is en waarvoor voor het verstrijken van de vergunningstermijn geen aanvraag tot hervergunning is ingediend of melding is gebeurd,
- inrichtingen of onderdelen ervan waarvan de exploitatie na uitputting van de beroepsmiddelen definitief geweigerd werd.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-da22ed0b9544e428d3702f4d (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
10° de regels, uitgegeven door de constructeurs, aanvaard door een deskundige;
11° de regels, uitgegeven door een deskundige.
In geval van onderlinge tegenstrijdigheden is de voormelde volgorde bepalend.
Van de voormelde volgorde kan alleen afgeweken worden na een gedetailleerde schriftelijke motivering van de deskundige die de controle op de bouw of prototypekeuring uitvoert. De afwijking resulteert in een systeem dat op het vlak van bodem- en grondwaterverontreiniging gelijkwaardige bescherming als de toepassing van de bovenstaande volgorde. Het attest van de motivering wordt op verzoek van de toezichthouder voorgelegd door de deskundige of de exploitant. Het attest van de motivering wordt toegevoegd aan het verslag van de controle op de bouw of aan de prototypekeuring. Een kopie van het attest wordt door de exploitant bezorgd aan de afdeling Milieu, bevoegd voor de omgevingsvergunning.
Als in een geldende constructiecode een kruisreferentie wordt gemaakt naar intussen geschrapte of gewijzigde normen, worden de vervangende normen of de meest recente normen toegepast.
Supplementaire eisen:
1° ongeacht de eisen in de constructiecode wordt de houder uitgerust met ten minste één mangat per compartiment en twee mangaten zodra de mantellengte van het compartiment meer dan 10 meter bedraagt;
2° voor een horizontale houder is geen enkel punt meer dan 5 meter verwijderd van een mangat;
3° voor verticale houders met een nominale hoogte van meer dan 10 meter wordt in een mangat onderaan in de cilindrische wand voorzien (bij dubbelwandige houders is dat dubbelwandig uitgevoerd);
4° mangaten hebben een diameter van minimaal 600 millimeter, tenzij de uitvoering van de constructie dat niet toelaat;
5° voor houders met een inhoud < 3,5 m³ mag het mangat vervangen worden door een inspectieopening met een diameter tussen 120 en 300 millimeter;
6° de supplementaire eisen zijn van toepassing op houders gebouwd vanaf 1 januari 2025.
Verder wordt in een voldoende aantal buisstukken van voldoende grote diameter voorzien voor onder meer het leegpompen, de vulling, de ontluchting, het peilen, de overvulbeveiliging, de zuig- en terugvoerleiding.
Een dubbelwandige houder is een houder die voldoet aan de toepasselijke code van goede praktijk voor de bouw van houders met dubbele wand en die beschikt over een permanent lekdetectiesysteem conform bijlage 5.17.3.
Bij dubbelwandige houders worden alle aansluitingen via het dak of de bovenste beschrijvende van de houder uitgevoerd. Het is immers weinig zinvol om een houder te voorzien van een dubbele wand als die niet bewaakt doorboord wordt onder het vloeistofniveau. Als dat niet mogelijk is (onder meer omdat de houder te hoog of de vloeistof te zwaar is of door een historische opstelling), kan een aansluiting onder het vloeistofniveau gebruikt worden. Die aansluitingen onder het vloeistofniveau moeten bewaakte doorboringen zijn. Bewaakte doorboringen zijn dubbelwandig uitgevoerd waarbij de tussenruimte wordt aangesloten op een lekdetectiesysteem van de houder of een apart lekdetectiesystem. In beide gevallen wordt in een alarmsignaal voorzien en wordt de klep in de aanzuigleiding automatisch gesloten als een lek wordt gedetecteerd.
Bij aansluitingen via het dak moet hevelwerking voorkomen worden.
Aanzuigleidingen zijn bij voorkeur de enige doorvoer onder het vloeistofniveau. Het aantal bewaakte doorvoeren onder het vloeistofniveau wordt maximaal beperkt.
Voor particuliere stookolietanks met een inhoud van minder dan 5000 kilogram worden alle openingen en aansluitingen aan de houder geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders die dienen voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
Enkele voorbeelden:
1° mangat in de zijwand
```

### flemish-vlarem-ii-1995 p-9133059840163eac5e6d5a88 (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
ART. 6.5.5.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-78498d83e9de3a3fd789bb48 (cited by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
§1. Opslaginstallaties met ondergrondse houders worden vanaf de datum van de plaatsing vijfjaarlijks onderworpen aan een periodieke controle.
De periodieke controle, vermeld in het eerste lid, wordt uitgevoerd door een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-48ead7d927e1c88ddc1ddafc (context by lk-5eb64146-ae50-4668-8dc3-f6dac509f450)

```text
§2. De periodieke controle, vermeld in paragraaf 1, omvat:
1° een controle van de opslaginstallatie met inbegrip van een controle van de wanden van de houder als dat niet het uitgraven van de houder of het verwijderen van het aanvullingsmateriaal vereist;
2° een controle op verontreiniging in de directe omgeving van de opslaginstallatie;
3° een controle van het systeem tegen overvulling;
4° een controle op de aanwezigheid van water en slib in de houder;
5° een controle van de doeltreffendheid van het eventueel aanwezige lekdetectiesysteem;
6° een controle van het attest van de vorige controle;
7° als dat mogelijk is, een meting van het potentiaalverschil tussen de rechtstreeks in de grond ingegraven metalen houder en de omhullende bodem of aanvulling;
8° de uitvoering van een dichtheidsbeproeving op rechtstreeks in de grond ingegraven houders die niet zijn uitgerust met een permanent lekdetectiesysteem en de niet-toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders of het classificeren van houders naargelang de kwaliteitstoestand. De voormelde dichtheidsbeproeving wordt uitgevoerd conform een code van goede praktijk die de afdeling Milieu, bevoegd voor de omgevingsvergunning, heeft aanvaard.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-167dd16973c32b1952423b53 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.29.0.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-6f775a7b1c80c98cd68b276e (cited by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in subru-briek 20.2 en rubriek 29 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f310dbebf20a37d195126ee6 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-92c48c0277048e78c9669cc4 (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.29.0.8. (vanaf 2019-10-01)
Met betrekking tot het gladschuren van meta­len, als vermeld in rubriek 29.5.2 van de indelingslijst, dienen de volgende voor­schriften in acht genomen:
Onverminderd de bepalingen van artikel 5.29.0.6., § 1 dienen de slijpste­nen, schijven, viltbekleding en po­lijst­molentjes voor­zien van omhulsels die alleen het voor de arbeid strikt nodig gedeelte onbedekt laten en ver­bon­den zijn met mechani­sche zuigtoestellen van het opvangsysteem.
```

### flemish-vlarem-ii-1995 p-8c8f264b015cb7b2bd2c8552 (cited by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART 5.29.0.12. (vanaf 2019-10-01)
De opslag van schroot, ingedeeld in rubriek 29.6 van de indelingslijst, moet voldoen aan de criteria, vermeld in verordening (EU) nr. 333/2011 tot vaststelling van criteria die bepalen wanneer bepaalde soorten metaalschroot niet langer als afval worden aangemerkt overeenkomstig Richtlijn 2008/98/EG van het Europees Parlement en de Raad.
```

### flemish-vlarem-ii-1995 p-08645563aae154394cb7c3be (context by lk-60220648-7111-4b3f-9a08-177ee1de28d3)

```text
ART. 5.30.1.3. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-854f1cd9bdea3018ad6722f7 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.3.4. (vanaf 2013-09-20)
...
```

### flemish-vlarem-ii-1995 p-807c9b4f2b37d04fbf5e4f9e (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.5.3. (vanaf 2013-09-20)
Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte.
```

### flemish-vlarem-ii-1995 p-e40ba8319afc6f0d3790d8be (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
ART. 4.1.7.3. (vanaf 2013-09-20)
Verwijderen van gemorste verontreinigende stoffen
Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-eabc25d3e1fbb31d3464472f (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
1) wonen;
2) bedrijvigheid;
3) recreatie;
4) landbouw;
5) bos;
6) reservaat en natuur;
7) overig groen;
8) lijninfrastructuur;
9) gemeenschapsvoorzieningen en nutsvoorzieningen;
10) ontginning en waterwinning;
d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;
e) als er geen categorie van gebiedsaanduiding is aangegeven door de stedenbouwkundige voorschriften van een ruimtelijk uitvoeringsplan, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening, een gebied, bepaald in het gewestelijk, provinciaal of gemeentelijk ruimtelijk uitvoeringsplan, met een met de bestemmingsvoorschriften, vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, vergelijkbare hoofdbestemming.
Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);
- "bijzonder beschermd gebied" : een gebied dat behoort tot een of meer van de volgende gebieden :
a) de speciale beschermingszones, de definitief vastgestelde gebieden die in aanmerking komen als speciale beschermingszone, en de waterrijke gebieden van internationale betekenis overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
b) een beschermd duingebied of voor het duingebied belangrijk landbouwgebied ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
c) groengebieden, natuurgebieden, natuurgebieden met wetenschappelijke waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
d) bosgebieden, valleigebieden, brongebieden, overstromingsgebieden, agrarische gebieden met ecologisch belang of ecologische waarde en de ermee vergelijkbare gebieden, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening;
e) een definitief beschermd cultuurhistorisch landschap, stads- of dorpsgezicht, monument of archeologische zone;
f) de waterwingebieden en de bijbehorende beschermingszones type I en II, vastgesteld ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-768b93a23df1679a7815870d (cited by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
g) het Vlaams Ecologisch Netwerk overeenkomstig het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
h) een volgens een plan van aanleg of ruimtelijk uitvoeringsplan vastgesteld erfgoedlandschap;
- "emissiegrenswaarde" : de massa, gerelateerd aan bepaalde specifieke parameters, de concentratie en/of het niveau van een emissie die gedurende een of meer vastgestelde perioden niet mogen worden overschreden. De emissiegrenswaarden voor de emissies van stoffen gelden op het punt waar de emissies de installatie verlaten en worden bepaald zonder rekening te houden met een eventuele verdunning;
- "milieukwaliteitsnorm" : alle eisen waaraan op een gegeven ogenblik in een bepaald milieucompartiment of een bepaald gedeelte daarvan moet worden voldaan conform deel 2 van dit besluit;
- "stof" : een chemisch element en de verbindingen daarvan, met uitzondering van radioactieve stoffen en genetisch gemodificeerde organismen en micro-organismen;
- "toezichthouder" : de persoon die krachtens titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid als toezichthouder is aangesteld;
- "voertuig": elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;
- "motorvoertuig": elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "aanhangwagen": elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- "vaartuig": elk middel van vervoer te water;
- "motorvaartuig": elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- "geïnstalleerde totale drijfkracht": het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek;
- "kunststof granulaat": een overkoepelende term voor granulaat, korrels, pellets, nurdles, vlokken, flakes, fluff en poeder, die uit kunststof vervaardigd zijn;
- "CMR": kankerverwekkend, mutageen en voor de voortplanting giftig, zoals gedefinieerd in de CLP-verordening;
- "CMR 1A": CMR-stof of CMR-mengsel van categorie 1A, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 1B": CMR-stof of CMR-mengsel van categorie 1B, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H340, H350 en H360;
- "CMR 2": CMR-stof of CMR-mengsel van categorie 2, zoals gedefinieerd in de CLP-verordening, namelijk CMR-stoffen die zijn voorzien van de gevarenaanduidingen H341, H351 en H361;
- betrokken publiek: het publiek, vermeld in artikel 2, 1°, van het decreet van 25 april 2014;
- REACH-verordening van 18 december 2006: verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie.
DEFINITIES AQUACULTUUR (Hoofdstuk 5.62)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-7cecbd5679aef46285dea741 (context by lk-60b6ea66-fabf-4ffb-88c5-7e124c7f3c58)

```text
1° aquacultuur : de kweek of teelt van aquatische organismen, waarbij technieken worden gebruikt om de aangroei van de betrokken organismen te verhogen tot boven de natuurlijke capaciteiten van het milieu. De organismen blijven in de hele fase van de kweek of de teelt, tot en met de oogst, eigendom van een natuurlijke persoon of rechtspersoon;
2° gesloten aquacultuurvoorziening : een op het land gelegen voorziening waar :
a) aquacultuur wordt bedreven in een aquatisch systeem met waterrecirculatie;
b) de lozingen pas na zeving en filtering of percolatie en behandeling in contact komen met open water om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en dat gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen;
c) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van factoren zoals roofdieren en overstroming worden voorkomen; zo moet de voorziening zich overeenkomstig een adequate beoordeling door de bevoegde autoriteiten op een veilige afstand van open water bevinden;
d) verliezen van gekweekte exemplaren of niet-doelsoorten en ander biologisch materiaal, met inbegrip van pathogenen, als gevolg van diefstal en vandalisme binnen de grenzen van de redelijkheid worden voorkomen;
e) de adequate verwijdering van dode organismen wordt gegarandeerd;
3° open aquacultuurvoorziening : een voorziening waar aquacultuur wordt bedreven in een aquatisch systeem dat niet van het natuurlijke watermilieu is gescheiden door barrières die de ontsnapping voorkomen van gekweekte exemplaren die kans maken op overleving en reproductie of van biologisch materiaal dat kans maakt op overleving en reproductie;
4° verordening aquacultuur : verordening nr. 708/2007 van de Raad van 11 juni 2007 inzake het gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur.
DEFINITIES BEDRIJFSINTERNE MILIEUZORG
(afdeling 4.1.9 van hoofdstuk 4.1.)
- "milieuprogramma": een beschrijving van de specifieke doelstellingen en activiteiten van een bedrijf met het oog op de verbetering van de milieubescherming op een bepaalde locatie, met inbegrip van een beschrijving van de maatregelen die zijn genomen of die worden overwogen om die doelstellingen te verwezenlijken en in voorkomend geval de voor de uitvoering van die maatregelen vastgestelde streefdata te bereiken;
- "locatie": elk terrein waarop industriële activiteiten onder controle van een bedrijf op een gegeven plaats worden uitgevoerd met inbegrip van de daarmee gepaard gaande of daarbij behorende opslag van grondstoffen, van bij-, tussen- en eindproducten en van afval en met inbegrip van de al dan niet vaste infrastructuur en uitrusting die met deze activiteiten gemoeid zijn;
- "bevoegde instantie": het Departement Omgeving;
- “EMAS-verordening van 25 november 2009”: verordening (EG) nr. 1221/2009 van het Europees Parlement en de Raad van 25 november 2009 inzake de vrijwillige deelneming van organisaties aan een communautair milieubeheer- en milieuauditsysteem (EMAS), tot intrekking van de Verordening (EG) nr. 761/2001 en van de Beschikkingen 2001/681/EG en 2006/193/EG van de Commissie;
DEFINITIES BESTE BESCHIKBARE TECHNIEKEN
1° BBT-conclusies: een document dat bestaat uit de delen van een BREF met de conclusies over BBT en technieken in opkomst, de beschrijving ervan, gegevens ter beoordeling van de toepasselijkheid ervan, de emissieniveaus en milieuprestatieniveaus die met die technieken geassocieerd worden, de inhoud van een milieubeheersysteem met inbegrip van benchmarks, de daarmee verbonden monitoring, de daarmee verbonden verbruiksniveaus en, in voorkomend geval, de toepasselijke terreinsaneringsmaatregelen;
2° BBT-referentiedocument, afgekort BREF : een document dat het resultaat is van de overeenkomstig artikel 13 van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) georganiseerde uitwisseling van informatie, dat opgesteld is voor welomschreven activiteiten en dat met name een beschrijving geeft van toegepaste technieken, huidige emissies en consumptieniveaus, technieken die in overweging worden genomen voor de bepaling van BBT, alsook BBT-conclusies en eventuele technieken in opkomst, met bijzondere aandacht voor de criteria, vermeld in bijlage 3.3 bij dit besluit;
3° beste beschikbare technieken, afgekort BBT : het meest doeltreffende en geavanceerde ontwikkelingsstadium van de activiteiten en exploitatiemethoden, waarbij de praktische bruikbaarheid van speciale technieken om in beginsel het uitgangspunt voor de emissiegrenswaarden en andere vergunningsvoorwaarden te vormen, is aangetoond, met het doel emissies en effecten op het milieu in zijn geheel te voorkomen, of als dat niet mogelijk blijkt, algemeen te beperken;
a) technieken : zowel de toegepaste technieken als de wijze waarop de installatie wordt ontworpen, gebouwd, onderhouden, geëxploiteerd en ontmanteld;
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-c2b1588c5d46554f59dd24b2 (cited by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
ART. 5.17.4.2.9. (vanaf 2025-01-01)
Naar aanleiding van de controle bij de plaatsing, vermeld in artikel 5.17.4.2.7, of de periodieke onderzoeken, vermeld in artikel 5.17.4.2.8, stellen de deskundigen of de erkend technicus een attest op waaruit ondubbelzinnig moet blijken of de houder en de installatie al dan niet voldoen aan de voorschriften van dit reglement. Het voormelde attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of erkende stookolietechnicus, die het onderzoek heeft uitgevoerd. De deskundige of erkende technicus ondertekent het voormelde attest.
Ze brengen op de vulleiding een duidelijk zichtbare en leesbare klever of plaat aan, waarop zijn erkenningsnummer, het jaartal en de maand van hetzij de controle bij de plaatsing hetzij de laatst uitgevoerde controle en van de volgende uit te voeren controle vermeld zijn.
De klever of plaat heeft de volgende kleur:
1° groen: als de houder en de installatie voldoen aan dit besluit en de geldende omgevingsvergunning of aktename;
2° oranje: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, maar de vastgestelde gebreken geen aanleiding kunnen geven tot verontreiniging buiten de houder;
3° rood: als de houder en de installatie niet voldoen aan dit besluit of de geldende omgevingsvergunning of aktename en de vastgestelde gebreken aanleiding kunnen geven of hebben gegeven tot verontreiniging buiten de houder, of als na een periode van maximaal zes maanden met oranje label of plaat bij de houder en de installatie nog altijd dezelfde gebreken worden vastgesteld.
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (cited by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (context by lk-6384ae63-20f5-42c1-bdef-fa16c03fe4c7)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

