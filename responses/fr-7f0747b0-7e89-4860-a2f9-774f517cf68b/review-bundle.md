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
  "seconds": 14.6,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-7016b71a-2f4a-42a2-af92-000000000117

- inputSha256: `43b7d83e110ea7d2b2b134bdff3756d73b84bd531ef7f5e70d847b6c1923485e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000117","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 3.6.3 industrial wastewater treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:\n3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:\n2° van meer dan 5 m3/h tot en met 50 m3/h A\n3° van meer dan 50 m3/h B"}],"actor":{"text":"Industrial wastewater treatment installations described in historical rubric 3.6.3, excluding rubric 3.6.5; the cited wording covers wastewater whether or not it contains listed hazardous substances above the referenced criteria.","evidenceIds":["e1"]},"action":{"text":"Listed effluent rates classify as A or B.","evidenceIds":["e1"]},"exceptions":[{"text":"The entry excludes installations in rubric 3.6.5.","evidenceIds":["e1"]}],"quantities":[{"text":"Above 5 through 50 m³/h inclusive: A; above 50 m³/h: B.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000118

- inputSha256: `a51e2014a67659c334fb765b156c094b34892e2f736fe2e527249eaef41fbfd5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000118","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 3.6.4 public sewer wastewater treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :\n3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O\n4° met een capaciteit van 100.000 inwonerequivalenten of meer A"}],"actor":{"text":"Treatment of wastewater supplied through public sewers or collectors.","evidenceIds":["e1"]},"action":{"text":"The archived table lists category O for 500 to 100,000 population equivalents and category A from 100,000 population equivalents. The exact boundary is unresolved; neither category is selected automatically at 100,000.","evidenceIds":["e1"]},"quantities":[{"text":"500 to 100,000 population equivalents: O; 100,000 or more: A. Resolve overlapping boundary before use.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","The current Codex consolidation displays the same apparent overlap. A plant at exactly 100,000 population equivalents must remain unclassified by this record pending resolution.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000119

- inputSha256: `8860a281d7f8952eb0de032e62d86b13642c1d5d3145a44a84bff4da7376050f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (context), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (cited), flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000119","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 3.6.6 independent industrial wastewater treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2f2d146a4f31e42005d325c","versionId":"1540291","versionStart":"2014-10-04","quote":"6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A"}],"actor":{"text":"Independent industrial wastewater treatment serving one or more specified R activities.","evidenceIds":["e1"]},"action":{"text":"Category A at the listed capacity.","evidenceIds":["e1"]},"quantities":[{"text":"At least 10,000 m³/day.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","The referenced R marking in the seventh column is not defined in the quoted Annex I row. Verify the referenced historical list before deciding which activities qualify.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000120

- inputSha256: `cb319795417df8c2b3baf3eb08e8898a25566d478fafb502810af7195fb127a5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-fde99cdc8520bd4f2b384fa7 (cited), flemish-vlarebo-2007/p-ee7ff1a03f81626150843c72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000120","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 6.1 solid fuel mechanical processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:\n1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A"}],"actor":{"text":"Mechanical treatment and processing of solid fuels.","evidenceIds":["e1"]},"action":{"text":"Listed installed-power bands classify as O or A depending on location.","evidenceIds":["e1"]},"quantities":[{"text":"Entirely industrial: 5–200 kW O; >200 kW A. Wholly or partly nonindustrial: 5–100 kW O; >100 kW A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000121

