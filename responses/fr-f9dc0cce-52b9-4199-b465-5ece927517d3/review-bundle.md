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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 4a1764bd580912320fbda93404c8085bac642dc1"
 }
]
```

## lk-0e36440c-21fd-4a27-816b-95aec6f18c8e

- inputSha256: `a539643694ec85fec4ca82e069a2dbb400a7c099fa997c3e4b393f89d37ecb2d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e36440c-21fd-4a27-816b-95aec6f18c8e","kind":"obligation","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): clay plugs at the separating layers or cementing of the space between the inserted pipes and the borehole wall is mandatory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Place clay plugs at the level of the separating layers, or cement the space between the inserted pipes and the wall of the borehole (alternatives; one of them is mandatory).","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026). This is no exemption from the rule itself: art. 6.9.1.2 (version from 5 March 2010) imposes the same rule, in the same words, on groundwater extractions and boreholes that are not classified (art. 6.9.0.1).","evidenceIds":["e7","e2","e12","e13","e14","e15"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply, but art. 6.9.1.2 imposes the same rule where non-classified groundwater extraction or a borehole is involved.","evidenceIds":["e8","e2","e12","e13"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under chapter 6.9: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1, good practice, recognised drilling company and notification) and lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b (art. 6.9.1.2, the same three rules as art. 5.53.2.1, in one record). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-df018c77-af11-41cb-8d6b-fc47c68560c7 and lk-f55b626d-3033-44ed-8e1b-583cfce84d88.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): the first exception now states that art. 6.9.1.2 imposes the same rule on non-classified extractions and boreholes, and names the dewatering of rubric 53.5, 1° and 2°, that the 150 m³ exemption leaves out.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, third sentence (clay plugs or cementing)."}]}
```

## lk-2459b341-61ec-4221-8c61-a9434a0eebd4

- inputSha256: `9734f58cc26955847fac6c0e6c077d771d5ab0db220408976bbbde320c201c4a`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "a0b82bffd34aed52acadf2a84f8222bd66d7245ec6be7ca0d992d0de028dda35", "lk-4183d9ab-3497-4013-acc8-fed04e61e406": "d3482ef662e55e8ff0632687541d3ec614cb6b00228ebd029592c0b91eda78f6"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (context), flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (context), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (cited), flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd8809d6ece6341821f83a76 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-275e49bd8df7f0ca815c6177 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4b1778db45aaf2278b98e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-34030665bb225dc0df366df5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3770b179f1c045d1e83b1efb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a2927a31bad7d07e3db97ef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9fd31ffcfaa296b934e1f92 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bfee2d0b8d5db9062645182e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-fd06f9bf5107679ef9915583 (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a50a5af3cf235ae95b9a869f (context), flemish-vlarem-ii-1995/p-4ca95e4b528db1cb908b71a8 (context), flemish-vlarem-ii-1995/p-301a03a32f49c17ef70950bb (cited), flemish-vlarem-ii-1995/p-0fde12de262059c55b807190 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2459b341-61ec-4221-8c61-a9434a0eebd4","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 2° (class 1 installations for building materials and mineral products): no operation with business buildings or storage areas less than 100 m from a residential area; not for existing installations, and a permit may deviate for installations of subrubrics 20.3.5, 30.2.1° and 30.9","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"2° waarvan de bedrijfsgebouwen en/of opslagruimten gelegen zijn op minder dan 100 m afstand van een woonge­bied."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-440a23799222a08235b5ab85","quote":"[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dceb3596d9425eb3e4682ad","quote":"[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5bc786d2a6a49d8e08f51174","versionStart":"2026-12-12","quote":"- \"gebied\" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"1) wonen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);"},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-34030665bb225dc0df366df5","versionStart":"2017-02-23","quote":"§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft."},{"id":"e21","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9fd31ffcfaa296b934e1f92","versionStart":"2017-02-23","quote":"Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels"},{"id":"e22","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-fd06f9bf5107679ef9915583","versionId":"1553169","versionStart":"2026-11-03","quote":"voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9"},{"id":"e23","sourceId":"flemish-vlarem-ii-1995","passageId":"p-301a03a32f49c17ef70950bb","quote":"[Afdeling 5.30.1. Inrichtingen voor de fabricage van keramische producten]"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e1"]},"action":{"text":"Do not operate the installation if its business buildings or storage areas lie less than 100 m from a residential area (woongebied).","evidenceIds":["e1","e2"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e1"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]},{"text":"Residential area ('woongebied'): art. 1.1.2 defines 'gebied', unless specified otherwise, as an area of the regional plans, of the general or special land-use plans, of a designation category such as 'wonen' in a spatial implementation plan, or of a valid subdivision permit. It equates the areas of those later plans and permits with the corresponding regional-plan areas.","evidenceIds":["e16","e17","e18","e19"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e4","e5"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e6"]},{"text":"For the installations of section 5.30.1 (subrubrics 20.3.5, 30.2.1° and 30.9) the distance rule applies unless the permit provides otherwise (art. 5.30.1.2). The section heading speaks only of ceramic products, but subrubric 30.2.1° (annex 1, version from 3 November 2026) also names objects of clay, gypsum, concrete and similar materials.","evidenceIds":["e7","e8","e22","e23"]},{"text":"New installations with an acquired right to operate (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit. Siting rules that apply only because the classification list or a spatial plan changed also do not apply to a new change of at most 100 % of the operation allowed on the date that change took effect.","evidenceIds":["e10","e11"]},{"text":"Existing installations and their changes: art. 3.2.1.1 (version from 31 March 2012) gives them the same exemption for an acquired right to operate. Under art. 3.2.2.2 (version from 23 February 2017) siting rules do not apply to a change of at most 100 % of the operation allowed on 1 January 1993 or, for rules that apply only because the classification list or a spatial plan changed, on the date that change took effect. Apart from these siting exemptions, parts added to an existing installation after 1 January 1993 do not share the transitional rules of section 3.2.1 (art. 3.2.2.1).","evidenceIds":["e12","e13","e14","e15"]},{"text":"The Flemish minister may allow an individual deviation from the environmental conditions of VLAREM II by a reasoned decision (art. 1.2.2.1 § 1); art. 1.2.2ter.3 shows that this includes siting rules.","evidenceIds":["e20","e21"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e2","e9"]}],"quantities":[{"text":"Less than 100 m from a residential area is prohibited (strict: exactly 100 m is allowed).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from the spatial plans and subdivision permits that art. 1.1.2 ('gebied') refers to; these were not read. For a spatial implementation plan without a designation category, art. 1.1.2 looks at a comparable main use, but its equation clause does not name that case.","VLAREM II, as archived, does not define 'inplantingsregels'. That this prohibition is a siting rule is a reading of its content (it depends only on the location and distance of the installation), not a statement of the text. The conditions for an individual deviation (arts. 1.2.2.1 to 1.2.2ter.3) are not worked out here.","Art. 5.30.1.2 is also the subject of lk-6dceb359-6d94-45eb-be46-82adb8d51c00. The location rule of point 1° is the separate record lk-a6750baf-7438-4b82-93de-b90df731c9ab.","Section 5.30.1 also names subrubric 20.3.5, which § 1 of art. 5.30.0.2 does not list; whether class 1 is then still required is not settled by the text. Nor does it settle whether the heading limits the section to ceramic products, or whether art. 5.30.1.2, which declares the distance rule applicable unless the permit provides otherwise, is a condition that sets the siting exemptions of part 3 aside.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000024; § 2 exception, chapter exclusions and the permit deviation for ceramic products added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): exceptions for acquired rights to operate and changes (arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2) and for individual deviations (art. 1.2.2.1), and the definition of areas (art. 1.1.2) added; title and permit deviation follow the subrubrics of art. 5.30.1.1 instead of the heading.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e2"],"note":"Atomic successor: art. 5.30.0.2 § 1, 2° (distance)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e6"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."},{"type":"DEPENDS_ON","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e10","e11"],"note":"The siting exemption for new installations with an acquired right to operate (art. 3.1.1 § 5) is stated in the target."}]}
```

## lk-3ed6e565-9afb-42a1-b521-72f1701a990e

