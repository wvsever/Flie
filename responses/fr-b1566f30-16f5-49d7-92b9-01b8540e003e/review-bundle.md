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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at ce29bdb9cd11a2a745613fac34d7a5d2a1d1378c"
 }
]
```

## lk-0e36440c-21fd-4a27-816b-95aec6f18c8e

- inputSha256: `72a1a573312833a775840f9336fb9cc096e589364aaacfe672f1aaf61c623de3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e36440c-21fd-4a27-816b-95aec6f18c8e","kind":"obligation","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): clay plugs at the separating layers or cementing of the space between the inserted pipes and the borehole wall is mandatory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Place clay plugs at the level of the separating layers, or cement the space between the inserted pipes and the wall of the borehole (alternatives; one of them is mandatory).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed for the listed uses or maintenance of structures or sites; and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026).","evidenceIds":["e7","e2"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone.","evidenceIds":["e8","e2"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under part 6: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-df018c77-af11-41cb-8d6b-fc47c68560c7 and lk-f55b626d-3033-44ed-8e1b-583cfce84d88.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, third sentence (clay plugs or cementing)."}]}
```

## lk-15694e69-38aa-4299-8663-5f19ae70dda4

- inputSha256: `aca4bb68796ff3df95f88f12e41cb807679040e8a21b8461c8f52d18d5b5d8dd`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15694e69-38aa-4299-8663-5f19ae70dda4","kind":"threshold","title":"VLAREM II art. 4.4.1.2, b) (classified installations in air protection zones): liquid fuel for heating buildings contains at most 1 % sulphur by weight, whatever its type","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Use only liquid fuel with a sulphur content of at most 1 % by weight for heating buildings, whatever the type of liquid fuel.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Sulphur content of liquid fuel: at most 1 % of the weight (inclusive maximum).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5 and lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, b) (sulphur in liquid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}]}
```

## lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c

- inputSha256: `e35ab7501c0f616877437e57fbea54e54ce2498b2ac64c636281e17f71280284`
- dependencyDigests: `{"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc": "831706f3f7a8b99a198061e9c557567a7d45b38bec2c960b69b53e0545486d56"}`
- passages: flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-a18d37738d655e332f8a2a0e (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c","kind":"prohibition","title":"VLAREM II art. 5.16.4.2.1, 1° (installations of subrubric 16.4): movable containers for compressed, liquefied or dissolved gases may not be filled above the permitted load","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:\n1° boven de toegelaten lading te vullen;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2baa2427b24a0171c9ae06fb","versionStart":"2015-06-01","quote":"Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.2.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 that fills movable gas containers. The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2"]},"action":{"text":"Do not fill movable containers filled or intended to be filled with compressed, liquefied or dissolved gases above the permitted load.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e3"]},{"text":"Subsection 5.16.4.2 also applies to the movable containers present or stored in the stores of dangerous gases in movable containers that art. 5.17.3.2.11 covers (version from 1 June 2015).","evidenceIds":["e4"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e5"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The permitted load and the product rules are set by other instruments, which were not read. Transport rules (ADR) and pressure-equipment rules were not checked.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000020; scope, exclusion and the extension of art. 5.17.3.2.11 added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000020","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.2.1, 1° (permitted load)."},{"type":"DEPENDS_ON","target":"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc","evidenceIds":["e4"],"note":"Art. 5.17.3.2.11 extends subsection 5.16.4.2 to the containers in the gas stores described in the target."}]}
```

## lk-2459b341-61ec-4221-8c61-a9434a0eebd4

- inputSha256: `5e08978a0725239cf83c6316d201b1188146b42c3d708927a7ace0c5912eebe4`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "c08cd1d0005666a8b157e17812ad46447b5e8136685ee2b8fe77e6a75ff3f5d7"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (context), flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (context), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (cited), flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2459b341-61ec-4221-8c61-a9434a0eebd4","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 2° (class 1 installations for building materials and mineral products): no operation with business buildings or storage areas less than 100 m from a residential area; not for existing installations, and a permit may deviate for ceramic products","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-440a23799222a08235b5ab85","quote":"[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dceb3596d9425eb3e4682ad","quote":"[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e1"]},"action":{"text":"Do not operate the installation if its business buildings or storage areas lie less than 100 m from a residential area (woongebied).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e1"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e4","e5"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e6"]},{"text":"For the installations of section 5.30.1 (subrubrics 20.3.5, 30.2.1° and 30.9) the distance rule applies unless the permit provides otherwise (art. 5.30.1.2).","evidenceIds":["e7","e8"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e9"]}],"quantities":[{"text":"Less than 100 m from a residential area is prohibited (strict: exactly 100 m is allowed).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from spatial planning rules that were not read.","Art. 5.30.1.2 is also the subject of lk-6dceb359-6d94-45eb-be46-82adb8d51c00. The location rule of point 1° is the separate record lk-a6750baf-7438-4b82-93de-b90df731c9ab.","Section 5.30.1 also names subrubric 20.3.5, which § 1 of art. 5.30.0.2 does not list; whether class 1 is then still required is not settled by the text.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000024; § 2 exception, chapter exclusions and the permit deviation for ceramic products added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e2"],"note":"Atomic successor: art. 5.30.0.2 § 1, 2° (distance)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e6"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."}]}
```

## lk-276fa364-6fcc-48a3-a368-3c26e0304f33

- inputSha256: `2368dcbae4b45992d78b9fd634f0fb7bb4d40a4039fed5e34ccc7a20e31a20f6`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16"}`
- passages: flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-34e0627868d6a6683164dae7 (cited), flemish-vlarem-ii-1995/p-e0bc58555fbbb6bf7b895d74 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (cited), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-276fa364-6fcc-48a3-a368-3c26e0304f33","kind":"prohibition","title":"VLAREM II art. 5.16.4.3.1 § 7, second paragraph (filling centres for movable LPG containers): with forced ventilation, filling may only take place while the mechanical ventilation system is running","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34e0627868d6a6683164dae7","quote":"In geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34e0627868d6a6683164dae7","quote":"§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2901c5de158e68d05139612","quote":"§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 7 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not carry out filling operations unless the mechanical ventilation system is in operation.","evidenceIds":["e1"]},"conditions":[{"text":"The filling post is installed in a room.","evidenceIds":["e4"]},{"text":"The room has forced ventilation.","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e5"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e6"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e9"]},{"text":"A filling installation under a canopy, with or without a wall on a single side, counts as a filling post in the open air (§ 3), so this rule for rooms does not cover it.","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The first paragraph (effective ventilation and floor-level openings) is the separate record lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b.","§§ 4 and 5 (p-ea26e5b91cc1b5abae5f619b, p-10aaa2c61c4bdef3aaa03ef6) extend the conditions for filling posts to places with degassing, other gas-releasing work, pumps, compressors and devices. Whether this prohibition, which speaks only of filling operations, then also covers that other work is not settled by the text.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000021; stated as a prohibition with its own trigger, scope and filling-post definition added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000021","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.3.1 § 7, second paragraph (filling only while forced ventilation runs)."},{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e7","e8"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a

- inputSha256: `5c29c0f14a9296a808fcac74c6fd9278f27bf14abf1c1e204e71d7609ba78c98`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16", "lk-b409baf7-dc52-459d-92e5-d08604d27107": "b6f6fdb0df7c457b1db946e5da4ed63b2e4fae40bf77ebc2397d34dcbc6b5714"}`
- passages: flemish-vlarem-ii-1995/p-b284926b546801ce1f27dda8 (context), flemish-vlarem-ii-1995/p-1ed03c5cc9766e97797175b3 (cited), flemish-vlarem-ii-1995/p-141d075708fe6a7a8c356640 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a","kind":"prohibition","title":"VLAREM II art. 5.16.4.3.3 § 1, second sentence (filling centres for movable LPG containers): inside the enclosure around the filling posts it is prohibited to smoke, enter with glowing objects, make fire or leave easily combustible material","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ed03c5cc9766e97797175b3","quote":"In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ed03c5cc9766e97797175b3","quote":"§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.3. (... - ...)"}],"actor":{"text":"Anyone inside the enclosed zone of a filling centre for movable LPG containers. The sentence is worded impersonally and names no addressee; that the operator must enforce it is an inference from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Within the enclosure, do not smoke, enter with glowing objects, make fire or leave wood, shavings or other easily combustible material, dried grass included.","evidenceIds":["e1"]},"conditions":[{"text":"The zone is the area inside the enclosure that surrounds the filling posts and the other spaces of art. 5.16.4.3.1.","evidenceIds":["e4","e1"]},{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e5"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e6"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e7","e8"]},{"text":"The 'other spaces' of art. 5.16.4.3.1 are: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e11"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.3 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e12"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.3 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The enclosure itself is the separate record lk-b409baf7-dc52-459d-92e5-d08604d27107. The four prohibitions share one zone and one addressee and are kept together.","§§ 2 to 5 of the article are not claimed here: notices and locked doors at the entrances, building materials in the zone, equipotential bonding and the limit on vehicles in the zone (p-ec718c9d382f09908aa7bc09).","Art. 5.16.4.3.7 § 6 (p-d29f503520e3f72ef8464995) separately prohibits smoking and unprotected fire less than 5 m from the filling installation.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000073; stated as a prohibition; rubric 16.4 read, indoor rule and 1.50 m zone of §§ 4 and 5 and the transitional rules added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000073","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.3.3 § 1, second sentence (prohibitions in the enclosed zone)."},{"type":"DEPENDS_ON","target":"lk-b409baf7-dc52-459d-92e5-d08604d27107","evidenceIds":["e4","e1"],"note":"The prohibited zone is the area within the enclosure required by the target."},{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e7","e8"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-5e15ae5c-27fd-4b32-bf04-beae1d834248

- inputSha256: `3c2e561a11649e020723ebb6d9db13568249ca442d252e5fd50e785099fc8c99`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (context), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (cited), flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 2, first sentence (classified rubber installations, rubric 36): the electrical installations are inspected regularly by a competent expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36). The first sentence names no addressee; the operator is inferred from the next sentence, which names the 'exploitant'.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Have the electrical installations of the installation inspected regularly by an expert competent in the matter.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). Storage of rubber (subrubric 36.4) is only one of them.","evidenceIds":["e3","e4","e5"]},{"text":"The duty applies without prejudice to the General Regulations on Electrical Installations (Algemeen Reglement op de Elektrische Installaties).","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]},{"text":"The inspection is 'regular'; the article sets no interval.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The General Regulations on Electrical Installations were not read for this record; their own inspection intervals may apply.","Keeping the certificates available is the separate record lk-8e8f155e-d451-4942-ad8e-1d1913385c4b. § 1 (wall and ceiling materials in rubber stores) is lk-7016b71a-2f4a-42a2-af92-000000000076.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000025; scope corrected from rubber storage to all rubric 36 installations, reservation and missing interval added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000025","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 2, first sentence (inspection)."}]}
```

## lk-8e8f155e-d451-4942-ad8e-1d1913385c4b

- inputSha256: `2c527146bfa6e9110faa2d112ff1b2b2ac72ea61b53c723a872f0314b5b520cf`
- dependencyDigests: `{"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248": "3c2e561a11649e020723ebb6d9db13568249ca442d252e5fd50e785099fc8c99"}`
- passages: flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (context), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (cited), flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e8f155e-d451-4942-ad8e-1d1913385c4b","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 2, second sentence (classified rubber installations, rubric 36): the operator keeps the inspection certificates of the electrical installations available for the supervising official","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36).","evidenceIds":["e1","e2"]},"action":{"text":"Keep the inspection certificates of the electrical installations available for inspection by the supervising official.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). Storage of rubber (subrubric 36.4) is only one of them.","evidenceIds":["e2","e3","e4"]},{"text":"The certificates are those of the regular inspection of the electrical installations required by the first sentence.","evidenceIds":["e5","e1"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article gives no retention period and no form for the certificates.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000025; scope corrected from rubber storage to all rubric 36 installations.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000025","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 2, second sentence (certificates)."},{"type":"DEPENDS_ON","target":"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248","evidenceIds":["e5","e1"],"note":"'De desbetreffende keuringsattesten' are the certificates of the inspection stated in the target."}]}
```

## lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33

- inputSha256: `d69a532d1ac9dbda3ad54c7ceeb6d716d726ca599e73e7e1f9b801719cceae1d`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33","kind":"threshold","title":"VLAREM II art. 4.4.1.2, c) (classified installations in air protection zones): solid fuel for heating buildings contains at most 1 % volatile sulphur by weight","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Use only solid fuel with a volatile sulphur content of at most 1 % by weight for heating buildings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Volatile sulphur content of solid fuel: at most 1 % of the weight (inclusive maximum).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5 and lk-15694e69-38aa-4299-8663-5f19ae70dda4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, c) (volatile sulphur in solid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}]}
```

## lk-a6750baf-7438-4b82-93de-b90df731c9ab

- inputSha256: `06a247a8c768218649328fd84e5667fa258c8fada84829144215f42a03bbcf18`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "c08cd1d0005666a8b157e17812ad46447b5e8136685ee2b8fe77e6a75ff3f5d7"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6750baf-7438-4b82-93de-b90df731c9ab","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 1° (class 1 installations for building materials and mineral products): no operation wholly or partly in a residential area, a water extraction area or protection zone I, II or III; not for existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:\n1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"- \"waterwingebied\" en \"beschermingszone type I, II en III\": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e2"]},"action":{"text":"Do not operate the installation if it lies wholly or partly in a residential area (woongebied), a water extraction area (waterwingebied) or protection zone I, II or III.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e2"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]},{"text":"'Waterwingebied' and 'beschermingszone type I, II en III' are the areas and zones delimited under the groundwater decree of 24 January 1984 (art. 1.1.2).","evidenceIds":["e4"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e5","e6"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e7"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e8"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from spatial planning rules that were not read.","The 100 m distance rule is the separate record lk-2459b341-61ec-4221-8c61-a9434a0eebd4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000024; locations named, § 2 exception, chapter exclusions and zone definition added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e1"],"note":"Atomic successor: art. 5.30.0.2 § 1, 1° (location)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e7"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."}]}
```