- inputSha256: `4d1f2944ddbf958cc19eb4d65068887036db6884bab03a70452d23cee55d726d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-cca06ffde6e6d0102ce2e232 (context), flemish-vlarebo-2007/p-fde99cdc8520bd4f2b384fa7 (cited), flemish-vlarebo-2007/p-ee7ff1a03f81626150843c72 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000121","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 6.2 solid fuel storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-fde99cdc8520bd4f2b384fa7","versionId":"1540296","versionStart":"2014-10-04","quote":"6.2. Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:\n1° in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:\na) maximaal 2,5 ha O\nb) meer dan 2,5 ha A\n2° in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:\na) maximaal 10 ha O\nb) meer dan 10 ha A"}],"actor":{"text":"Storage of solid fuels except rubric 48.","evidenceIds":["e1"]},"action":{"text":"Listed capacity, location and surface area bands classify as O or A.","evidenceIds":["e1"]},"quantities":[{"text":"Residential or expansion area: >5 t, area up to 2.5 ha O or >2.5 ha A; other areas: >20 t, area up to 10 ha O or >10 ha A.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000122

- inputSha256: `8767db9141474ddb06fcb98198bdd59130dd124fc28b0781433c21c5f386aa74`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a4fa9c30b014b80824627c95 (context), flemish-vlarebo-2007/p-3056f4dce6665a79e492b4df (cited), flemish-vlarebo-2007/p-7f182b2113a9786acf6eca83 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000122","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 12.1 electricity generation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-3056f4dce6665a79e492b4df","versionId":"1540301","versionStart":"2014-10-04","quote":"12.1. Elektriciteitsproductie\nniet in rubrieken 20.1.5, 20.1.6 en 43.2 bedoelde inrichtingen voor elektriciteitsproductie, uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus, met een geïnstalleerd totaal elektrisch vermogen van:\n2° meer dan 300 kW tot en met 10.000 kW A\n3° meer dan 10.000 kW B"}],"actor":{"text":"Electricity generating installations other than the listed exclusions.","evidenceIds":["e1"]},"action":{"text":"Listed installed total electrical power bands classify as A or B.","evidenceIds":["e1"]},"exceptions":[{"text":"Installations under rubrics 20.1.5, 20.1.6 or 43.2 and aspects concerning the nuclear fuel cycle are excluded from this entry.","evidenceIds":["e1"]}],"quantities":[{"text":"Above 300 through 10,000 kW inclusive: A; above 10,000 kW: B.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000123

- inputSha256: `9768799b2d0aed02cf6d7df5a3c81569a71a1a70cb2e43e23996e93fac3d6d17`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000123","kind":"reference","title":"VLAREBO Annex I (pre-June 2015) 15.2 motor vehicle workshop","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A"}],"actor":{"text":"Motor vehicle maintenance, repair and inspection workshops including bodywork, other than rubrics 15.3 and 15.5.","evidenceIds":["e1"]},"action":{"text":"Category A.","evidenceIds":["e1"]},"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000124

- inputSha256: `7de6379b8db9a0734b3bec002b410baf9527b56c15e141906f14aa203d2c9562`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000124","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 15.3 vehicle inspection pits and lifts","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.3. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:\n1° 10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied A\n2° 4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied A"}],"actor":{"text":"Motor vehicle workshops other than rubric 15.5.","evidenceIds":["e1"]},"action":{"text":"Category A above the relevant count of inspection pits or lifts.","evidenceIds":["e1"]},"quantities":[{"text":"More than 10 if entirely industrial; more than 4 if wholly or partly outside industrial area.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000125

- inputSha256: `0ef468078b5c2c95bc8bdcd2e1e72164e3bd78b6ca43d9bfae0711b21facb823`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000125","kind":"reference","title":"VLAREBO Annex I (pre-June 2015) 15.5 standard garages and body shops","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A"}],"actor":{"text":"Standard garages and vehicle body shops.","evidenceIds":["e1"]},"action":{"text":"Category A.","evidenceIds":["e1"]},"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000126

- inputSha256: `0f5940ef669be6fe34abacbdb33f146bccf877db6abd178999c00cfe63502841`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000126","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 15.6 storage of accident-damaged vehicles","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.6. Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:\n1° maximaal 25 geaccidenteerde voertuigen A\n2° meer dan 25 geaccidenteerde voertuigen B"}],"actor":{"text":"Covered or uncovered storage of accident-damaged vehicles.","evidenceIds":["e1"]},"action":{"text":"Listed number determines category A or B.","evidenceIds":["e1"]},"quantities":[{"text":"Up to 25 vehicles A; more than 25 B.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000131

- inputSha256: `4e112f3f3e9cfdd4476f3dfbf851cf8bb96868d88a267d6c3bb60daca6ee589e`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (cited), flemish-vlarebo-2007/p-37ad69e8b5ac60c04ea82547 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000131","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 19.1 wood panel factories","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c8512dfdf7493305c2d91025","versionId":"1540308","versionStart":"2014-10-04","quote":"19.1. Fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout e.d., andere dan deze bedoeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O"}],"actor":{"text":"Veneer, plywood, fibreboard and particle board production other than rubric 19.2.","evidenceIds":["e1"]},"action":{"text":"Category O for listed installed power bands.","evidenceIds":["e1"]},"quantities":[{"text":"Entirely industrial >200 kW; elsewhere wholly or partly >100 kW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000132

- inputSha256: `da30d6b62e7464fa0a1bf0a772385b5e638425e671b084aba0ff326bef11d145`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (cited), flemish-vlarebo-2007/p-37ad69e8b5ac60c04ea82547 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000132","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 19.2 wet-process wood panel manufacture","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c8512dfdf7493305c2d91025","versionId":"1540308","versionStart":"2014-10-04","quote":"19.2. Vervaardiging van houtvezelplaten en andere platen hoofdzakelijk samengesteld van hout e.d. gefabriceerd volgens een nat procédé met een geïnstalleerde totale drijfkracht van:\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O"}],"actor":{"text":"Manufacture of mainly wood fibreboards or panels by wet process.","evidenceIds":["e1"]},"action":{"text":"Category O for listed installed power bands.","evidenceIds":["e1"]},"quantities":[{"text":"Entirely industrial >200 kW; elsewhere wholly or partly >100 kW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000133

- inputSha256: `e524c20aefa92759b4a9809d0c905c389df13362b126443b3540e741a7e64815`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (cited), flemish-vlarebo-2007/p-37ad69e8b5ac60c04ea82547 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000133","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 19.4 wood preservation low VOC and other installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c8512dfdf7493305c2d91025","versionId":"1540308","versionStart":"2014-10-04","quote":"19.4. Inrichtingen voor het chemisch behandelen van hout en soortgelijke producten, andere dan deze bedoeld in rubriek 19.8:\n1° installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximum 25 ton met:\nproducten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend O\n2° andere installaties voor houtverduurzaming A"}],"actor":{"text":"Chemical treatment of wood and similar products excluding rubric 19.8.","evidenceIds":["e1"]},"action":{"text":"The specified low-VOC certified process falls in O; other wood-preservation installations fall in A under the cited subentries. Separately test industrial capacity rows in rubric 19.4.","evidenceIds":["e1"]},"conditions":[{"text":"For category O: annual solvent consumption at most 25 t; products below 150 g VOC/L on an emulsion or dispersion basis; application by brushing, dipping or soaking in a bath at a wood-preservation station with the specified BUtgb ATG approval.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rubric 19.8 is excluded from the parent entry.","evidenceIds":["e1"]}],"quantities":[{"text":"Specified process: annual solvent use maximum 25 t; products below 150 g VOC/L; other conditions including ATG certification apply.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000134

- inputSha256: `d6f008a11c85b37524f3b1dbc7a5e5c5e6b6236cabc67248f1042904d2db15cf`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bdab7fe1d0a8f2a5433d34c0 (context), flemish-vlarebo-2007/p-c8512dfdf7493305c2d91025 (cited), flemish-vlarebo-2007/p-37ad69e8b5ac60c04ea82547 (cited), flemish-vlarebo-2007/p-af332bf2c15d3a4bfe324ade (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000134","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 19.4 industrial chemical wood preservation capacities","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-c8512dfdf7493305c2d91025","versionId":"1540308","versionStart":"2014-10-04","quote":"19.4. Inrichtingen voor het chemisch behandelen van hout en soortgelijke producten, andere dan deze bedoeld in rubriek 19.8:\n1° installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximum 25 ton met:\nproducten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend O\n2° andere installaties voor houtverduurzaming A"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-37ad69e8b5ac60c04ea82547","versionId":"1540308","versionStart":"2014-10-04","quote":"3° Industriële installaties voor de conservering van hout en houtproducten met chemicaliën met een productiecapaciteit van 50 m3 per dag of meer. A\n4° de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken B"}],"actor":{"text":"Industrial chemical wood preservation installations.","evidenceIds":["e1","e2"]},"action":{"text":"The listed higher capacity entry is B and the other specified industrial entry is A; potential overlap requires resolving scope and exceptions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The parent entry excludes rubric 19.8. The 50 m³/day threshold is inclusive, whereas the 75 m³/day threshold is strictly exceeded.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Treatment exclusively aimed at preventing sapstain is excluded from the B subentry, not automatically from the A subentry.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"50 m³/day or more A; more than 75 m³/day B except treatment solely to prevent sapstain.","evidenceIds":["e1","e2"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Above 75 m³/day the A and B subentries may overlap; do not infer that the B exception eliminates any applicable A classification.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000135

- inputSha256: `7b39ac7f1baa028001b88ee5d1f68a49c4bb5256b65ecd111ff6cf8b85da5a5b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-af332bf2c15d3a4bfe324ade (context), flemish-vlarebo-2007/p-df6411187ab56f696a4bb066 (cited), flemish-vlarebo-2007/p-222e74ba630a2f892c30e9cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000135","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 23.1 plastics and artificial fibres production","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-df6411187ab56f696a4bb066","versionId":"1540319","versionStart":"2014-10-04","quote":"23.1. Inrichtingen voor het vervaardigen van kunststoffen en van kunstmatige vezels:\n1° Inrichtingen voor het vervaardigen van kunststoffen en van kunstmatige vezels met een geïnstalleerde totale drijfkracht van:\nb) meer dan 10 kW tot en met 200 kW A\nc) meer dan 200 kW B\n2° Installaties voor het vervaardigen van kunstmatige minerale vezels met een productiecapaciteit van 100.000 ton per jaar of meer. B"}],"actor":{"text":"Production of plastics and artificial fibres, including specified mineral fibre facilities.","evidenceIds":["e1"]},"action":{"text":"Categories A and B according to installed power and mineral fibre production capacity.","evidenceIds":["e1"]},"quantities":[{"text":"Above 10 through 200 kW A; above 200 kW B; artificial mineral fibres capacity at least 100,000 t/year B.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000136