- inputSha256: `559cf3abdcd9a0451a7131e41083f9a099c4575e5f6e0dcb1c5f52ef78440543`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-984e6a627fe6078fd2c7cdb9 (context), flemish-energy-decree-2010/p-6df54e1ef4e62e035f3994f9 (cited), flemish-energy-decree-2010/p-3f13b4b8c5dfe2314ce6ddf2 (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (context), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-ca9e93dbb0185c209259ccfd (context), flemish-energy-decree-2010/p-f002a876d900b5412126e615 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 1 (version from 8 January 2026): whoever sells or otherwise transfers a non-residential building in full ownership by notarial transfer must have an EPC, at the latest at the first advertising","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-6df54e1ef4e62e035f3994f9","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;\nf) ...;\ng) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;\nh) elektriciteitscabines;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"}],"actor":{"text":"A natural or legal person who transfers a non-residential building in full ownership by a notarial transfer. A contractor or developer is bound only when it is itself the transferor.","evidenceIds":["e1"]},"action":{"text":"Has an energy performance certificate for non-residential buildings (EPC NR) and makes sure it is available in time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The object is a non-residential building (niet-residentieel gebouw): a building with a non-residential main use that is not one of the excluded buildings listed under the exceptions. Art. 9.2.8 uses this term; Energy Decree art. 1.1.3, 92°/1/0/1, defines it, and art. 1.1.1, § 1, of the order applies the definitions of the decree to the order.","evidenceIds":["e1","e14","e15","e16"]},{"text":"For title IX of the order a building is a whole building, or a part designed or adapted for separate use, for which energy is used to reach a specific indoor temperature (art. 1.1.1, § 2, 44°, a). Art. 9.2.6, § 2, adds that every non-residential building unit is always regarded as climate-conditioned.","evidenceIds":["e5","e19"]},{"text":"The certificate relates to one non-residential building unit (art. 9.2.6, § 2). The order defines the non-residential unit (niet-residentiële eenheid) separately, as a building unit with a non-residential main use except units in temporary buildings in principle used for no longer than two years, units used for worship and religious activities, workshops, industrial building units, units of an agricultural building not meant for housing, and electricity cabins (art. 1.1.1, § 2, 72°/0/1).","evidenceIds":["e18","e20","e21"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e7"]}],"exceptions":[{"text":"Excluded from the term non-residential building, so outside this duty (Energy Decree art. 1.1.3, 92°/1/0/1): stand-alone buildings with a total useful floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings used for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods (art. 1.1.3, 68°/1/0); workshops (werkplaatsen); buildings of a farm not meant for housing; electricity cabins.","evidenceIds":["e15","e16","e17"]},{"text":"Alternative certificate, not an exemption: for a small non-residential unit an EPC for small non-residential buildings can be drawn up instead of the ordinary one (art. 9.2.7/1, § 1). A small unit has a useful floor area of at most 500 m², and the contiguous whole of non-residential building units in the same building to which it belongs has at most 1000 m² and contains no non-residential unit above 500 m² (art. 1.1.1, § 2, 60°/1).","evidenceIds":["e8","e22"]},{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e9"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e10"]},{"text":"No obligation for authentic deeds with a declaratory effect, nor because a legal person is split, merged or taken over.","evidenceIds":["e11","e12"]}],"timing":[{"text":"If the transfer is advertised: at the latest at the first publication of the advertising.","evidenceIds":["e3"]},{"text":"If it is not advertised: at the latest before the private deed is concluded or, if there is none, before the authentic deed is executed.","evidenceIds":["e4"]},{"text":"The EPC for non-residential buildings is valid for five years from the date it was drawn up (art. 9.2.6, § 4); the EPC for small non-residential buildings is valid for ten years from the date it was drawn up (art. 9.2.7/1, § 4). For both, the remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e6","e13"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definitions of art. 1.1.1 of the order are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for them. The definitions of the Energy Decree are cited from the version from 13 August 2026, archived without an end date; earlier versions were not compared.","Which definition governs: art. 9.2.8 speaks of a 'niet-residentieel gebouw', the term of the decree, and never of a 'niet-residentiële eenheid', the term of art. 1.1.1, § 2, 72°/0/1, of the order. The definition of the certificate (art. 1.1.1, § 2, 36°) names the two side by side. The decree definition is therefore used for the object of this duty; the definition of the unit is given only because the certificate is drawn up per building unit. The two lists of exclusions differ: only the decree has the 50 m² limit.","UNKNOWN: whether art. 9.2.8 covers the transfer of a single building unit. The definition of a building includes parts designed for separate use, but arts. 9.2.8/1 and 9.2.9 name the building unit beside the building and art. 9.2.8, §§ 1 and 2, do not; § 3, third paragraph (passage p-8912245f8ce6335fba4996ca), does, in the notary's duty to report a missing certificate. If a unit is covered, it is also not settled which list of exclusions applies to it.","UNKNOWN: how the duty works for a non-residential building that also contains workshops or industrial units. The texts read do not define 'werkplaats', and the rule on the main use (art. 1.1.1, § 2, 47°/2/1: industry only above 70% of the useful floor area) is written for a building unit, not for a building. Do not decide such a case from this record.","Art. 9.2.8 names only the EPC for non-residential buildings. That the EPC for small non-residential buildings also serves for this duty is a reading of art. 9.2.7/1, § 1, which derogates from arts. 9.2.6 to 9.2.6/1; no text read says so for art. 9.2.8.","Showing and handing over the certificate, and the statement in a private deed, are separate records.","LR5 improvement 2026-12-23: the ten-year validity of the EPC for small non-residential buildings (art. 9.2.7/1, § 4) was added beside the five years of the ordinary certificate.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr9): the object now follows the definition of non-residential building in Energy Decree art. 1.1.3, 92°/1/0/1, with its exclusions, beside the general definition of a building; the definition of the unit, the size limits of a small unit and the open points were added; the certificate for small units moved from the conditions to the exceptions, because it is an alternative."]}
```

## lk-4ea6d8d6-7221-4074-913b-e624d37c6f14

- inputSha256: `8a2a5320e090575648bcf8a15451e5c793e0ef630dd45951143614575a26a596`
- dependencyDigests: `{"lk-3ed6e565-9afb-42a1-b521-72f1701a990e": "559cf3abdcd9a0451a7131e41083f9a099c4575e5f6e0dcb1c5f52ef78440543"}`
- passages: flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-984e6a627fe6078fd2c7cdb9 (context), flemish-energy-decree-2010/p-6df54e1ef4e62e035f3994f9 (cited), flemish-energy-decree-2010/p-3f13b4b8c5dfe2314ce6ddf2 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (context), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-ca9e93dbb0185c209259ccfd (context), flemish-energy-decree-2010/p-f002a876d900b5412126e615 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ea6d8d6-7221-4074-913b-e624d37c6f14","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 1, third paragraph, first sentence (version from 8 January 2026): at a transfer in full ownership the transferor of a non-residential building shows a valid EPC to a candidate counterparty who simply asks for it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat niet- residentiële gebouwen voor.","id":"e1"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-6df54e1ef4e62e035f3994f9","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen.","id":"e5"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;\nf) ...;\ng) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;\nh) elektriciteitscabines;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"}],"actor":{"text":"The transferor (overdrager) of a non-residential building in full ownership. A contractor or developer is bound only when it is itself the transferor.","evidenceIds":["e2","e1"]},"action":{"text":"Shows a valid EPC for non-residential buildings to the candidate counterparty.","evidenceIds":["e1"]},"conditions":[{"text":"The object is a non-residential building (niet-residentieel gebouw): a building with a non-residential main use that is not one of the excluded buildings listed under the exceptions. Art. 9.2.8 uses this term; Energy Decree art. 1.1.3, 92°/1/0/1, defines it, and art. 1.1.1, § 1, of the order applies the definitions of the decree to the order.","evidenceIds":["e2","e10","e11","e12"]},{"text":"For title IX of the order a building is a whole building, or a part designed or adapted for separate use, for which energy is used to reach a specific indoor temperature (art. 1.1.1, § 2, 44°, a). Art. 9.2.6, § 2, adds that every non-residential building unit is always regarded as climate-conditioned.","evidenceIds":["e3","e15"]},{"text":"The certificate relates to one non-residential building unit (art. 9.2.6, § 2). The order defines the non-residential unit (niet-residentiële eenheid) separately, as a building unit with a non-residential main use except units in temporary buildings in principle used for no longer than two years, units used for worship and religious activities, workshops, industrial building units, units of an agricultural building not meant for housing, and electricity cabins (art. 1.1.1, § 2, 72°/0/1).","evidenceIds":["e14","e16","e17"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e6"]}],"exceptions":[{"text":"Excluded from the term non-residential building, so outside this duty (Energy Decree art. 1.1.3, 92°/1/0/1): stand-alone buildings with a total useful floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings used for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods (art. 1.1.3, 68°/1/0); workshops (werkplaatsen); buildings of a farm not meant for housing; electricity cabins.","evidenceIds":["e11","e12","e13"]},{"text":"Alternative certificate, not an exemption: for a small non-residential unit an EPC for small non-residential buildings can be drawn up instead of the ordinary one (art. 9.2.7/1, § 1). A small unit has a useful floor area of at most 500 m², and the contiguous whole of non-residential building units in the same building to which it belongs has at most 1000 m² and contains no non-residential unit above 500 m² (art. 1.1.1, § 2, 60°/1).","evidenceIds":["e7","e18"]},{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e8"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e9"]}],"timing":[{"text":"On simple request of a candidate counterparty, at the transfer in full ownership; the sentence sets no number of days.","evidenceIds":["e1"]},{"text":"The EPC for non-residential buildings is valid for five years from the date it was drawn up (art. 9.2.6, § 4); the EPC for small non-residential buildings is valid for ten years from the date it was drawn up (art. 9.2.7/1, § 4). For both, the remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e4","e5"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","The handover at the notarial transfer is a separate duty in the second sentence of the same paragraph (lk-ee0fc065-f7c6-4374-b213-3473425c2152).","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definitions of art. 1.1.1 of the order are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for them. The definitions of the Energy Decree are cited from the version from 13 August 2026, archived without an end date; earlier versions were not compared.","Which definition governs: art. 9.2.8 speaks of a 'niet-residentieel gebouw', the term of the decree, and never of a 'niet-residentiële eenheid', the term of art. 1.1.1, § 2, 72°/0/1, of the order. The definition of the certificate (art. 1.1.1, § 2, 36°) names the two side by side. The decree definition is therefore used for the object of this duty; the definition of the unit is given only because the certificate is drawn up per building unit. The two lists of exclusions differ: only the decree has the 50 m² limit.","UNKNOWN: whether art. 9.2.8 covers the transfer of a single building unit. The definition of a building includes parts designed for separate use, but arts. 9.2.8/1 and 9.2.9 name the building unit beside the building and art. 9.2.8, §§ 1 and 2, do not; § 3, third paragraph (passage p-8912245f8ce6335fba4996ca), does, in the notary's duty to report a missing certificate. If a unit is covered, it is also not settled which list of exclusions applies to it.","UNKNOWN: how the duty works for a non-residential building that also contains workshops or industrial units. The texts read do not define 'werkplaats', and the rule on the main use (art. 1.1.1, § 2, 47°/2/1: industry only above 70% of the useful floor area) is written for a building unit, not for a building. Do not decide such a case from this record.","Art. 9.2.8 names only the EPC for non-residential buildings. That the EPC for small non-residential buildings also serves for this duty is a reading of art. 9.2.7/1, § 1, which derogates from arts. 9.2.6 to 9.2.6/1; no text read says so for art. 9.2.8.","Art. 9.2.10/0 lifts the obligation of the first paragraph of § 1 for declaratory deeds and company restructurings. It does not name the third paragraph, so its effect on showing and handing over is not settled here.","In an apartment building art. 9.2.5/3 (version from 7 September 2023, passage p-f336fbbfbc91a41880442467) adds a separate duty in the cases of this paragraph: the owner of a building unit also gives the candidate buyer a copy of the EPC for the common parts. That duty is not recorded here.","LR5 improvement 2026-12-23: split from the compound record lk-2575867d-1a19-478e-a4af-c872752342d7, which an Opus initial review (claude-20261223-rv3b) found joined two independently amendable duties of art. 9.2.8, § 1, third paragraph; this record states the duty to show the certificate on simple request. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr10): the object now follows the definition of non-residential building in Energy Decree art. 1.1.3, 92°/1/0/1, with its exclusions, beside the general definition of a building; the definition of the unit, the size limits of a small unit and the open points were added; the certificate for small units moved from the conditions to the exceptions, because it is an alternative.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2575867d-1a19-478e-a4af-c872752342d7","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 9.2.8, § 1, third paragraph."},{"type":"DEPENDS_ON","target":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","evidenceIds":["e2"],"note":"The certificate shown is the one the transferor must have under the first paragraph."}]}
```

## lk-7e3920f6-021e-4191-ba28-47ac69251e36

- inputSha256: `7e1ddf03f6262cd112231c4154ac7f19fb14eb023a870b18b757ff30e0f5bcac`
- dependencyDigests: `{"lk-2b1b9f42-439c-41db-a833-f971c3e329b2": "a462dbc47cf855c36673ffe719a8a9362dce36622b67490eb26d8d8f2055dee8"}`
- passages: flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (cited), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e3920f6-021e-4191-ba28-47ac69251e36","kind":"deadline","title":"Flemish research premium (Government decree Article 11.3.12, third paragraph): the heritage agency can ask within 60 days for missing documents in a payment request, and the request is deemed refused if they are not supplied in time","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte."}],"actor":{"text":"The heritage agency","evidenceIds":["e1","e2"]},"action":{"text":"Can ask the applicant, in writing or through the designated digital platform, to add the missing data or documents, and sets the term for doing so. If the applicant does not add them in that term, the payment request is deemed refused and the agency informs the applicant.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The payment request is incomplete or does not permit an assessment on the merits.","evidenceIds":["e1"]}],"timing":[{"text":"Request by the agency: within 60 days, starting on the day after the payment request was filed.","evidenceIds":["e1"]},{"text":"Answer by the applicant: within the term that the agency sets.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.12, version 1456020 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article sets no minimum or maximum for the term that the agency gives the applicant, and does not say whether a new payment request is possible after a deemed refusal.","Negative scenario: a complete payment request that permits an assessment on the merits gives no ground for this request.","LR5 improvement 2026-12-23: split from lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-23: the dependency on lk-f9149052-00b4-425c-b648-9fc8858ee43c, which was split, now names its successor lk-2b1b9f42-439c-41db-a833-f971c3e329b2 (filing and payment request).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15","evidenceIds":["e1","e2"],"note":"Third paragraph of the same Article 11.3.12, which the compound record left out."},{"type":"DEPENDS_ON","target":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","evidenceIds":["e1"],"note":"The request concerns the payment request stated in that record."}]}
```

## lk-a6750baf-7438-4b82-93de-b90df731c9ab

- inputSha256: `e2c9f00d23f05fd242531a6dfcd698d145b3d3513117ffccf8ec8fc9446ddb1b`
- dependencyDigests: `{"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1": "a0b82bffd34aed52acadf2a84f8222bd66d7245ec6be7ca0d992d0de028dda35", "lk-4183d9ab-3497-4013-acc8-fed04e61e406": "d3482ef662e55e8ff0632687541d3ec614cb6b00228ebd029592c0b91eda78f6"}`
- passages: flemish-vlarem-ii-1995/p-f6942fb1a66f21d939c13b5e (context), flemish-vlarem-ii-1995/p-490c1a0244a3d3f030797452 (cited), flemish-vlarem-ii-1995/p-89c82018280a6de0ff658e82 (cited), flemish-vlarem-ii-1995/p-50ff4804ab6b4750bdcecfb1 (context), flemish-vlarem-ii-1995/p-8dc654b5a70d1805a3779db4 (cited), flemish-vlarem-ii-1995/p-ffc6fab444f0ddab28846390 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-b0b6ffa160c0c2ee06a933d6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-60c08c22d6f7ea1d47f31e3d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-9cc7bd580decffd86f33ddef (cited), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-7c8c3e4088f66bbb9c889cb8 (context), flemish-vlarem-ii-1995/p-b9242c87a8c046d2b1ec924e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-05dcdc37b8350926846e49dd (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cbc7c775456b8f2dc64fc11f (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-2a88a5a66c2f693425aeb5a2 (context), flemish-vlarem-ii-1995/p-b2c6c787eed1d70c7bacdfda (context), flemish-vlarem-ii-1995/p-78a75d56aafbb7ca60a2131d (cited), flemish-vlarem-ii-1995/p-88ce722e096d2f1c8205818f (context), flemish-vlarem-ii-1995/p-c6c1bbf6014d643693cbe8dc (context), flemish-vlarem-ii-1995/p-c838b76466f43dc529bb350a (cited), flemish-vlarem-ii-1995/p-b9a42b4b6ac6d8f803830a7d (cited), flemish-vlarem-ii-1995/p-771c269725015a8a314a71e7 (context), flemish-vlarem-ii-1995/p-cafd1dadd5b56693fbddd637 (cited), flemish-vlarem-ii-1995/p-6526b84d86a4bdf6d2a8afd3 (context), flemish-vlarem-ii-1995/p-1313a067a5d2c7e6b91dfc78 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5bc786d2a6a49d8e08f51174 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cd8809d6ece6341821f83a76 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-275e49bd8df7f0ca815c6177 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4b1778db45aaf2278b98e1 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-34030665bb225dc0df366df5 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3770b179f1c045d1e83b1efb (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0a2927a31bad7d07e3db97ef (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9fd31ffcfaa296b934e1f92 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-bfee2d0b8d5db9062645182e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6750baf-7438-4b82-93de-b90df731c9ab","kind":"prohibition","title":"VLAREM II art. 5.30.0.2 § 1, 1° (class 1 installations for building materials and mineral products): no operation wholly or partly in a residential area, a water extraction area or protection zone I, II or III; not for existing installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:\n1° die geheel of gedeel­te­lijk gelegen is in een woon­gebied, een water­win­gebied en/of beschermingszone I, II en III;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-490c1a0244a3d3f030797452","quote":"§ 1. Het is verboden een inrichting die overeenkom­stig één of meer van de subrubrieken 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 en 30.10 van de indelings­lijst in de eerste klasse is inge­deeld, te ex­ploi­teren:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8dc654b5a70d1805a3779db4","versionStart":"2017-02-23","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 30 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-60c08c22d6f7ea1d47f31e3d","versionStart":"2026-12-12","quote":"- \"waterwingebied\" en \"beschermingszone type I, II en III\": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-89c82018280a6de0ff658e82","quote":"§ 2. De verbodsbepalingen van § 1 gelden niet voor bestaande inrich­tingen of gedeelten ervan."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9cc7bd580decffd86f33ddef","versionStart":"2026-12-12","quote":"- \"bestaande ingedeelde inrichting\": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:\n- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;\n- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;\n- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;\n- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ffc6fab444f0ddab28846390","versionStart":"2017-02-23","quote":"§ 2. De bepalingen van dit hoofdstuk zijn niet van toepassing op:\n1° het mechanisch behandelen van minerale produkten gekoppeld aan de uitvoering van eigenlijke bouw, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n2° het bewerken van marmer, natuur- of kunststeen gekoppeld aan de uitvoering van eigenlijke bouw-, sloop- of wegenwerken, zijnde handelingen die niet in de indelingslijst zijn ingedeeld;\n3° beton- en mortelmolens."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cbc7c775456b8f2dc64fc11f","quote":"5.30.0.2. (... - ...)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-78a75d56aafbb7ca60a2131d","versionStart":"2017-02-23","quote":"De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c838b76466f43dc529bb350a","versionStart":"2012-03-31","quote":"Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cafd1dadd5b56693fbddd637","versionStart":"2017-02-23","quote":"In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9a42b4b6ac6d8f803830a7d","versionStart":"2012-03-31","quote":"Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-5bc786d2a6a49d8e08f51174","versionStart":"2026-12-12","quote":"- \"gebied\" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :"},{"id":"e16","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"1) wonen;"},{"id":"e17","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"d) een gebied in behoorlijk vergunde, niet-vervallen verkavelingsvergunningen;"},{"id":"e18","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-cd8809d6ece6341821f83a76","versionStart":"2026-12-12","quote":"Voor de toepassing van dit besluit worden de categorieën van gebiedsaanduiding, vermeld in punt sub b), c) en d), gelijkgesteld met de overeenkomstige gebieden, vermeld in punt a);"},{"id":"e19","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-34030665bb225dc0df366df5","versionStart":"2017-02-23","quote":"§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft."},{"id":"e20","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9fd31ffcfaa296b934e1f92","versionStart":"2017-02-23","quote":"Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels"}],"actor":{"text":"Operator of an installation classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10.","evidenceIds":["e2"]},"action":{"text":"Do not operate the installation if it lies wholly or partly in a residential area (woongebied), a water extraction area (waterwingebied) or protection zone I, II or III.","evidenceIds":["e1"]},"conditions":[{"text":"The installation is classified in class 1 under one or more of subrubrics 30.2, 30.3, 30.4, 30.5, 30.7, 30.9 and 30.10 of the classification list.","evidenceIds":["e2"]},{"text":"Chapter 5.30 applies to installations of rubric 30 (art. 5.30.0.1 § 1, version from 23 February 2017).","evidenceIds":["e3"]},{"text":"'Waterwingebied' and 'beschermingszone type I, II en III' are the areas and zones delimited under the groundwater decree of 24 January 1984 (art. 1.1.2).","evidenceIds":["e4"]},{"text":"Residential area ('woongebied'): art. 1.1.2 defines 'gebied', unless specified otherwise, as an area of the regional plans, of the general or special land-use plans, of a designation category such as 'wonen' in a spatial implementation plan, or of a valid subdivision permit. It equates the areas of those later plans and permits with the corresponding regional-plan areas.","evidenceIds":["e15","e16","e17","e18"]}],"exceptions":[{"text":"The prohibitions of § 1 do not apply to existing installations or parts of them (§ 2). Art. 1.1.2 defines existing classified installations, in the main by a permit or operation on 1 January 1993, or by operation at the moment they later became classified.","evidenceIds":["e5","e6"]},{"text":"Chapter 5.30 does not apply to mechanical treatment of mineral products, or working of marble, natural or artificial stone, tied to actual building, demolition or road works, being acts that are not in the classification list, nor to concrete and mortar mixers (art. 5.30.0.1 § 2).","evidenceIds":["e7"]},{"text":"New installations with an acquired right to operate (art. 3.1.1 § 5, version from 23 February 2017): unless the environmental conditions say otherwise, siting rules (inplantingsregels) do not apply to a new installation, or a permitted change to it, if they would prevent the right to operate obtained by a permit or notification, nor at renewal of that permit. Siting rules that apply only because the classification list or a spatial plan changed also do not apply to a new change of at most 100 % of the operation allowed on the date that change took effect.","evidenceIds":["e9","e10"]},{"text":"Existing installations and their changes: art. 3.2.1.1 (version from 31 March 2012) gives them the same exemption for an acquired right to operate. Under art. 3.2.2.2 (version from 23 February 2017) siting rules do not apply to a change of at most 100 % of the operation allowed on 1 January 1993 or, for rules that apply only because the classification list or a spatial plan changed, on the date that change took effect. Apart from these siting exemptions, parts added to an existing installation after 1 January 1993 do not share the transitional rules of section 3.2.1 (art. 3.2.2.1).","evidenceIds":["e11","e12","e13","e14"]},{"text":"The Flemish minister may allow an individual deviation from the environmental conditions of VLAREM II by a reasoned decision (art. 1.2.2.1 § 1); art. 1.2.2ter.3 shows that this includes siting rules.","evidenceIds":["e19","e20"]}],"timing":[{"text":"The archived Codex lists art. 5.30.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e8"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.30.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","In annex 1, version from 3 November 2026, subrubric 30.7 (working of marble and stone) has only classes 2 and 3 (p-a50a5af3cf235ae95b9a869f), so the class 1 condition can no longer be met for it, although the article still lists it.","The boundaries of residential areas follow from the spatial plans and subdivision permits that art. 1.1.2 ('gebied') refers to; these were not read. For a spatial implementation plan without a designation category, art. 1.1.2 looks at a comparable main use, but its equation clause does not name that case.","VLAREM II, as archived, does not define 'inplantingsregels'. That this prohibition is a siting rule is a reading of its content (it depends only on the location of the installation), not a statement of the text. The conditions for an individual deviation (arts. 1.2.2.1 to 1.2.2ter.3) are not worked out here.","The 100 m distance rule is the separate record lk-2459b341-61ec-4221-8c61-a9434a0eebd4.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000024; locations named, § 2 exception, chapter exclusions and zone definition added.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): exceptions for acquired rights to operate and changes (arts. 3.1.1 § 5, 3.2.1.1 and 3.2.2.2) and for individual deviations (art. 1.2.2.1), and the definition of areas (art. 1.1.2) added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000024","evidenceIds":["e1"],"note":"Atomic successor: art. 5.30.0.2 § 1, 1° (location)."},{"type":"DEPENDS_ON","target":"lk-3856ef2e-f0c2-4ceb-b10f-0e85766febc1","evidenceIds":["e7"],"note":"The chapter exclusions for work tied to building, demolition or road works are stated in the target."},{"type":"DEPENDS_ON","target":"lk-4183d9ab-3497-4013-acc8-fed04e61e406","evidenceIds":["e9","e10"],"note":"The siting exemption for new installations with an acquired right to operate (art. 3.1.1 § 5) is stated in the target."}]}
```