## lk-b409baf7-dc52-459d-92e5-d08604d27107

- inputSha256: `b6f6fdb0df7c457b1db946e5da4ed63b2e4fae40bf77ebc2397d34dcbc6b5714`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16"}`
- passages: flemish-vlarem-ii-1995/p-b284926b546801ce1f27dda8 (context), flemish-vlarem-ii-1995/p-1ed03c5cc9766e97797175b3 (cited), flemish-vlarem-ii-1995/p-141d075708fe6a7a8c356640 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (context), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b409baf7-dc52-459d-92e5-d08604d27107","kind":"obligation","title":"VLAREM II art. 5.16.4.3.3 § 1, first sentence (filling centres for movable LPG containers): the filling posts and the other spaces of art. 5.16.4.3.1 are surrounded by a sturdy non-combustible enclosure at least 2.50 m high","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1ed03c5cc9766e97797175b3","quote":"§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.3. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). Art. 5.16.4.3.3 § 1 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Surround the filling posts and the other spaces of art. 5.16.4.3.1 with a sturdy, non-combustible enclosure at least 2.50 m high.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The 'other spaces' of art. 5.16.4.3.1 are: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.3 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e11"]}],"quantities":[{"text":"Enclosure height: at least 2.50 m (inclusive minimum).","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.3 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The prohibitions within the enclosure are the separate record lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a.","§§ 2 to 5 of the article are not claimed here: notices and locked doors at the entrances, building materials in the zone, equipotential bonding and the limit on vehicles in the zone (p-ec718c9d382f09908aa7bc09).","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown. Whether art. 3.2.1.1 (siting rules) matters for the enclosure is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000073; rubric 16.4 read, indoor rule and 1.50 m zone of §§ 4 and 5 and the transitional rules added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000073","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.3.3 § 1, first sentence (enclosure)."},{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5

- inputSha256: `4c49702a5a410a35a515ec3d720b48ca46514b41c59e65fe50e055c78cca946a`
- dependencyDigests: `{"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da": "bfed834030b294ad4b5634351230babe7f13d466922938d6a559b78ac10980ad"}`
- passages: flemish-vlarem-ii-1995/p-7b40982828d8ec64ad03fa23 (context), flemish-vlarem-ii-1995/p-da61c8f00bf927f7bcbc6c11 (cited), flemish-vlarem-ii-1995/p-c462901c78f480a5c0c5d1bb (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cb76c6223931f657d2208031 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ce52cfd9497f351fdaef3518 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-081202e24445298f0ca0ddb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5","kind":"prohibition","title":"VLAREM II art. 4.4.1.2, a) (classified installations in air protection zones): peat, lignite and coal agglomerates that are not smokeless may not be burned to heat buildings","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da61c8f00bf927f7bcbc6c11","quote":"a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-ce52cfd9497f351fdaef3518","quote":"4.4.1.2. (... - ...)"}],"actor":{"text":"Operator of a classified installation in a protection zone or special protection zone that uses fuel for heating buildings. The article names no addressee; the operator is inferred.","evidenceIds":["e1","e3"]},"action":{"text":"Do not burn peat, lignite or coal agglomerates that are not smokeless for heating buildings.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The rule covers fuel intended for heating buildings, used in a protection zone or a special protection zone as defined in art. 1.1.2.","evidenceIds":["e1"]},{"text":"The article is in part 4 of VLAREM II, general environmental conditions for classified installations.","evidenceIds":["e3"]},{"text":"The rule applies without prejudice to the provisions of VLAREM II that apply to the whole territory, these zones included.","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 4.4.1.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e4"]},{"text":"Point a) was replaced by the decree of 19 January 1999, art. 43, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 4.4.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The definitions of 'beschermingszone' and 'speciale beschermingszone' in art. 1.1.2 that this rule relies on were re-enacted as points 2° and 18° of the general air-pollution definitions by art. 2, 3°, of the Flemish government decree of 12 September 2025 (Belgisch Staatsblad 25 November 2025), not deferred by its art. 100 and probably in force from 5 December 2025 (start date not recorded): the special protection zone Antwerp now names the sub-municipalities Zwijndrecht and Burcht and no longer Borsbeek; see lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da.","Product rules on heating fuels were not read: a keyword search of the archive for fuel sulphur content found none. They may set stricter limits than this article, so the practical effect of its sulphur limits is UNKNOWN.","Heating of a building that is not part of a classified installation: part 4 does not reach it by its heading; whether other rules apply was not checked.","The other points of the article are the separate records lk-15694e69-38aa-4299-8663-5f19ae70dda4 and lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000059; limited to classified installations, content of the point stated in full, unread product rules named.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000059","evidenceIds":["e2"],"note":"Atomic successor: art. 4.4.1.2, a) (banned solid fuels)."},{"type":"DEPENDS_ON","target":"lk-19e8ad1c-ca99-4be5-b4b4-65aed6aae8da","evidenceIds":["e1"],"note":"The rule applies only in the protection zones and special protection zones defined in the target."}]}
```

## lk-da2cbc9e-60de-49ef-b66a-17b4884915a1

- inputSha256: `c6c6af2382678b84c8ab969278e4cf5eb2d2420a16ac4bae6c65fa59e6bc7b88`
- dependencyDigests: `{"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc": "831706f3f7a8b99a198061e9c557567a7d45b38bec2c960b69b53e0545486d56"}`
- passages: flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (cited), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-a18d37738d655e332f8a2a0e (context), flemish-vlarem-ii-1995/p-2baa2427b24a0171c9ae06fb (cited), flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da2cbc9e-60de-49ef-b66a-17b4884915a1","kind":"prohibition","title":"VLAREM II art. 5.16.4.2.1, 2° (installations of subrubric 16.4): movable gas containers that do not meet the product rules applicable to them may not be filled","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a376648d0ab0d76ba372635d","quote":"2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2baa2427b24a0171c9ae06fb","versionStart":"2015-06-01","quote":"Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.2.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 that fills movable gas containers. The article names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not fill movable containers filled or intended to be filled with compressed, liquefied or dissolved gases if they do not meet the product rules that apply to those containers.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e3","e4"]},{"text":"Subsection 5.16.4.2 also applies to the movable containers present or stored in the stores of dangerous gases in movable containers that art. 5.17.3.2.11 covers (version from 1 June 2015).","evidenceIds":["e5"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e6"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e2","e7"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The permitted load and the product rules are set by other instruments, which were not read. Transport rules (ADR) and pressure-equipment rules were not checked.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000020; scope, exclusion and the extension of art. 5.17.3.2.11 added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000020","evidenceIds":["e2"],"note":"Atomic successor: art. 5.16.4.2.1, 2° (product rules)."},{"type":"DEPENDS_ON","target":"lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc","evidenceIds":["e5"],"note":"Art. 5.17.3.2.11 extends subsection 5.16.4.2 to the containers in the gas stores described in the target."}]}
```