- inputSha256: `5bd9cd7150efc1159fe0dd65b55bece91e937430b1950a8c1949c2503eaaa391`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-af332bf2c15d3a4bfe324ade (context), flemish-vlarebo-2007/p-df6411187ab56f696a4bb066 (cited), flemish-vlarebo-2007/p-222e74ba630a2f892c30e9cd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000136","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 23.2 plastics processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-df6411187ab56f696a4bb066","versionId":"1540319","versionStart":"2014-10-04","quote":"23.2. Inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van deze bedoeld onder rubriek 41, met een geïnstalleerde totale drijfkracht van:\n2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O\n3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O\nb) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O"}],"actor":{"text":"Plastics processing and manufacture of plastic products excluding rubric 41.","evidenceIds":["e1"]},"action":{"text":"Category O for the listed installed-power thresholds.","evidenceIds":["e1"]},"quantities":[{"text":"Entirely industrial >200 kW; wholly or partly outside >100 kW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000137

- inputSha256: `430917d61ea9b75033aa82501e2ae9b27802a8b6bade33365175a9928622f3c6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-9f26d8c07550e504acd7167d (context), flemish-vlarebo-2007/p-a3f66502d41785206c6716b9 (cited), flemish-vlarebo-2007/p-0861125f862c4beb31c8be33 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000137","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 43.1 combustion installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a3f66502d41785206c6716b9","versionId":"1540335","versionStart":"2014-10-04","quote":"43.1. Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:\n3° meer dan 5.000 kW A"}],"actor":{"text":"Combustion installations excluding stationary engines and gas turbines.","evidenceIds":["e1"]},"action":{"text":"Category A above the specified total nominal thermal input.","evidenceIds":["e1"]},"quantities":[{"text":"Above 5,000 kW.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000140

- inputSha256: `e5f38b7687d43fe056b67a970bea8c8b4a138ed7b3084f55b91407e4f7fc1b09`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-c34d266a7e5381b38b2e41d3 (context), flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (cited), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000140","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 50 road salt storage","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-92db4e3b25536d257e3fc1bf","versionId":"1540340","versionStart":"2014-10-04","quote":"50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A"}],"actor":{"text":"Road salt storage excluding rubric 48.","evidenceIds":["e1"]},"action":{"text":"Category A at the specified storage capacity.","evidenceIds":["e1"]},"quantities":[{"text":"Above 20 t.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000141

- inputSha256: `24db4e1b472b8511e5ac2b028c4bdde51516d2256c1f58ddb77848696a5f3b0a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (cited), flemish-vlarebo-2007/p-b330177b50863c0362e98f50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000141","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 2.2.1 hazardous waste sorting including asbestos","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2a3db7343f2b9138aa331d20","versionId":"1540429","versionStart":"2016-02-01","quote":"e) gevaarlijke afvalstoffen, uitgezonderd de in subrubriek 2.2.1, b) ingedeelde inrichtingen, met een opslagcapaciteit van:\n2° meer dan 1 ton voor afvalstoffen andere dan asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B\n3° meer dan 1 ton voor asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is B"}],"actor":{"text":"Hazardous waste storage and sorting excluding the specified subrubric 2.2.1(b).","evidenceIds":["e1"]},"action":{"text":"Both listed hazardous waste and bound asbestos waste capacity bands classify as B.","evidenceIds":["e1"]},"quantities":[{"text":"Above 1 t in each specified band.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","The quotation begins with subentry e), so the parent storage/sorting scope must be confirmed from the surrounding historical table before use. Bound asbestos construction waste is distinct from other hazardous waste.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000142