## lk-ad7ce7d2-7917-446a-af04-29b8708e2d53

- inputSha256: `90e093dc48d791d90c06e83301bc90ee499fc51f28b653bdf278c7a03c715c1d`
- dependencyDigests: `{"lk-3ed6e565-9afb-42a1-b521-72f1701a990e": "559cf3abdcd9a0451a7131e41083f9a099c4575e5f6e0dcb1c5f52ef78440543"}`
- passages: flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (cited), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (context), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-ca9e93dbb0185c209259ccfd (context), flemish-energy-decree-2010/p-f002a876d900b5412126e615 (cited), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad7ce7d2-7917-446a-af04-29b8708e2d53","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 2 (version from 8 January 2026): whoever draws up a private deed for the transfer in full ownership of a non-residential building states whether a valid EPC exists and was made known","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-94d196b9d5115e006507d200","versionId":"1536418","versionStart":"2026-01-08","quote":"§2. Iedereen die, in voorkomend geval, een onderhandse akte voor de overdracht in volle eigendom van een niet-residentieel gebouw opmaakt, moet vermelden of er voor het gebouw een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de tegenpartij."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;\nf) ...;\ng) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;\nh) elektriciteitscabines;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd."},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"}],"actor":{"text":"Anyone who draws up a private deed (onderhandse akte) for the transfer in full ownership of a non-residential building. This can be the seller, an estate agent or an adviser; the text names no profession.","evidenceIds":["e1"]},"action":{"text":"States in the deed whether a valid EPC for non-residential buildings exists for the building, and whether it was made known to the other party.","evidenceIds":["e1"]},"conditions":[{"text":"A private deed is drawn up; the paragraph does not require one.","evidenceIds":["e1"]},{"text":"The object is a non-residential building (niet-residentieel gebouw): a building with a non-residential main use that is not one of the excluded buildings listed under the exceptions. Art. 9.2.8 uses this term; Energy Decree art. 1.1.3, 92°/1/0/1, defines it, and art. 1.1.1, § 1, of the order applies the definitions of the decree to the order.","evidenceIds":["e1","e7","e8","e9"]},{"text":"For title IX of the order a building is a whole building, or a part designed or adapted for separate use, for which energy is used to reach a specific indoor temperature (art. 1.1.1, § 2, 44°, a). Art. 9.2.6, § 2, adds that every non-residential building unit is always regarded as climate-conditioned.","evidenceIds":["e3","e12"]},{"text":"The certificate relates to one non-residential building unit (art. 9.2.6, § 2). The order defines the non-residential unit (niet-residentiële eenheid) separately, as a building unit with a non-residential main use except units in temporary buildings in principle used for no longer than two years, units used for worship and religious activities, workshops, industrial building units, units of an agricultural building not meant for housing, and electricity cabins (art. 1.1.1, § 2, 72°/0/1).","evidenceIds":["e11","e13","e14"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e4"]}],"exceptions":[{"text":"Excluded from the term non-residential building, so outside this duty (Energy Decree art. 1.1.3, 92°/1/0/1): stand-alone buildings with a total useful floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings used for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods (art. 1.1.3, 68°/1/0); workshops (werkplaatsen); buildings of a farm not meant for housing; electricity cabins.","evidenceIds":["e8","e9","e10"]},{"text":"Alternative certificate, not an exemption: for a small non-residential unit an EPC for small non-residential buildings can be drawn up instead of the ordinary one (art. 9.2.7/1, § 1). A small unit has a useful floor area of at most 500 m², and the contiguous whole of non-residential building units in the same building to which it belongs has at most 1000 m² and contains no non-residential unit above 500 m² (art. 1.1.1, § 2, 60°/1).","evidenceIds":["e15","e16"]},{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e5"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e6"]}],"timing":[{"text":"At the time the private deed is drawn up.","evidenceIds":["e1"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definitions of art. 1.1.1 of the order are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for them. The definitions of the Energy Decree are cited from the version from 13 August 2026, archived without an end date; earlier versions were not compared.","Which definition governs: art. 9.2.8 speaks of a 'niet-residentieel gebouw', the term of the decree, and never of a 'niet-residentiële eenheid', the term of art. 1.1.1, § 2, 72°/0/1, of the order. The definition of the certificate (art. 1.1.1, § 2, 36°) names the two side by side. The decree definition is therefore used for the object of this duty; the definition of the unit is given only because the certificate is drawn up per building unit. The two lists of exclusions differ: only the decree has the 50 m² limit.","UNKNOWN: whether art. 9.2.8 covers the transfer of a single building unit. The definition of a building includes parts designed for separate use, but arts. 9.2.8/1 and 9.2.9 name the building unit beside the building and art. 9.2.8, §§ 1 and 2, do not; § 3, third paragraph (passage p-8912245f8ce6335fba4996ca), does, in the notary's duty to report a missing certificate. If a unit is covered, it is also not settled which list of exclusions applies to it.","UNKNOWN: how the duty works for a non-residential building that also contains workshops or industrial units. The texts read do not define 'werkplaats', and the rule on the main use (art. 1.1.1, § 2, 47°/2/1: industry only above 70% of the useful floor area) is written for a building unit, not for a building. Do not decide such a case from this record.","Art. 9.2.8 names only the EPC for non-residential buildings. That the EPC for small non-residential buildings also serves for this duty is a reading of art. 9.2.7/1, § 1, which derogates from arts. 9.2.6 to 9.2.6/1; no text read says so for art. 9.2.8.","Authentic deeds fall under § 3, which is not in this record. The parallel rule for building rights and long leases is lk-846bf55e-1991-4447-a182-a66c401ab638.","Whether the statement is also due before the minister's start date for the building type is not settled: art. 9.2.10/1 refers to the obligations of the whole of art. 9.2.8.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr9): the object now follows the definition of non-residential building in Energy Decree art. 1.1.3, 92°/1/0/1, with its exclusions, beside the general definition of a building; the definition of the unit, the size limits of a small unit and the open points were added."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","evidenceIds":["e1","e2"],"note":"The statement concerns the certificate that the transferor must have under § 1."}]}
```

## lk-df018c77-af11-41cb-8d6b-fc47c68560c7

- inputSha256: `9503caa79dd3b2b0d1f350e418abcc1ac0208f0d84bd0d8f32381ccb68a6baec`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df018c77-af11-41cb-8d6b-fc47c68560c7","kind":"obligation","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): the borehole is sealed at the top to prevent pollution of the aquifers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Seal the borehole at the top to prevent pollution of the aquifers.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026). This is no exemption from the rule itself: art. 6.9.1.2 (version from 5 March 2010) imposes the same rule, in the same words, on groundwater extractions and boreholes that are not classified (art. 6.9.0.1).","evidenceIds":["e7","e2","e12","e13","e14","e15"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply, but art. 6.9.1.2 imposes the same rule where non-classified groundwater extraction or a borehole is involved.","evidenceIds":["e8","e2","e12","e13"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under chapter 6.9: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1, good practice, recognised drilling company and notification) and lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b (art. 6.9.1.2, the same three rules as art. 5.53.2.1, in one record). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-f55b626d-3033-44ed-8e1b-583cfce84d88 and lk-0e36440c-21fd-4a27-816b-95aec6f18c8e.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): the first exception now states that art. 6.9.1.2 imposes the same rule on non-classified extractions and boreholes, and names the dewatering of rubric 53.5, 1° and 2°, that the 150 m³ exemption leaves out.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, first sentence (sealing the top)."}]}
```

## lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b

- inputSha256: `a7bb3140463b1d66aa97bf565a01ec6f323d2f06c14f38fb442259b2b7f03479`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-9ddc6951825e94bc7e019cdb (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (cited), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-365b2b3df60c98bd525e365a (context), flemish-heritage-government-decree-2014/p-35603d55157c07652413cd83 (cited), flemish-heritage-government-decree-2014/p-bbfab584d3e0c34ec645c751 (context), flemish-heritage-decree-2013/p-ad3177f226b021df9f48a6ff (cited), flemish-heritage-decree-2013/p-2c2a89c0cfaf26f352d9526a (cited), flemish-heritage-decree-2013/p-e1a07b34808f709a401ae81c (context), flemish-heritage-decree-2013/p-89fbf1022c83923fd00df44a (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (cited), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b","kind":"reference","title":"Protected townscape structural work notification procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-c287c84370d725990e92141d","versionId":"1455974","versionStart":"2023-01-01","quote":"2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"een lijst met toelatingsplichtige handelingen opgenomen."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-35603d55157c07652413cd83","versionId":"1255258","versionStart":"2015-01-01","quote":"Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen."},{"id":"e10","sourceId":"flemish-heritage-decree-2013","passageId":"p-2c2a89c0cfaf26f352d9526a","versionId":"1223695","versionStart":"2015-01-01","quote":"De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, tweede streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven."},{"id":"e11","sourceId":"flemish-heritage-decree-2013","passageId":"p-2c2a89c0cfaf26f352d9526a","versionId":"1223695","versionStart":"2015-01-01","quote":"Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als overgangszone bij een monument."},{"id":"e12","sourceId":"flemish-heritage-decree-2013","passageId":"p-ad3177f226b021df9f48a6ff","versionId":"1223694","versionStart":"2015-01-01","quote":"De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten voor de wijziging bij het decreet van 22 februari 1995, de besluiten als stads- of dorpsgezicht in de zin van artikel 2, 3°, eerste streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten na de wijziging bij het decreet van 22 februari 1995 behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven."},{"id":"e13","sourceId":"flemish-heritage-decree-2013","passageId":"p-ad3177f226b021df9f48a6ff","versionId":"1223694","versionStart":"2015-01-01","quote":"Ten aanzien van deze beschermingsbesluiten gelden de gevolgen die dit decreet verbindt aan een bescherming als stads- en dorpsgezicht."},{"id":"e14","sourceId":"flemish-heritage-decree-2013","passageId":"p-195bf4a666d85a9101e82877","versionId":"1507131","versionStart":"2026-04-01","quote":"15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;"}],"actor":{"text":"Person planning structural works in a protected townscape or village view","evidenceIds":["e1","e2"]},"action":{"text":"Apply the Article 6.3.12 notification procedure to the listed structural-element works only where its scope conditions hold.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Removal, replacement, alteration or strengthening of structural elements in a protected townscape or village view is visible from the public road.","evidenceIds":["e1","e2","e4"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"The works are exempt from authorization or notification under the approved management plan specified in Article 6.3.12.","evidenceIds":["e4"]},{"text":"The notification procedure does not apply when authorization is also required because of protection as a monument, cultural-historical landscape or archaeological site.","evidenceIds":["e3"]},{"text":"If the intervention constitutes full or partial demolition, erection, placement or rebuilding of a building or construction, use the separate Article 6.3.12 authorization procedure, subject to the statutory heritage-value condition in Article 6.4.7; not every removal or replacement of a structural element necessarily constitutes demolition.","evidenceIds":["e2","e6","e7"]},{"text":"Article 6.2.5 and its list, including \"structural elements\", do not apply to a town or village view whose provisional or final protection order was made under the Heritage Decree and contains its own list of acts (Article 6.2.1). The list in that order then decides which acts are covered, and the Article 6.3.12 procedure applies to the acts in the order that are visible from the public road and not exempt.","evidenceIds":["e4","e8","e9"]},{"text":"The procedure does not apply on the basis of an old order that protected the town or village view under Article 2, 3°, second indent, of the decree of 3 March 1976. Until it is amended or lifted, such an order has the effects of a transition zone near a monument, together with the general and special maintenance rules (Article 12.3.10), and a transition zone is not in the definition of protected property to which Article 6.4.4 applies. Old orders made before the amendment by the decree of 22 February 1995, and later orders under the first indent, do have the effects of a protected town or village view (Article 12.3.9).","evidenceIds":["e5","e10","e11","e12","e13","e14"]}],"limitations":["Draft reading of archived Article 6.2.5. (Codex version 1455974; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","Consult Article 6.3.12 for the procedure and the separate authorization route for demolition, erection, placement or rebuilding; do not infer a general exemption from other permits.","Which list applies depends on the individual protection order, which was not read. Check the order of the townscape concerned first; until then the applicability of Article 6.2.5 is UNKNOWN.","Article 6.2.5 is in subdivision 4 of chapter 6, section 2, and so falls under the exclusion of subdivisions 2 to 7 in Article 6.2.1.","Negative scenario: if the order has its own list and that list does not name works on structural elements, this record does not require a notification for them.","LR5 improvement 2026-12-23: exception for protection orders with their own list of acts (Article 6.2.1) added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415).","For a protection order under the decree of 3 March 1976, read the order and its date to see whether it rests on the first or the second indent of Article 2, 3°. Until then the applicability of this procedure is UNKNOWN. That decree is not archived, so the wording of the two indents was not read.","That an old second-indent order does not lead to this notification is a reading of Articles 2.1, 6.4.4 and 12.3.10 of the Heritage Decree together; no article says so in those words. Another protection of the same property, or special rules in the order itself, can still require something else.","Articles 6.1.3 and 6.1.4 of the Government decree waive the authorization (\"toelating\") for immediate consolidation and safety measures in an emergency, for acts imposed in a warning or formal notice under the conditions stated there, and for regular maintenance. They do not mention the notification (\"melding\"), so whether they also set aside the Article 6.3.12 notification is UNKNOWN. Damage and emergency measures must be reported to the heritage agency in writing without delay (Article 6.4.1 of the Government decree).","LR5 improvement 2026-12-23: exception for old protection orders under the second indent of Article 2, 3°, of the decree of 3 March 1976 (Articles 12.3.9 and 12.3.10) and a limitation on the exemptions of Articles 6.1.3 and 6.1.4 added (review claude-20261223-fr11, package lp-269cd11ca47018ceae65da3f)."]}
```

## lk-e7be0308-f2fe-4804-9439-681f481e2220

- inputSha256: `25f565ede3e902f37195746eb325c999f9b95b97869204bfc75c978511222559`
- dependencyDigests: `{"lk-2b1b9f42-439c-41db-a833-f971c3e329b2": "a462dbc47cf855c36673ffe719a8a9362dce36622b67490eb26d8d8f2055dee8"}`
- passages: flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context), flemish-heritage-government-decree-2014/p-1a8ad461cfc3f39bb19ef64e (cited), flemish-heritage-government-decree-2014/p-1ed86bc489fcfbbe4bf57fa5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7be0308-f2fe-4804-9439-681f481e2220","kind":"obligation","title":"Flemish research premium (Government decree Article 11.3.12, second and fourth paragraphs): the heritage agency pays after the management plan is approved or the prior research is found to be correctly carried out, and gives reasons for a refusal","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-1a8ad461cfc3f39bb19ef64e","versionId":"1456020","versionStart":"2023-01-01","quote":"Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing."}],"actor":{"text":"The heritage agency","evidenceIds":["e1","e2"]},"action":{"text":"Pays the research premium.","evidenceIds":["e1"]},"conditions":[{"text":"The management plan is approved, or it is established that the prior research was correctly carried out.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the works or services carried out are not accepted, payment is refused with reasons, and the agency informs the applicant of the decision in writing or through the designated digital platform.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.3.12, version 1456020 (publisher start 2023-01-01, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The management plan alternative still stands in Article 11.3.12, but Article 11.3.1 covers only necessary prior research, and category 1° of Article 11.3.5 is deleted in the version with publisher start 1 January 2025. The deleted text and its transitional rules are not archived, so whether new research premiums for a management plan are still possible is UNKNOWN; the alternative may matter only for earlier premiums.","The article sets no term for the payment. Article 11.3.13 limits the works and services that count for the payment.","Two other rules can also stop or lower the payment. An incomplete payment request that is not completed in time is deemed refused: see lk-7e3920f6-021e-4191-ba28-47ac69251e36 (Article 11.3.12, third paragraph). If all public contributions together exceed 100% of the demonstrated cost, the premium is reduced: see lk-fe8546b7-f787-439d-8ec8-772d3e421692 (Article 11.1.2, second paragraph).","Negative scenario: filing the final report alone does not lead to payment; the agency must first find that the research was correctly carried out.","LR5 improvement 2026-12-23: split from lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-23: the dependency on lk-f9149052-00b4-425c-b648-9fc8858ee43c, which was split, now names its successor lk-2b1b9f42-439c-41db-a833-f971c3e329b2 (filing and payment request); references to the deemed refusal and to the reduction above 100% public contributions were added (review claude-20261223-fr5, package lp-73081c44e1cc02f2880324bd).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98744cf4-4fa4-47c3-b7b9-264b4a74ef15","evidenceIds":["e1"],"note":"Payment by the agency; e1 repeats its e2."},{"type":"DEPENDS_ON","target":"lk-2b1b9f42-439c-41db-a833-f971c3e329b2","evidenceIds":["e1"],"note":"The agency pays on the documents and the payment request stated in that record."}]}
```

