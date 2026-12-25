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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a

- inputSha256: `6bca2d78125e488228d1b4ee919c16b2c5becd2571c87b4da74bd72f488b0d15`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f38329aab915112d57ae989 (context), flemish-vlarem-ii-1995/p-101f5dba5413be6563c20ff9 (cited), flemish-vlarem-ii-1995/p-3d84d8dca872a099792e8b27 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a","kind":"financial","title":"Landfill charge cost components","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"1° alle kosten voor de inrichting en de exploitatie van de stortplaats"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"2° de kosten voor het stellen van de financiële zekerheid;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-101f5dba5413be6563c20ff9","versionStart":"2009-03-01","quote":"3° de kosten voor het sluiten en de nazorg."}],"actor":{"text":"Landfill operator","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Ensure disposal charges cover at least all establishment and operation costs, financial security costs, and closure and aftercare costs.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10

- inputSha256: `c713f6da393056a700ecfe672334b1f491531dd9b3821482cad622991764939a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (cited), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10","kind":"obligation","title":"VLAREM II art. 5.53.6.1.4 (construction dewatering): besides the art. 5.53.3.1 meter, measuring devices allow the volume of dewatering water that cannot be returned to the aquifer and the volume put to useful use to be determined per aquifer, using an art. 5.53.3.2 meter unless the permit states otherwise; a venting system on surface pumps is not a tapping point if unused connections are sealed leak-tight and open parts are covered with an attached grid of at most 50 x 50 mm or an equivalent","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"ART 5.53.6.1.4. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Provides measuring devices so that, per aquifer, the volume not returned and the volume put to useful use can be determined.","evidenceIds":["e3"]},"exceptions":[{"text":"A venting system of above-ground pumps is not treated as a tapping point if unused connection points are closed leak-tight and open parts are covered with an attached grid with openings of at most 50 x 50 mm or an equivalent.","evidenceIds":["e4"]},{"text":"The permit may allow another type of meter.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.4 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03

- inputSha256: `3d36e3bb8a7c491431debdc02c6f5dcd1eb9a5955e8c3aeab788998a1f8ad8ac`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","kind":"deadline","title":"OVAM landfill derogation permits reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1."}],"actor":{"text":"OVAM","evidenceIds":["e1","e2"]},"action":{"text":"Prepare a report on permits issued under article 5.2.4.1.6 §2 and transmit reports to the European Commission through the appropriate channels.","evidenceIds":["e1","e2"]},"timing":[{"text":"Report annually; transmit every three years.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23

- inputSha256: `2040cba14b4bfeab0a4e17cca0d8dbaec7aab795412fad0fd1959f8fcbada5b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4b08715ed4bd524d9b88f20f (context), flemish-vlarem-ii-1995/p-17b38cddffbcef15d0b4da57 (cited), flemish-vlarem-ii-1995/p-b2ac177a99e0aaeb7383776e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23","kind":"obligation","title":"Funeral facility separate activity rooms","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17b38cddffbcef15d0b4da57","versionStart":"2010-03-05","quote":"§ 4. De inrichting wordt uitsluitend gebruikt voor het bewaren en opbaren van lijken. Elke andere activi­teit die verband houdt met de begrafenison­derneming dient in lokalen te gebeu­ren die niet in recht­streekse verbin­ding staan met de lokalen vermeld in § 1, sub 2° en sub 3°."}],"actor":{"text":"Operator of funeral facility","evidenceIds":["e1"]},"action":{"text":"Use facility only for preservation and laying out of bodies; other funeral business activities must occur in rooms without direct connection to the specified §1 rooms.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27

- inputSha256: `fd309d91b430401a7393194a905144c7446ee1a0bdd01dae6716e8191e9d3585`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71a5cd3ca7099c51655d3138 (context), flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (cited), flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27","kind":"obligation","title":"Wood preservation post-vacuum","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a672e2bbb41219d98cbca47","versionStart":"2009-09-07","quote":"Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen."}],"actor":{"text":"Operator performing wood preservation within article 5.19.2.3.5 scope","evidenceIds":["e1"]},"action":{"text":"Apply a post-vacuum after actual wood preservation.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b

- inputSha256: `f481f1c0411aa462529456a504179c1e31ac5d0ba365207d02478a93db0c628c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2e50cef0a6e66de6549382e1 (context), flemish-vlarem-ii-1995/p-1a6cb9a1435e28069e6c1553 (cited), flemish-vlarem-ii-1995/p-126aea1bd03615119ea944ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b","kind":"deadline","title":"Monolandfill aftercare minimum duration","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a6cb9a1435e28069e6c1553","versionStart":"2009-03-01","quote":"§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben."}],"actor":{"text":"Party responsible for monolandfill aftercare","evidenceIds":["e1"]},"action":{"text":"Provide aftercare for the stated minimum period starting on the date of the supervisory authority report establishing final completion.","evidenceIds":["e1"]},"conditions":[{"text":"Permit authority may extend at the request of supervisory authority or OVAM based on the stated environmental and landfill factors.","evidenceIds":["e1"]}],"timing":[{"text":"At least 30 years.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6

- inputSha256: `282b608a7b3ec10bdeec087a59608ca508ecd54ce7c166f8a8c433415ddf9180`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (cited), flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6","kind":"threshold","title":"VLAREM II annex 1, rubric 53.5 with the rubric 53 exception c (version from 3 November 2026 to 25 September 2027): dewatering needed to make or keep constructions or grounds usable, or to maintain constructions on the site (for example a permanent basement or car-park pump), is not classified outside protection zone type III up to 150 m³ net a year; otherwise it is class 3 above 150 m³ up to 5,000 m³ a year, class 2 above 5,000 m³ up to 30,000 m³ and class 1 above 30,000 m³, and for the operation of public roads, tunnels or public-transport infrastructure class 3 up to 30,000 m³ and class 2 above","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"1° | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer\n| a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | 3\n| b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | 2 | W"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°\n| | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | 3\n| | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N\n| | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N"},{"id":"e7","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"}],"actor":{"text":"The operator of a dewatering that keeps a construction or ground usable or allows maintenance of constructions on the site (normally the owner or user of the building; a contractor only where it operates the pump).","evidenceIds":["e3"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (classes 2 and 1) for such dewatering according to its net pumped flow, unless the exception for at most 150 m³ a year outside protection zone type III applies.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"The subrubric includes useful use of dewatering water up to 5,000 m³ a year and returning dewatering water to the ground.","evidenceIds":["e4"]},{"text":"Subrubric 53.5, 1° covers dewatering for the operation of public roads (including tunnels) or public-transport infrastructure; 3° covers other purposes than 1° and 2° (2° concerns mining-subsidence areas, not claimed here).","evidenceIds":["e5","e6"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, form one environmental-technical unit (art. 1.1.2), not the flow of a single pump or well.","evidenceIds":["e9"]}],"exceptions":[{"text":"Outside protection zone type III, a dewatering with a net pumped flow of at most 150 m³ a year needed to make or keep constructions or grounds usable or to maintain constructions on the site is not classified, for other applications than those classified in 53.5, 1° or 2°.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Other purposes (3°): more than 150 m³ up to 5,000 m³ a year class 3; more than 5,000 m³ up to 30,000 m³ a year class 2; more than 30,000 m³ a year class 1.","evidenceIds":["e6"]},{"text":"Public roads, tunnels and public-transport infrastructure (1°): up to 30,000 m³ a year class 3; more than 30,000 m³ a year class 2.","evidenceIds":["e5"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit) are read from each row; the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Distinct from subrubric 53.2 (dewatering technically needed for carrying out works or laying utilities), whose classes are recorded in lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d; whether a pump left in a finished building is 53.2 or 53.5 depends on the facts and was not determined here. The sectoral conditions for 53.5 (arts. 5.53.6.1/1.x) were researched in P1-090.","Read as context but not claimed: subrubric 53.5, 2° (water management in mining-subsidence areas).","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-1e20de52-7da9-406b-a457-2687c9e62d0c

- inputSha256: `6a49e3cc496d586e9c9bfe92fb68204225d0c312d73548214c41649b77b8d001`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","kind":"prohibition","title":"Archived underground waste disposal separation from mining","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten."}],"actor":{"text":"Party responsible for underground waste storage","evidenceIds":["e1"]},"action":{"text":"Only store waste in underground facilities entirely separate from mining activities; do not accept waste containing or capable of generating hazardous substances harmful to human health as stated.","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."]}
```

## lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d

- inputSha256: `4138163345048c8f06b0463d2eee20f522555d52bf84a911c06365dfa28da1a3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e5f6f53b998938b8706f8122 (context), flemish-vlarem-ii-1995/p-1e581bf262950539f4b08be0 (cited), flemish-vlarem-ii-1995/p-5aed7b51b6bc0391ee11c99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d","kind":"obligation","title":"Bathing water improvement measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e581bf262950539f4b08be0","versionStart":"2008-05-15","quote":"De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als \"uitstekend\" of \"goed\" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste \"aanvaardbaar\" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties."}],"actor":{"text":"Competent authorities and VMM","evidenceIds":["e1"]},"action":{"text":"Take realistic and proportionate appropriate measures to increase good and excellent bathing waters; VMM oversees timely action and may initiate or propose measures.","evidenceIds":["e1"]},"timing":[{"text":"Historical target: all bathing waters at least sufficient at end of 2015.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."]}
```

## lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7

- inputSha256: `d2d6495c06ca9a332b53a2546d92280f893e46d0f1bbc3d6c579c9f127df430d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (context), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (cited), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (cited), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7","kind":"obligation","title":"VLAREM II arts. 5.53.6.1/2.2 and 5.53.6.1/2.3 (drainage, subrubric 53.3, version from 6 October 2024): unless the permit states otherwise, a drainage built from 1 July 2025, or whose underground construction is completely renewed from that date, is built so that the discharge of soil and groundwater can be controlled according to the use of the land and completely stopped, and no more and no longer than necessary is drained; this applies only in areas designated by the Flemish minister on slope, permeability and groundwater supply; drainages of subrubric 53.3 need no flow meter","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4026e9f42b4fc21cec648144","versionStart":"2024-10-06","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"ART 5.53.6.1/2.2. (vanaf 2024-10-06)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea4f02aaa79d9a12b535ce6c","versionStart":"2024-10-06","quote":"Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:\n1° hellingsgraad;\n2° doorlatendheid;\n3° grondwateraanvoer."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."}],"actor":{"text":"Operator (and, in practice, the installer) of a drainage classified under subrubric 53.3.","evidenceIds":["e1","e3"]},"action":{"text":"Builds the drainage so that the discharge of soil and groundwater can be controlled and completely stopped, and drains no more and no longer than necessary for the intended use.","evidenceIds":["e3"]},"conditions":[{"text":"Only within areas the Flemish minister designates, on advice of the VMM groundwater entity, on the criteria slope, permeability and groundwater supply.","evidenceIds":["e4"]}],"exceptions":[{"text":"The permit may provide otherwise.","evidenceIds":["e3"]},{"text":"By derogation from art. 5.53.3.1, no measuring device is required for subrubric 53.3 drainages.","evidenceIds":["e5"]}],"timing":[{"text":"Drainages built, or whose underground construction is completely renewed, from 1 July 2025.","evidenceIds":["e3"]},{"text":"Article versions from 6 October 2024.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/2.2 and 5.53.6.1/2.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Whether the minister has designated any areas, and where, was not checked; without a designation the first subparagraph does not apply. The rubric 53.3 text is in VLAREM I and was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-7f38329aab915112d57ae989 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.3bis.1.37. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-101f5dba5413be6563c20ff9 (cited by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.5.1.2. (vanaf 2009-03-01)
Kosten van het storten
De exploitant draagt er zorg voor dat minimaal de volgende kosten worden aangerekend voor het storten van de afvalstoffen op de stortplaats :
1° alle kosten voor de inrichting en de exploitatie van de stortplaats
2° de kosten voor het stellen van de financiële zekerheid;
3° de kosten voor het sluiten en de nazorg.
```

### flemish-vlarem-ii-1995 p-3d84d8dca872a099792e8b27 (context by lk-101f5dba-5413-4e65-b3c2-0ff9b8d51c1a)

```text
ART. 5.2.5.2.3. (vanaf 2009-03-01)
Verificatie ter plaatse
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (cited by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (context by lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-e8341ff4854a270e65b9cc72 (context by lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03)

```text
ART. 7.3.0.4. (vanaf )
De Vlaamse minister is belast met de uit­voe­ring van dit be­sluit.
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (cited by lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (context by lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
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

### flemish-vlarem-ii-1995 p-71a5cd3ca7099c51655d3138 (context by lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27)

```text
ART. 5.19.2.2.3. (vanaf 2009-09-07)
Bij het gebruik van carbolineum of creosoot als houtverduurzamingsproduct is drenken of dompelen bij atmosferische druk verboden.
```

### flemish-vlarem-ii-1995 p-1a672e2bbb41219d98cbca47 (cited by lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27)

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

### flemish-vlarem-ii-1995 p-9cae96df4ab86f46dc7c5af2 (context by lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995 p-2e50cef0a6e66de6549382e1 (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
ART. 5.2.5.6.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-1a6cb9a1435e28069e6c1553 (cited by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 1. De periode van nazorg voor de monostortplaats bedraagt ten minste 30 jaar. De periode van nazorg vangt aan op datum van het proces-verbaal van de toezichthoudende overheid houdende vaststelling van de definitieve afwerking van de monostortplaats. De vergunningverlenende overheid kan de periode van nazorg verlengen op verzoek van de toezichthoudende overheid of van de Openbare Vlaamse Afvalstoffenmaatschappij en op basis van de evolutie van de grondwaterkwaliteit, het gedrag van de stortplaats, zettingen, de vorming van percolaat of stortgassen, of andere gebeurtenissen die een nadelige invloed op het milieu hebben.
```

### flemish-vlarem-ii-1995 p-126aea1bd03615119ea944ab (context by lk-1a6cb9a1-435e-4806-ae6c-1553a7c49b1b)

```text
§ 2. De nazorgactiviteiten omvatten minstens de volgende punten :
1° de instandhouding en het onderhoud van de volgende infrastructuur : de omheining en toegangspoorten; de wegenis op het afgewerkte terrein;
2° het beheer van de begroeiing;
3° de regelmatige controle van de toestand van de afwerkingslagen, stortdijken en taluds eventuele zettingen en erosie na te gaan, met inbegrip van eventuele herstelwerkzaamheden;
4° de instandhouding en het onderhoud van de drainagesystemen met inbegrip van het afpompen en het zuiveren van het nog gevormde percolaat;
5° de instandhouding, het onderhoud en de exploitatie van de ontgassingsinfrastructuur, met inbegrip van de gasfakkel;
6° de instandhouding en het onderhoud van de meetputten voor grondwater met inbegrip van het uitvoeren van de in de vergunning opgelegde controles en metingen;
7° de jaarlijkse rapportering zoals opgelegd in de vergunning.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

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

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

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

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (cited by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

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

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

```text
1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | 3
| b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
2° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 2 | W | N
| 3° | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 1 | W | N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
1° | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 3
b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | 2 | T, W | N
| c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | 3
2° | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | 2 | T, W | N
3° | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
1° | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | 1 | W | N
2° | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
```

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-1e20de52-7da9-406b-a457-2687c9e62d0c)

```text
Er is een diepgaand onderzoek naar de hydraulische eigenschappen nodig om het stroompatroon van het grondwater in de omringende lagen te beoordelen op basis van informatie over de hydraulische geleidbaarheid van de gesteentemassa, scheuren en de hydraulische gradiënten.
1.2.4. Geochemische beoordeling
Er is diepgaand onderzoek naar de samenstelling van het gesteente en het grondwater nodig voor een beoordeling van de huidige samenstelling van het grondwater en de mogelijke ontwikkeling daarvan in de tijd, de aard en hoeveelheid van scheuren opvullende mineralen, alsmede een kwantitatieve
mineralogische beschrijving van het opberggesteente. Het effect van variabiliteit op het geochemische systeem dient te worden beoordeeld.
1.2.5. Beoordeling van het effect op de biosfeer
Er is onderzoek nodig naar de biosfeer waarop de ondergrondse opslagplaats effect zou kunnen hebben. Er zijn referentiestudies nodig om plaatselijke natuurlijke achtergrondniveaus van relevante stoffen te definiëren.
1.2.6. Beoordeling van de operationele fase
Voor de operationele fase dient de analyse het volgende aan te tonen :
1. de stabiliteit van de onderaardse ruimten overeenkomstig punt 1.2.2;
2. er is geen onaanvaardbaar risico dat er een route ontstaat van de afvalstoffen naar de biosfeer;
3. er zijn geen onaanvaardbare risico's die van invloed zijn op de exploitatie van de opslagplaats.
Tegelijk met het aantonen van de operationele veiligheid moet een systematische analyse van de exploitatie van de opslagplaats worden gemaakt op basis van specifieke gegevens over de afvalboekhouding, het beheer van de voorziening en het exploitatieplan. Aangetoond dient te worden
dat de afvalstoffen niet op een zodanige chemische of fysische wijze met het gesteente zullen reageren dat de sterkte en dichtheid van het gesteente kunnen worden aangetast en de opslagplaats zelf in gevaar kan worden gebracht. Om deze redenen mogen, naast de krachtens artikel 5, lid 3, van de richtlijn afvalstoffen uitgesloten afvalstoffen, afvalstoffen die onder de opslagomstandigheden(temperatuur, vochtigheid) spontaan kunnen ontbranden, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels niet worden aanvaard.
Nagegaan dient te worden welke specifieke incidenten in de operationele fase kunnen leiden tot het ontstaan van een route tussen de afvalstoffen en de biosfeer. De verschillende typen potentiële operationele risico's dienen in specifieke categorieën te worden ondergebracht. De mogelijke effecten ervan dienen te worden beoordeeld. Aangetoond dient te worden dat er geen onaanvaardbaar risico bestaat dat de opslagplaats zodanig deformeert dat er een verbinding met de biosfeer kan ontstaan.
Er dient te worden gezorgd voor maatregelen voor noodsituaties.
1.2.7. Langetermijnbeoordeling
Teneinde aan de doelstellingen van duurzaam storten te voldoen, moet de risicobeoordeling ook betrekking hebben op de lange termijn. Er dient met zekerheid te worden vastgesteld dat er na beëindiging van de actieve exploitatie van de ondergrondse opslagplaats ook op lange termijn geen routes naar de biosfeer ontstaan.
Ten aanzien van de barrières van de ondergrondse opslaglocatie (bijvoorbeeld de kwaliteit van de afvalstoffen, aangelegde structuren, aanaarding en afdichting van schachten en boorgaten), het gedrag van het opberggesteente, de omringende lagen en de deklaag is een kwantitatieve langetermijnbeoordeling nodig op basis van voor de opslagplaats specifieke gegevens of voldoende voorzichtige veronderstellingen. Daarbij dient rekening te worden gehouden met de geochemische en geohydrologische omstandigheden zoals de grondwaterstroom (zie de punten 1.2.3 en 1.2.4), de doeltreffendheid van de barrière, de natuurlijke binding aan de grond alsmede de uitloging van de gestorte afvalstoffen.
De veiligheid op lange termijn van een ondergrondse opslagplaats dient te worden aangetoond door middel van een veiligheidsbeoordeling. Deze dient een beschrijving te omvatten van de begintoestand op een nauwkeurig omschreven tijdstip (bijvoorbeeld het tijdstip van sluiting) gevolgd door een scenario van belangrijke veranderingen die in de loop van de geologische tijd zijn te verwachten. Ten slotte moeten de gevolgen van het vrijkomen van relevante stoffen uit de ondergrondse opslagplaats worden beoordeeld voor verschillende scenario's waarin rekening wordt gehouden met de mogelijke langetermijnontwikkeling van de biosfeer, de geosfeer en de ondergrondse opslagplaats.
Bij de beoordeling van de langetermijnrisico's van afvalstortplaatsen dient geen rekening te worden gehouden met stutten en de bekleding van de onderaardse ruimten vanwege de beperkte levensduur ervan.
```

### flemish-vlarem-ii-1995 p-1e20de527da9e06bf4572687 (cited by lk-1e20de52-7da9-406b-a457-2687c9e62d0c)

```text
1.2.8. Milieueffectbeoordeling van de oppervlakte-ontvangstfaciliteiten
Hoewel de op de opslaglocatie aanvaarde afvalstoffen wellicht bestemd zijn voor ondergrondse verwijdering, dienen ze alvorens hun eindbestemming te bereiken aan het oppervlak te worden gelost, getest en mogelijk opgeslagen. De ontvangstfaciliteiten dienen zodanig te worden ontworpen en geëxploiteerd dat schade aan de gezondheid van de mens en het plaatselijke milieu wordt voorkomen. Ze moeten aan dezelfde eisen voldoen als alle andere ontvangstfaciliteiten voor afvalstoffen.
1.2.9. Beoordeling van overige risico's
Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten. Aanvaarding van afvalstoffen is niet toegestaan als deze gevaarlijke stoffen bevatten of kunnen doen ontstaan die de gezondheid van de mens kunnen schaden, zoals ziektekiemen van besmettelijke ziekten.
2. AANVAARDINGSCRITERIA VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
2.1. Uitgesloten afvalstoffen
In het licht van de punten 1.2.1-1.2.8 is het niet toegestaan afvalstoffen die na storting ongewenste fysische, chemische of biologische veranderingen kunnen ondergaan, in ondergrondse opslagplaatsen te aanvaarden. Hierbij gaat het om de volgende afvalstoffen :
a) afvalstoffen, genoemd in artikel 5, lid 3, van de richtlijn afvalstoffen;
b) afvalstoffen en houders die onder de opslagomstandigheden met water of met het opberggesteente kunnen reageren, wat kan leiden tot :
- een verandering in het volume;
- het ontstaan van ontvlambare of toxische of explosieve stoffen of gassen; of
- andere reacties die de operationele veiligheid en/of de integriteit van de geologische barrière kunnen aantasten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in verenigbaarheidsgroepen worden ingedeeld; de verschillende groepen moeten in de opslagplaats fysiek gescheiden blijven.
c) afvalstoffen die biologisch afbreekbaar zijn;
d) afvalstoffen die een penetrante geur hebben;
e) afvalstoffen die een gas-luchtmengsel kunnen voortbrengen dat toxisch of explosief is; dit geldt in het bijzonder voor afvalstoffen die :
- toxische gasconcentraties teweegbrengen vanwege de partiële druk van hun bestanddelen;
- bij verzadiging binnen een houder concentraties vormen die hoger zijn dan 10 % van de concentratie die met de onderste explosiegrens overeenkomt;
f) afvalstoffen met onvoldoende stabiliteit om aan de geomechanische omstandigheden te beantwoorden;
g) afvalstoffen die onder de opslagomstandigheden ontvlambaar zijn of ontvankelijk zijn voor zelfontbranding, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels;
```

### flemish-vlarem-ii-1995 p-fa2203a8e7942053626ee5ad (context by lk-1e20de52-7da9-406b-a457-2687c9e62d0c)

```text
h) afvalstoffen die ziektekiemen van besmettelijke ziekten bevatten of kunnen doen ontstaan (reeds bepaald in artikel 5, lid 3, onder c), van de richtlijn afvalstoffen).
2.2. Lijsten van afvalstoffen die geschikt zijn voor ondergrondse opslagplaatsen
Inerte afvalstoffen, gevaarlijke en niet gevaarlijke afvalstoffen, die niet krachtens 2.1 en 2.2 zijn uitgesloten, kunnen geschikt zijn voor ondergrondse opslagplaatsen.
De lidstaten kunnen lijsten opstellen van afvalstoffen die aanvaardbaar zijn in ondergrondse opslaginstallaties in overeenstemming met de klassen, vermeld in artikel 4 van de richtlijn afvalstoffen.
2.3. Risicobeoordeling van specifieke opslagplaatsen
Aanvaarding van afval op een bepaalde opslagplaats moet worden onderworpen aan een voor die opslagplaats specifieke risicobeoordeling.
De in punt 1.2 beschreven beoordelingen voor de op een ondergrondse opslagplaats te aanvaarden afvalstoffen dienen aan te tonen dat de mate van isolering van de biosfeer aanvaardbaar is. Aan de criteria dient onder opslagomstandigheden te worden voldaan.
2.4. Aanvaardbaarheidsvoorwaarden
Afvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten.
Afvalstoffen die met elkaar kunnen reageren, moeten worden gedefinieerd en in categorieën worden ingedeeld; de verschillende categorieën moeten in de opslagplaats fysiek gescheiden blijven.
3. AANVULLENDE OVERWEGINGEN : ZOUTMIJNEN
3.1. Belang van de geologische barrière
In de veiligheidsfilosofie voor zoutmijnen vervult het gesteente dat de afvalstoffen omgeeft, een dubbele rol :
- het fungeert als opberggesteente waarin de afvalstoffen worden ingekapseld.
- samen met de boven- en onderliggende ondoordringbare gesteentelagen (bijvoorbeeld anhydriet) werkt het gesteente als een geologische barrière, die is bedoeld om te voorkomen dat grondwater in de stortplaats binnendringt en om waar nodig te voorkomen dat vloeistoffen of gassen uit het opslaggebied ontsnappen. Schachten of boorgaten die door de geologische barrière heen gaan, moeten tijdens de exploitatie zijn afgedicht om binnendringing van water te voorkomen en moeten na beëindiging van de exploitatie van de stortplaats hermetisch worden afgesloten. Als de winning van mineralen langer doorgaat dan de exploitatie van de stortplaats, moet het stortgebied na beëindiging van de exploitatie worden afgedicht met een hydraulisch ondoordringbare dam die dient te worden gebouwd aan de hand van de berekende hydraulische bedrijfsdruk die met de diepte overeenkomt, zodat water dat in de nog geëxploiteerde mijn sijpelt, niet in het stortgebied kan doordringen.
- bij opslag in zoutmijnen wordt ervan uitgegaan dat het zout volledige insluiting biedt. De afvalstoffen zullen alleen met de biosfeer in contact komen bij een calamiteit of een gebeurtenis in de geologische tijd, zoals een aardverschuiving of erosie (bijvoorbeeld ten gevolge van het stijgen van de zeespiegel).
De kans dat de afvalstoffen tijdens de opslag veranderen, moet gering zijn. De gevolgen van dergelijke rampscenario's moeten in aanmerking worden genomen.
3.2. Langetermijnbeoordeling
Het aantonen van de veiligheid op lange termijn van de ondergrondse opslag in zoutgesteente dient voornamelijk te geschieden door het aanwijzen van zoutgesteente als de barrière. Zoutgesteente voldoet aan de eis dat het ondoordringbaar is voor gassen en vloeistoffen, dat het in staat is de afvalstoffen vanwege zijn convergente gedrag te omsluiten en dat het de afvalstoffen aan het einde van het transformatieproces geheel afsluit.
Het convergente gedrag van het zoutgesteente is derhalve niet in tegenspraak met de eis dat de onderaardse ruimten tijdens de exploitatiefase stabiel moeten zijn. De stabiliteit is van belang om de operationele veiligheid te waarborgen en de integriteit van de geologische barrière voor onbepaalde tijd te handhaven, zodat de biosfeer blijvend wordt beschermd. De afvalstoffen moeten permanent van de biosfeer worden geïsoleerd. Gecontroleerde verzakking van de deklaag of andere defecten die na verloop van lange tijd optreden, zijn alleen aanvaardbaar als kan worden aangetoond dat zich uitsluitend breukvrije transformaties zullen voordoen, dat de integriteit van de geologische barrière gehandhaafd blijft en dat er geen routes ontstaan waarlangs water in contact kan komen met de afvalstoffen of waarlangs afvalstoffen of bestanddelen ervan naar de biosfeer kunnen migreren.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (context by lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-1e581bf262950539f4b08be0 (cited by lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d)

```text
ART. 2.3.7.3.3. (vanaf 2008-05-15)
De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als "uitstekend" of "goed" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste "aanvaardbaar" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties.
```

### flemish-vlarem-ii-1995 p-5aed7b51b6bc0391ee11c99b (context by lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d)

```text
ART. 2.3.7.4.1. (vanaf 2008-05-15)
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (cited by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (cited by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c8eb700680193220d0870d35 (context by lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7)

```text
ART. 5.53.6.2.1. (vanaf 2025-04-08)
Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, en rubriek 53.6, 2°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