- inputSha256: `bdd1397181e50f3b97ddb24eaf9edcd542dea8ea4a9f197a508d18b38b796d7b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-69d966f71da0e8828495b495 (context), flemish-vlarebo-2007/p-2a3db7343f2b9138aa331d20 (cited), flemish-vlarebo-2007/p-b330177b50863c0362e98f50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000142","kind":"threshold","title":"VLAREBO Annex I (pre-June 2015) 2.2.2(a) inert waste storage and mechanical treatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2a3db7343f2b9138aa331d20","versionId":"1540429","versionStart":"2016-02-01","quote":"2.2.2. Opslag en mechanische behandeling van:\na) inerte afvalstoffen, met een opslagcapaciteit van:\n1° maximaal 1.000 m³ A\n2° meer dan 1.000 m³ A"}],"actor":{"text":"Storage and mechanical processing of inert waste.","evidenceIds":["e1"]},"action":{"text":"Category A in both listed bands.","evidenceIds":["e1"]},"quantities":[{"text":"At most 1,000 m³ and above 1,000 m³.","evidenceIds":["e1"]}],"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (context by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1. Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.) B
1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A
1.3. Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt B
1.4. Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer B
1.5. Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (cited by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 3. AFVALWATER EN KOELWATER
3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2° van meer dan 5 m3/h tot en met 50 m3/h A
3° van meer dan 50 m3/h B
4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O
4° met een capaciteit van 100.000 inwonerequivalenten of meer A
6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A
7. Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013 A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-cca06ffde6e6d0102ce2e232 (context by lk-7016b71a-2f4a-42a2-af92-000000000117, lk-7016b71a-2f4a-42a2-af92-000000000118, lk-7016b71a-2f4a-42a2-af92-000000000119, lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 5. PESTICIDEN (biociden en gewasbeschermingsmiddelen)
5.1. Inrichtingen voor het bereiden of het formuleren van pesticiden, andere dan die, vermeld in rubriek 5.4 B
5.2. Inrichtingen voor het verpakken van pesticiden B
5.3. Opslagplaatsen, met uitzondering van die, vermeld in rubrieken 17 en 48, voor pesticiden van:
1° b) meer dan 1 ton tot en met 2 ton A
2° meer dan 2 ton A
5.4. Productie van pesticiden met een jaarcapaciteit:
1° tot en met 30.000 ton B
2° meer dan 30.000 ton B
5.5. Fabricage van pesticiden B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-fde99cdc8520bd4f2b384fa7 (cited by lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 6. BRANDSTOFFEN
6.1. Inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
6.2. Opslagplaatsen voor vaste brandstoffen, met uitzondering van deze bedoeld onder rubriek 48:
1° in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
a) maximaal 2,5 ha O
b) meer dan 2,5 ha A
2° in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) maximaal 10 ha O
b) meer dan 10 ha A
```