## lk-df018c77-af11-41cb-8d6b-fc47c68560c7

- inputSha256: `3470a939d5b5e473336809d6ef07a675c3a95d218bb6282732170274a46870c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df018c77-af11-41cb-8d6b-fc47c68560c7","kind":"obligation","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): the borehole is sealed at the top to prevent pollution of the aquifers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Seal the borehole at the top to prevent pollution of the aquifers.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed for the listed uses or maintenance of structures or sites; and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026).","evidenceIds":["e7","e2"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone.","evidenceIds":["e8","e2"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under part 6: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-f55b626d-3033-44ed-8e1b-583cfce84d88 and lk-0e36440c-21fd-4a27-816b-95aec6f18c8e.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, first sentence (sealing the top)."}]}
```

## lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b

- inputSha256: `567ccb8f744e2be4757a11a1b63f88f347efff34ad4beaf039927e20a93bc8a3`
- dependencyDigests: `{"lk-7016b71a-2f4a-42a2-af92-000000000071": "0e4b9747d21234a8b72a7be73ec548805db875baadcd53d0ae784e17a31afa16"}`
- passages: flemish-vlarem-ii-1995/p-8d0ffaeaf86966438f146ba1 (context), flemish-vlarem-ii-1995/p-34e0627868d6a6683164dae7 (cited), flemish-vlarem-ii-1995/p-e0bc58555fbbb6bf7b895d74 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-7154dd605119aa7d0498048c (context), flemish-vlarem-ii-1995/p-522dacacc5141a0894b839f1 (cited), flemish-vlarem-ii-1995/p-bff240903245902c40108b56 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995/p-637a1a9ef5859b06378deeb3 (context), flemish-vlarem-ii-1995/p-ba11f56aec238238b457aeb8 (context), flemish-vlarem-ii-1995/p-1bf5e024841236a2a25747f7 (cited), flemish-vlarem-ii-1995/p-454f1418c0b7bd43c8494a72 (cited), flemish-vlarem-ii-1995/p-e2901c5de158e68d05139612 (cited), flemish-vlarem-ii-1995/p-ea26e5b91cc1b5abae5f619b (cited), flemish-vlarem-ii-1995/p-10aaa2c61c4bdef3aaa03ef6 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-054c6bfc59de173dcc4aaa1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b","kind":"obligation","title":"VLAREM II art. 5.16.4.3.1 § 7, first paragraph (filling centres for movable LPG containers): a room with a filling post is effectively ventilated, and natural ventilation has openings at floor level that open into the open air","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34e0627868d6a6683164dae7","quote":"§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-522dacacc5141a0894b839f1","quote":"Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bff240903245902c40108b56","quote":"[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1bf5e024841236a2a25747f7","quote":"§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-454f1418c0b7bd43c8494a72","quote":"§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ea26e5b91cc1b5abae5f619b","quote":"§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-10aaa2c61c4bdef3aaa03ef6","quote":"§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.\nIn geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.\nIndien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e2901c5de158e68d05139612","quote":"§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-12b7640fec58a742f7080d15","quote":"5.16.4.3.1. (... - ...)"}],"actor":{"text":"Operator of a filling centre for movable containers holding liquefied petroleum gases (subsection 5.16.4.3, installations of subrubric 16.4). § 7 names no addressee; the operator is inferred from the nature of VLAREM II operating conditions.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ventilate the room effectively. If the ventilation is natural, make openings at floor level that open into the open air.","evidenceIds":["e1"]},"conditions":[{"text":"The filling post is installed in a room.","evidenceIds":["e1"]},{"text":"Section 5.16.4 applies to installations of subrubric 16.4: non-domestic filling of movable containers and supply of motor vehicles, except installations of rubric 16.9.","evidenceIds":["e2","e4"]},{"text":"The rule is in subsection 5.16.4.3, filling centres for movable containers that hold liquefied petroleum gases. Stations that supply motor vehicles with LPG have their own subsection 5.16.4.4.","evidenceIds":["e3","e5"]},{"text":"The filling post (vulpost) is the space of all points less than 3 m from the ends of the pipes or filling hoses in all their possible positions, without the part separated by a solid wall 2.50 m high from the rest of the space that contains the filling installations (art. 5.16.4.3.1 §§ 1 and 2). It is not the whole filling centre.","evidenceIds":["e6","e7"]},{"text":"The same conditions apply to: places for degassing containers and for other special work that can release gas, enlarged by a safety zone 3 m wide, and the whole room if that work is done indoors (§ 4); places with pumps, compressors, devices and parts, the whole room if they are indoors and, in the open air, the space within 1.50 m of them and of every point where gas may escape (§ 5). Rooms used for these works or devices therefore need the same ventilation.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks, tank wagons and tank containers (art. 5.16.4.1.1).","evidenceIds":["e10"]},{"text":"A filling installation under a canopy, with or without a wall on a single side, counts as a filling post in the open air (§ 3), so this rule for rooms does not cover it.","evidenceIds":["e11"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.3.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e12"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.3.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article gives no number, size or air-change rate for the openings; 'doelmatig' (effective) is not defined in the passages read.","The second paragraph (no filling while forced ventilation is not running) is the separate record lk-276fa364-6fcc-48a3-a368-3c26e0304f33.","Existing installations: art. 3.2.1.2 § 3 (p-5b539a484b5d330c5db0b562) applies stricter rules of VLAREM II to installations with a running permit from 1 January 1996, and emission or construction standards for new installations from 1 January 1999 where no specific rule for existing installations exists. Whether an older permit still matters for a given installation is unknown.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000021; floor-level openings, subsection scope, filling-post definition and §§ 3 to 5 added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000021","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.4.3.1 § 7, first paragraph (ventilation of the room)."},{"type":"DEPENDS_ON","target":"lk-7016b71a-2f4a-42a2-af92-000000000071","evidenceIds":["e6","e7"],"note":"The rule uses the term filling post (vulpost), which art. 5.16.4.3.1 §§ 1 and 2 delimit in the target."}]}
```

## lk-f55b626d-3033-44ed-8e1b-583cfce84d88

- inputSha256: `84b8667b53c8150605df373458535246575e3a2d6102ceaa9520ee49a1a0ffd9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f55b626d-3033-44ed-8e1b-583cfce84d88","kind":"prohibition","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): different aquifers may not be connected, neither through several filters in one borehole nor through the space between the well and the borehole wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Do not connect different aquifers with each other, neither through several filters in one borehole nor through the space between the well and the wall of the borehole.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed for the listed uses or maintenance of structures or sites; and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026).","evidenceIds":["e7","e2"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone.","evidenceIds":["e8","e2"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under part 6: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-df018c77-af11-41cb-8d6b-fc47c68560c7 and lk-0e36440c-21fd-4a27-816b-95aec6f18c8e.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, second sentence (no connection of aquifers)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-e3e9f070588e63ce582bb01d (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.4.3. (vanaf )
In het geval van afgesloten watervoerende lagen mag het grondwaterpeil in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput van de grondwaterwinning niet dalen beneden een door de vergunningverlenende overheid bepaald peil (in meters onder het maaiveld). De ver-gunningverlenende overheid kan de plaatsing van een contactelektrode in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput die de winning stillegt wanneer dit peil bereikt wordt, opleggen. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 2....
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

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

### flemish-vlarem-ii-1995 p-e5105981344cd985ee9aa7db (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 1. Deze afdeling is alleen van toepassing op activiteiten die in de eerste klasse ingedeeld zijn van rubriek 53.5.2°, c), 53.6, 53.7, 53.8 en 53.12.
```

### flemish-vlarem-ii-1995 p-add271578a63200e28dfba34 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de aanleg van de volgende peilputten verplicht:
1° voor grondwaterwinningen uitsluitend uit freatische watervoerende lagen:
a) voor de schijf van 30001 m³ tot 1 miljoen m³ per jaar vergund debiet: één peilput per begonnen eenheid van 200.000 m³ per jaar vergund debiet;
b) voor de schijf van 1 miljoen of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet;
2° voor grondwaterwinningen uitsluitend uit afgesloten watervoerende lagen:
a) voor de schijf van 30.001 m³ tot 500.000 m³ per jaar vergund debiet: één peilput;
b) voor de schijf van 500.000 of meer m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten;
3° voor grondwaterwinningen zowel uit freatische als uit afgesloten watervoerende lagen:
a) voor zowel de freatische watervoerende laag als de afgesloten watervoerende lagen wordt met toepassing van punt 1° en 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen;
4° voor grondwaterwinningen uit verschillende afgesloten watervoerende lagen:
a) voor elk van de afgesloten watervoerende lagen afzonderlijk worden met toepassing van punt 2° het aantal peilputten vastgelegd;
b) onafhankelijk van het aantal peilputten dat met toepassing van punt a) verkregen wordt, moet er minimaal één peilput zijn met filters in de diepste watervoerende laag waaruit grondwater gewonnen wordt en alle bovenliggende watervoerende lagen.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle daarboven gelegen watervoerende lagen. Als de peilbuizen in meerdere peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kan worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
```

### flemish-vlarem-ii-1995 p-937b9f0f68830b2270d5dd03 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.4.7. (vanaf 2024-10-06)
De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30.000 m³ per jaar bedraagt, deelt elk jaar op elektronische wijze de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. De exploitant doet die mededeling conform de bepalingen van het besluit van de Vlaamse Regering van 2 april 2004 betreffende het integrale milieujaarverslag. Voor grondwaterwinningen voor openbare watervoorziening kunnen de resultaten, in afwijking van de modelformulieren, vermeld in het voormelde besluit, elektronisch worden bezorgd aan de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering, op een wijze die die entiteit vaststelt.
```

### flemish-vlarem-ii-1995 p-a8b6ecdf5bb49eccf7dff64f (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 5.53.6.2.5. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-464746ec4d83dd7210468eb0 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§1. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, de aanleg van de volgende peilputten verplicht:
1° voor de schijf van 100.001 m³ tot en met 500.000 m³ per jaar vergund debiet: één peilput;
2° voor de schijf van meer dan 500.000 m³ per jaar vergund debiet: één peilput per begonnen eenheid van 500.000 m³ per jaar vergund debiet met een maximum van drie peilputten.
De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2. Elke peilput wordt voorzien van peilbuizen met filters in de watervoerende laag waaruit grondwater gewonnen wordt en in alle watervoerende lagen die daarboven liggen. Als de peilbuizen in verschillende peilputten worden geïnstalleerd, worden de gesplitste peilputten maar als één peilput beschouwd bij het bepalen van het aantal peilputten. De ligging van de peilputten moet in overleg met een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL, zo worden bepaald dat minstens in één peilput de thermische interferentie van het geothermiesysteem door meting bepaald kan worden. Bij meerdere peilputten wordt de ligging van de bijkomende peilputten zo bepaald dat ofwel de thermische interferentie van het geothermiesysteem door meting bepaald kan worden ofwel de afpompingskegel van de waterwinning in de aangesproken watervoerende laag en de invloed in de bovenliggende watervoerende lagen door meting bepaald kunnen worden. De diameter van de peilbuis in de watervoerende laag waaruit water gewonnen wordt, moet ook het nemen van waterstalen mogelijk maken.
Voor de grondwaterwinningen, vermeld in rubriek 53.6, 3°, van de indelingslijst, die aangelegd zijn voor 1 juli 2025, worden peilputten die aangelegd zijn in overeenstemming met artikel 5.53.4.1, §2, ook aanvaard.
```

### flemish-vlarem-ii-1995 p-026bb255a560453825cf219a (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§2. In afwijking van artikel 5.53.4.1, §2, en artikel 5.53.4.2 is, voor de grondwaterwinningen, vermeld in rubriek 53.6, 4°, van de indelingslijst, de aanleg van peilputten niet verplicht.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-76d00d45014823a3166ae1f0 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
5.51.2.2.
5.51.2.2. (01/08/2006 - ...)
Afdeling 5.51.3. [Risicoanalyse. Inperkings- en andere beschermingsmaatregelen (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.3.1.
5.51.3.1. (... - ...)
Afdeling 5.51.4 [Verplichtingen van de gebruiker en toezicht (verv. B.V.R. 6 februari 2004, art. 9)]
5.51.4.1.
5.51.4.1. (20/09/2013 - ...)
5.51.4.2.
5.51.4.2. (23/02/2017 - ...)
5.51.4.3.
5.51.4.3. (... - ...)
Afdeling 5.51.5. [Ongevallen]
5.51.5.1.
5.51.5.1. (20/09/2013 - ...)
Afdeling 5.51.6. [Bijlagen]
5.51.6.1.
5.51.6.1. (... - ...)
HOOFDSTUK 5.52. [LOZINGEN IN GRONDWATER]
5.52.0.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e1549afe69e01a3c7a3eb9b9 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
5.52.0.1. (... - ...)
[HOOFDSTUK 5.53. WINNING VAN GRONDWATER]
[Afdeling 5.53.1. Algemene bepalingen]
5.53.1.1.
5.53.1.1. (26/11/2022 - ...)
5.53.1.2.
5.53.1.2. (06/10/2024 - ...)
5.53.1.3.
5.53.1.3. (... - ...)
5.53.1.4.
5.53.1.4. (31/03/2012 - ...)
[Afdeling 5.53.2. Algemene voorwaarden (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.2.1.
5.53.2.1. (... - ...)
5.53.2.2.
5.53.2.2. (06/10/2024 - ...)
5.53.2.3.
5.53.2.3. (04/10/2014 - ...)
[Afdeling 5.53.3. Meetinrichtingen voor het opgepompte grondwater (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4220667155f539c1545c86 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
5.53.3.1. (26/11/2022 - ...)
5.53.3.2.
5.53.3.2. (06/10/2024 - ...)
5.53.3.3.
5.53.3.3. (06/10/2024 - ...)
[Afdeling 5.53.4. Grondwaterwinningen waarvan het vergunde volume meer dan 30.000 kubieke meter per jaar bedraagt (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.4.1.
5.53.4.1. (08/04/2025 - ...)
5.53.4.2.
5.53.4.2. (23/02/2017 - ...)
5.53.4.3.
5.53.4.3. (... - ...)
5.53.4.4.
5.53.4.4. (... - ...)
5.53.4.5.
5.53.4.5. (23/02/2017 - ...)
5.53.4.6.
5.53.4.6. (01/10/2019 - ...)
5.53.4.7.
5.53.4.7. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-231bb9ab807d78c21f35c16c (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 2. De voorwaarden uit lopende vergunningen die strenger zijn dan de voorschriften van dit besluit blijven onverminderd van kracht voor de duur van de lopende vergunning. De bevoegde vergunningverlenende overheid kan deze bestaande voorwaarden evenwel wijzigen, ondermeer door ze op verzoek van de exploitant aan te passen aan de voorwaarden van dit besluit.
```

### flemish-vlarem-ii-1995 p-5b539a484b5d330c5db0b562 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 3. Zijn (bepaalde) voorwaarden uit lopende vergunningen minder streng dan de voorschriften van dit besluit, dan dienen de strengere voorschriften van dit besluit, en de eventuele bijkomende voorschriften ervan, nageleefd met ingang van 1 januari 1996 behalve voor de hierna bepaalde voorschriften, die van toepassing zijn vanaf:
a) ...
b) 1 januari 1999 voor de door dit besluit voor nieuwe inrichtingen voorgeschreven emissie- of constructienormen, andere dan onder a vermelde, wanneer geen specifieke regelingen voor bestaande inrichtingen zijn vastgesteld;
c) 1 januari 1997 voor de door dit besluit voor bestaande inrichtingen voorgeschreven specifieke emissiegrenswaarden; deze voor bestaande inrichtingen geldende normen blijven van toepassing, tot de desbetreffende inrichting door een nieuwe wordt vervangen, ongeacht eventuele tussentijdse hernieuwing van de vergunning maar onverminderd de bevoegdheid van de vergunningverlenende overheid om de vergunningsvoorwaarden te wijzigen.
(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:
1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;
2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;
zie: B.V.R. 19 januari 1999, art. 301, B.S., 31 maart 1999)
```

### flemish-vlarem-ii-1995 p-998d2c6ee921c6e952179e6c (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 4. In afwijking op de voorgaande paragrafen worden alle bepalingen in de lopende vergunningen met betrekking tot emissiejaarverslagen, meetstrategieen en meetfrequenties onmiddellijk vervangen door de bepalingen van dit besluit.
```

### flemish-vlarem-ii-1995 p-7b40982828d8ec64ad03fa23 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
ART. 4.1.9.1.5. (vanaf )
De exploitant is gehouden het nodige te doen opdat de milieucoördinator zijn taak naar behoren kan vervullen. Hij stelt hem hulppersoneel, lokalen, materiaal en middelen ter beschikking voor zover vereist.
De milieucoördinator die een werknemer is van de exploitant, mag geen nadeel ondervinden van de taak die hij als milieucoördinator vervult. (ing. B.V.R. 26 juni 1996, art. 9, I: 3 juli 1996) ]
```

### flemish-vlarem-ii-1995 p-da61c8f00bf927f7bcbc6c11 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
ART. 4.4.1.2. (vanaf )
In de beschermingszones en in de speciale beschermingszones, zoals gedefinieerd in art. 1.1.2. is, onverminderd de bepalingen van dit reglement die voor het hele grondgebied, met inbegrip van bedoelde zones, van toepassing zijn, het gebruik van voor verwarming van gebouwen bestemde brandstof aan volgende regels onderworpen:
a) [de verbranding van turf, van bruinkool en van niet-rookloze kolenagglomeraten is verboden; (verv. B.V.R. 19 januari 1999, art. 43, I: 1 mei 1999) ]
b) het zwavelgehalte van vloeibare brandstoffen mag niet meer bedragen dan 1 % van het gewicht, ongeacht het type van de gebruikte vloeibare brandstof;
c) het gehalte aan vluchtige zwavel van vaste brandstoffen mag niet meer bedragen dan 1 % van het gewicht.
```

### flemish-vlarem-ii-1995 p-c462901c78f480a5c0c5d1bb (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
ART. 4.4.5.2. (vanaf )
Maatregelen bij smog
Gedurende de periodes van wegens ongunstige meteorologische omstandigheden tijdelijk verhoogde luchtverontreiniging dient de exploitant van een in artikel 4.4.5.1. bedoelde inrichting alle mogelijke maatregelen te treffen om de emissies van verontreinigende stoffen maximaal te beperken. Deze maatregelen zullen inzonderheid betrekking hebben op:
1° de tijdelijke beperking van produktieprocessen alsook van verbrandingsprocessen die aanleiding geven tot bedoelde emissies;
2° de tijdelijke overschakeling naar zwavelarme brandstof en zo mogelijk naar aardgas als brandstof;
3° de tijdelijke opschorting van uitstelbare luchtverontreinigende activiteiten;
4° het uitstellen van het opstarten van bepaalde processen wanneer dit met een extra emissie zou gepaard gaan.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cb76c6223931f657d2208031 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
4.3.1.3.
4.3.1.3. (08/04/2025 - ...)
Afdeling 4.3.2. Indirecte lozing in grondwater van bedrijfsafvalwater dat stoffen van lijst II van bijlage 2B bevat
4.3.2.1.
4.3.2.1. (06/10/2024 - ...)
4.3.2.2.
4.3.2.2. (06/10/2024 - ...)
4.3.2.3.
4.3.2.3. (06/10/2024 - ...)
Afdeling 4.3.3. Indirecte lozing in grondwater van huishoudelijk afvalwater
4.3.3.1.
4.3.3.1. (08/04/2025 - ...)
Afdeling 4.3.4 Metingen en controle
Subafdeling 4.3.4.1 Beoordeling van de meetresultaten bij controle door de toezichthoudende overheid
4.3.4.1.1.
4.3.4.1.1. (06/10/2024 - ...)
HOOFDSTUK 4.4. BEHEERSING VAN LUCHTVERONTREINIGING
Afdeling 4.4.1. Algemene bepalingen
4.4.1.1.
4.4.1.1. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ce52cfd9497f351fdaef3518 (cited by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
4.4.1.2.
4.4.1.2. (... - ...)
Afdeling 4.4.2. Algemene installatievoorschriften
BBT
4.4.2.1.
4.4.2.1. (04/10/2014 - ...)
Evacuatie afvalgassen
4.4.2.2.
4.4.2.2. (23/02/2017 - ...)
Minimumhoogte schoorstenen of geleide kanalen
4.4.2.3.
4.4.2.3. (23/02/2017 - ...)
Mededelingsplicht
4.4.2.4.
4.4.2.4. (04/10/2014 - ...)
Overgangsregeling voor bestaande installaties
4.4.2.5.
4.4.2.5. (04/10/2014 - ...)
Afdeling 4.4.3. [Emissiegrenswaarden (verv. BVR 16 mei 2014, art. 84, I: 6 oktober 2014)]
4.4.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-081202e24445298f0ca0ddb3 (context by lk-15694e69-38aa-4299-8663-5f19ae70dda4, lk-a27dba35-1cf4-4a2c-8c6b-a10a379ccf33, lk-b4b61ee8-c736-4b84-8c86-c4371dfd74b5)

```text
4.4.3.1. (23/02/2017 - ...)
4.4.3.2.
4.4.3.2. (23/02/2017 - ...)
4.4.3.3.
4.4.3.3. (12/12/2026 - ...)
Afdeling 4.4.4. Meetstrategie en toetsing meetwaarden
4.4.4.1.
4.4.4.1. (01/10/2019 - ...)
4.4.4.2.
4.4.4.2. (01/10/2019 - ...)
4.4.4.3.
4.4.4.3. (03/09/2022 - ...)
4.4.4.4.
4.4.4.4. (01/10/2019 - ...)
4.4.4.5.
4.4.4.5. (23/02/2017 - ...)
Afdeling 4.4.5. Wintersmogperiodes
4.4.5.1.
4.4.5.1. (04/10/2014 - ...)
4.4.5.2.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-ba11f56aec238238b457aeb8 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
ART. 5.16.4.3.1. (vanaf )
Vulpost
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995 p-a18d37738d655e332f8a2a0e (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1)

```text
§2. Een duidelijk zichtbaar bericht verbiedt de toegang tot de opslagplaats aan de personen die vreemd zijn aan de inrichting en aan diegenen die er niet door hun beroepsbezigheden geroepen zijn.
```

### flemish-vlarem-ii-1995 p-2baa2427b24a0171c9ae06fb (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1)

```text
ART. 5.17.3.2.11. (vanaf 2015-06-01)
Verplaatsbare recipiënten<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Subafdeling 5.16.4.2 is van toepassing op de verplaatsbare recipiënten aanwezig of opgeslagen in de inrichting.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (cited by lk-177d9586-5d5a-4e4d-bdc3-be58c912f44c, lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-da2cbc9e-60de-49ef-b66a-17b4884915a1, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995 p-f6942fb1a66f21d939c13b5e (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.0.2. (vanaf )
```

### flemish-vlarem-ii-1995 p-490c1a0244a3d3f030797452 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:
1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;
2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied.
```

### flemish-vlarem-ii-1995 p-89c82018280a6de0ff658e82 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan.
```

### flemish-vlarem-ii-1995 p-50ff4804ab6b4750bdcecfb1 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.0.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8dc654b5a70d1805a3779db4 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ffc6fab444f0ddab28846390 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:
1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;
3° beton- en mortelmolens.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-60c08c22d6f7ea1d47f31e3d (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.1.2. (vanaf 2026-12-12)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9cc7bd580decffd86f33ddef (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-7c8c3e4088f66bbb9c889cb8 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1 ingedeelde inrichtingen die niet beantwoorden aan de criteria terzake "bestaande inrichtingen",
```

### flemish-vlarem-ii-1995 p-b9242c87a8c046d2b1ec924e (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 5.30.2.6. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is het verwerken van nieuw natuurasfalt Trinidad verboden.
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-05dcdc37b8350926846e49dd (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.29.0.5.
5.29.0.5. (19/04/2013 - ...)
5.29.0.6.
5.29.0.6. (04/11/2026 - ...)
5.29.0.7.
5.29.0.7. (23/02/2017 - ...)
5.29.0.8.
5.29.0.8. (01/10/2019 - ...)
5.29.0.9.
5.29.0.9. (23/02/2017 - ...)
5.29.0.9bis.
5.29.0.9bis. (23/02/2017 - ...)
5.29.0.10.
5.29.0.10. (31/03/2012 - ...)
5.29.0.11.
5.29.0.11. (23/02/2017 - ...)
5.29.0.12.
5.29.0.12. (01/10/2019 - ...)
HOOFDSTUK 5.30. BOUWMATERIALEN EN MINERALE PRODUKTEN
[Afdeling 5.30.0. Algemene bepalingen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cbc7c775456b8f2dc64fc11f (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.30.0.1.
5.30.0.1. (23/02/2017 - ...)
5.30.0.2.
5.30.0.2. (... - ...)
5.30.0.3.
5.30.0.3. (19/04/2013 - ...)
5.30.0.4.
5.30.0.4. (02/10/2014 - ...)
5.30.0.5.
5.30.0.5. (19/04/2013 - ...)
5.30.0.6.
5.30.0.6. (04/10/2014 - ...)
5.30.0.7.
5.30.0.7. (23/02/2017 - ...)
5.30.0.7bis.
5.30.0.7bis. (05/09/2016 - ...)
5.30.0.8.
5.30.0.8. (31/03/2012 - ...)
[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]
5.30.1.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2a88a5a66c2f693425aeb5a2 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
5.30.1.1. (... - ...)
5.30.1.2.
5.30.1.2. (... - ...)
5.30.1.3.
5.30.1.3. (01/10/2019 - ...)
5.30.1.4.
5.30.1.4. (31/03/2012 - ...)
[Afdeling 5.30.2. Asfaltbetoncentrales (verv. BVR 16 mei 2014, art. 318, I: 4 oktober 2014)]
5.30.2.1.
5.30.2.1. (04/10/2014 - ...)
5.30.2.2.
5.30.2.2. (05/09/2016 - ...)
5.30.2.3.
5.30.2.3. (05/09/2016 - ...)
5.30.2.4.
5.30.2.4. (04/10/2014 - ...)
5.30.2.5.
5.30.2.5. (04/10/2014 - ...)
5.30.2.6.
5.30.2.6. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-8d0ffaeaf86966438f146ba1 (context by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 6. Boven de vulpost bestaat er geen enkele verdieping. Het dak van het vullokaal bestaat uit lichte materialen.
```

### flemish-vlarem-ii-1995 p-34e0627868d6a6683164dae7 (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 7. Indien de vulpost in een lokaal is ingericht dan dient dit lokaal doelmatig verlucht. In geval van natuurlijke ver-luchting zijn tegen de grond, in de open lucht uitmondende openingen aangebracht.
In geval van gedwongen verluchting mogen de vuloperaties slechts uitgevoerd worden wanneer het mechanisch verluchtingssysteem in werking is.
```

### flemish-vlarem-ii-1995 p-e0bc58555fbbb6bf7b895d74 (context by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 8. De vulpost mag voor geen ander doel gebruikt worden. Alleen de voor de goede werking van de installatie onont-beerlijke verrichtingen zijn er toegelaten.
```

### flemish-vlarem-ii-1995 p-7154dd605119aa7d0498048c (context by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-522dacacc5141a0894b839f1 (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
5.16.4.3.1.
5.16.4.3.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-bff240903245902c40108b56 (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
```

### flemish-vlarem-ii-1995 p-637a1a9ef5859b06378deeb3 (context by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
5.16.4.4.12.
5.16.4.4.12. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-1bf5e024841236a2a25747f7 (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 1. Voor de toepassing van de hierna volgende voorwaarden wordt aangenomen dat de vulpost begrensd is door de ruimte, bepaald door het geheel der punten die op minder dan 3 m van het uiteinde van de buisleidingen of de vulslangen, in al hun mogelijke standen, gelegen zijn.
```

### flemish-vlarem-ii-1995 p-454f1418c0b7bd43c8494a72 (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 2. Het gedeelte van de in § 1 bepaalde ruimte, dat van de rest van deze ruimte, welke de vulinstallaties omvat, ge-scheiden is door een volle muur van 2,50 m hoogte, maakt geen deel uit van de vulpost.
```

### flemish-vlarem-ii-1995 p-e2901c5de158e68d05139612 (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 3. Indien de vulinstallatie is ondergebracht onder een afdak, al of niet met een muur aan een enkele zijde, dan wordt deze vulinstallatie beschouwd als een vulpost in open lucht.
```

### flemish-vlarem-ii-1995 p-ea26e5b91cc1b5abae5f619b (cited by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 4. De plaatsen voor het ontgassen van de recipinten en andere bijzondere werken waardoor gassen kunnen vrijkomen, vergroot met een veiligheidszone van 3 m breedte, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze werken in een lokaal worden uitgevoerd dan is het geheel van het lokaal aan dezelfde voorwaarden onder-worpen als de vulposten.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-054c6bfc59de173dcc4aaa1d (context by lk-276fa364-6fcc-48a3-a368-3c26e0304f33, lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
5.16.4.4.2. (01/10/2019 - ...)
5.16.4.4.3.
5.16.4.4.3. (01/10/2019 - ...)
5.16.4.4.4.
5.16.4.4.4. (01/10/2019 - ...)
5.16.4.4.5.
5.16.4.4.5. (01/10/2019 - ...)
5.16.4.4.6.
5.16.4.4.6. (20/09/2013 - ...)
5.16.4.4.7.
5.16.4.4.7. (... - ...)
5.16.4.4.7. (01/10/2019 - ...)
5.16.4.4.8.
5.16.4.4.8. (01/10/2019 - ...)
5.16.4.4.9.
5.16.4.4.9. (01/10/2019 - ...)
5.16.4.4.10.
5.16.4.4.10. (01/10/2019 - ...)
5.16.4.4.11.
5.16.4.4.11. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b284926b546801ce1f27dda8 (context by lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
ART. 5.16.4.3.3. (vanaf )
Omheining
```

### flemish-vlarem-ii-1995 p-1ed03c5cc9766e97797175b3 (cited by lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 1. De vulposten en andere ruimten bedoeld in artikel 5.16.4.3.1., dienen omringd door een stevige en onbrandbare omheining van ten minste 2,50 m hoogte. In de zone binnen deze omheining is het verboden te roken en met gloeiende voorwerpen binnen te dringen, vuur te maken, er hout, schaafkrullen en andere gemakkelijk brandbare stoffen gedroogd gras inbegrepen te laten liggen.
```

### flemish-vlarem-ii-1995 p-141d075708fe6a7a8c356640 (context by lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107)

```text
§ 2. Aan al de toegangen tot de in § 1 bedoelde zone zijn op zichtbare wijze berichten aangeplakt betreffende het verbod te roken of vuur te maken en het verbod er binnen te treden zonder dienstredenen. Voormelde toegangen zijn voorzien van deuren die buiten de exploitatie-uren op slot zijn.
```

### flemish-vlarem-ii-1995 p-10aaa2c61c4bdef3aaa03ef6 (cited by lk-2b4ff33b-0431-4ecf-b502-cbcb7579e34a, lk-b409baf7-dc52-459d-92e5-d08604d27107, lk-e0d0614d-fb08-4ee8-8581-971931b7ee3b)

```text
§ 5. De plaatsen waar de pompen, compressoren, verschillende toestellen en onderdelen zijn opgesteld, zijn aan dezelfde voorwaarden onderworpen als deze betreffende de vulposten.
In geval deze elementen in een lokaal zijn ingericht, dan is het geheel van het lokaal aan dezelfde voorwaarden onderworpen als de vulposten.
Indien deze elementen in open lucht zijn opgesteld, dan zijn deze voorschriften van toepassing in de ruimte begrensd door het geheel van punten gelegen op 1,50 m van deze elementen en van ieder punt waar een ontsnapping van gas te vrezen is.
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (cited by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-92279ebd0cde43d48ec0d600 (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.36.0.2. (vanaf )
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-39b336b16847afda14b7141e (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
5.33.1.2.
5.33.1.2. (04/10/2014 - ...)
5.33.1.3.
5.33.1.3. (04/10/2014 - ...)
HOOFDSTUK 5.34. REINIGINGSMIDDELEN EN POETSMIDDELEN
5.34.0.1.
5.34.0.1. (... - ...)
HOOFDSTUK 5.35. ROUWKAMERS
Afdeling 5.35.1. Algemene bepalingen
5.35.1.1.
5.35.1.1. (... - ...)
5.35.1.2.
5.35.1.2. (05/03/2010 - ...)
5.35.1.3.
5.35.1.3. (23/02/2017 - ...)
5.35.1.4.
5.35.1.4. (... - ...)
Afdeling 5.35.2. Rouwkamers waar geen balseming wordt toegepast
5.35.2.1.
5.35.2.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (cited by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
5.35.2.2.
5.35.2.2. (04/10/2014 - ...)
Afdeling 5.35.3. Rouwkamers waar balseming wordt toegepast
5.35.3.1.
5.35.3.1. (... - ...)
5.35.3.2.
5.35.3.2. (04/10/2014 - ...)
HOOFDSTUK 5.36. RUBBER
5.36.0.1.
5.36.0.1. (... - ...)
5.36.0.2.
5.36.0.2. (... - ...)
5.36.0.3.
5.36.0.3. (01/06/2015 - ...)
5.36.0.4.
5.36.0.4. (04/10/2014 - ...)
HOOFDSTUK 5.37. SLOPERIJEN
5.37.0.1.
5.37.0.1. (... - ...)
HOOFDSTUK 5.38. SPRINGSTOFFEN
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (context by lk-5e15ae5c-27fd-4b32-bf04-beae1d834248, lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
5.38.0.1.
5.38.0.1. (... - ...)
5.38.0.2.
5.38.0.2. (26/11/2022 - ...)
5.38.0.3.
5.38.0.3. (01/10/2019 - ...)
HOOFDSTUK 5.39. STOOMTOESTELLEN
5.39.0.1.
5.39.0.1. (04/10/2014 - ...)
5.39.0.2.
5.39.0.2. (... - ...)
HOOFDSTUK 5.40. TABAK
5.40.0.1.
5.40.0.1. (... - ...)
HOOFDSTUK 5.41. TEXTIEL
[Afdeling 5.41.1. Algemene bepalingen]
5.41.1.1.
5.41.1.1. (... - ...)
5.41.1.2.
5.41.1.2. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