## lk-ee0fc065-f7c6-4374-b213-3473425c2152

- inputSha256: `74616aaf17b48c2f3d4b88d3c5d11dd51a31311c1fdcdf1119dd4666336208c3`
- dependencyDigests: `{"lk-3ed6e565-9afb-42a1-b521-72f1701a990e": "559cf3abdcd9a0451a7131e41083f9a099c4575e5f6e0dcb1c5f52ef78440543"}`
- passages: flemish-energy-decree-2010/p-2d066eba178678d86229a934 (context), flemish-energy-decree-2010/p-9029adc7906211d792be0e1e (cited), flemish-energy-decree-2010/p-94d196b9d5115e006507d200 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-984e6a627fe6078fd2c7cdb9 (context), flemish-energy-decree-2010/p-6df54e1ef4e62e035f3994f9 (cited), flemish-energy-decree-2010/p-3f13b4b8c5dfe2314ce6ddf2 (context), flemish-energy-decree-2010/p-3b89e931db7eb76daf2c2318 (context), flemish-energy-decree-2010/p-dcd8987b16a1590b828e8b33 (cited), flemish-energy-decree-2010/p-59037c7db77b41b2e0fd59ba (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-8912245f8ce6335fba4996ca (context), flemish-energy-decree-2010/p-3c52a5fee879fb6b434a3fe6 (cited), flemish-energy-decree-2010/p-4c757b3f86943f6a9ba04474 (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (context), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-ca9e93dbb0185c209259ccfd (context), flemish-energy-decree-2010/p-f002a876d900b5412126e615 (cited), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee0fc065-f7c6-4374-b213-3473425c2152","kind":"obligation","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 9.2.8, § 1, third paragraph, second sentence (version from 8 January 2026): at the notarial transfer of a non-residential building in full ownership the owner or holder of a real right hands a valid EPC over to the acquirer","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"Bij de notariële overdracht in volle eigendom van een niet-residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat niet-residentiële gebouwen over aan de partij aan wie het niet-residentiële gebouw wordt overgedragen.","id":"e1"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-9029adc7906211d792be0e1e","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"sourceId":"flemish-energy-decree-2010","passageId":"p-6df54e1ef4e62e035f3994f9","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen.","id":"e5"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-dcd8987b16a1590b828e8b33","versionId":"1454294","versionStart":"2022-09-10","quote":"De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-3c52a5fee879fb6b434a3fe6","versionId":"1536418","versionStart":"2026-01-08","quote":"§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;\nf) ...;\ng) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;\nh) elektriciteitscabines;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"}],"actor":{"text":"The owner or the holder of a real right (houder van een zakelijk recht) of the non-residential building transferred. A contractor or developer is bound only when it has that capacity.","evidenceIds":["e1"]},"action":{"text":"Hands a valid EPC for non-residential buildings over to the party to whom the building is transferred.","evidenceIds":["e1"]},"conditions":[{"text":"The object is a non-residential building (niet-residentieel gebouw): a building with a non-residential main use that is not one of the excluded buildings listed under the exceptions. Art. 9.2.8 uses this term; Energy Decree art. 1.1.3, 92°/1/0/1, defines it, and art. 1.1.1, § 1, of the order applies the definitions of the decree to the order.","evidenceIds":["e1","e10","e11","e12"]},{"text":"For title IX of the order a building is a whole building, or a part designed or adapted for separate use, for which energy is used to reach a specific indoor temperature (art. 1.1.1, § 2, 44°, a). Art. 9.2.6, § 2, adds that every non-residential building unit is always regarded as climate-conditioned.","evidenceIds":["e3","e15"]},{"text":"The certificate relates to one non-residential building unit (art. 9.2.6, § 2). The order defines the non-residential unit (niet-residentiële eenheid) separately, as a building unit with a non-residential main use except units in temporary buildings in principle used for no longer than two years, units used for worship and religious activities, workshops, industrial building units, units of an agricultural building not meant for housing, and electricity cabins (art. 1.1.1, § 2, 72°/0/1).","evidenceIds":["e14","e16","e17"]},{"text":"The minister sets, per type of non-residential building and unit, the date from which a certificate must be available for arts. 9.2.8 and 9.2.9.","evidenceIds":["e6"]}],"exceptions":[{"text":"Excluded from the term non-residential building, so outside this duty (Energy Decree art. 1.1.3, 92°/1/0/1): stand-alone buildings with a total useful floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings used for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods (art. 1.1.3, 68°/1/0); workshops (werkplaatsen); buildings of a farm not meant for housing; electricity cabins.","evidenceIds":["e11","e12","e13"]},{"text":"Alternative certificate, not an exemption: for a small non-residential unit an EPC for small non-residential buildings can be drawn up instead of the ordinary one (art. 9.2.7/1, § 1). A small unit has a useful floor area of at most 500 m², and the contiguous whole of non-residential building units in the same building to which it belongs has at most 1000 m² and contains no non-residential unit above 500 m² (art. 1.1.1, § 2, 60°/1).","evidenceIds":["e7","e18"]},{"text":"Expropriation handled by the federal acquisition committee and the competent service of the Flemish Tax Administration: no certificate needs to be available.","evidenceIds":["e8"]},{"text":"An owner or holder of a real right with a valid certificate at construction (EPC bij de bouw) for the whole building or unit may use it instead.","evidenceIds":["e9"]}],"timing":[{"text":"At the notarial transfer in full ownership; no request is needed.","evidenceIds":["e1"]},{"text":"The EPC for non-residential buildings is valid for five years from the date it was drawn up (art. 9.2.6, § 4); the EPC for small non-residential buildings is valid for ten years from the date it was drawn up (art. 9.2.7/1, § 4). For both, the remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e4","e5"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","Showing the certificate to a candidate counterparty on request is a separate duty in the first sentence of the same paragraph (lk-4ea6d8d6-7221-4074-913b-e624d37c6f14).","UNKNOWN: the ministerial decision that sets the start date per building type (art. 9.2.10/1) was not found in the archived ministerial decision on the EPC. Do not treat the obligation as in force for every building type without that date.","Flemish guidance names a date for letting and notarial transfers (lk-7af73e5f-7dfe-4748-b9e7-e73dcb588f32); guidance does not replace the ministerial date.","The creation or transfer of a building right or long lease (art. 9.2.8/1) and letting (art. 9.2.9) are not covered.","The definitions of art. 1.1.1 of the order are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for them. The definitions of the Energy Decree are cited from the version from 13 August 2026, archived without an end date; earlier versions were not compared.","Which definition governs: art. 9.2.8 speaks of a 'niet-residentieel gebouw', the term of the decree, and never of a 'niet-residentiële eenheid', the term of art. 1.1.1, § 2, 72°/0/1, of the order. The definition of the certificate (art. 1.1.1, § 2, 36°) names the two side by side. The decree definition is therefore used for the object of this duty; the definition of the unit is given only because the certificate is drawn up per building unit. The two lists of exclusions differ: only the decree has the 50 m² limit.","UNKNOWN: whether art. 9.2.8 covers the transfer of a single building unit. The definition of a building includes parts designed for separate use, but arts. 9.2.8/1 and 9.2.9 name the building unit beside the building and art. 9.2.8, §§ 1 and 2, do not; § 3, third paragraph (passage p-8912245f8ce6335fba4996ca), does, in the notary's duty to report a missing certificate. If a unit is covered, it is also not settled which list of exclusions applies to it.","UNKNOWN: how the duty works for a non-residential building that also contains workshops or industrial units. The texts read do not define 'werkplaats', and the rule on the main use (art. 1.1.1, § 2, 47°/2/1: industry only above 70% of the useful floor area) is written for a building unit, not for a building. Do not decide such a case from this record.","Art. 9.2.8 names only the EPC for non-residential buildings. That the EPC for small non-residential buildings also serves for this duty is a reading of art. 9.2.7/1, § 1, which derogates from arts. 9.2.6 to 9.2.6/1; no text read says so for art. 9.2.8.","Art. 9.2.10/0 lifts the obligation of the first paragraph of § 1 for declaratory deeds and company restructurings. It does not name the third paragraph, so its effect on showing and handing over is not settled here.","In an apartment building art. 9.2.5/3 (version from 7 September 2023, passage p-f336fbbfbc91a41880442467) adds a separate duty in the cases of this paragraph: the owner of a building unit also gives the candidate buyer a copy of the EPC for the common parts. That duty is not recorded here.","LR5 improvement 2026-12-23: split from the compound record lk-2575867d-1a19-478e-a4af-c872752342d7, which an Opus initial review (claude-20261223-rv3b) found joined two independently amendable duties of art. 9.2.8, § 1, third paragraph; this record states the duty to hand the certificate over at the notarial transfer. Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr10): the object now follows the definition of non-residential building in Energy Decree art. 1.1.3, 92°/1/0/1, with its exclusions, beside the general definition of a building; the definition of the unit, the size limits of a small unit and the open points were added; the certificate for small units moved from the conditions to the exceptions, because it is an alternative.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2575867d-1a19-478e-a4af-c872752342d7","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 9.2.8, § 1, third paragraph."},{"type":"DEPENDS_ON","target":"lk-3ed6e565-9afb-42a1-b521-72f1701a990e","evidenceIds":["e2"],"note":"The certificate handed over is the one the transferor must have under the first paragraph."}]}
```

## lk-f55b626d-3033-44ed-8e1b-583cfce84d88

- inputSha256: `5e20bb219ceaefe3fd0579e2f6d0da8ce1880d7f2c7b628a01afccf442c11a95`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-e5105981344cd985ee9aa7db (context), flemish-vlarem-ii-1995/p-add271578a63200e28dfba34 (cited), flemish-vlarem-ii-1995/p-937b9f0f68830b2270d5dd03 (context), flemish-vlarem-ii-1995/p-a8b6ecdf5bb49eccf7dff64f (context), flemish-vlarem-ii-1995/p-464746ec4d83dd7210468eb0 (cited), flemish-vlarem-ii-1995/p-026bb255a560453825cf219a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-76d00d45014823a3166ae1f0 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e1549afe69e01a3c7a3eb9b9 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-cf4220667155f539c1545c86 (context), flemish-vlarem-ii-1995/p-231bb9ab807d78c21f35c16c (context), flemish-vlarem-ii-1995/p-5b539a484b5d330c5db0b562 (cited), flemish-vlarem-ii-1995/p-998d2c6ee921c6e952179e6c (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f55b626d-3033-44ed-8e1b-583cfce84d88","kind":"prohibition","title":"VLAREM II art. 5.53.2.1 (groundwater extraction, rubric 53): different aquifers may not be connected, neither through several filters in one borehole nor through the space between the well and the borehole wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Winning van grondwater"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-add271578a63200e28dfba34","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-464746ec4d83dd7210468eb0","versionStart":"2025-04-08","quote":"De peilputten worden aangelegd volgens de regels van het goede vakmanschap, vermeld in artikel 5.53.1.2, 5.53.2.1 en 5.53.2.2."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"(ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e1549afe69e01a3c7a3eb9b9","quote":"5.53.2.1. (... - ...)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5b539a484b5d330c5db0b562","versionStart":"2017-02-23","quote":"(In afwijking van artikel 3.2.1.2, § 3, en tenzij anders vermeld in de desbetreffende bepalingen moeten bestaande inrichtingen aan de strengere en bijkomende voorschriften die door het B.V.R. 19 januari 1999 aan dit besluit worden toegevoegd, voldoen:\n1° vanaf 1 januari 2003 voor de strengere of bijkomende voorschriften die emissie- of constructienormen betreffen;\n2° vanaf 1 januari 2000 voor de strengere of bijkomende voorschriften die geen emissie- of constructienormen betreffen;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e15","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"}],"actor":{"text":"Operator of a classified groundwater extraction (rubric 53) and the company that drills or builds the well. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Do not connect different aquifers with each other, neither through several filters in one borehole nor through the space between the well and the wall of the borehole.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.53 applies to the installations of rubric 53 of the classification list, groundwater extraction, which includes dewatering for works and utilities (rubric 53.2) (art. 5.53.1.1 § 1, version from 26 November 2022).","evidenceIds":["e2","e3","e4"]},{"text":"The rules also apply to the monitoring wells (peilputten) that arts. 5.53.4.1 and 5.53.6.2.5 require (versions from 8 April 2025).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Not classified in rubric 53, and so outside chapter 5.53, if they lie outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up (annex 1, version from 3 November 2026). This is no exemption from the rule itself: art. 6.9.1.2 (version from 5 March 2010) imposes the same rule, in the same words, on groundwater extractions and boreholes that are not classified (art. 6.9.0.1).","evidenceIds":["e7","e2","e12","e13","e14","e15"]},{"text":"Drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure, is not classified in any zone. Chapter 5.53 then does not apply, but art. 6.9.1.2 imposes the same rule where non-classified groundwater extraction or a borehole is involved.","evidenceIds":["e8","e2","e12","e13"]}],"timing":[{"text":"Inserted by the decree of 19 January 1999, art. 240, in force on 1 May 1999 according to the Codex annotation.","evidenceIds":["e9"]},{"text":"The archived Codex lists art. 5.53.2.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026.","evidenceIds":["e1","e10"]},{"text":"Existing installations had to meet the stricter or additional rules added by the decree of 19 January 1999 from 1 January 2003 for emission or construction standards and from 1 January 2000 for other rules, unless otherwise provided (art. 3.2.1.2 § 3).","evidenceIds":["e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.53.2.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Drilling, building or changing the well may only be done by a recognised drilling company, unless the activity is outside that recognition: lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80 (art. 5.53.1.2). The code of good practice of annex 5.53.1 gives technical detail and was not compared here.","Groundwater extractions and boreholes that are not classified fall under chapter 6.9: lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f (art. 6.9.1.1, good practice, recognised drilling company and notification) and lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b (art. 6.9.1.2, the same three rules as art. 5.53.2.1, in one record). Other borings are the subject of chapter 5.55: lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d.","Whether this rule is a construction standard (1 January 2003) or another rule (1 January 2000) under the transition for existing installations is not settled by the text; both dates have passed.","The other rules of the article are the separate records lk-df018c77-af11-41cb-8d6b-fc47c68560c7 and lk-0e36440c-21fd-4a27-816b-95aec6f18c8e.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000033; scope, start date and transition added.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-fr8): the first exception now states that art. 6.9.1.2 imposes the same rule on non-classified extractions and boreholes, and names the dewatering of rubric 53.5, 1° and 2°, that the 150 m³ exemption leaves out.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000033","evidenceIds":["e1"],"note":"Atomic successor: art. 5.53.2.1, second sentence (no connection of aquifers)."}]}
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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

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

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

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

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-0e36440c-21fd-4a27-816b-95aec6f18c8e, lk-df018c77-af11-41cb-8d6b-fc47c68560c7, lk-f55b626d-3033-44ed-8e1b-583cfce84d88)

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

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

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

### flemish-vlarem-ii-1995 p-b2c6c787eed1d70c7bacdfda (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 4. Voor nieuwe inrichtingen die op datum van inwerkingtreden van dit besluit regelmatig vergund dan wel gemeld zijn, gelden ze eveneens overeenkomstig de in § 3 bedoelde overgangsbepalingen, maar enkel voor wat die voorwaarden betreft die strenger zijn dan de voorwaarden die op datum van inwerkingtreden van dit besluit reeds van toepassing waren op hun uitbating.
```