### flemish-vlarebo-2007 p-ee7ff1a03f81626150843c72 (context by lk-7016b71a-2f4a-42a2-af92-000000000120, lk-7016b71a-2f4a-42a2-af92-000000000121)

```text
6.3. Bovengrondse opslag van fossiele brandstoffen met een oppervlakte van 25 ha of meer. B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-a4fa9c30b014b80824627c95 (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3056f4dce6665a79e492b4df (cited by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 12. ELEKTRICITEIT
12.1. Elektriciteitsproductie
niet in rubrieken 20.1.5, 20.1.6 en 43.2 bedoelde inrichtingen voor elektriciteitsproductie, uitgezonderd de aspecten die betrekking hebben op de kernbrandstofcyclus, met een geïnstalleerd totaal elektrisch vermogen van:
2° meer dan 300 kW tot en met 10.000 kW A
3° meer dan 10.000 kW B
12.4. Inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) Meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7f182b2113a9786acf6eca83 (context by lk-7016b71a-2f4a-42a2-af92-000000000122)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 13. FARMACEUTISCHE STOFFEN
13.1. Inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-f9c84475edb48ed67ae4e308 (context by lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000124, lk-7016b71a-2f4a-42a2-af92-000000000125, lk-7016b71a-2f4a-42a2-af92-000000000126)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 14. FOTOGRAFISCHE PRODUCTEN
14. Fotografische producten (lichtgevoelige films, platen papier, enz.).
Inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-8321c7c4196dfeb5727f7fc3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000124, lk-7016b71a-2f4a-42a2-af92-000000000125, lk-7016b71a-2f4a-42a2-af92-000000000126)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A
15.3. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1° 10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied A
2° 4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied A
15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A
15.6. Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1° maximaal 25 geaccidenteerde voertuigen A
2° meer dan 25 geaccidenteerde voertuigen B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-0d986d75fe995ccf0ddf52a2 (context by lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000124, lk-7016b71a-2f4a-42a2-af92-000000000125, lk-7016b71a-2f4a-42a2-af92-000000000126)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2. Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1. inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.2.2. VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
17.3.1. Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1° tot en met 10 ton A
2° van meer dan 10 ton B
17.3.2. Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2° meer dan 100 kg tot en met 1 ton A
3° meer dan 1 ton B
17.3.3. Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
```