### flemish-vlarem-ii-1995 p-78a75d56aafbb7ca60a2131d (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 5. Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een nieuwe inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
De inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, gelden evenmin voor elke nieuwe verandering van de vergunde of gemelde nieuwe inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
De inplantingsregels die voor gevaarlijke producten of brandbare vloeistoffen van toepassing of strenger worden louter door de inwerkingtreding van dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, zijn niet van toepassing op bestaande opslag van gevaarlijke producten en brandbare vloeistoffen, als vermeld in artikel 3.2.3.1. Deze inplantingsregels zijn ook niet van toepassing bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-88ce722e096d2f1c8205818f (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.1.2. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c6c1bbf6014d643693cbe8dc (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 6.10.2.7. (vanaf 2011-01-23)
De Vlaamse minister kan verdere voorwaarden voor de aanvraag van een conformiteitsattest bepalen, meer bepaald voor de elektronische aanvraagprocedure en de samenstelling van het aanvraagdossier.
```

### flemish-vlarem-ii-1995 p-c838b76466f43dc529bb350a (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.1.1. (vanaf 2012-03-31)
Tenzij anders vermeld in de milieuvoorwaarden, zijn de inplantingsregels niet van toepassing op een bestaande inrichting of op de toegelaten verandering eraan als die het recht tot exploitatie, verkregen uit een verleende vergunning of melding, verhinderen, en bij hernieuwing van die vergunning.
```

### flemish-vlarem-ii-1995 p-b9a42b4b6ac6d8f803830a7d (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.2.1. (vanaf 2012-03-31)
Met behoud van de afwijkende regeling inzake toepassing van de inplantingsregels, vermeld in artikel 3.2.1.1 en 3.2.2.2, gelden de overgangsbepalingen voor bestaande inrichtingen, vermeld in afdeling 3.2.1, niet voor onderdelen van een inrichting die na 1 januari 1993 bij een bestaande inrichting werden of worden gevoegd, ongeacht de grootte ervan.
```

### flemish-vlarem-ii-1995 p-771c269725015a8a314a71e7 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 5. De bepalingen van de paragrafen 1 tot en met 4 zijn van overeenkomstige toepassing op de meldingsplichtige inrichtingen.
```

### flemish-vlarem-ii-1995 p-cafd1dadd5b56693fbddd637 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.2.2.2. (vanaf 2017-02-23)
De inplantingsregels zijn niet van toepassing op de verandering van een bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op 1 januari 1993 was toegelaten.
In afwijking van het eerste lid gelden de inplantingsregels waarvan de toepassing louter het gevolg is van een wijziging van de indelingslijst of van de plannen van aanleg of ruimtelijke uitvoeringsplannen, evenmin voor de verandering van de bestaande inrichting die beperkt is tot maximaal 100 % van de exploitatie die op de datum van de inwerkingtreding van de wijzigende bepalingen was toegelaten.
```

### flemish-vlarem-ii-1995 p-6526b84d86a4bdf6d2a8afd3 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 3.3.0.1. (vanaf 2017-02-23)
De bijzondere milieuvoorwaarden bestaan uit een coherent geheel van voorschriften, maatregelen en verplichtingen om de hinder en de risico's afkomstig van de exploitatie van de ingedeelde inrichting of activiteit, voor de mens en het milieu tot een aanvaardbaar niveau te beperken.
Als dat noodzakelijk is, of, in voorkomend geval, ter uitvoering van Europese verplichtingen worden in de meldingsakte en in de omgevingsvergunning, vermeld in artikel 2, eerste lid, 6° respectievelijk 7°, van het decreet van 25 april 2014, bijzondere milieuvoorwaarden bepaald ter voorkoming en bestrijding van :
1° hinder en risico's als gevolg van de directe of indirecte inbreng van stoffen, trillingen, warmte, licht of geluid in lucht, water of bodem die de gezondheid van de mens of de milieukwaliteit kunnen aantasten;
2° risico's op ongevallen als gevolg van de exploitatie en de gevolgen daarvan voor de gezondheid van de mens en het milieu;
3° hinder en risico's door uitputting van hernieuwbare en niet-hernieuwbare hulpbronnen, de verspilling van materialen en energie in het algemeen alsook de schadelijke gevolgen voor mens en milieu, verbonden aan materiaalgebruik en -verbruik;
4° mobiliteitshinder.
```

### flemish-vlarem-ii-1995 p-1313a067a5d2c7e6b91dfc78 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5bc786d2a6a49d8e08f51174 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2 worden eveneens als nieuwe inrichtingen beschouwd, en dit voor wat de subrubriek 3.4. en 3.6.3. van de indelingslijst betreft, de hierna aangegeven ingedeelde inrichtingen die niet in werking waren op de erbij vermelde data, of waarvan de verwerkingscapaciteit sinds die data voor de desbetreffende stoffen met meer dan 100 % is vergroot:
- op 27 maart 1982, voor lozingen van kwik, zoals bedoeld in Richtlijn 82/176/EEG;
- op 24 oktober 1983, voor lozingen van cadmium, zoals bedoeld in Richtlijn 83/513/EEG;
- op 17 maart 1984, voor lozingen van kwik, zoals bedoeld in Richtlijn 84/156/EEG;
- op 17 oktober 1984, voor lozingen van hexachloorcyclohexaan (HCH), zoals bedoeld in Richtlijn 84/491/EEG;
- op 4 juli 1987, voor lozingen van tetrachloorkoolstof, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van DDT, zoals bedoeld in Richtlijn 86/280/EEG;
- op 4 juli 1987, voor lozingen van 2,3,4,5,6-pentachloorfenol-l-hydroxy-benzeen en haar zouten (PCP), zoals be-doeld in Richtlijn 86/280/EEG;
- op 25 juni 1989, voor lozingen van aldrin, dieldrin, endrin en isodrin, zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbenzeen (HCB), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van hexachloorbutadieen (HCBD), zoals bedoeld in Richtlijn 88/347/EEG;
- op 25 juni 1989, voor lozingen van chloroform, zoals bedoeld in Richtlijn 88/347/EEG;
- "de de subentiteit van het departement, bevoegd voor geluidshinder, bevoegd voor geluidshinder" : de subentiteit van het departement, bevoegd voor geluidshinder;
- "de afdeling, bevoegd voor het internationaal milieubeleid" : de subentiteit van het departement, bevoegd voor het internationaal beleid;
- "de Vlaamse minister" : de Vlaamse minister, bevoegd voor het leefmilieu;
- "de afdeling, bevoegd voor erkenningen" : de afdeling milieu, bevoegd voor de omgevingsvergunning : de afdeling binnen het Departement LNE van de Vlaamse overheid die bevoegd is voor de omgevingsvergunning;
- "gebied" : tenzij het anders is gepreciseerd in de indelingslijst of de desbetreffende hoofdstukken, afdelingen of subafdelingen, een van de volgende gebieden of categorieën van gebiedsaanduidingen :
a) een gebied, bepaald in de gewestplannen, met bestemmingsvoorschriften als vermeld in het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen, en de ermee vergelijkbare gebieden;
b) een gebied, bepaald in de algemene of bijzondere plannen van aanleg;
c) als er een categorie van gebiedsaanduiding voor een gebied is aangegeven in de gewestelijke, provinciale of gemeentelijke ruimtelijke uitvoeringsplannen, definitief vastgesteld in uitvoering van de Vlaamse Codex Ruimtelijke Ordening een van de volgende categorieën van gebiedsaanduiding :
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cd8809d6ece6341821f83a76 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-275e49bd8df7f0ca815c6177 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-cf4b1778db45aaf2278b98e1 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-34030665bb225dc0df366df5 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 1. De Vlaamse minister kan bij gemotiveerd besluit individuele afwijkingen toestaan op de milieuvoorwaarden uit dit besluit, mits de aanvrager het bepaalde in het art. 4.1.2.1. naleeft.
In zoverre de bepalingen waarop de afwijking betrekking heeft tevens zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, geldt ze ook voor deze vergunningsvoorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3770b179f1c045d1e83b1efb (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§ 2. De afwijking, vermeld in het eerste lid, is geldig tot een van de volgende gevallen zich voordoet :
1° de geldigheidsduur van de omgevingsvergunning waarop ze betrekking heeft verstrijkt;
2° als de afwijking voor een beperkte termijn is verleend : bij het verstrijken van die termijn;
3° als de bevoegde overheid, vermeld in artikel 15 van het decreet van 25 april 2014, als gevolg van :
a) een evaluatie als vermeld in artikel 1.4.1.1 of 1.4.2.1, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
b) een verzoek of ambtshalve initiatief tot bijstelling van het voorwerp of de duur van de omgevingsvergunning, vermeld in artikel 83 van het decreet van 25 april 2014, de bijzondere milieuvoorwaarden bijstelt en die strenger zijn dan de voorwaarden die gelden als gevolg van de verleende afwijking;
4° de voorwaarden waarvan afwijking is verleend, worden opgeheven of vervangen door andere voorwaarden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0a2927a31bad7d07e3db97ef (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.2. (vanaf 2017-02-23)
De afdeling Milieu, bevoegd voor de omgevingsvergunning, onderzoekt de ontvankelijkheid en volledigheid van de afwijkingsaanvraag.
Bij het onderzoek naar de ontvankelijkheid en volledigheid wordt nagegaan of de afwijkingsaanvraag de gegevens, vermeld in artikel. 1.2.2ter.1, § 2, bevat.
Als de afwijkingsaanvraag onvolledig is, vraagt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de aanvrager met een beveiligde zending de ontbrekende gegevens of documenten binnen een termijn van dertig dagen, die ingaat op de dag na de datum van de verzending van het volledigheidsverzoek, bij de aanvraag te voegen.
Het resultaat van het onderzoek naar de ontvankelijkheid en volledigheid van de afwijkingsaanvraag wordt met een beveiligde zending meegedeeld aan de aanvrager binnen een termijn van dertig dagen, die ingaat vanaf de dag na de datum waarop de aanvraag is ingediend of vanaf de dag na de datum waarop de ontbrekende gegevens en documenten zijn ontvangen.
Als de aanvrager nalaat de ontbrekende gegevens of documenten, vermeld in het derde lid, binnen de termijn van dertig dagen bij de afwijkingsaanvraag te voegen, wordt de afwijkingsaanvraag van rechtswege als onvolledig beschouwd.
Als de afwijkingsaanvraag onontvankelijk of onvolledig is, wordt de procedure definitief stopgezet.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9fd31ffcfaa296b934e1f92 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.3. (vanaf 2017-02-23)
Voor afwijkingsaanvragen als vermeld in artikel 1.2.2.1, § 1, die betrekking hebben op de inplantingsregels en voor afwijkingsaanvragen als vermeld in artikel 1.4 van titel III van het VLAREM, zal de afdeling Milieu, bevoegd voor de omgevingsvergunning, op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de aanvraag ontvankelijk en volledig is, de aanvraag ter beschikking stellen van de betrokken gemeente, met de opdracht om een openbaar onderzoek in te stellen.
Voor de organisatie van het openbaar onderzoek zijn de bepalingen van titel 3, hoofdstuk 5, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning van overeenkomstige toepassing, waarbij :
1° de vergunningsaanvraag of de aanvraag tot omgevingsvergunning moet worden gelezen als de afwijkingsaanvraag;
2° de vergunningsaanvrager moet worden gelezen als de aanvrager van de afwijkingsaanvraag.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-bfee2d0b8d5db9062645182e (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4, lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
ART. 1.2.2ter.4. (vanaf 2017-02-23)
Op dezelfde dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is, stelt de afdeling Milieu, bevoegd voor de omgevingsvergunning, de afwijkingsaanvraag ter beschikking van de GOVC, vermeld in artikel 40 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
De afdeling Milieu, bevoegd voor de omgevingsvergunning, brengt aan de GOVC advies uit binnen een termijn van zestig dagen vanaf de dag dat met toepassing van artikel 1.2.2ter.2, vierde lid, aan de aanvrager wordt meegedeeld dat de afwijkingsaanvraag ontvankelijk en volledig is. De afdeling Milieu, bevoegd voor de omgevingsvergunning, kan als ze dat noodzakelijk acht, het advies inwinnen van de adviesinstanties, vermeld in artikel 37 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Als de aanvrager bij het indienen van de afwijkingsaanvraag vraagt om gehoord te worden, wordt hij gehoord door de GOVC.
De GOVC brengt op basis van het aanvraagdossier, het advies van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en, in voorkomend geval, de adviezen die deze afdeling heeft ingewonnen, een advies uit binnen een termijn van negentig dagen vanaf de dag na de datum waarop de afwijkingsaanvraag aan haar ter beschikking is gesteld.
Voor de toepassing van dit artikel zetelen in de GOVC naast de personen, vermeld in artikel 40, § 1, 1° tot en met 4°, van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, de adviesinstanties die over de afwijkingsaanvraag een advies hebben uitgebracht.
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-fd06f9bf5107679ef9915583 (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
30. | Minerale industrie (niet-metaalachtige producten, bouwmaterialen en soortgelijke materialen) zie ook rubriek 20.3
30.1. | Inrichtingen voor het mechanisch behandelen van minerale producten: (De volgende activiteiten en inrichtingen vallen niet onder deze rubriek: beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vermeld in rubriek 60, 61 of 63; inrichtingen voor het mechanisch behandelen van inerte afvalstoffen die bij de uitvoering van wegen- of sloopwerken ontstaan (zie daarvoor rubrieken 2.2.2, a), b) of h))
30.1. | 1° | | met een geïnstalleerde totale drijfkracht van:
30.1. | 1° | | a) 5 kW tot en met 10 kW | | | | | | | | | 3
30.1. | 1° | | b) meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N
30.1. | 1° | | c) meer dan 200 kW | | | | | | | | | 1 | T | N
30.1. | 2° | | met een breek- of zeefinstallatie, andere dan vermeld in punt 1° | | | | | | | | | 2 | T | N
30.2. | de productie van
30.2. | 1° | | voorwerpen uit klei, gips, as enzovoort of keramiek, gebakken aarde, beton en andere dergelijke materialen, met uitzondering van de materialen, vermeld in rubriek 20.3.5, 30.2, 2°, en 30.9, met een geïnstalleerde totale drijfkracht van:
30.2. | 1° | | a) | | | 5 kW tot en met 10 kW | | | | | | 3
30.2. | 1° | | b) | | | meer dan 10 kW tot en met 200 kW | | | | | | 2 | | | | O
30.2. | 1° | | c) | | | meer dan 200 kW | | | | | | 1 | | B | M2 | O
30.2. | 2° | | cementklinkers
30.2. | 2° | | a) in draaiovens met een productiecapaciteit van meer dan 500 ton per dag | | | | | | | | | 1 | E,M,X, Yk | A | M1 | O,S
30.2. | 2° | | b) in andere ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M, X, Yk | A | M1 | O,S
30.2. | 3° | | kalk of het calcineren van dolomiet of magnesiet, in ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M,X, Yk | A | M1 | O,S
30.2. | 4° | | magnesiumoxide in ovens met een productiecapaciteit van meer dan 50 ton per dag | | | | | | | | | 1 | E,M,X | A | M1 | O,S
30.3. | mortel en betonmortelcentrales met een geïnstalleerde totale drijfkracht van:
30.3. | a) | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.3. | b) | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | T | N
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a50a5af3cf235ae95b9a869f (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
30.3. | c) | | meer dan 200 kW | | | | | | | | | 1 | T | N
30.4. | asfaltbetoncentrales opmerking: Koud-asfaltproductie valt onder rubriek 30.1. | | | | | | | | | | | 1 | M,T | B | M2 | A
30.5. | inrichtingen voor het verwerken van vrij asbest | | | | | | | | | | | 1 | G,M | A | M2 | B
30.6. | inrichtingen voor het mechanisch bewerken van voorwerpen die asbest bevatten met een totale drijfkracht van:
30.6. | 1. | | 5 kW tot en met 10 kW | | | | | | | | | 3
30.6. | 2. | | meer dan 10 kW tot en met 200 kW | | | | | | | | | 2 | G | | | A
30.6. | 3. | | meer dan 200 kW | | | | | | | | | 1 | G,M | B | M2 | B
30.7. | inrichtingen voor het bewerken van marmer, natuur- of kunststeen met een geïnstalleerde totale drijfkracht van:
30.7. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.7. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.7. | 2° | | a) | | | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | | N
30.7. | 2° | | b) | | | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | | N
30.8. | inrichtingen voor het vervaardigen en behandelen van voorwerpen uit glas met een geïnstalleerde totale drijfkracht van:
30.8. | 1° | | a) | | | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 3
30.8. | 1° | | b) | | | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 3
30.8. | 2° | | a) | | | meer dan 200 kW tot en met 1.000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 2 | T | N
30.8. | 2° | | b) | | | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 2 | T | N
30.8. | 3° | | a) | | | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | | | | | | 1 | | N
30.8. | 3° | | b) | | | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | | | 1 | | N
30.9. | steenbakkerijen opmerking: Zie ook rubriek 20.3.5. | | | | | | | | | | | 1 | N,M | B | M2 | O
```

### flemish-vlarem-ii-1995 p-4ca95e4b528db1cb908b71a8 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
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
5.30.0.1.
5.30.0.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-301a03a32f49c17ef70950bb (cited by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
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
5.30.1.1. (... - ...)
5.30.1.2.
```

### flemish-vlarem-ii-1995 p-0fde12de262059c55b807190 (context by lk-2459b341-61ec-4221-8c61-a9434a0eebd4)

```text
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
5.30.2.7.
5.30.2.7. (04/10/2014 - ...)
```

### flemish-energy-decree-2010 p-2d066eba178678d86229a934 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
Als de eigenaar over een energieprestatiecertificaat kleine niet-residentiële gebouwen beschikt, conform artikel 9.2.7/1, paragraaf 2, tweede lid, gelden voor de gebouwen en gebouweenheden de verplichtingen als vermeld in artikel 9.2.7/3.
```

### flemish-energy-decree-2010 p-9029adc7906211d792be0e1e (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 1. Een natuurlijke persoon of rechtspersoon die een niet-residentieel gebouw bij een notariële overdracht in volle eigendom overdraagt, moet over een energieprestatiecertificaat niet-residentiële gebouwen beschikken.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.
De overdrager legt op eenvoudig verzoek van een kandidaat-tegenpartij bij de overdracht in volle eigendom aan de kandidaat-tegenpartij een geldig energieprestatiecertificaat niet- residentiële gebouwen voor. Bij de notariële overdracht in volle eigendom van een niet-residentieel gebouw draagt de eigenaar of de houder van een zakelijk recht een geldig energieprestatiecertificaat niet-residentiële gebouwen over aan de partij aan wie het niet-residentiële gebouw wordt overgedragen.
```

### flemish-energy-decree-2010 p-94d196b9d5115e006507d200 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§2. Iedereen die, in voorkomend geval, een onderhandse akte voor de overdracht in volle eigendom van een niet-residentieel gebouw opmaakt, moet vermelden of er voor het gebouw een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de tegenpartij.
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat
[... 2980 characters after]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-3c636bd69313a48fb0b287d8 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 3. De energiedeskundige type D maakt het energieprestatiecertificaat niet-residentiële gebouwen op met de certificatiesoftware niet-residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen.
Om de nodige gegevens te verzamelen per type niet-residentieel gebouw en om die gegevens in te voeren in de certificatiesoftware niet-residentieel, volgt de energiedeskundige type D het inspectieprotocol niet-residentieel.
Als de berekening aantoont dat de gebouweenheid niet zal voldoen aan de eerstvolgende labeleis, vermeld in de artikelen 9.2.6/3 en 9.2.7/3 geeft de energiedeskundige aan de aanvrager van het energieprestatiecertificaat advies over hoe de aanvrager kan voldoen aan die labeleis. De minister kan nadere regels bepalen over de wijze waarop het advies verstrekt kan worden.
De minister bepaalt voor welk type van niet-residentiële gebouwen de certificatiesoftware niet-residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type D in het kader van de opmaak het energieprestatiecertificaat niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat niet-residentiële gebouwen door de energiedeskundige type D enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld. De minister kan bepalen dat het projectdossier, zoals beschreven in het inspectieprotocol niet-residentieel, aan de aanvrager overhandigd wordt, en op welke wijze dat moet gebeuren.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen. Die berekeningsmethoden zijn gebaseerd op een berekend verbruik en op een gemeten energieverbruik.
```

### flemish-energy-decree-2010 p-974cd1eed331f1ce55f05175 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-efafa341c8d85e5db9aa8242 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 5. Het energieprestatiecertificaat niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-3b89e931db7eb76daf2c2318 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
Een energiedeskundige type A heeft alleen toegang tot de energieprestatiecertificatendatabank voor de gebouwen en niet-residentiële gebouweenheden die hij zelf heeft gecertificeerd. Als de energiedeskundige type A een werknemer is van een rechtspersoon, heeft hij toegang tot alle gebouwen en niet-residentiële gebouweenheden waarvoor de rechtspersoon als energiedeskundige optreedt. De minister kan nadere regels vaststellen voor die toegang.
In afwijking van het eerste lid heeft elke energiedeskundige type A toegang tot de energieprestatiecertificatendatabank voor de gegevens van het energieprestatiecertificaat gemeenschappelijke delen, vermeld in artikel 9.2.5/1.
Het energieprestatiecertificaat kleine niet-residentiële gebouwen, dat uit de energieprestatiecertificatendatabank kan worden afgedrukt, wordt door de energiedeskundige type A ondertekend en ter beschikking gesteld van de aanvrager van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-dcd8987b16a1590b828e8b33 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
De minister bepaalt per type niet-residentieel gebouw en per type niet-residentiële gebouweenheid de datum vanaf wanneer een energieprestatiecertificaat beschikbaar dient te zijn om te voldoen aan de verplichtingen, vermeld in artikel 9.2.8 en 9.2.9.
```

### flemish-energy-decree-2010 p-59037c7db77b41b2e0fd59ba (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
De verplichtingen, vermeld in artikel 9.3.4, worden opgelegd aan respectievelijk de eigenaar, de opstalhouder of de erfpachter. Als er verschillende eigenaars, opstalhouders of erfpachters zijn, rust de voormelde verplichting op elk van hen.
```

### flemish-energy-decree-2010 p-e487a1c26dd98bcd437093f4 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
Als de eigenaar over een energieprestatiecertificaat niet-residentiële gebouwen beschikt, conform artikel 9.2.6, paragraaf 2, tweede lid, gelden voor de gebouwen en gebouweenheden de verplichtingen als vermeld in artikel 9.2.6/3.
```

### flemish-energy-decree-2010 p-8cff50bdb412c4ab927f21eb (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden.
§ 1/1. Het energieprestatiecertificaat kleine niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type A en bevat minstens de volgende gegevens:
1° de datum van opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van een of meer kengetallen niet-residentieel met vermelding van referentiewaarden;
5° een of meer unieke codes;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor kleine niet-residentiële gebouwen. Die berekeningsmethoden kunnen gebaseerd zijn op een berekend verbruik of op een gemeten verbruik.
```

### flemish-energy-decree-2010 p-d5bc6ad3123fe3a756ad22d2 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 2. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft betrekking op één kleine niet-residentiële eenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke kleine niet-residentiële eenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-8912245f8ce6335fba4996ca (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 3. In alle authentieke akten voor de notariële overdracht in volle eigendom van niet-residentiële gebouwen neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of de houder van een zakelijk recht en de tegenpartij of hun gemandateerden op of de tegenpartij voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldige energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het energieprestatiecertificaat niet-residentiële gebouwen aan de tegenpartij ter beschikking is gesteld en neemt de datum en de unieke code van het geldige energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de notariële overdracht in volle eigendom van niet-residentiële gebouwen heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-3c52a5fee879fb6b434a3fe6 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3, hoeft bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen en de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst geen energieprestatiecertificaat niet-residentiële gebouwen beschikbaar te zijn.
```