### flemish-vlarebo-2007 p-bdab7fe1d0a8f2a5433d34c0 (context by lk-7016b71a-2f4a-42a2-af92-000000000131, lk-7016b71a-2f4a-42a2-af92-000000000132, lk-7016b71a-2f4a-42a2-af92-000000000133, lk-7016b71a-2f4a-42a2-af92-000000000134)

```text
17.3.7. Opslagplaatsen voor vloeistoffen met een ontvlammingspunt hoger dan 100° C, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag A
b) meer dan 50 000 l tot en met 5 000 000 l bij uitsluitend bovengrondse opslag O
3° a) meer dan 5 000 000 l bij uitsluitend ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag B
b) meer dan 5 000 000 l bij uitsluitend bovengrondse opslag A
17.3.8. Opslagplaatsen voor milieugevaarlijke stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2° meer dan 1 ton tot en met 100 ton A
3° meer dan 100 ton B
17.3.9. Brandstofverdeelinstallaties voor motorvoertuigen, zijnde installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen bestemd voor de voeding van de erop geïnstalleerde motor(en) :
3° Inrichtingen die niet ingedeeld zijn in rubriek 17.3.9.1° en 2° B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c8512dfdf7493305c2d91025 (cited by lk-7016b71a-2f4a-42a2-af92-000000000131, lk-7016b71a-2f4a-42a2-af92-000000000132, lk-7016b71a-2f4a-42a2-af92-000000000133, lk-7016b71a-2f4a-42a2-af92-000000000134)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 19. HOUT
19.1. Fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout e.d., andere dan deze bedoeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
19.2. Vervaardiging van houtvezelplaten en andere platen hoofdzakelijk samengesteld van hout e.d. gefabriceerd volgens een nat procédé met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
19.4. Inrichtingen voor het chemisch behandelen van hout en soortgelijke producten, andere dan deze bedoeld in rubriek 19.8:
1° installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximum 25 ton met:
producten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend O
2° andere installaties voor houtverduurzaming A
```

### flemish-vlarebo-2007 p-37ad69e8b5ac60c04ea82547 (cited by lk-7016b71a-2f4a-42a2-af92-000000000131, lk-7016b71a-2f4a-42a2-af92-000000000132, lk-7016b71a-2f4a-42a2-af92-000000000133, lk-7016b71a-2f4a-42a2-af92-000000000134)

```text
3° Industriële installaties voor de conservering van hout en houtproducten met chemicaliën met een productiecapaciteit van 50 m3 per dag of meer. A
4° de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-af332bf2c15d3a4bfe324ade (context by lk-7016b71a-2f4a-42a2-af92-000000000134, lk-7016b71a-2f4a-42a2-af92-000000000135, lk-7016b71a-2f4a-42a2-af92-000000000136)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 22. KOSMETISCHE STOFFEN (parfums, crèmes, poeders en analoge producten)
22.1. Inrichtingen voor het bereiden of conditioneren van cosmetische stoffen met een geïnstalleerde drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-df6411187ab56f696a4bb066 (cited by lk-7016b71a-2f4a-42a2-af92-000000000135, lk-7016b71a-2f4a-42a2-af92-000000000136)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 23. KUNSTSTOFFEN (macromoleculaire synthetische stoffen)
23.1. Inrichtingen voor het vervaardigen van kunststoffen en van kunstmatige vezels:
1° Inrichtingen voor het vervaardigen van kunststoffen en van kunstmatige vezels met een geïnstalleerde totale drijfkracht van:
b) meer dan 10 kW tot en met 200 kW A
c) meer dan 200 kW B
2° Installaties voor het vervaardigen van kunstmatige minerale vezels met een productiecapaciteit van 100.000 ton per jaar of meer. B
23.2. Inrichtingen voor het behandelen van kunststoffen en het vervaardigen van voorwerpen uit kunststoffen, met uitzondering van deze bedoeld onder rubriek 41, met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
```

### flemish-vlarebo-2007 p-222e74ba630a2f892c30e9cd (context by lk-7016b71a-2f4a-42a2-af92-000000000135, lk-7016b71a-2f4a-42a2-af92-000000000136)