### flemish-energy-decree-2010 p-4c757b3f86943f6a9ba04474 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 1. Elke beheerder van een aardgasdistributienet stelt jaarlijks voor 1 mei de sectoriële afnamegegevens tijdens het voorgaande kalenderjaar van alle eindafnemers die op zijn net zijn aangesloten, ter beschikking van het VEKA, alsook het aantal eindafnemers per 31 december van het voorgaande kalenderjaar.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-984e6a627fe6078fd2c7cdb9 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 3. De energiedeskundige type A maakt het energieprestatiecertificaat kleine niet-residentiële gebouwen op met de certificatiesoftware residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen. Om de nodige gegevens te verzamelen per type klein niet- residentieel gebouw en per type kleine niet-residentiële eenheid en om die gegevens in te voeren in de certificatiesoftware residentieel, volgt de energiedeskundige type A het inspectieprotocol residentieel. Als voor een gebouw een geldig energieprestatiecertificaat gemeenschappelijke delen beschikbaar is, maakt de energiedeskundige type A verplicht gebruik van de gegevens uit dat certificaat voor de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister bepaalt voor welk type van kleine niet-residentiële gebouwen en type van kleine niet-residentiële eenheden de certificatiesoftware residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type A in het kader van de opmaak het energieprestatiecertificaat kleine niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat kleine niet-residentiële gebouwen door de energiedeskundige type A enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld.
```

### flemish-energy-decree-2010 p-6df54e1ef4e62e035f3994f9 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-3f13b4b8c5dfe2314ce6ddf2 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 5. Het energieprestatiecertificaat kleine niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-a91b17d295c00e22315f4461 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
De personeelsleden van het VEKA worden aangesteld om de nodige controles met betrekking tot de openbaredienstverplichtingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, uit te voeren, alsook om de overtredingen van de bepalingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, op te sporen. Zij kunnen zich daarbij laten bijstaan door organisaties en personen die zij daartoe hebben aangewezen op grond van hun deskundigheid.
Het VEKA kan op elk moment bij de elektriciteitsdistributienetbeheerder of bij de beheerder van het plaatselijk vervoernet van elektriciteit alle inlichtingen en gegevens, inclusief individuele premiedossiers, opvragen die nodig zijn voor de uitvoering van de controle. De elektriciteitsdistributienetbeheerders bezorgen het VEKA op eenvoudig verzoek alle gevraagde informatie.
Met een schriftelijke en voorafgaande toestemming van de bewoner van een woning, wooneenheid of woongebouw of, in voorkomend geval, van de gebruiker van een ander gebouw dan een woning, wooneenheid of woongebouw kunnen de personeelsleden van het VEKA ter plaatse nagaan of aan de voorwaarden tot het verkrijgen van een premie, kortingbon of energiescan is voldaan.
Personeelsleden van het VEKA kunnen andere hen ter beschikking staande officiële documenten en gegevensbronnen, zoals de energieprestatiedatabank en de energieprestatiecertificaten zelf, consulteren om na te gaan of vermeldingen in premie-aanvraagdossiers correct zijn.
Als het VEKA vaststelt dat voor een elektriciteitsdistributienetbeheerder de op grond van artikel 6.4.1/12 uitgekeerde bedragen hoger zijn dan hetgeen nodig is ter dekking van de kosten voor de uitvoering van die openbaredienstverplichtingen, dan worden de eventueel onterecht uitgekeerde vergoedingen teruggevorderd.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in deze afdeling, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU verenigbaar is en houdt die gegevens ter beschikking van de Europese Commissie.
```

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2009 p-151898f73f0baf29dd0fcc02 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
78° leverancier : elke natuurlijke persoon of rechtspersoon die aan afnemers elektriciteit of aardgas verkoopt behoudens indien de verkoop plaatsvindt via een directe lijn, een directe leiding of privédistributienet;
78°/1 leveringscontract met een vaste looptijd en een vaste prijs: een contract voor de levering van elektriciteit of aardgas tussen een leverancier en een afnemer dat garandeert dat de contractuele voorwaarden, inclusief de prijs, voor de duur van het contract ongewijzigd blijven, maar dat voor een vaste prijs een piek- en dalprijsvariatie kan bevatten, en waarbij veranderingen in de uiteindelijke factuur uitsluitend het gevolg kunnen zijn van elementen die niet door de leveranciers worden bepaald, zoals belastingen, heffingen en openbaredienstverplichtingen;
79° lokale adviescommissie : commissie als vermeld in artikel 7 van het decreet van 20 december 1996 tot regeling van het recht op minimumlevering van elektriciteit, gas en water;
79° /0 lokale congestie: een situatie waarin een element van het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het koppelpunt met het plaatselijk vervoernet van elektriciteit of het transmissienet niet alle fysieke stromen kan opvangen zonder de operationele veiligheid in gevaar te brengen;
79° /1 lopende projecten : projecten met startdatum tot en met de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
80° m3(n) : de hoeveelheid gas die, bij een temperatuur van nul graden Celsius en onder absolute druk van 1,01325 bar, een volume van één kubieke meter inneemt;
80° /1 marktdeelnemer: een natuurlijke persoon of rechtspersoon die elektriciteit aankoopt, verkoopt of produceert, flexibiliteits- of aggregatiediensten verleent of energieopslagdiensten exploiteert, met inbegrip van het plaatsen van handelsorders op een of meer elektriciteitsmarkten of op de markt voor lokale congestie, inclusief op balanceringsmarkten;
81° marktpartij : producent, aardgasinvoerder, distributienetbeheerder, beheerder van het plaatselijk vervoernet van elektriciteit, transmissienetbeheerder, de beheerder van het vervoernet, werkmaatschappij, aanbieder van energiediensten, leverancier, tussenpersoon, intermediair bij de aankoop van energie, energiegemeenschap van burgers, hernieuwbare-energiegemeenschap, bevrachter, dienstverleners van flexibiliteit, aanvrager van flexibiliteit, aggregatoren of evenwichtsverantwoordelijke;
82° marktintroductieproject : project voor het installeren en monitoren van het gebruik van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën die nog niet ruim verspreid zijn in het Vlaamse Gewest, door een particulier, een niet-commerciële instelling, een publiekrechtelijke persoon of een onderneming, die niet de ontwikkelaar, fabrikant of distributeur ervan is;
82° /1 meetgegevens: gegevens die verkregen worden door of gebaseerd zijn op een telling of meting door middel van een meetinrichting;
83° melding : de verplichte melding van de handelingen aan het college van burgemeester en schepenen, vermeld in artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
84° met een onderneming geassocieerde ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders, waarin de onderneming een deelneming bezit en waarin ze een invloed van betekenis uitoefent op de oriëntatie van het beleid; behoudens tegenbewijs wordt een invloed van betekenis vermoed als de stemrechten die aan deze deelneming verbonden zijn één vijfde of meer vertegenwoordigen van het totaal aantal stemrechten van de aandeel-houders of vennoten van deze ondernemingen;
85° met een onderneming verbonden ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders :
a) waarover de onderneming een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, uitoefent;
b) die een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, over de onderneming uitoefenen;
c) waarmee de onderneming een consortium, vermeld in het Wetboek van vennootschappen, vormt;
d) die, bij weten van haar bestuursorgaan, onder de controle staan van de ondernemingen, vermeld in a), b) en c) ;
86° middelgrote onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
```

### flemish-energy-decree-2009 p-33f5f7bab4c49d41e140256f (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
a) minder dan 250 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 50 miljoen euro of een jaarlijks balanstotaal van maximaal 43 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
86° /1 middenspanning: een nominaal spanningsniveau van meer dan 1000 volt en lager dan 30 kilovolt;
87° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
88°...
89° net : distributienet, plaatselijk vervoernet van elektriciteit, transmissienet, met inbegrip van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, vervoersnet, gesloten distributienet of privédistributienet;
90° netbeheerder : een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit;
91° neteigenaar : eigenaar van een net;
91°/1 netgebruiker : een natuurlijke persoon of rechtspersoon die elektriciteit of aardgas injecteert op of afneemt van een distributienet;
91° /2 netto-afname: de afname op een toegangspunt verminderd met de injectie van een productie-installatie aangesloten op hetzelfde toegangspunt;
92° niet-commerciële instellingen : scholen, universiteiten, verzorgingsinstellingen en andere gemeenschapsdiensten, verenigingen van mede-eigenaars, kerkfabrieken, verenigingen zonder winstoogmerk en feitelijke verenigingen die een filantropisch, wetenschappelijk, technisch of pedagogisch doel nastreven op het gebied van energie, milieubescherming of bestrijding van sociale uitsluiting;
92°/0 niet-energetisch verbruik: het gebruik van een brandstof als grondstof in een industrieel proces of als smeermiddel, vet, bitumen of oplosmiddel, maar niet voor het produceren van energie als primair doel;
92° /1 niet-frequentiegerelateerde ondersteunende dienst: een dienst die wordt gebruikt door een transmissie- of distributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit voor spanningsregeling in stationaire toestand, snelle blindstroominjecties, inertie voor plaatselijke netstabiliteit, kortsluitstroom of inzetbaarheid in eilandbedrijf;
92° /1/0 niet-gereserveerde technische flexibiliteit: onmiddellijke, als alle commerciële middelen, tenzij de aankoop ervan economisch niet efficiënt is, zijn uitgeput, flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder onvoorziene uitzonderlijke netuitbatingsomstandigheden, al dan niet met een gereguleerde compensatie als vermeld in artikel 4.1.17/5, § 2, eerste lid;
92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:
a) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
b) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
c) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
d) industriële gebouwen;
```

### flemish-energy-decree-2009 p-f172cd927ed50343734f4904 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
e) werkplaatsen;
f) ...;
g) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;
h) elektriciteitscabines;
92° /1/1 nieuwe groenestroominstallatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk elektriciteit uit hernieuwbare energiebronnen opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een groenestroominstallatie;
92° /1/2 nieuwe productie-installatie: een nieuwe groenestroominstallatie of een nieuwe warmte-krachtinstallatie;
92° /2 nieuwe projecten : projecten met startdatum na de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
92° /2/1 nieuwe warmtekracht-installatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk in één proces thermische warmte en elektrische of mechanische energie opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een warmtekracht-installatie;
92° /3 noodgroep: generatoren die uitsluitend tot bedoeling hebben om kritische belasting te voeden bij netuitval, en die verder enkel netgekoppeld worden om te testen of om een aanzienlijk of systematisch onevenwicht in de Belgische regelzone op te vangen zoals onder de tertiaire reserve omschreven in het koninklijk besluit van 19 december 2002 houdende een technisch reglement voor het beheer van het transmissienet van elektriciteit en de toegang ertoe;
92°/3/1 noodkoopwoning: een woning die uitsluitend door één of meer noodkopers en hun inwonende gezinsleden, die met de noodkopers een gemeenschappelijke huishouding voeren, als hoofdverblijfplaats gebruikt wordt zoals blijkt uit de inschrijvingen in het bevolkingsregister en die gekenmerkt wordt door structurele problemen op het vlak van veiligheid, gezondheid en/of kwaliteit en waaraan belang- rijke werkzaamheden moeten worden uitgevoerd:
a) die gericht zijn op een verbetering van de energieprestaties, gecombineerd met structurele en bouwfysische ingrepen en die tot doel hebben om het goed te laten beantwoorden aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021; en
b) waarvan de financiering middels een marktconforme lening aanleiding zou geven tot afbetalingsproblemen voor de eigenaar(s)-bewoner(s), zoals blijkt uit een solvabiliteitsonderzoek door het openbaar centrum voor maatschappelijk welzijn;
92°/3/2 noodkoper: de natuurlijke persoon die aan de volgende twee voorwaarden voldoet:
a) de noodkoper is:
1) hetzij alleen of samen met andere noodkopers voor de geheelheid volle eigenaar van een noodkoopwoning;
2) hetzij voor 100 procent de vruchtgebruiker van de noodkoopwoning en minstens ook gedeeltelijk de naakte eigenaar van die noodkoopwoning;
b) de noodkoper gebruikt de noodkoopwoning als hoofdverblijfplaats zoals blijkt uit de inschrijvingen in het bevolkingsregister;
92°/3/3 noodleverancier: een marktpartij die wordt aangewezen om de elektriciteitslevering of aardgaslevering aan afnemers over te nemen van een leverancier die diens activiteiten heeft gestaakt;
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-0488577c61ea1a0f542c1836 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
56° /0 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
56° /1/0 gebouwenpas: het instrument, vermeld in artikel 2, 1°, van het decreet van 30 november 2018 betreffende de gebouwenpas;
56° /1/0/1 gemeenteweg: een openbare weg, vermeld in artikel 2, 6°, van het decreet van 3 mei 2019 houdende de gemeentewegen;
56°/1/1 geothermische energie : energie die in de vorm van warmte onder het vaste aardoppervlak is opgeslagen;
56° /1/2 gereserveerde technische flexibiliteit: de flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden, met een gereguleerde compensatie, vermeld in artikel 4.1.17/5, § 1, eerste lid;
56/1° gemeenschappelijk deel : elke eenheid van aangrenzende lokalen die door meerdere EPB-eenheden samen gebruikt wordt en die behoort tot het beschermd volume van het gebouw;
56°/2 gesloten distributienet : een net dat gebruikt wordt voor de distributie van elektriciteit of aardgas binnen een geografisch afgebakende industriële of commerciële locatie of een geografisch afgebakende locatie met gedeelde diensten, dat, behoudens incidenteel, geen huishoudelijke afnemers van elektriciteit of aardgas voorziet, en dat aan een van de volgende vereisten voldoet :
a) om specifieke technische eisen of veiligheidseisen voorziet het in een geïntegreerde exploitatie of een geïntegreerd productieproces van de verschillende gebruikers van het net;
b) het distribueert primair elektriciteit of aardgas aan de eigenaar of beheerder van het net, of de ondernemingen die daarmee verbonden of geassocieerd zijn.
56° /3 gezondheidsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
57° gestrande kosten : de kosten die ondernemingen moeten dragen ten gevolge van verplichtingen die ze in het verleden zijn aangegaan, maar die ze niet langer kunnen nakomen door de liberalisering van de betrokken sector;
58° groene stroom : elektriciteit die geproduceerd is uit een hernieuwbare energiebron;
59° groene warmte : warmte die geproduceerd is uit een hernieuwbare energiebron;
60° groenestroomcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid elektriciteit heeft opgewekt uit hernieuwbare energiebronnen;
61° groenewarmtecertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode 1 000 kWh warmte heeft opgewekt uit hernieuwbare energiebronnen;
62° grote onderneming : onderneming die niet ressorteert onder de categorie kleine of middelgrote onderneming;
63° haalbaarheidsstudie : studie die de economische, sociale of juridische haalbaarheid van een concreet project onderzoekt;
```

### flemish-energy-decree-2009 p-07e151715ad38b7d0955e0bc (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
64° heffingsjaar : het kalenderjaar waarvoor de heffing, vermeld in titel XIV, is verschuldigd;
65° hernieuwbare energiebronnen: hernieuwbare niet-fossiele energiebronnen, namelijk wind, zon, waaronder thermische zonne-energie en fotovoltaïsche energie, geothermie, de omgeving, de getijden, de golfslagen en andere energie uit de oceanen, waterkracht, biomassa, stortgas, gas van rioolzuiveringsinstallaties en biogas;
65° /1 hernieuwbare-energiegemeenschap: een rechtspersoon die voldoet aan de vereisten, vermeld in artikel 4.8.2;
66° hernieuwbare energietechnologieën : technologieën die gebruikmaken van hernieuwbare energiebronnen;
66° /0 hoofdmeter: analoge meter, elektronische meter of digitale meter die energiestromen minstens meet en weergeeft en als eerste meter op een toegangspunt is aangesloten;
66° /1 hoogspanning: een nominaal spanningsniveau van 30 kilovolt of hoger;
67° huishoudelijke afnemer : elke natuurlijke persoon aangesloten op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1 000 volt of minder, die elektriciteit of aardgas afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit respectievelijk aardgas op het afnamepunt in kwestie werd gesloten door een onderneming, als vermeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
67° /1 huishoudelijke afnemer van thermische energie: elke natuurlijke persoon die thermische energie afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
67° /2 huishoudelijke netgebruiker : een huishoudelijke afnemer of een natuurlijke persoon die aangesloten is op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1000 volt of minder, die elektriciteit opwekt, biogas produceert of aardgas wint om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
68° hulpkrediet : een krediet dat ter beschikking wordt gesteld van een huishoudelijke afnemer, zodra het op de budgetmeter voor elektriciteit of op de budgetmeter voor aardgas opgeladen bedrag opgebruikt is;
68°/1 hydrothermische energie : energie die in de vorm van warmte in het oppervlaktewater is opgeslagen;
68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
68° /2 ingrijpende wijziging: wijziging van een warmte-krachtinstallatie, waarvan de motor ouder is dan tien jaar en/of waarvan de turbine ouder is dan vijftien jaar, en waarbij minstens de motor of de turbine vervangen wordt door een nog niet gebruikte motor of turbine. Indien een warmte-krachtinstallatie uit meerdere motoren of turbines bestaat, dan moeten alle motoren en turbines ouder zijn dan respectievelijk tien of vijftien jaar en moeten alle motoren en turbines vervangen worden door een nog niet gebruikte motor of turbine;
69° injecteren : het inbrengen van elektriciteit of aardgas in een distributienet of het plaatselijk vervoernet van elektriciteit, vanuit een net of door een producent;
69° /1 injecteren van thermische energie: het inbrengen van thermische energie in een warmte- of koudenet vanuit een warmte- of koudenet of door een producent van thermische energie;
70° injectiepunt : punt waar elektriciteit of aardgas in het net wordt geïnjecteerd;
70° /1 injectiepunt van thermische energie: punt waar thermische energie in een warmte- of koudenet wordt geïnjecteerd;
70°/1/1 inspectieprotocol: het document dat de Vlaamse Regering bepaalt en dat de werkwijze vastlegt voor de opmaak van het energieprestatie-certificaat waarin minstens bepaald wordt hoe de inspectie ter plaatse wordt uitgevoerd, alsook hoe de energiedeskundige de gegevens op een uniforme manier verzamelt, meet en omzet bij het gebruik van de certificatiesoftware;
70° /2 intermediair bij de aankoop van energie: elke natuurlijke persoon of rechtspersoon, anders dan een leverancier, die rechtstreeks of onrechtstreeks betrokken is bij het analyseren van contracten, bij het uitvoeren van prijsvergelijkingen waarbij al dan niet van contract kan worden veranderd, bij het samenbrengen van leveranciers en eindafnemers, bij het organiseren van groepsaankopen, bij het toewijzen van energieleveringen aan leveranciers en/of bij het sluiten van energiecontracten voor eindafnemers;
71° internationale luchtvaartbunkers : de hoeveelheid energie die geleverd wordt aan vliegtuigen die op buitenlandse luchthavens vliegen;
```

### flemish-energy-decree-2009 p-8170d0b1b52659f492f9a480 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
72° internationale scheepvaartbunkers : de hoeveelheid energie die geleverd wordt aan schepen die op buitenlandse havens varen;
72/1° K-peilvolume : elke eenheid van aaneengesloten lokalen die in hetzelfde gebouw gelegen zijn, die het voorwerp zijn van werken van dezelfde aard en die moeten voldoen aan dezelfde K-peileis;
73° ...;
74° karakteristiek jaarlijks primair energieverbruik : het conventioneel bepaalde jaarlijkse energieverbruik van een gebouw, uitgedrukt in primaire energie-equivalenten;
74° /0 ketellichaam: het geheel van onderdelen van een stookolieketel die niet instaan voor de verbranding van de brandstof maar wel voor de overdracht van de verbrandingswarmte naar water;
74° /1 klantengroep: iedere groep van distributienetgebruikers die elektriciteit, aardgas of biogas injecteren en/of afnemen van het distributienet en die zich kenmerkt door het type netwerk waarop de netgebruiker is aangesloten, het type aansluiting waarover die netgebruiker beschikt, de automatische compensatie van afgenomen en geïnjecteerde elektriciteit, het jaarverbruik, het type meetinstallatie, het toegangsvermogen, het piekvermogen of door het feit of die netgebruiker al dan niet elektriciteit of biogas injecteert op het netwerk waarop die netgebruiker is aangesloten, door het feit of die netgebruiker aan energiedelen of de verkoop van energie binnen een appartementsgebouw of multifunctioneel gebouw als vermeld in artikel 7.2.1, §1, tweede lid, 1°, en 7.2.3, §2, eerste lid, doet, of door het feit of die netgebruiker een beschermde afnemer is, met dien verstande dat één netgebruiker volgens zijn toegangspunten tot verschillende klantengroepen kan behoren;
75° kleine onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
a) minder dan 50 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 10 miljoen euro of een jaarlijks balanstotaal van maximaal 10 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
75°/1 kolencentrale : elektriciteitsproductie-eenheid waar producten met de GN-codes 2701, 2702, 2703 of 2704, zoals bedoeld in de EG-verordening nr. 2031/2001 van de Europese Commissie van 6 augustus 2001 tot wijziging van bijlage I van EEG-Verordening nr. 2658/87 van de Raad met betrekking tot de tarief- en statistieknomenclatuur en het gemeenschappelijke douanetarief, als brandstof worden of werden gebruikt;
75/2° kostenoptimaal niveau: het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, waarbij:
a) de laagste kosten worden bepaald aan de hand van de energiegerelateerde investeringskosten, de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de betrokken gebouwencategorie, inkomsten van geproduceerde energie), waar van toepassing en verwijderingskosten, waar van toepassing;
b) de resterende geraamde economische levensduur van een gebouw, waarbij de energieprestatie-eisen voor het gebouw in zijn geheel worden vastgesteld, hetzij op de geraamde economische levensduur van een onderdeel van een gebouw, waarbij de energieprestatie-eisen voor afzonderlijke onderdelen van gebouwen worden vastgesteld;
en dat binnen het scala van prestatieniveaus ligt waar de berekende kosten-batenanalyse over de geraamde economische levensduur positief is;
75° /3 kredietgever: de natuurlijke persoon of rechtspersoon, vermeld in artikel I.9, 34°, van het Wetboek van Economisch Recht;
76° kwalitatieve warmte-krachtinstallatie: warmte-krachtinstallatie waarvan het productieproces voldoet aan de kwaliteitsvoorwaarden die opgelegd zijn overeenkomstig artikel 7.1.2, § 4;
77° kwalitatieve warmte-krachtkoppeling: warmte-krachtkoppeling die voldoet aan de kwaliteitsvereisten, opgelegd overeenkomstig artikel 7.1.2, § 4;
77° /1 laagspanning: een nominaal spanningsniveau van 1000 volt of lager;
77°/2 leersteuncentrum: een centrum als vermeld in artikel 5, 10°, van het decreet van 5 mei 2023 over leersteun;
```

### flemish-energy-decree-2010 p-ca9e93dbb0185c209259ccfd (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 1. Het energieprestatiecertificaat niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type D en bevat minstens de volgende gegevens :
1° de datum van opmaak van het energieprestatiecertificaat niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van het kengetal niet-residentieel met vermelding van referentiewaarden;
5° de unieke code;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-f002a876d900b5412126e615 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-529d425bbe28251596643a74 (cited by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
67° /1 naastgelegen parkeerterrein: een parkeerterrein bij een gebouw dat wordt gebruikt door de gebruikers van het gebouw en dat op de eigen site ligt;
68° nachtmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de stille uren, zoals vastgelegd door de netbeheerder;
68/1° Na-isoleren : het aanbrengen van isolatiemateriaal aan de buitenzijde van, de binnenzijde van of tussen de bestaande scheidingsconstructie die het beschermd volume omhult;
68/2° natuurlijk bos: bos dat van nature is ontstaan en zich langs natuurlijke weg heeft ontwikkeld;
69° nettoafname : de afgenomen brutohoeveelheid elektriciteit, verminderd met de geïnjecteerde hoeveelheid elektriciteit op hetzelfde aansluitingspunt;
70° netto-elektriciteitsproductie :
a) voor de toepassing van titel VI, de geproduceerde elektriciteit, verminderd met de gemeten elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen die horen bij de productie-installatie. Als die utiliteitsvoorzieningen andere energiebronnen dan elektriciteit, mechanische energie of thermische energie gebruiken, wordt de equivalente elektriciteitsafname berekend als de elektriciteit die in een referentie-installatie met dezelfde hoeveelheid energie kan worden opgewekt. Voorzieningen die nodig zijn om de brandstof voor de productie-installatie te produceren, uitgaande van dierlijke mest, afvalwater of organisch-biologische afvalstoffen, worden niet als utiliteitsvoorzieningen beschouwd op voorwaarde dat wordt aangetoond dat het energieverbruik van die voorzieningen ook noodzakelijk is als ze niet zouden worden aangewend voor energierecuperatie;
b) voor de toepassing van titel X, de brutogeproduceerde elektriciteit, verminderd met de elektriciteitsafname van de utiliteitsvoorzieningen die bij de productie-installatie horen;
70° /1 niet-energiezuinige woning of appartement: een woning of collectief woongebouw met een energielabel E of F dat in het Vlaamse Gewest ligt en een appartement met een energielabel E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019;
71° niet-huishoudelijke eindafnemer : elke eindafnemer die niet voldoet aan de definitie van huishoudelijke eindafnemer;
72° ...;
72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :
a) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
b) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;
c) werkplaatsen;
d) industriële gebouweenheden;
e) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;
f) elektriciteitscabines;
72° /1 ...;
72° /1/1 ...;
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-3ed6e565-9afb-42a1-b521-72f1701a990e, lk-4ea6d8d6-7221-4074-913b-e624d37c6f14, lk-ad7ce7d2-7917-446a-af04-29b8708e2d53, lk-ee0fc065-f7c6-4374-b213-3473425c2152)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-7e3920f6-021e-4191-ba28-47ac69251e36, lk-e7be0308-f2fe-4804-9439-681f481e2220)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1a8ad461cfc3f39bb19ef64e (cited by lk-7e3920f6-021e-4191-ba28-47ac69251e36, lk-e7be0308-f2fe-4804-9439-681f481e2220)

```text
De premienemer dient het beheersplan of het eindverslag van het voorafgaande onderzoek na oplevering van de opdracht in bij het agentschap en verzoekt schriftelijk of via het daarvoor voorziene digitale platform om de uitbetaling van de onderzoekspremie. Hij voegt ook de nodige betalingsbewijzen toe die aantonen dat de werkzaamheden of diensten die in aanmerking komen voor de premie volledig betaald zijn.
Als het beheersplan wordt goedgekeurd, of als vastgesteld wordt dat het voorafgaand onderzoek correct is uitgevoerd, gaat het agentschap over tot de uitbetaling van de onderzoekspremie.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-1ed86bc489fcfbbe4bf57fa5 (context by lk-7e3920f6-021e-4191-ba28-47ac69251e36, lk-e7be0308-f2fe-4804-9439-681f481e2220)

```text
In de volgende gevallen wordt er geen premie voor buitensporige opgravingskosten toegekend voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet van 12 juli 2013:
1° het is een project in opdracht van de Vlaamse overheid, de Belgische staat, een federale instelling, een andere deelstaat, een provincie, autonoom provinciebedrijf, een provinciaal extern verzelfstandigd agentschap, een gemeente, een autonoom gemeentebedrijf, een intergemeentelijk samenwerkingsverband, een OCMW, een welzijnsvereniging, een sociale huisvestingsmaatschappij;
2° het is een project in opdracht van een nutsbedrijf of van een beheerder van distributienetten, -netwerken of infrastructuur voor openbare nutsvoorzieningen;
3° de opdrachtgever van het project behoort tot de vastgoedsector;
4° het is een project waarbij er een overeenkomst werd gesloten tot eigendomsovergang van een te bouwen, of in aanbouw zijnde huis of appartement, mits het huis of het appartement tot huisvesting of tot beroepsdoeleinden en huisvesting is bestemd en de koper of de opdrachtgever volgens de overeenkomst verplicht is vóór de voltooiing van het gebouw een of meer stortingen te doen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b0b6ffa160c0c2ee06a933d6 (context by lk-a6750baf-7438-4b82-93de-b90df731c9ab)

```text
§3. In de inrichting is voldoende absorptiema­te­riaal aanwe­zig. Ver­ont­reinigd absorp­tiema­teriaal wordt afge­voerd naar een daartoe ge­schikte inrich­ting.
```

### flemish-heritage-government-decree-2014 p-9ddc6951825e94bc7e019cdb (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-365b2b3df60c98bd525e365a (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De zakelijkrechthouder en de gebruiker van als monument beschermde orgels, beiaarden, klokken, klokkenspelen en uurwerken zijn verplicht zorg te dragen voor de instandhouding en het onderhoud ervan, ondermeer door:
1° gerestaureerde, bespeelbare orgels regelmatig te bespelen;
2° gerestaureerde, bespeelbare beiaarden regelmatig te bespelen;
3° gerestaureerde klokken en klokkenspelen regelmatig in werking te stellen volgens de regels van de kunst;
4° gerestaureerde uurwerken regelmatig in werking stellen volgens de regels van de kunst.
```

### flemish-heritage-government-decree-2014 p-35603d55157c07652413cd83 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In de voorlopige en definitieve beschermingsbesluiten voor monumenten, cultuurhistorische landschappen, archeologische sites en stads- en dorpsgezichten, wordt bij de gegevens zoals bepaald in artikel 6.1.4, § 2, 8° en 9° en art. 6.1.14, 8° en 9°, van het Onroerenderfgoeddecreet van 12 juli 2013, een lijst met toelatingsplichtige handelingen opgenomen. Onderafdeling 2 tot en met 7 van dit hoofdstuk zijn niet van toepassing op deze beschermde goederen.
```

### flemish-heritage-government-decree-2014 p-bbfab584d3e0c34ec645c751 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De volgende handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen en beschermde archeologische sites kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° de aanmerkelijke reliëfwijziging van de bodem;
2° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-decree-2013 p-ad3177f226b021df9f48a6ff (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten voor de wijziging bij het decreet van 22 februari 1995, de besluiten als stads- of dorpsgezicht in de zin van artikel 2, 3°, eerste streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten na de wijziging bij het decreet van 22 februari 1995 behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de gevolgen die dit decreet verbindt aan een bescherming als stads- en dorpsgezicht.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als archeologische site, monument of cultuurhistorisch landschap en er de rechtsgevolgen van een bescherming als archeologische site, monument of cultuurhistorisch landschap overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-2c2a89c0cfaf26f352d9526a (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als stads- of dorpsgezicht in de zin van artikel 2, 3°, tweede streepje, van het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als overgangszone bij een monument.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als cultuurhistorisch landschap en er de rechtsgevolgen van een bescherming als cultuurhistorisch landschap overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-e1a07b34808f709a401ae81c (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als archeologisch monument of als archeologische zone genomen bij toepassing van het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als archeologische site.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als monument, cultuurhistorisch landschap of stads- en dorpsgezicht en er de rechtsgevolgen van een bescherming als monument, cultuurhistorisch landschap of stads- en dorpsgezicht overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-89fbf1022c83923fd00df44a (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De besluiten tot bescherming als landschap genomen in toepassing van de wet van 7 augustus 1931 op het behoud van monumenten en het decreet van 16 april 1996 betreffende de landschapszorg behouden hun rechtskracht tot zij overeenkomstig dit decreet worden gewijzigd of opgeheven.
Ten aanzien van deze beschermingsbesluiten gelden de algemene voorschriften voor instandhouding en onderhoud vastgesteld overeenkomstig artikel 6.4.2 voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit en de gevolgen die dit decreet verbindt aan een bescherming als cultuurhistorisch landschap.
De Vlaamse Regering kan een beschermingsbesluit als vermeld in het eerste lid omzetten in een bescherming als archeologische site, monument of stads- en dorpsgezicht en er de rechtsgevolgen van een bescherming als archeologische site, monument of stads- en dorpsgezicht overeenkomstig dit decreet aan koppelen.
De omzetting van een besluit tot definitieve bescherming gebeurt onder de voorwaarden en in de vorm vastgesteld in de artikelen 12.3.3 tot en met 12.3.7.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (cited by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### flemish-heritage-decree-2013 p-77efab05f3a9ad6abad53142 (context by lk-e1a89dfb-b2c4-4d3a-a587-014436391b5b)

```text
20° beveiligde zending : een van de volgende betekeningswijzen :
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
20°/1 bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed;
21° code van goede praktijk : geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en met betrekking tot het gebruik van detectoren en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap;
21° /1 cultuurgoederen: roerende goederen die omwille van hun erfgoedwaarde van algemeen belang zijn, waarvan het samen voorkomen met het gebouw een bijzondere waarde heeft en die ofwel ontworpen zijn voor of vervaardigd met het beschermd goed ofwel gerelateerd zijn aan de functie van het beschermd goed en waarvoor historische verbondenheid met het beschermd goed aangetoond kan worden. Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;
21°/2 cultuurhistorische landschapszorg: het stimuleren van het behoud, het herstel en de ontwikkeling van cultuurhistorische, fysisch-geografische en esthetische landschapswaarden en van typische landschapskenmerken waaronder kleine landschapselementen;
22° cultuurhistorisch landschap : een begrensde grondoppervlakte met een geringe dichtheid van bebouwing en een onderlinge samenhang waarvan de verschijningsvorm en de samenhang het resultaat zijn van natuurlijke processen en van maatschappelijke ontwikkelingen van algemeen belang wegens de erfgoedwaarde;
22° /1 datum van kennisgeving: tenzij een kennisgeving is gedaan met een beveiligde zending, worden ten aanzien van de geadresseerde de termijnen die beginnen te lopen vanaf een kennisgeving berekend:
a) als de kennisgeving is gedaan met een gewone brief: vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
b) als de kennisgeving is gebeurd per e-mail: vanaf de datum van de verzending, tenzij de geadresseerde het tegendeel bewijst;
23° erfgoedelementen : de structurele en visuele componenten die de eigenheid van het onroerend erfgoed bepalen en die de waarden vormen die aan de grondslag liggen van een bescherming;
24° erfgoedkenmerk : typologie, stijl, cultuur, datering, materiaal, biologische soort, thema of ander kenmerk;
25° erfgoedlandschap : een gebied dat wegens de erfgoedwaarde overeenkomstig de geldende regelgeving opgenomen is in een ruimtelijk uitvoeringsplan op basis van een onroerenderfgoedrichtplan of vastgestelde inventaris;
26° erfgoedwaarde : de archeologische, architecturale, artistieke, culturele, esthetische, historische, industrieel-archeologische, technische waarde, ruimtelijk-structurerende, sociale, stedenbouwkundige, volkskundige of wetenschappelijke waarde waaraan onroerende goederen en de cultuurgoederen die er integrerend deel van uitmaken hun huidige of toekomstige maatschappelijke betekenis ontlenen;
27° gebruiker : de natuurlijke persoon of rechtspersoon die houder is van een zakelijk of persoonlijk recht, met uitsluiting van de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever;
27° /1 ...;
28° handelingen : werkzaamheden, wijzigingen of activiteiten met gevolgen voor erfgoedwaarden;
28° /1 ingreep in de bodem: elke wijziging van de eigenschappen van de ondergrond door de verwijdering of toevoeging van materie, de verhoging of verlaging van de grondwatertafel, of het samendrukken van de materialen waaruit de ondergrond bestaat. Voor de berekening van de totale oppervlakte van de ingreep in de bodem wordt rekening gehouden met de oppervlakte van de vergunningsplichtige werken of handelingen zoals opgenomen in de vergunningsaanvraag;
```