```text
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-9f26d8c07550e504acd7167d (context by lk-7016b71a-2f4a-42a2-af92-000000000137)

```text
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-a3f66502d41785206c6716b9 (cited by lk-7016b71a-2f4a-42a2-af92-000000000137)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 43. STOOKINSTALLATIES
43.1. Het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
3° meer dan 5.000 kW A
43.3. Het stoken in installaties, inclusief stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van 50 MW of meer A
43.4 Installaties voor het verbranden van brandstof met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW, met uitzondering van installaties voor het verbranden van gevaarlijke afvalstoffen of huishoudelijk afval. A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-0861125f862c4beb31c8be33 (context by lk-7016b71a-2f4a-42a2-af92-000000000137)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 44. VETTEN, WASSEN, OLIEN, PARAFFINE, GLYCERINE, STEARINE, HARSEN EN ANDERE NIET VOOR VOEDING BESTEMDE SOORTGELIJKE PRODUCTEN (zie ook rubriek 2.1.1)
44.1. Vetsmelterijen met een geïnstalleerde totale drijfkracht van:
2° meer dan 200 kW A
44.2. Inrichtingen voor het vervaardigen of behandelen van plantaardige en/of dierlijke oliën en vetten, wassen, of andere niet-eetbare vetstoffen, andere dan deze bedoeld in rubriek 44.1, met een geïnstalleerde totale drijfkracht van:
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c34d266a7e5381b38b2e41d3 (context by lk-7016b71a-2f4a-42a2-af92-000000000140)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 48. ZEEHAVENGEBIEDEN EN HAVENS
48.1. Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. IMDG (International Maritime Dangerous Goods Code)-goederen
1° Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a) zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is) A
b) zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM) A
2° Overige opslagplaatsen voor IMDG-goederen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (cited by lk-7016b71a-2f4a-42a2-af92-000000000140)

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

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (context by lk-7016b71a-2f4a-42a2-af92-000000000140)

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

### flemish-vlarebo-2007 p-69d966f71da0e8828495b495 (context by lk-7016b71a-2f4a-42a2-af92-000000000141, lk-7016b71a-2f4a-42a2-af92-000000000142)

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

### flemish-vlarebo-2007 p-2a3db7343f2b9138aa331d20 (cited by lk-7016b71a-2f4a-42a2-af92-000000000141, lk-7016b71a-2f4a-42a2-af92-000000000142)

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

### flemish-vlarebo-2007 p-b330177b50863c0362e98f50 (context by lk-7016b71a-2f4a-42a2-af92-000000000141, lk-7016b71a-2f4a-42a2-af92-000000000142)

```text
3° meer dan 100 ton B
d) Voertuigwrakken of afgedankte voertuigen, met een opslagcapaciteit van:
1° maximaal 25 ton of 25 voertuigwrakken of afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten (deze afgedankte voertuigen zijn enkel afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen),
en/of
maximaal 5 ton of 5 voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen en/of andere gevaarlijke onderdelen bevatten, O
2° meer dan 25 ton of 25 voertuigwrakken of afgedankte voertuigen tot maximaal 100 ton of 100 voertuigwrakken of afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten (deze afgedankte voertuigen zijn enkel afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen),
en/of
meer dan 5 ton of 5 voertuigwrakken of afgedankte voertuigen tot maximaal 100 ton of 100 voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen en/of andere gevaarlijke onderdelen bevatten, A
3° meer dan 100 ton of 100 voertuigwrakken of afgedankte voertuigen die al dan niet vloeistoffen of andere gevaarlijke onderdelen bevatten (afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten zijn enkel afkomstig van erkende centra voor depollutie, demontage en vernietiging van afgedankte voertuigen) B
e) scheepssloperijen en sloperijen andere dan bedoeld onder c) en d) B
f) andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
1° maximaal 100 ton A
2° meer dan 100 ton A
g) andere gevaarlijke afvalstoffen, met een opslagcapaciteit van:
2° meer dan 1 ton B
2.2.3. Opslag en biologische behandeling van:
nuttige toepassing op de plaats van productie, inclusief thuiscompostering, alsook boerderijcompostering wanneer er gewerkt wordt met uitsluitend bedrijfseigen uitgangsmateriaal en de compost uitsluitend bestemd is voor de eigen percelen, wordt niet als een opslag of behandeling van afvalstoffen beschouwd;
g) biologische behandeling van gevaarlijke afvalstoffen A
2.2.4 Dierlijke bijproducten niet bestemd voor menselijke consumptie die worden beschouwd als afvalstoffen zoals bedoeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
a) Opslagbedrijf A
```

