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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-336df6da-d3b8-490f-9396-6f829a7cb066

- inputSha256: `321ecaaff175b002033f7f9c72006812b33dbfbaa46610fb684d0a62cd688d87`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (cited), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (context), flemish-vlarem-ii-1995/p-d5d3a29ff1094f57c352f361 (context), flemish-vlarem-ii-1995/p-23a7cb43c440f50a1fb0f521 (cited), flemish-vlarem-ii-1995/p-e470ba957c0325a64d136143 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-336df6da-d3b8-490f-9396-6f829a7cb066","kind":"threshold","title":"VLAREM II art. 4.1.8.1, § 1, second subparagraph, 2° (version from 3 November 2026): section 4.1.8 on the annual environmental report, whose report is filed every year under art. 4.1.8.2, § 1, also applies to a classified installation or activity whose total emission of at least one relevant pollutant in the year exceeds the thresholds in the overview table of the 'air emissions' and 'water emissions' forms of the integrated annual environmental report; for waste-water discharges, whether or not treated in an external plant, only from a permitted or actual flow of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month, an actual flow below that minimum with a permitted flow above it to be proven by flow measurements; where the total emission is known only within an uncertainty margin, the maximum within the margin is compared with the thresholds","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","versionStart":"2026-11-03","passageId":"p-d6bd304a5dc71b13e1501ae1","quote":"De bepalingen van deze afdelingen zijn van toepassing op :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6bd304a5dc71b13e1501ae1","versionStart":"2026-11-03","quote":"2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","versionStart":"2026-11-03","passageId":"p-23a7cb43c440f50a1fb0f521","quote":"§1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing."}],"actor":{"text":"The operator of a classified installation or activity whose total emissions exceed a threshold of the integrated annual environmental report.","evidenceIds":["e3","e4"]},"action":{"text":"Falls under section 4.1.8 and so files the annual environmental report every year, in the year after the reporting year, through the digital reporting application.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The total emission from the installations or activities of at least one relevant pollutant in the year concerned exceeds the thresholds in the overview table of pollutants of the 'air emissions' and 'water emissions' forms of the integrated annual environmental report (annex I to the decree of 2 April 2004).","evidenceIds":["e3"]},{"text":"Where the total emission is known only within an uncertainty margin, the maximum within the margin is compared with the thresholds.","evidenceIds":["e3"]}],"exceptions":[{"text":"For the discharge of waste water, whether or not it is sent to an external treatment plant, the duty applies only from a permitted or actual flow of more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month; where the actual flow but not the permitted flow is below that minimum, the actual flow must be proven by flow measurements.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Waste-water minimum: more than 1 m³ per hour, 10 m³ per day and/or 250 m³ per month (permitted or actual flow).","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The emission thresholds themselves are in the overview table of annex I to the Flemish government decree of 2 April 2004 introducing the integrated annual environmental report, which is not archived and was not read; they stay unknown here.","Read as context and not claimed: art. 4.1.8.1, § 3 (the supervising authority may ask the operator to show whether or not the installation falls under the section). The three-year continuation after a threshold is exceeded (§ 2) is stated in lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8 and the forms for waste water sent to an external treatment plant (§ 5, 3°) in lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b.","Whether a construction company's site discharges (for example dewatering water) are 'waste water' for this threshold was not established; dewatering water is defined separately from industrial waste water.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the emission-threshold scope of § 1, second subparagraph, 2°, with the waste-water minimum flow and the uncertainty-margin rule. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e3"],"note":"Atomic successor: the emission-threshold scope of art. 4.1.8.1, § 1, second subparagraph, 2°."}]}
```

## lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9

- inputSha256: `057afc71c09bd22337cf1ca90a03a44cf5318c53e832d29c5bf6e28a6bfe0d33`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-dabm-decree-1995/p-726c8a726f96d8ab662d07fe (context), flemish-dabm-decree-1995/p-3ba4554a7fab5e107f0d3313 (cited), flemish-dabm-decree-1995/p-291f56bf02cf85c506305669 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","kind":"threshold","title":"VLAREM II annex 1, subrubric 53.2 with the rubric 53 exception d (version from 3 November 2026 to 25 September 2027): dewatering technically necessary for works or for laying utilities, including returning the water to the ground and useful use up to 5000 m³ a year, is class 3 up to a net pumped volume of 30,000 m³ per classified installation or activity; above 30,000 m³ up to 180,000 m³ it is class 3 if the lowering stays within four metres below ground level and at most 1000 m³ a day is pumped, and class 2 if more than 1000 m³ a day is pumped or the lowering exceeds four metres for at least part of the dewatering; above 180,000 m³ it is class 1; outside protection zone type III a dewatering for works, utilities or an archaeological preliminary investigation of less than 1000 m³ a day and less than 10,000 m³ a year, with a lowering of at most four metres for at most fourteen days after start-up, is not classified","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"(De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.)"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-3ba4554a7fab5e107f0d3313","versionStart":"2017-02-23","quote":"Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist"}],"actor":{"text":"The operator of a dewatering technically necessary for carrying out works or laying utilities (who that is on a site, the contractor, a dewatering company or the client, depends on the facts and on the permit or notification).","evidenceIds":["e4"]},"action":{"text":"Must notify (class 3) or obtain an environmental permit (classes 2 and 1) for such dewatering according to its net pumped volume and the lowering of the groundwater level, unless exception d applies.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e13","e14"]},"conditions":[{"text":"Subrubric 53.2 includes returning dewatering water to the ground and useful use of up to 5000 m³ of dewatering water a year.","evidenceIds":["e4"]},{"text":"The flows in rubric 53 are the total capacity of all groundwater extractions that, with other installations, form one environmental-technical unit (art. 1.1.2), not the flow of a single pump or well.","evidenceIds":["e12"]}],"exceptions":[{"text":"Outside protection zone type III, a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up, is not classified (exception d); useful use of up to 5000 m³ of dewatering water a year is included in the exception.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Net pumped volume per classified installation or activity of at most 30,000 m³: class 3.","evidenceIds":["e5"]},{"text":"More than 30,000 m³ and at most 180,000 m³: class 3 where the lowering is limited to at most four metres below ground level and the net pumped volume is at most 1000 m³ a day; class 2 where the lowering is so limited but more than 1000 m³ a day is pumped; class 2 where the lowering is more than four metres below ground level for at least part of the dewatering.","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"More than 180,000 m³: class 1.","evidenceIds":["e11"]}],"limitations":["Rubric 53 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, annex 1 'Rubriek 46 tot 56.2', from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319). The following version, from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, Codex article version 1517813, passage p-2401220003f4a1da2fe91e35), contains every quotation of this record unchanged, so the subrubric 53.2 classes and exception d read the same from 26 September 2027 unless a later amendment changes them; amendments after that version and the authentic Belgian Official Gazette text were not verified.","Only the description and the class (1, 2 or 3; class 3 is a notification, classes 1 and 2 need an environmental permit under DABM art. 5.2.1, § 6) are read from each row; the further columns (codes such as W, T, N) were not interpreted.","Whether a site lies in protection zone type III, the net pumped volume and the lowering of the groundwater level are facts of the dewatering and the permit or notification; Flie must not decide classification. Distinct from subrubric 53.5 (dewatering to make or keep constructions or grounds usable, lk-1c921da6-83f0-49c7-ba1f-d8f6931cccd6) and subrubric 53.1 (test dewatering, lk-c47525bf-329a-4925-ab9c-4a8bdcc775ca); exceptions a and b are in lk-fbaf7e1e-1c84-4de9-84ac-ad86d9875abe.","The sectoral conditions of subsection 5.53.6.1 for subrubric 53.2 (the cascade of art. 5.53.6.1.3 and the measuring, observation-well and pump-control duties of art. 5.53.6.1.2) are stated in other records, among them lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c (cascade order).","LR5 improvement 2026-12-24: split from the compound record lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the subrubric 53.2 classes with the cascade of art. 5.53.6.1.3; this record states the classification of subrubric 53.2 and the rubric 53 exception d, now quoted in full, including the archaeological preliminary investigation and the useful use of up to 5000 m³ a year (claude-w25-rev-a, MINOR). Quotations re-checked against the archived Codex texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e4"],"note":"Atomic successor: the classification of subrubric 53.2 with rubric 53 exception d."}]}
```

## lk-5630dae9-fb04-44e4-a604-4a86e2547154

- inputSha256: `66f535b46e1f644309b2a966add1cef3660e0e82e3a55dd51735e87cf93a8ef3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ef0f9cb87f2c7ba81c400bb (context), flemish-vlarem-ii-1995/p-5ef7d08ee68abe7d7e244711 (cited), flemish-vlarem-ii-1995/p-f6b6cfb847d5c7632289f520 (context), flemish-vlarem-ii-1995/p-932f3fe31ae03908c22a466d (context), flemish-vlarem-ii-1995/p-f29cdfa6390b49635705acd0 (cited), flemish-vlarem-ii-1995/p-6148294db56429603348ce44 (context), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-516a3862efc1c268a557b9e6 (cited), flemish-vlarem-ii-1995/p-2f3a8665f4e0fdefa9d18311 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-a6f6c27e7fe7fd740188e995 (context), flemish-vlarem-ii-1995/p-5df3a91da09e0d979d427f31 (cited), flemish-vlarem-ii-1995/p-829ca3649e674234ee115dee (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-d962927103e28698ba772ae8 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c9e0fb7c6da089eb59498de1 (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-a2813122220ef653add589ed (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-c2125e48bb401ff99aa677e3 (context), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-2a44b7d484f6d8240892251d (cited), flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03/p-345a43da2228d6fe427e06ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5630dae9-fb04-44e4-a604-4a86e2547154","kind":"obligation","title":"VLAREM II annex 5.2.1.7 (version from 1 October 2019), applied by art. 5.2.1.7, § 6: waste types a classified waste installation stores under cover, unless the permit says otherwise or the wastewater is treated in its own plant","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"Bijlage 5.2.1.7. Lijst van afvalstoffen die ter voorkoming van hemelwaterverontreiniging overdekt worden opgeslagen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"1° niet-uitgelekte ongereinigde verpakkingen of vaten, met uitzondering van gebaald PMD/P+MD of gesloten PMD/P+MD-zakken in een container"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"4° afgedankte elektrische en elektronische apparatuur"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"9° afgedankte batterijen en accu’s"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5ef7d08ee68abe7d7e244711","versionStart":"2019-10-01","quote":"11° afgedankte oliefilters, oliehoudende poetsdoeken, gebruikt absorptiemateriaal"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f29cdfa6390b49635705acd0","versionStart":"2022-11-26","quote":"Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-516a3862efc1c268a557b9e6","versionStart":"2014-10-04","quote":"De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5df3a91da09e0d979d427f31","versionStart":"2014-10-04","quote":"§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-c9e0fb7c6da089eb59498de1","versionId":"1553161","versionStart":"2026-11-03","quote":"afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50% van de stoffen na behandeling nuttig wordt aangewend op de plaats van het ontstaan ervan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur"},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03","passageId":"p-2a44b7d484f6d8240892251d","versionId":"1553161","versionStart":"2026-11-03","quote":"2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen"}],"actor":{"text":"Operator of a classified waste installation subject to article 5.2.1.7.","evidenceIds":["e1","e6"]},"action":{"text":"Store the listed waste types under cover to prevent contamination of rainwater, including undrained uncleaned packaging or drums, waste electrical and electronic equipment, batteries, oil filters, oily rags and used absorbents.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Chapter 5.2 applies to installations of rubric 2 of the classification list (art. 5.2.1.1, § 1); art. 5.2.1.7 is in section 5.2.1.","evidenceIds":["e9"]},{"text":"Art. 5.2.1.7, § 6 (version from 26 November 2022) requires the listed waste to be stored under cover.","evidenceIds":["e6"]},{"text":"Applies to the waste types on the list of annex 5.2.1.7.","evidenceIds":["e1"]}],"exceptions":[{"text":"Under art. 5.2.1.1, § 6 section 5.2.1, which contains art. 5.2.1.7, does not apply to installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) of the classification list. In the classification list in force from 3 November 2026, rubric 2.2.2, h) (class 3) covers the storage and mechanical treatment of waste from one specific construction and demolition site or road work where at least 50% of the materials are usefully applied after treatment at their place of origin, the installation will be in operation for no longer than one year and it stands at most 1000 m from the road work or on the spot (on the parcel itself or an adjacent parcel) of the construction and demolition site; rubrics 2.3.2, f) and 2.3.3, b) cover residual liquids from filling and cleaning equipment for applying plant protection products (2.3.2, f) excluding hand and knapsack sprayers).","evidenceIds":["e10","e11","e12","e13"]},{"text":"Baled PMD/P+MD or closed PMD/P+MD bags in a container are excluded from item 1°.","evidenceIds":["e2"]},{"text":"Not where the environmental permit says otherwise, or where the wastewater is treated in the installation's own treatment plant.","evidenceIds":["e6"]},{"text":"Art. 5.2.1.1, § 3 exempts the storage of waste at the installation where it is produced from the conditions on acceptance, work plan and installation and infrastructure; art. 5.2.1.7 sits under the heading 'De uitbating' (operation), so whether that exemption reaches it is not settled by the text.","evidenceIds":["e8"]}],"timing":[{"text":"For installations permitted before 1 October 2019 the obligation applies from 1 October 2022.","evidenceIds":["e7"]}],"limitations":["Whether a contractor's own yard or container park is a classified waste installation of rubric 2 is not established here; the register entry is the environmental permit and waste conditions (REG-21d350fa). An installation that crushes or screens waste on one construction and demolition site or road work is outside section 5.2.1 only if it meets every condition of rubric 2.2.2, h) (one specific site or road work, at least 50% of the materials usefully applied at their place of origin, operation of at most one year, location on or next to the site parcel or within 1000 m of the road work); one that does not is not excluded by art. 5.2.1.1, § 6, and its classification under another heading of rubric 2 was not determined here.","The full list has twelve items (also metal turnings, transformers and capacitors, motors, oil-pressure and lead-sheathed cables, toner and shock absorbers); only some are quoted.","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…). The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.2.1.1 as (04/10/2014 - ...), art. 5.2.1.7 as (26/11/2022 - ...) and annex 5.2.1.7 as (01/10/2019 - ...) in its table of contents, with no later or future version. Rubric 2 is quoted from the classification list in its version from 3 November 2026 (flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03); later versions of rubric 2 were not checked. Amendments after 13 December 2026, the authentic Belgian Official Gazette text and any permit-specific conditions were not verified.","Art. 5.2.1.7, § 6 is also stated, together with § 5 (silt trap and hydrocarbon separator for rainwater from uncovered outdoor storage), in the compound record lk-3252d8e5-419a-4ed0-8676-cb28c267fde8; this record is the statement of § 6 with the list of annex 5.2.1.7.","LR5 improvement 2026-12-24: following a blind Opus initial review (claude-w25-rev-b, MAJOR; package lp-0578d454f81f696a39e38664), the exclusion of art. 5.2.1.1, § 6 for installations of rubrics 2.2.2, h), 2.3.2, f) and 2.3.3, b) is added as an exception, with the rubric texts quoted from the classification list, and the chapter scope of art. 5.2.1.1, § 1 is quoted as a condition; following both initial reviews (MINOR), the overlap with lk-3252d8e5 is noted and the currency note is updated to the 13 December 2026 consolidation.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-69297d33-c7b2-4397-a554-7641c3d4e5f6

- inputSha256: `af2a0ab0398b27d26ab7c7e0f06903387513f4bc46aaa51176d5418ba14e399e`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c"}`
- passages: flemish-energy-decree-2010/p-423535d35efda6188f7b01cc (cited), flemish-energy-decree-2010/p-69297d33c7b22397b5547641 (cited), flemish-energy-decree-2010/p-4ec5adbee88f494fa282b8ec (context), flemish-energy-decree-2010/p-53f324a0dac107b847d713ad (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-f087d6bd40bd71aa217d0238 (cited), flemish-energy-decree-2009/p-1127c4881fdb0f307cc248d5 (cited), flemish-energy-decree-2009/p-2e2b6ba21ddeef2df7a124d2 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010-codex-2027-01-07/p-3100e3aa44fd8ec53098f51f (cited), flemish-energy-decree-2010-codex-2027-01-07/p-def04b45fc62006b1e9ef5a6 (cited), flemish-energy-decree-2010-codex-2027-01-07/p-b71e431b93ff359c1250eff4 (context), flemish-energy-decree-2010-codex-2027-01-07/p-84e4548cca83777be08e28b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69297d33-c7b2-4397-a554-7641c3d4e5f6","kind":"exception","title":"Energiebesluit art. 9.1.12/3, § 2 (archived versions from 1 January 2023 and 7 January 2027): for new office and school buildings of public organisations the § 1 office/school renewable-energy requirement applies from notifications or permit applications of 1 January 2013","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-69297d33c7b22397b5547641","versionId":"1454275","versionStart":"2023-01-01","quote":"§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-f087d6bd40bd71aa217d0238","versionId":"1547365","versionStart":"2026-08-13","quote":"104°/1 publieke organisatie:\na) de federale overheid, inclusief de parastatalen;\nb) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;\nc) de provinciale overheden;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-1127c4881fdb0f307cc248d5","versionId":"1547365","versionStart":"2026-08-13","quote":"d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;\ne) de intergemeentelijke samenwerkingsverbanden;\nf) de politiezones;\ng) de hulpverleningszones;\nh) de overheidsbedrijven;\ni) de onderwijsinstellingen;\nj) de welzijnsvoorzieningen;\nk) de gezondheidsvoorzieningen;\nl) de polders en wateringen;\nm) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat\nwerd gesloten tussen:\n1) de federale overheid en een of meer gewesten of gemeenschappen;\n2) meerdere gewesten of gemeenschappen onderling;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-423535d35efda6188f7b01cc","versionId":"1454275","versionStart":"2023-01-01","quote":"Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e8","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-def04b45fc62006b1e9ef5a6","quote":"§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013."},{"id":"e9","sourceId":"flemish-energy-decree-2010-codex-2027-01-07","passageId":"p-3100e3aa44fd8ec53098f51f","quote":"§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a."}],"actor":{"text":"Not named: § 2 and § 1, first paragraph, are impersonal and attach the requirement to new office and school buildings of public organisations, not to the organisation as builder. For a building subject to EPB requirements under Energy Decree art. 11.1.1, § 1, art. 11.1.9, § 1 makes the holder of the environmental permit for urban planning acts or the person who made the notification the EPB declarant (aangifteplichtige); that this requirement is such an EPB requirement is inferred from its place in the EPB chapter. A contractor is not named as addressee.","evidenceIds":["e1","e2","e7"]},"action":{"text":"Apply the legacy paragraph 1 renewable-energy requirement at the earlier public-office/school application trigger.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Newly erected office or school building of a public organisation; notification made or planning/environmental planning permit applied for.","evidenceIds":["e1"]},{"text":"'Publieke organisatie' is defined in Energy Decree art. 1.1.3, 104°/1, which applies to the Energiebesluit through its art. 1.1.1, § 1: (a) the federal government including parastatals; (b) the Flemish government including its internally and externally autonomised agencies; (c) the provincial authorities; (d) the municipal authorities including the public centres for social welfare, autonomous municipal companies, externally autonomised agencies and social-welfare associations and companies; (e) intermunicipal partnerships; (f) police zones; (g) emergency-services zones; (h) public enterprises; (i) educational institutions; (j) welfare facilities; (k) health-care facilities; (l) polders and wateringen; (m) legal persons set up under a cooperation agreement between the federal government and one or more regions or communities, or between several regions or communities. Point (i) names educational institutions without further qualification.","evidenceIds":["e3","e4","e5"]},{"text":"Systems installed in such buildings need not meet the conditions of art. 9.1.12/2, 1°, b and c, 2°, b, 3°, a and 4°, a (second sentence of § 1, first paragraph); those conditions are not restated here.","evidenceIds":["e6"]}],"timing":[{"text":"Special public-office/school trigger from 1 January 2013, rather than the ordinary office/school trigger from 1 January 2014, as worded in the archived version 1454275 (start 1 January 2023) and repeated unchanged in the archived Codex version from 7 January 2027. According to the publisher comment, version 1454275 first applies to files submitted from 1 January 2023; the text of the versions that governed files from 2013 to 2022 is not archived and unknown here.","evidenceIds":["e1","e2","e8","e9"]}],"quantities":[{"text":"Legacy paragraph 1 requirement is at least 10 kWh/year per m² usable floor area from renewable sources through referenced systems.","evidenceIds":["e2"]}],"limitations":["Archived article 9.1.12/3., publisher version 1454275; start metadata 2023-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical early applicability provision only; read paragraph 1 and successor versions.","The 2013/2014 dates are notification or application triggers, not construction commencement dates. Later EPN regimes must be assessed separately; authentic historical amendment and transition remain unresolved. Historical context only, no current compliance determination.","The definitions of art. 1.1.3, 104°/1 of the Energy Decree and art. 1.1.1, § 1 of the Energiebesluit are archived only in versions from 13 August 2026 and 20 July 2026 (art. 1.1.1, § 1 also in the Codex version from 7 January 2027); the definitions that applied to files from 2013 to 2022 were not read and are unknown.","LR5 improvement 2026-12-24: added the definition of public organisation, the relaxation of the system conditions in § 1, first paragraph, the unchanged wording of the Codex version from 7 January 2027, the version limit in the timing, the EPB declarant as actor context with a DEPENDS_ON link, and the article in the title."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Energiebesluit art. 9.1.12/3 §1 first paragraph and art. 9.1.12/2 eligible systems","sourceId":"flemish-energy-decree-2010","evidenceIds":["e2"],"note":"Legacy office/school requirement; do not substitute the later EPN cohort record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 9.1.12/3. The publisher comment on this version says that it applies for the first time to files whose notification or application for an environmental permit for urban-planning acts is submitted from 1 January 2023. Files submitted earlier are not governed by this version; the earlier versions are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex JSON version shows no end date. The archived Codex version from 7 January 2027 repeats § 2 and § 1, first paragraph, unchanged; the instrument that made that version and any start or transitional clause were not read, and later amendments were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e7"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}]}
```

## lk-6d324318-4de9-4259-832a-4f4ec44387b9

- inputSha256: `11254b829f8bf6115eb5d8426652fe2d0e0f68579a4af7ed7b0737ac2af629fb`
- dependencyDigests: `{"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9": "f37f66f1bd98728fd77ecc0f0805aab77bd5f31364ee7b223a8ea7a9ef628f32", "lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a": "c976c0705e4c23e39cc9f3d14fa45def5bb197faa5f327c03a7e56ce2cabd9ac"}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (context), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (cited), flemish-vlarem-ii-1995/p-4be669dc62386a80440ae33e (cited), flemish-vlarem-ii-1995/p-e4620d838f664fc18710ea44 (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (cited), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (context), flemish-vlarem-ii-1995/p-8a16eb178b88f5a202741afe (context), flemish-vlarem-ii-1995/p-6b334ae5b20e77d351934b0b (cited), flemish-vlarem-ii-1995/p-77878aa4724510438b539c7d (cited), flemish-vlarem-ii-1995/p-5ef71edd6efdaf71a703d209 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d324318-4de9-4259-832a-4f4ec44387b9","kind":"obligation","title":"VLAREM II annex 5.17.7, points 3.1 and 3.3 (rainwater at loading areas, version from 1 January 2025): rainwater falling on liquid-tight floors is led through a hydrocarbon separator or another suitable collection system and discharged in a controlled way; hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water, in which cases alternatives for collection are provided, and the annex calls a separator unsuitable with foam extinguishing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9ed01e47fe7b27bb9dc23111","versionStart":"2025-01-01","quote":"Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4be669dc62386a80440ae33e","versionStart":"2025-01-01","quote":"Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58194de3c671807a6bd4c83c","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6b334ae5b20e77d351934b0b","versionStart":"2025-01-01","quote":"g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77878aa4724510438b539c7d","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.\nHet eerste lid, 6°, is niet van toepassing op:\n1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;\n2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld."}],"actor":{"text":"Operator of a tank installation with liquid-tight loading floors exposed to rainwater; at the loading areas of a classified store of flammable liquids (art. 5.6.1.1.10) or of dangerous liquids (art. 5.17.4.1.16) this reaches the operator through the first subparagraph, 6°, of those articles, other than for a store intended only for heating buildings or a class 3 store (flammable liquids; group 2 dangerous liquids). The annex is worded in the passive and names no addressee.","evidenceIds":["e2","e6","e7","e8","e9"]},"action":{"text":"Leads rainwater from liquid-tight floors through a hydrocarbon separator or another suitable collection system and discharges it in a controlled way, using alternatives where a separator is unsuitable.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to rainwater falling on the liquid-tight floors.","evidenceIds":["e2"]},{"text":"At the tanker standing place, grouped filling and emptying points and filling zones of a classified store, the annex point applies because art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, g), make the operator set up the capacity and layout of the collection system taking annex 5.17.7 into account.","evidenceIds":["e6","e8"]}],"exceptions":[{"text":"Hydrocarbon separators cannot be used for rainwater polluted with substances other than hydrocarbons, for readily water-soluble hydrocarbons or for hydrocarbons with a density close to that of water; alternatives for collection are then provided.","evidenceIds":["e3"]},{"text":"The annex states that a hydrocarbon separator is not suitable in combination with foam extinguishing and that a calamity collection is indicated for it.","evidenceIds":["e4"]},{"text":"The loading-area route of art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, does not apply to stores intended only for heating buildings, to class 3 stores of flammable liquids (art. 5.6.1.1.10, third subparagraph) or to class 3 stores of group 2 dangerous liquids (art. 5.17.4.1.16, third subparagraph).","evidenceIds":["e7","e9"]},{"text":"In derogation from the first subparagraph, 6°, of art. 5.6.1.1.10 and of art. 5.17.4.1.16, the environmental permit may allow equivalent provisions or measures.","evidenceIds":["e7","e9"]}],"timing":[{"text":"Annex version from 1 January 2025.","evidenceIds":["e1"]},{"text":"Point 3.4: hydrocarbon separators comply with the provisions of the annex by 1 January 2028 at the latest; whether that date also governs the choice of collection system in this record was not established.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); annex 5.17.7 is shown in the version 'vanaf 2025-01-01'. The Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, table of contents, passage p-a146d5cd91d2821e02763952) lists annex 5.17.7 only as '5.17.7. (01/01/2025 - ...)', with no later or future version. Force rests on the Codex consolidation; the Official Gazette text was not read.","The annexes 5.17.2, 5.17.3 and 5.17.7 apply to classified tanks of chapter 5.6 and section 5.17.4 and to private heating-oil tanks of chapter 6.5 as the articles refer to them; much of their text addresses tank and system builders and the recognised experts who inspect them.","Art. 4.2.3bis.5 (version from 1 January 2025) requires every hydrocarbon separator within section 4.2.3bis, that is every separator imposed as a condition in the environmental permit (art. 4.2.3bis.1), to comply with annex 5.17.7 (passages p-c6c3d3674378628b99850d9e and p-e0a268e1fb586c12b5a395f2). The unsuitability of separators for other pollutants, soluble hydrocarbons and hydrocarbons with a density close to water (point 3.3, e3) on that basis also reaches permit-imposed separators outside tank installations; whether that route also makes the point 3.1 rainwater routing at loading floors binding outside the tank articles is not established.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex headings in the text ('BIJLAGE 5.17.x. (vanaf 2025-01-01)') show the real location.","The foam-extinguishing sentence (e4) is worded as explanation ('is aangewezen'), like much of point 3.1; it is stated here as the annex's wording, not as a self-standing duty.","The design, installation, inspection and logbook rules for hydrocarbon separators (point 3.2) are stated in lk-e4f81fa1-0e4f-4cd1-ab67-a54104167f04, lk-276e879f-643a-4627-91b3-ce215a5e31bc, lk-78cdc09e-c42a-471f-b12d-d2f1ca1d8110, lk-abac22df-f0e2-4e79-abb8-9b70552eb1ec; the discharge itself is also governed by the water-discharge rules, not checked here.","LR5 improvement 2026-12-23: split from the compound record lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b, which blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b, package lp-96f520be1ff6b4f4cc1b16f8) found joined separate rules with different subjects, triggers or exceptions; this record states the treatment of rainwater on liquid-tight floors and the unsuitability of separators (points 3.1 and 3.3). Quotations re-checked against the archived Codex text. The original keeps its text and history.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-b, package lp-51c60ace0db1c50711a9c272) noted that only the tank articles were named as the route of application, a limitation now cites art. 4.2.3bis.5 and art. 4.2.3bis.1; the stated rule is unchanged.","LR5 improvement 2026-12-24: following a blind Opus initial review (claude-w25-rev-b, MAJOR; package lp-0578d454f81f696a39e38664), the linking provisions art. 5.6.1.1.10 and 5.17.4.1.16, first subparagraph, 6°, g), are added as a condition, their non-application to heating-only and class 3 stores and the permit-equivalent derogation as exceptions, the actor is narrowed accordingly, and DEPENDS_ON links to lk-5f84b062 and lk-33fb6d9b are added, as in the sibling record lk-f0438fd5; quotations from the archived Codex text. Whether the exclusions also limit the reach of the annex through art. 4.2.3bis.5 for permit-imposed separators is not stated by the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b2fcdcdb-7eb5-42bf-93bb-2d5a3279d78b","evidenceIds":["e2","e3"],"note":"Atomic successor: rainwater on liquid-tight floors and separator unsuitability (points 3.1 and 3.3)."},{"type":"DEPENDS_ON","target":"lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a","evidenceIds":["e6","e7"],"note":"Art. 5.6.1.1.10, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."},{"type":"DEPENDS_ON","target":"lk-33fb6d9b-5702-47c1-9a1e-2b8533b3b4b9","evidenceIds":["e8","e9"],"note":"Art. 5.17.4.1.16, first subparagraph, 6°, stated in the target with its exclusions, sets up the loading-area collection system taking annex 5.17.7 into account."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Start of the quoted version of annex 5.17.7, shown in its own heading (BIJLAGE 5.17.7). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c

- inputSha256: `5d40e877029bb88760fa5d87bd13f0c90cc836a4e9fe7f203163b3645de09531`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "057afc71c09bd22337cf1ca90a03a44cf5318c53e832d29c5bf6e28a6bfe0d33"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (context), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (cited), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3, § 1 (dewatering technically necessary for works or utilities, subrubric 53.2, version from 8 April 2025): to limit the effect of the dewatering on the groundwater reserve as far as possible, a dewatering cascade is applied with the following steps in order of priority: 1 limiting the extracted volume of dewatering water (§ 2), 2 useful use of dewatering water (§ 3), 3 discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer (§ 4), 4 discharge into the public sewer (§ 5)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2cafc00278df0126aa3c5101","versionStart":"2025-04-08","quote":"4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld:"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling."}],"actor":{"text":"The operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or for laying utilities); who that is on a site (the contractor, a dewatering company or the client) depends on the permit or notification. The paragraph is worded in the passive and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Applies the dewatering cascade, taking the steps in order of priority: first limiting the extracted volume of dewatering water, then useful use, then discharge into surface water, an artificial rainwater drain or the rainwater part of a separate sewer, and only as step 4 discharge into the public sewer.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the classes of subrubric 53.2 are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","evidenceIds":["e1"]},{"text":"Each step is worked out in its own paragraph: step 1 in § 2, step 2 in § 3, step 3 in § 4 and step 4 in § 5.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Outside protection zone type III, rubric 53 exception d does not classify a dewatering technically necessary for the complete realisation of works or the laying of utilities, or carried out in an archaeological preliminary investigation under the Immovable Heritage Decree of 12 July 2013, including returning the water to the ground, with a pumped flow of less than 1000 m³ a day and less than 10,000 m³ a year and a lowering of the groundwater level of at most four metres below ground level for at most fourteen days after start-up; such a dewatering is not an activity of subrubric 53.2, so this subsection does not reach it through art. 5.53.6.1.1.","evidenceIds":["e7","e8","e1"]}],"limitations":["Atomic statement of the order of the cascade only. The steps are stated in their own records: § 2 (limiting the extracted volume and returning water to the ground) in lk-f8974110-ec62-46e8-80b9-dbe599716ce6 and lk-cdf3b74b-d27d-4ae5-aea7-2c8fb1bb8434, § 3 (useful use) in lk-98170aa2-3ec1-4caa-988e-5c9479d78173, and §§ 4 and 5 (discharge into surface water or a rainwater drain, and the conditions for the public sewer: last resort, the 200 m pipe rule unless the permit says otherwise, the plant operator's express consent above 10 m³ an hour, no flooding for third parties) in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd. Art. 6.2.2.1.2 § 5 makes the discharge of dewatering water depend on this cascade (lk-7b940a3b-d70e-4225-92d9-29eb66c0892e, lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac). The sanitation contract of art. 2.6.2.1 of the integral water policy decree for discharges onto a public sewage treatment plant is stated in lk-84133a1c-d40c-4a0c-886d-54385754537d.","Force: the later archived Codex consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.53.6.1.1 and art. 5.53.6.1.3 as (08/04/2025 - ...) in its table of contents, with no later or future version, and contains the quoted text unchanged. The decree that produced the version from 8 April 2025 is not named in the archived copy and is not saved; none of the three amending decrees saved on main (industrial emissions and air quality, both 1 October 2026; chemical waste gas, 12 September 2025) amends these articles. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Rubric 53 exception d is quoted from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 (Codex article version 1553171, from 3 November 2026 to 25 September 2027, passage p-616080d736b9a0de54f47319); the quoted wording occurs unchanged in the following version from 26 September 2027 (flemish-vlarem-ii-annex-1-rubrics-46-56-2027-09-26, passage p-2401220003f4a1da2fe91e35). Whether a site lies in protection zone type III was not consulted; Flie must not infer it.","The subsection on dewatering of constructions and grounds (subrubric 53.5, art. 5.53.6.1/1.3) has a similar cascade; it is not claimed here. The older hierarchy of art. 6.2.1.2 § 3 quoted in lk-7016b71a-2f4a-42a2-af92-000000000036 differs from this cascade and is repealed (see lk-a0aeede0-3e44-43cd-99b8-f90a41631124).","For Flie: a site with dewatering could carry company-entered data on the cascade step used; Flie must not decide that a step of the cascade was impossible or that the cascade was followed.","LR5 improvement 2026-12-24: split from the compound record lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the cascade order of § 1, the discharge rules of §§ 4 and 5 (already stated in lk-a1f28b26), the subrubric 53.2 classes and the art. 2.6.2.1 water-decree context; this record states the cascade order of § 1 with the scope of art. 5.53.6.1.1 and rubric 53 exception d, now quoted in full (archaeological preliminary investigation included). Quotations re-checked against the archived Codex texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d","evidenceIds":["e2"],"note":"Atomic successor: the order of the dewatering cascade (art. 5.53.6.1.3, § 1)."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification and exception d are stated in the target."}]}
```

## lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8

- inputSha256: `91ac68971cf670a0073a0850966b44bcf30c663c1b370aeb278ba8363d0c5d9c`
- dependencyDigests: `{"lk-336df6da-d3b8-490f-9396-6f829a7cb066": "321ecaaff175b002033f7f9c72006812b33dbfbaa46610fb684d0a62cd688d87"}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (context), flemish-vlarem-ii-1995/p-eb3537e571214dd8a41c2adb (cited), flemish-vlarem-ii-1995/p-d1f185c01fc22afd4de66555 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8","kind":"deadline","title":"VLAREM II art. 4.1.8.1, § 2 (version from 3 November 2026): once a classified installation or activity exceeds, for at least one parameter, a threshold of the annex to the decree of 2 April 2004 under § 1, second subparagraph, 2°, section 4.1.8 on the annual environmental report keeps applying for the three following years, unless the reduction of the emissions below the thresholds results from a permanent remediation measure; the operator must be able to prove this to the supervising authority, which can shorten the period to two years at most","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-eb3537e571214dd8a41c2adb","versionStart":"2026-11-03","quote":"§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar."}],"actor":{"text":"The operator of a classified installation or activity that exceeded an emission threshold under art. 4.1.8.1, § 1, second subparagraph, 2°.","evidenceIds":["e2"]},"action":{"text":"Remains subject to section 4.1.8 (annual environmental report) during the three following years ('gedurende de drie daaropvolgende jaren').","evidenceIds":["e2"]},"conditions":[{"text":"Triggered by an exceedance, for at least one parameter, of a threshold of the annex to the decree of 2 April 2004 under § 1, second subparagraph, 2°.","evidenceIds":["e2"]}],"exceptions":[{"text":"The continuation does not apply if the reduction of the emissions below the thresholds results from a permanent remediation measure; the operator must be able to prove this to the supervising authority.","evidenceIds":["e2"]},{"text":"The supervising authority can shorten the three-year period, but to no less than two years ('maximaal verkorten tot 2 jaar').","evidenceIds":["e2"]}],"timing":[{"text":"The three following years.","evidenceIds":["e2"]},{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","The emission thresholds themselves are in the overview table of annex I to the Flemish government decree of 2 April 2004 introducing the integrated annual environmental report, which is not archived and was not read; they stay unknown here.","The text does not say from when the three following years are counted (calendar year or reporting year); that stays unknown. The scope rule of § 1, second subparagraph, 2° is stated in lk-336df6da-d3b8-490f-9396-6f829a7cb066.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the three-year continuation of § 2 with its permanent-remediation exception and the authority's power to shorten it to two years. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e2"],"note":"Atomic successor: the three-year continuation of art. 4.1.8.1, § 2."},{"type":"DEPENDS_ON","target":"lk-336df6da-d3b8-490f-9396-6f829a7cb066","evidenceIds":["e2"],"note":"§ 2 applies to an installation that exceeds a threshold 'overeenkomstig §1, tweede lid, 2°', the scope rule stated in the target."}]}
```

## lk-aca556d1-07ca-47a9-8593-559e4cec323b

- inputSha256: `f42eb949b8809aab091a172385efeedfade8e95d91af11586bceb9656da0330e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (context), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (cited), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (context), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (cited), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aca556d1-07ca-47a9-8593-559e4cec323b","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.8 § 2 and 5.17.4.2.8 § 2 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): except for reinforced thermosetting plastic tanks, the installation undergoes a general inspection at least every ten years for tanks inside water-catchment areas and protection zones and every fifteen years elsewhere; for all tanks built from 1 January 2025, in derogation, at least every ten or fifteen years and at least every period of 50% of the calculated or expected service life under annex 5.17.2 (art. 5.6.1.2.8: the shortest of these periods); the general inspection includes the limited inspection of § 1 and, among other elements, a tightness test on directly buried single-walled tanks and non-accessible single-walled pipes","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie onderworpen aan een algemeen onderzoek tijdens de kortste van de volgende de periodes voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden dan de gebieden en zones, vermeld in punt 1°, liggen;\n3° ten minste om een periode van 50% van de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"Het algemene onderzoek, vermeld in het eerste en tweede lid, omvat al de volgende elementen:\n1° het beperkte onderzoek, vermeld in paragraaf 1;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a212a2242eb578072d9cc995","versionStart":"2025-01-01","quote":"5° een dichtheidsbeproeving op rechtstreeks in de grond ingegraven enkelwandige houders en niet toegankelijke enkelwandige leidingen, waarbij maximaal gezocht wordt naar niet-dichte tanks of waarbij de kwaliteitstoestand en de resterende minimale levensduur bepaald worden, uitgevoerd conform een code van goede praktijk en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"§2. Behalve voor houders uit gewapende thermohardende kunststoffen wordt de installatie binnen een van de volgende periodes onderworpen aan een algemeen onderzoek:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fcef8027ca7ba6b9d12538aa","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid wordt de installatie binnen de volgende periodes onderworpen aan een algemeen onderzoek voor alle houders die gebouwd zijn vanaf 1 januari 2025:\n1° ten minste om de tien jaar voor houders die in de waterwingebieden of de beschermingszones liggen;\n2° ten minste om de vijftien jaar voor houders die in andere gebieden liggen;\n3° ten minste om de periode die 50% van de berekende of verwachte levensduur van de houder betreft, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-b6ab68ec5b9a37883d709caf","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-04520f92d1dcb01a7a7d1822","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."}],"actor":{"text":"Operator of a classified underground tank installation for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4); the paragraph is worded in the passive and names no addressee.","evidenceIds":["e2","e7"]},"action":{"text":"Has the installation undergo a general inspection at the stated interval.","evidenceIds":["e2","e3","e7","e8"]},"conditions":[{"text":"The general inspection includes the limited inspection of § 1 and, among other elements, a tightness test on directly buried single-walled tanks and non-accessible single-walled pipes, aimed at finding leaking tanks or determining their quality state and remaining minimum service life, carried out under a code of good practice accepted by the Environment department competent for the environmental permit.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Reinforced thermosetting plastic tanks are excluded from the general inspection of the first subparagraph of § 2 (the ten- and fifteen-year rule).","evidenceIds":["e2","e7"]},{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated (§ 3, first subparagraph of both articles, with the recognition by the Environment department stated in lk-e27b644b-d2d5-48c6-ab60-229cafd9633e).","evidenceIds":["e9","e10"]}],"timing":[{"text":"At least every ten years for tanks inside water-catchment areas or protection zones, every fifteen years for tanks in other areas.","evidenceIds":["e2","e7"]},{"text":"Tanks built from 1 January 2025: at least every ten or fifteen years (depending on location) and at least every period of 50% of the calculated or expected service life of the tank under annex 5.17.2; art. 5.6.1.2.8 says the shortest of these periods applies, art. 5.17.4.2.8 lists the same periods without the word 'shortest'.","evidenceIds":["e3","e8"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (01/01/2025 - ...) in its table of contents, with no later or future version. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","Not settled by the text: the second subparagraph of § 2 applies 'in derogation from the first subparagraph' to 'all tanks' built from 1 January 2025 and does not repeat the exclusion of reinforced thermosetting plastic tanks, so whether plastic tanks built from that date need a general inspection is open and needs a human reading. In art. 5.17.4.2.8 the 'shortest period' wording of art. 5.6.1.2.8 is missing; reading the three periods there as cumulative minimum frequencies gives the same result, but that is an interpretation.","The limited inspection of § 1 is stated in lk-f27039f0-5b21-4326-aae1-00713850c28e. The further elements of the general inspection (inner wall where much water or sludge is found, outer coating, corrosion detection in the case of art. 5.6.1.2.4 § 3 or 5.17.4.2.4 § 3, an additional control method determining quality state and remaining minimum service life) were read and not quoted. The first general inspection of existing tanks is stated in lk-19b705cf-2c25-41b2-8cdc-ad2b55b1e2d1. Annex 5.17.2 (service life) was not read.","Paragraph 4 of both articles (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; corrosion checks with a soil-corrosion expert; p-3b4c56c273ebedf1806dface, p-d015b3353cb10402ca09004f) was read as context and not quoted. The end of service life and its extension (§ 3, second and third subparagraphs) are stated in lk-1644167d-c14d-4d52-9ea0-b28ba0344edd.","For Flie: an asset record could hold the last general inspection date, the construction date and the zone status entered by the office and show when the next general inspection falls; it must not determine the zone, the service life or certify the tank.","LR5 improvement 2026-12-24: split from the compound record lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the limited inspection of § 1 and the general inspection of § 2; this record states the general inspection of § 2 of both articles, kept together as in the corpus records on § 3, with the plastic-tank exclusion, the service-life period for tanks built from 1 January 2025 and the § 3 departure outside water-catchment areas and protection zones as an exception. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","evidenceIds":["e2","e7"],"note":"Atomic successor: the general inspection of § 2 of arts. 5.6.1.2.8 and 5.17.4.2.8."}]}
```

## lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b

- inputSha256: `fd8cc8512de83026d8560cb300419ae99d2a300de59d66f90a02fca7029f2bb5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2c9047916b07c128dbfefba0 (context), flemish-vlarem-ii-1995/p-0ab6e9ae32706fd01536c7e4 (cited), flemish-vlarem-ii-1995/p-d6bd304a5dc71b13e1501ae1 (context), flemish-vlarem-ii-1995/p-02a2c95adbcd34c91222fc88 (context), flemish-vlarem-ii-1995/p-f9d0b6f5515eaa5a645745eb (cited), flemish-vlarem-ii-1995/p-bc62252a70c9bd2a5f12ad17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b","kind":"obligation","title":"VLAREM II art. 4.1.8.1, § 5, 3° (version from 3 November 2026): for waste water sent for treatment to an external waste-water treatment plant, the annual environmental report is submitted with the forms 'identification data' (Identificatiegegevens) and 'water emissions' (Wateremissies) of the integrated annual environmental report (model in annex I to the decree of 2 April 2004)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ab6e9ae32706fd01536c7e4","versionStart":"2026-11-03","quote":"ART. 4.1.8.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","versionStart":"2026-11-03","passageId":"p-f9d0b6f5515eaa5a645745eb","quote":"§ 5. Het milieujaarverslag wordt ingediend door middel van de volgende deelformulieren van het integrale milieujaarverslag waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, is gevoegd:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f9d0b6f5515eaa5a645745eb","versionStart":"2026-11-03","quote":"3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;"}],"actor":{"text":"The operator of a classified installation or activity under section 4.1.8 whose waste water is sent for treatment to an external waste-water treatment plant.","evidenceIds":["e2","e3"]},"action":{"text":"Submits the annual environmental report for that waste water with the 'identification data' form and the 'water emissions' form.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to waste water sent for treatment to an external waste-water treatment plant.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 3 November 2026.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 4.1.8.1 and 4.1.8.2 are shown in the version 'vanaf 2026-11-03'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (03/11/2026 - ...) in its table of contents, with no later or future version. The amending decree of 1 October 2026 and the scope of § 1, 1° and 4° and the yearly filing are stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Not settled by the text: § 5 lists the forms by case (1° installations of § 1, 2°, 4° and 5°; 2° those of § 1, 3°; 3° waste water sent to an external treatment plant; 4° production volumes for § 1, 4°), and it does not say how 3° combines with 1° or 2° for one installation, or whether it reaches an installation that falls under the section only through § 1, 1°. Whether a construction company's site discharges are 'waste water' for this purpose was not established.","The model forms of annex I to the decree of 2 April 2004 are not archived and were not read.","LR5 improvement 2026-12-24: split from the compound record lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined four rules with different triggers (art. 4.1.8.1 § 1, second subparagraph, 2°; § 2; § 5, 3°; and art. 4.1.8.2 § 2, already stated in lk-481aff2f-35b0-4baa-b000-c1a54146f908); this record states the forms of § 5, 3° for waste water sent to an external treatment plant. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5bbd26c3-92f3-4550-9ac8-b03529ae2c92","evidenceIds":["e3"],"note":"Atomic successor: the forms of art. 4.1.8.1, § 5, 3°."}]}
```

## lk-f27039f0-5b21-4326-aae1-00713850c28e

- inputSha256: `fe237683cace151bfb4b8e17d07e1195f419e2d3840e67ba83934bf69b989849`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5de6622e78f87d177e2373dd (context), flemish-vlarem-ii-1995/p-20c18d93c7eb9423bb9dad51 (cited), flemish-vlarem-ii-1995/p-d0b761213e52dbe9459354ca (cited), flemish-vlarem-ii-1995/p-a212a2242eb578072d9cc995 (context), flemish-vlarem-ii-1995/p-a13f0d5d316d3e7889767ba3 (context), flemish-vlarem-ii-1995/p-be34f758add79b8a9acbefd7 (cited), flemish-vlarem-ii-1995/p-f944a07956ca007ccff8f119 (cited), flemish-vlarem-ii-1995/p-fcef8027ca7ba6b9d12538aa (context), flemish-vlarem-ii-1995/p-b6ab68ec5b9a37883d709caf (cited), flemish-vlarem-ii-1995/p-3b4c56c273ebedf1806dface (context), flemish-vlarem-ii-1995/p-04520f92d1dcb01a7a7d1822 (cited), flemish-vlarem-ii-1995/p-d015b3353cb10402ca09004f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f27039f0-5b21-4326-aae1-00713850c28e","kind":"deadline","title":"VLAREM II arts. 5.6.1.2.8 § 1 and 5.17.4.2.8 § 1 (underground tanks for flammable and dangerous liquids, versions from 1 January 2025): the installation undergoes a limited inspection at least every year for tanks inside water-catchment areas and protection zones and every two years for tanks elsewhere, covering where relevant the listed elements (documents, overfill system, water and sludge, visible contamination, visible parts, cathodic protection, leak detection, a tightness test for the tanks named in art. 5.6.1.2.11 § 5 or 5.17.4.2.11 § 6, the hydrocarbon separator and, for dangerous liquids, vapour recovery)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-20c18d93c7eb9423bb9dad51","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.8. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden, wordt de installatie onderworpen aan een beperkt onderzoek. Dat beperkte onderzoek omvat de volgende elementen als die relevant zijn:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0b761213e52dbe9459354ca","versionStart":"2025-01-01","quote":"1° de inzage in de geldende omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of aktename, in de verklaring van conformiteit of het verslag van de controle op de bouw, in het attest van de controle bij plaatsing, en in het vorige rapport of attest van het periodieke onderzoek. De exploitant verleent inzage van die documenten;\n2° de controle op de doeltreffendheid en de goede werking van het systeem tegen overvulling;\n3° de controle op de aanwezigheid van water en slib in de enkelwandige houder voor vloeibare brandstoffen (bijlage 5.17.4),voor zover mogelijk en zonder dat de houder daarvoor dient blootgelegd. Bij materiële onmogelijkheid deze controle uit te voeren, wordt een dichtheidsbeproeving, conform artikel 5.6.1.2.8, §2, 5°, uitgevoerd;\n4° een onderzoek naar zichtbare of organoleptisch waarneembare verontreiniging aan de oppervlakte buiten de houder (bijlage 5.17.4);\n5° een onderzoek van de staat van de uitwendige zichtbare delen van de houder, de afsluiters, leidingen, pompen, en andere;\n6° de controle op de doeltreffendheid van de eventuele aanwezige kathodische bescherming of corrosiemonitoring;\n7° de controle op de doeltreffendheid en de goede werking van het lekdetectiesysteem;\n8° een dichtheidsbeproeving conform punt 5° van paragraaf 2 van dit artikel op de houders, vermeld in artikel 5.6.1.2.11, §5.\n9° een onderzoek naar de doeltreffendheid en de goede werking van de koolwaterstofafscheider."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-be34f758add79b8a9acbefd7","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.8. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"§1. Ten minste om het jaar voor de houders gelegen binnen de waterwingebieden en de beschermingszones en om de twee jaar voor de houders gelegen in de andere gebieden wordt de installatie onderworpen aan een beperkt onderzoek, omvattende indien relevant:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f944a07956ca007ccff8f119","versionStart":"2025-01-01","quote":"8° de controle op de doeltreffendheid van de voorzieningen ten behoeve van damprecuperatie;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-b6ab68ec5b9a37883d709caf","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","versionStart":"2025-01-01","passageId":"p-04520f92d1dcb01a7a7d1822","quote":"§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank."}],"actor":{"text":"Operator of a classified underground tank installation for flammable liquids (chapter 5.6) or dangerous liquids (section 5.17.4); the paragraph is worded in the passive and names the operator only for giving access to the documents.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Has the installation undergo a limited inspection at the stated interval and gives access to the documents to be inspected.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"Art. 5.6.1.2.8 § 1: the limited inspection covers, where relevant, inspection of the environmental permit or acknowledgement, the declaration of conformity or construction-check report, the placement-check certificate and the previous periodic inspection report (the operator gives access); the overfill system; water and sludge in a single-walled liquid-fuel tank where possible without uncovering it, otherwise a tightness test under § 2, 5°; visible or organoleptic contamination at the surface outside the tank; the state of the visible external parts; any cathodic protection or corrosion monitoring; the leak-detection system; a tightness test under § 2, 5° on the tanks named in art. 5.6.1.2.11, § 5; and the hydrocarbon separator.","evidenceIds":["e3"]},{"text":"Art. 5.17.4.2.8 § 1 has the same wording for the interval and adds, as 8°, the check of the vapour-recovery provisions; its tightness test (9°) concerns the tanks named in art. 5.17.4.2.11, § 6, and the separator is 10°.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Outside water-catchment areas and protection zones the periods of §§ 1 and 2 may be departed from when a control method is used that allows the tank's quality state and remaining minimum service life to be estimated (§ 3, first subparagraph of both articles, with the recognition by the Environment department stated in lk-e27b644b-d2d5-48c6-ab60-229cafd9633e).","evidenceIds":["e7","e8"]}],"timing":[{"text":"At least every year for tanks inside water-catchment areas and protection zones, every two years for tanks in other areas.","evidenceIds":["e2","e5"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.8 and 5.17.4.2.8 are shown in the version 'vanaf 2025-01-01'. The later archived consolidation of versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both articles as (01/01/2025 - ...) in its table of contents, with no later or future version. Amendments after 13 December 2026 and the authentic Belgian Official Gazette text were not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Whether a site lies in a water-catchment area (waterwingebied) or protection zone is decided under the decree of 27 March 1985 and its delimitations, which were not consulted; Flie must not infer it.","The general inspection of § 2, which includes this limited inspection, is stated in lk-aca556d1-07ca-47a9-8593-559e4cec323b. The quoted list of art. 5.17.4.2.8 § 1 is stated by its differences from art. 5.6.1.2.8 § 1; only the opening sentence and 8° of art. 5.17.4.2.8 § 1 are quoted.","Paragraph 4 of both articles (inspections by an environmental expert, a competent expert or, for heating storage, a recognised fuel-oil technician; corrosion checks with a soil-corrosion expert; p-3b4c56c273ebedf1806dface, p-d015b3353cb10402ca09004f) was read as context and not quoted. The end of service life and its extension (§ 3, second and third subparagraphs) are stated in lk-1644167d-c14d-4d52-9ea0-b28ba0344edd.","For Flie: an asset record could hold the last inspection date and the zone status entered by the office and show when the next limited inspection falls; it must not determine the zone or certify the tank.","LR5 improvement 2026-12-24: split from the compound record lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-0578d454f81f696a39e38664) found joined the limited inspection of § 1 and the general inspection of § 2; this record states the limited inspection of § 1 of both articles, kept together as in the corpus records on § 3, with their differences stated, and the § 3 departure outside water-catchment areas and protection zones as an exception. Quotations re-checked against the archived Codex text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5b2ac537-dbe0-4192-a802-db0b21fcd8be","evidenceIds":["e2","e5"],"note":"Atomic successor: the limited inspection of § 1 of arts. 5.6.1.2.8 and 5.17.4.2.8."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-2c9047916b07c128dbfefba0 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8, lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 3. In geval van schending van een milieuvoorwaarde inzake geïntegreerde preventie en bestrijding van verontreiniging, inzake voorkoming of beperking van emissies in lucht, water en bodem of inzake voorkoming van het ontstaan van afvalstoffen, brengt de exploitant van een inrichting die onder het toepassingsgebied valt van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en emissies uit de veehouderij (geïntegreerde preventie en bestrijding van verontreiniging), de toezichthouder daarvan onmiddellijk op de hoogte en treft de exploitant onmiddellijk de nodige maatregelen om ervoor te zorgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
Als de werking van infrastructuur voor afvalwater, in geval van indirecte lozing, of een al dan niet grensoverschrijdende drinkwaterbron nadelig kan worden beïnvloed, waarschuwt de exploitant bovendien, als die bij de exploitant bekend is, onmiddellijk de beheerder van de installatie in kwestie met opgave van de maatregelen die zijn getroffen om de schadelijke gevolgen van de verontreiniging voor de mens en het milieu af te wenden of te herstellen.
Als de schending van een milieuvoorwaarde, vermeld in het eerste lid, een direct gevaar voor de menselijke gezondheid oplevert of als ze onmiddellijke en aanzienlijk nadelige gevolgen voor het milieu dreigt te hebben, stopt de exploitant de exploitatie van de inrichting, vermeld in het eerste lid, of het deel ervan onmiddellijk, tenzij de door de exploitant genomen maatregelen vermeld in het eerste lid en de eventuele aanvullende door de toezichthouder opgelegde maatregelen waarborgen dat op een zo kort mogelijke termijn weer aan de geschonden milieuvoorwaarde wordt voldaan.
```

### flemish-vlarem-ii-1995 p-0ab6e9ae32706fd01536c7e4 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8, lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
ART. 4.1.8.1. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-d6bd304a5dc71b13e1501ae1 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8, lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 1. De bepalingen van deze afdeling zijn getroffen ter gedeeltelijke uitvoering van titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
De bepalingen van deze afdelingen zijn van toepassing op :
1° een ingedeelde inrichting of activiteit, ingedeeld in de eerste klasse waarvoor verplichtingen inzake zelfcontrole gelden die voortkomen uit de omgevingsvergunning;
2° een ingedeelde inrichting of activiteit waarvan de totale emissie die afkomstig is van de inrichtingen of activiteiten voor ten minste één relevante verontreinigende stof in het beschouwde jaar groter is dan de drempelwaarden, vermeld in de overzichtstabel van verontreinigende stoffen in de deelformulieren «Luchtemissies » en « Wateremissies » van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag. Voor de lozing van afvalwater, ongeacht of dat wordt afgevoerd voor zuivering in externe afvalwaterzuiveringsinstallaties, geldt de verplichting pas vanaf een vergund of werkelijk geloosd debiet van meer dan 1 m3 per uur, 10 m3 per dag en/of 250 m3 per maand. Ingeval het werkelijk geloosde debiet maar niet het vergunde debiet onder dit minimumdrempel ligt, moet het werkelijk geloosde debiet gestaafd worden aan de hand van debietmetingen. Als de totale emissie alleen met een bepaalde onzekerheidsmarge bekend is, moet het maximum binnen de onzekerheidsmarge vergeleken worden met die drempelwaarden om uit te maken of de bepalingen van deze afdeling van toepassing zijn op de inrichting;
3° een ingedeelde inrichting of activiteit met een totaal finaal energiegebruik van tenminste 0,1 petajoule per jaar;
4° een ingedeelde inrichting of activiteit waarvan een of meer inrichtingen of activiteiten aangeduid zijn met een M1 of M2 in de zesde kolom van de indelingslijst;
5° een ingedeelde inrichting of activiteit met een opslagcapaciteit voor stuivende stoffen van meer dan 50.000 m2 grondoppervlakte, inrichtingen met een gemiddelde overslaghoeveelheid van stuivende stoffen over de drie voorgaande kalenderjaren van meer dan 700 000 ton per jaar en inrichtingen met een verwachte overslaghoeveelheid van stuivende stoffen van meer dan 700 000 ton per jaar.
```

### flemish-vlarem-ii-1995 p-eb3537e571214dd8a41c2adb (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066, lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 2. Als een ingedeelde inrichting of activiteit overeenkomstig §1, tweede lid, 2°, de drempelwaarde van de bijlage bij het besluit van de Vlaamse regering van 2 april 2004 tot invoering van het integrale milieujaarverslag voor ten minste één parameter overschrijdt, blijven de bepalingen van deze afdeling gedurende de drie daaropvolgende jaren van toepassing, tenzij de verlaging van de emissies beneden de drempelwaarden wordt bewerkstelligd door een permanente saneringsmaatregel. De exploitant moet daarvan het bewijs kunnen leveren aan de toezicht­houdende overheid die de termijn maximaal kan ver­korten tot 2 jaar.
```

### flemish-vlarem-ii-1995 p-d5d3a29ff1094f57c352f361 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
ART. 4.1.8.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-1995 p-23a7cb43c440f50a1fb0f521 (cited by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, vult jaarlijks in het jaar dat volgt op het kalenderjaar waarop het jaarverslag betrekking heeft, het milieujaarverslag in via de digitale rapporteringstoepassing.
```

### flemish-vlarem-ii-1995 p-e470ba957c0325a64d136143 (context by lk-336df6da-d3b8-490f-9396-6f829a7cb066)

```text
§2. De exploitant van een ingedeelde inrichting of activiteit als vermeld in artikel 4.1.8.1, §1, 1°, dient in het eerste jaar na de opstart van de bedrijvigheid een milieujaarverslag in. Andere ingedeelde inrichtingen of activiteiten als vermeld in artikel 4.1.8.1, §1, die nieuw in bedrijf worden genomen, dienen in het jaar dat volgt op het eerste volledige kalenderjaar van bedrijvigheid, het eerste jaarverslag in.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9, lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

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

### flemish-dabm-decree-1995 p-726c8a726f96d8ab662d07fe (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
§ 5. Een ingedeelde inrichting of activiteit van de derde klasse bestaat uitsluitend uit inrichtingen of activiteiten van de derde klasse.
```

### flemish-dabm-decree-1995 p-3ba4554a7fab5e107f0d3313 (cited by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
§ 6. Voor de exploitatie van een ingedeelde inrichting of activiteit van de eerste of de tweede klasse of voor de verandering ervan is een omgevingsvergunning vereist als vermeld in artikel 6, eerste lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
Voor de exploitatie van een ingedeelde inrichting of activiteit van de derde klasse of voor de verandering ervan is een meldingsakte vereist als vermeld in artikel 6, tweede lid, van het voormelde decreet.
```

### flemish-dabm-decree-1995 p-291f56bf02cf85c506305669 (context by lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9)

```text
ART. 5.2.2. (vanaf 2017-02-23)
De Vlaamse overheid houdt een databank bij van de omgevingsvergunningen die toelating verlenen voor de exploitatie van ingedeelde inrichtingen en activiteiten.
De Vlaamse Regering bepaalt de inhoud van die databank, de gegevens die door de gemeenten en de provincies aan de voormelde afdeling worden aangeleverd en de wijze waarop dat gebeurt.
```

### flemish-vlarem-ii-1995 p-5ef0f9cb87f2c7ba81c400bb (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
18. Kaliumnitraat (1 250/5 000)
Dit is van toepassing op samengestelde meststoffen op basis van kaliumnitraat (in kristalvorm) die dezelfde gevaarlijke eigenschappen als zuiver kaliumnitraat hebben.
19. Opgewaardeerd biogas
Voor de toepassing van deze bijlage kan opgewaardeerd biogas worden ingedeeld onder rubriek 18 van deel 2 van bijlage 6 als het verwerkt is in overeenstemming met de toepasselijke normen voor gezuiverd en opgewaardeerd biogas, waardoor een kwaliteit gewaarborgd is die overeenkomt met die van aardgas, met inbegrip van de hoeveelheid methaan, en het ten hoogste 1% zuurstof bevat.
20. Polychloordibenzofuranen en polychloordibenzodioxinen
De hoeveelheden polychloordibenzofuranen en polychloordibenzodioxinen worden berekend aan de hand van de volgende wegingsfactoren:
WHO 2005 Toxic Equivalency Factors
2,3,7,8-TCDD | 1 | 2,3,7,8-TCDF | 0,1
1,2,3,7,8-PeCDD | 1 | 2,3,4,7,8-PeCDF | 0,3
| | 1,2,3, 7,8-PeCDF | 0,03
1,2,3,4,7,8-HxCDD | 0,1
1,2,3,6,7,8-HxCDD | 0,1 | 1,2,3,4,7,8-HxCDF | 0,1
1,2,3,7,8,9-HxCDD | 0,1 | 1,2,3,7,8,9-HxCDF | 0,1
| | 1,2,3,6,7,8-HxCDF | 0,1
1,2,3,4,6,7,8-HpCDD | 0,01 | 2,3,4,6,7,8-HxCDF | 0,1
OCDD | 0,0003 | 1,2,3,4,6,7,8-HpCDF | 0,01
| | 1,2,3,4, 7,8,9-HpCDF | 0,01
| | OCDF | 0,0003
(T=tetra, P=penta, Hx=hexa, Hp=hepta, O=octa)
21. Als deze gevaarlijke stof ook onder categorie P5a ontvlambare vloeistoffen of P5b ontvlambare vloeistoffen valt, geldt voor de toepassing van deze bijlage de laagste drempelwaarde.
```

### flemish-vlarem-ii-1995 p-5ef7d08ee68abe7d7e244711 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
BIJLAGE 5.2.1.7. (vanaf 2019-10-01)
Bijlage 5.2.1.7. Lijst van afvalstoffen die ter voorkoming van hemelwaterverontreiniging overdekt worden opgeslagen
1° niet-uitgelekte ongereinigde verpakkingen of vaten, met uitzondering van gebaald PMD/P+MD of gesloten PMD/P+MD-zakken in een container
2° metaaldraaisels
3° afgedankte transformatoren en condensatoren
4° afgedankte elektrische en elektronische apparatuur
5° afgedankte elektromotoren zonder gesloten behuizing
6° afgedankte oliedrukkabels
7° afgedankte gepantserde papier-loodkabels
8° afgedankte papiergeïsoleerde grondkabels
9° afgedankte batterijen en accu’s
10° afgedankte inktpatronen en tonerpoeder
11° afgedankte oliefilters, oliehoudende poetsdoeken, gebruikt absorptiemateriaal
12° afgedankte schokdempers
BIJLAGE 5.3.2. 1 (vanaf 2019-10-01)
1. Aardappelverwerking (inrichtingen, vermeld in rubriek 45.13.a en 45.13.b van de indelingslijst):
a) lozing in oppervlaktewater:
parameters in mg/l, tenzij het anders vermeld is | van toepassing tot en met 30 juni 2021 | van toepassing vanaf 1 juli 2021(*)
ondergrens pH pH-eenheid | 6,5 | 6,5
bovengrens pH pH-eenheid | 9,0 | 9,0
```

### flemish-vlarem-ii-1995 p-f6b6cfb847d5c7632289f520 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
temperatuur ° C | 30,0 | 30,0
afmeting zwevende deeltjes mm | 2,0 | 1,5
zwevende stoffen | 60,0 | 60,0
bezinkbare stoffen ml/l | 1,50 | 1,50
perchloorethyleenextraheerbare apolaire stoffen | 5,0 | 5,0
som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen | 3,0 | 3,0
olie en vet | n.v.w.b. | n.v.w.b.
BZV mg O2/l | 25,0 | 25,0
som (chloorprofam, profam, thiabenzadol) | 0,50 | 0,50
CZV mg O2/l | 200,0 | 100,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 125,0 (**)
Kjeldahlstikstof mg N/l | 20,0
ammonium mg N/l | 5,0
totaal stikstof | | 15,0 tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit met een maximum van 20,0 (***)
sulfiet | 1,0 | 1,0
totaal fosfor | | 1) Diepvries- en chipsbedrijven: 5,0 met een jaargemiddelde van 2,5 (****) 2) Verwerkers van verse aardappelbedrijven: 5,0
chloride | | v.g.t.g.
(*) Op de datum van de inwerkingtreding van deze voorwaarden hebben ze voorrang op de bijzondere milieuvoorwaarden die dezelfde problematiek regelen. In afwijking daarvan blijven de strengere bijzondere milieuvoorwaarden uit de vergunning die op die datum loopt, verder gelden.
(**) Conform BBT is de maximale lozingsnorm 100,0 mg/l voor diepvries- en chipsbedrijven, maar die norm kan hoger liggen voor verwerkers van verse aardappelproducten, met een maximum van 125,0 mg/l.
(***) Conform BBT is de maximale lozingsnorm 15,0 mg/l voor verwerkers van verse aardappelproducten, maar die norm kan hoger liggen voor diepvries- en chipsbedrijven, met een maximum van 20,0 mg/l.
(****) jaargemiddelde = het voortschrijdende rekenkundig gemiddelde van de beschikbare analyseresultaten van de voorafgaande twaalf maanden. De analyseresultaten zijn de resultaten van de 24 monsters van het verplichte zelfcontroleprogramma.
```

### flemish-vlarem-ii-1995 p-932f3fe31ae03908c22a466d (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 5. Verontreinigd hemelwater moet worden opgevangen en behandeld zoals het overige afvalwater van de inrichting.
Behalve in geval van andersluidende bepalingen als vermeld in dit hoofdstuk, voorzien inrichtingen voor de opslag van afvalstoffen, vermeld in rubriek 2.1.1, 2.1.2, 2.2.1 en 2.2.2 van de indelingslijst, met uitzondering van inrichtingen voor de opslag van inerte afvalstoffen en niet-teerhoudend asfalt, de niet-overdekte buitenopslag van afvalstoffen minimaal van een slibvang en een KWS-afscheider voor de behandeling van het verontreinigd hemelwater, afkomstig van deze opslagplaats tenzij het afvalwater al gezuiverd wordt via een eigen waterzuiveringsinstallatie. De koolwaterstofafscheider werkt en wordt onderhouden conform afdeling 4.2.3bis.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van meer dan 4000 ton betreft, zijn, behalve als dat anders is bepaald in de vergunning, de sectorale normen, vermeld in bijlage 5.3.2, 48°, van toepassing. De opslagcapaciteit van de inrichting wordt bepaald overeenkomstig de vergunning en bij ontstentenis overeenkomstig het goedgekeurde werkplan.
Voor de lozing van verontreinigd hemelwater dat afkomstig is van de inrichtingen, vermeld in het tweede lid, waarvan de niet-overdekte buitenopslag van de afvalstoffen, met uitzondering van de opslag van de inerte afvalstoffen en niet-teerhoudend asfalt, een opslagcapaciteit van 4000 ton of minder betreft, moet er voldaan worden aan de nodige preventieve maatregelen.
Voor ingedeelde inrichtingen of activiteiten die voor 26 september 2022 vergund zijn, gelden de verplichtingen, vermeld in het tweede lid, vanaf 26 september 2023.
```

### flemish-vlarem-ii-1995 p-f29cdfa6390b49635705acd0 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§6. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of tenzij het afvalwater gezuiverd wordt via een eigen waterzuiveringsinstallatie worden de afvalstoffen in de lijst, vermeld in bijlage 5.2.1.7, die bij dit besluit is gevoegd, overdekt opgeslagen. De minister kan bijlage 5.2.1.7 aanvullen of wijzigen.
Voor inrichtingen die voor 1 oktober 2019 vergund zijn, gelden de verplichtingen, vermeld in het eerste lid, vanaf 1 oktober 2022.
```

### flemish-vlarem-ii-1995 p-6148294db56429603348ce44 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.2.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-516a3862efc1c268a557b9e6 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 3. De volgende voorwaarden inzake de aanvaarding van afvalstoffen, het werkplan en inrichting en infrastructuur gelden niet voor de opslag van afvalstoffen - in functie van de regelmatige afvoer ervan - in de inrichting waar de afvalstoffen worden geproduceerd.
```

### flemish-vlarem-ii-1995 p-2f3a8665f4e0fdefa9d18311 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 4. De hierna volgende algemene uitbatingsvoorwaarden worden, naargelang het type inrichting, aangevuld door de voorwaarden, opgenomen onder de afdelingen 5.2.2. (inrichtingen voor het opslaan en behandelen van afvalstoffen), 5.2.3. (verbrandingsinrichtingen voor afvalstoffen), 5.2.4. (stortplaatsen voor afvalstoffen in of op de bodem) en 5.2.5. (mono-stortplaatsen voor baggerspecie afkomstig uit de oppervlaktewateren behorende tot het openbaar hydrografisch net).
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-a6f6c27e7fe7fd740188e995 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§5. Dierlijke bijproducten die worden beschouwd als afvalstoffen als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, worden verzameld, behandeld en afgevoerd overeenkomstig de voorschriften van verordening dierlijke bijproducten en haar uitvoerende verordening (EU) nr. 142/2011.
```

### flemish-vlarem-ii-1995 p-5df3a91da09e0d979d427f31 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
§ 6. Deze afdeling is niet van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.2, h), 2.3.2, f) en 2.3.3, b), van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-829ca3649e674234ee115dee (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
ART. 5.2.2.3ter.1. (vanaf 2014-10-04)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 2.2.3, e), 2.2.3, f), 2.3.3,a) en 2.3.7,d) van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-d962927103e28698ba772ae8 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
| e) | | 4° | | | | | meer dan 1 ton asbestafval bestaande uit asbestcement of andere asbesthoudende bouwmaterialen waarin asbest in gebonden vorm aanwezig is | | | | | | 1 | O,T | N | | B
2.2.2. | opslag en mechanische behandeling van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen. Het is onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven. Het persen van papier, karton, textiel, kunststoffen, rubber en metaal in een perscontainer op de plaats van inzameling (containerpark) van die afvalstoffen wordt in deze context niet beschouwd als een behandeling van afvalstoffen.
2.2.2. | a) | | inerte afvalstoffen, met een opslagcapaciteit van:
2.2.2. | a) | | 1° | | | | | maximaal 1000 m3 | | | | | | 2 | O,T | | | A
2.2.2. | a) | | 2° | | | | | meer dan 1000 m3 | | | | | | 1 | O,T | B | M2 | A
2.2.2. | b) | | niet-gevaarlijke afvalstoffen uit 2.2.1.c, met een opslagcapaciteit van:
2.2.2. | b) | | 1° | | | | | maximaal 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | b) | | 2° | | | | | meer dan 100 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | c) | | niet-gevaarlijk schroot, met een opslagcapaciteit van:
2.2.2. | c) | | 1° | | | | | maximaal 10 ton | | | | | | 3 | | | | O
2.2.2. | c) | | 2° | | | | | meer dan 10 ton tot en met 100 ton | | | | | | 2 | O,T | | | A
2.2.2. | c) | | 3° | | | | | meer dan 100 ton tot en met 500 ton | | | | | | 2 | O,T | B | | B
2.2.2. | | | 4° | | | | | meer dan 500 ton | | | | | | 1 | O,T | B | M2 | B
2.2.2. | d) | | voertuigwrakken met een opslagcapaciteit van:
2.2.2. | d) | | | | | | | uitzonderingen:
2.2.2. | d) | | | | | | | 1° | | | | | ...
2.2.2. | d) | | | | | | | 2° | | | | | In afwijking van de algemeen geldende uitzondering, vermeld in rubriekstitel 2, is het demonteren, klieven, knippen, persen of zagen van voertuigwrakken op de plaats van de productie ingedeeld in deze rubriek 2.2.2.d).
2.2.2. | d) | | 1° | | | | | a)maximaal 25 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 3 | | | | O
2.2.2. | d) | | 1° | | | | | b) maximaal 5 ton voertuigwrakken of afgedankte voertuigen die wel nog vloeistoffen of andere gevaarlijke onderdelen kunnen bevatten. | | | | | | 3 | | | | O
2.2.2. | d) | | 2° | | | | | a) meer dan 25 ton tot maximaal 100 ton voertuigwrakken die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten "(afgedankte voertuigen die noch vloeistoffen, noch andere gevaarlijke onderdelen bevatten, zijn alleen afkomstig van erkende centra voor depollutie, ontmanteling en vernietiging van afgedankte voertuigen); | | | | | | 2 | O,T | | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c9e0fb7c6da089eb59498de1 (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-a2813122220ef653add589ed (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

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

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-c2125e48bb401ff99aa677e3 (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.2.6. | opslag en inwendige reiniging van lege (op hun ladingsresten na) recipiënten waarin stoffen zijn opgeslagen, die getransporteerd worden over de weg, het spoor of het water, en die als afvalstoffen zijn gerangschikt bij de:
2.2.6. | a) | | inerte afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | b) | | niet-gevaarlijke biologische afvalstoffen | | | | | | | | | | | 2 | O,T | | | A
2.2.6. | c) | | andere niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | d) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.2.6. | Recipiënten zijn verpakkingen, containers, laadkisten voor vervoer, vaten, tanks, tankwagens, bulkwagens, spoorwagons en scheepsruimen, exclusief kratten en rolcontainers voor niet-gevaarlijke afvalstoffen, huisvuilwagens en veegmachines.
2.2.6. | uitzondering: het wassen - bij de vuller of gebruiker - van recipiënten die bestemd en ontworpen zijn om binnen hun levensduur een aantal omlopen te maken, dat wil zeggen die opnieuw gevuld of gebruikt worden voor hetzelfde doel als waarvoor ze zijn ontworpen, is geen inrichting voor de verwerking van afvalstoffen.
2.2.6. | Uitzondering: Reinigen van scheepsruimen, waarbij, voor wat betreft het lozen door schepen van deze eigen waswaters, blijvend, voor zover cumulatief, wordt voldaan aan: 1° de lozingsvoorwaarden voorzien in het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart ondertekend te Straatsburg op 9 september 1996 (CDNI-verdrag); 2° de uitzonderingen op de losstandaarden voorzien door de havenkapiteindiensten binnen de Vlaamse havenbesturen.
2.2.7. | […]
2.2.8. | opslag en behandeling van bagger- of ruimingsspecie die niet voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Uitzondering : De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie of bij noodruiming die wordt uitgevoerd overeenkomstig de procedure voor tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie, respectievelijk de procedure voor tijdelijke oeverdeponie bij noodruiming van bagger- of ruimingsspecie, vermeld in het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek.
2.2.8. | a) | | opslag in afwachting van behandeling | | | | | | | | | | | 3 | | | | A
2.2.8. | b) | | mechanische, fysisch-chemisch of biologische behandeling | | | | | | | | | | | 3 | | | | A
2.2.9. | Ontginning van een stortplaats, voor de valorisatie van gestorte afvalstoffen | | | | | | | | | | | | | 1 | G,O,M | A | M2
2.3. | opslag en verwijdering van afvalstoffen Alle inrichtingen onder 2.3 zijn inrichtingen waarin handelingen gebeuren die leiden tot de vernietiging of de definitieve opslag in of op de bodem van afvalstoffen, met uitzondering van subrubriek 2.3.11. Het verbranden en meeverbranden van afvalstoffen alsook het reinigen van recipiënten door uitbranden zijn ingedeeld onder deze rubriek 2.3, ook als die handeling als een nuttige toepassing (terugwinning van energie of stoffen) wordt beschouwd.
2.3.1. | andere opslag en mechanische behandeling dan de opslag en mechanische behandeling, vermeld in rubriek 2.3.7, van: Mechanisch behandelen is het behandelen van de afvalstoffen met werktuigen, zonder de chemische eigenschappen van de afvalstoffen te veranderen, onder meer het breken, demonteren, hakselen, klieven, knippen, kuisen, persen, pletten, scheiden, shredderen, snijbranden, stralen, wassen, zagen, zeven.
2.3.1. | a) | | niet-gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | B | M2 | A
2.3.1. | b) | | gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.2. | opslag en fysisch-chemische behandeling, al of niet in combinatie met andere mechanische behandeling dan de mechanische behandeling, vermeld in rubriek 2.3.7, van : Fysisch-chemisch behandelen van afvalstoffen is de chemische eigenschappen, de chemische samenstelling of de aggregatietoestand van de afvalstoffen wijzigen, onder meer het decanteren, distilleren, extraheren, mengen, neerslaan, neutraliseren, ontwateren, oxideren, raffineren, regenereren, reduceren, smelten, solidifiëren. Er kan overlapping zijn met rubriek 2.2.5 . Uitzonderingen: Het afscheiden van vuil en van verontreinigende stoffen uit water, rioolwater of afvalwater door middel van vuilroosters, roostergoedpers, zandvangers, vetvangers, voorbezinktanks, beluchtingsbassins, nabezinkstanks, voorindikkers, na-indikkers, centrifugeren of persen, en andere procesmatige onderdelen van afvalwaterzuiveringsinstallaties als vermeld in rubriek 3.6, en van drinkwaterzuiveringsinstallaties, betreft geen inrichting voor de verwerking van afvalstoffen en is dus niet ingedeeld onder deze rubriek 2. De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld. opmerking: de behandeling van risicohoudende medische afvalstoffen die in aanmerking komen voor decontaminatie met vochtige hitte, is niet ingedeeld in rubriek 2.3.2, maar in rubriek 2.3.13.
2.3.2. | a) | | niet-gevaarlijke slibs met een opslagcapaciteit van:
2.3.2. | a) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | M,O,T | A | | A
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-2a44b7d484f6d8240892251d (cited by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.3.2. | a) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | M,O,T | A | M2 | A
2.3.2. | b) | | gevaarlijke slibs | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | A | M2 | A
2.3.2. | d) | | organische oplosmiddelen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.2. | e) | | andere niet-gevaarlijke afvalstoffen met een opslagcapaciteit van:
2.3.2. | e) | | 1° | | | | | | | | maximaal 25 ton | | | 2 | O,T | A | | A
2.3.2. | e) | | 2° | | | | | | | | meer dan 25 ton | | | 1 | O,T | A | M2 | A
2.3.2. | f) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen, met uitzondering van hand- en rugspuitapparatuur, met uitzondering van hand- en rugspuitapparatuur | | | | | | | | | | | 2 | O,T
2.3.2. | g) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | A | M2 | B
2.3.3. | andere opslag en biologische behandeling dan de opslag en biologische behandeling, vermeld in rubriek 2.3.7, van : Uitzondering: De opslag en behandeling van restvloeistoffen, afkomstig van het vullen en het schoonmaken van hand- en rugspuitapparatuur, is niet ingedeeld.
2.3.3. | a) | | niet-gevaarlijke afvalstoffen met een inhoudscapaciteit van:
2.3.3. | | | 1° | | | | | | | | | maximaal 25 m³ | | 2 | O,T | A
2.3.3. | | | 2° | | | | | | | | | meer dan 25 m³ | | 1 | O,T | A | M2
2.3.3. | b) | | restvloeistoffen, afkomstig van het vullen en het schoonmaken van apparatuur voor de toepassing van gewasbeschermingsmiddelen | | | | | | | | | | | 2 | O,T
2.3.3. | c) | | andere gevaarlijke afvalstoffen | | | | | | | | | | | 1 | O,T | A | M2 | B
2.3.4. | opslag en verbranding of meeverbranding, al dan niet als experiment, met of zonder energiewinning en met of zonder terugwinning van stoffen van:
2.3.4. | uitzondering: De volgende activiteiten zijn niet ingedeeld:
2.3.4. | 1. | | het verbranden van de hierna vermelde stoffen in toestellen, voor de verwarming van woonverblijven en werkplaatsen, in sfeerverwarmers en gelijksoortige toestellen met een nominaal thermisch vermogen van maximaal 300 kW: onbehandeld houtafval met een watergehalte van maximaal 20%, uitgezonderd zaagsel, krullen, schaafsel, stof en spanen
2.3.4. | 2. | | het maken van vuur in openlucht indien nodig bij het beheer van bossen, als beheersmaatregel, als fytosanitaire maatregel of als onderdeel van een wetenschappelijk experiment, in overeenstemming met de bepalingen van het Bosdecreet van 13 juni 1990
2.3.4. | 3. | | het maken van vuur in openlucht in natuurgebieden, als beheermaatregel, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als fytosanitaire maatregel
```

### flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03 p-345a43da2228d6fe427e06ef (context by lk-5630dae9-fb04-44e4-a604-4a86e2547154)

```text
2.3.4. | 4. | | de verbranding in openlucht van plantaardige afvalstoffen, afkomstig van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is, of als dat vanuit fytosanitair oogpunt noodzakelijk is
2.3.4. | 5. | | het verbranden van droog onbehandeld hout bij het maken van een open vuur
2.3.4. | 6. | | het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer
2.3.4. | 7. | | het verbranden van dierlijke bijproducten die worden beschouwd als afvalstoffen zoals vermeld in het Materialendecreet, in overeenstemming met de bepalingen, vermeld in artikel 7 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten
2.3.4. | 8. | | het verbranden van droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen
2.3.4.1. | opslag en verbranding van:
2.3.4.1. | a) | | Biomassa-afval :
2.3.4.1. | a) | | 1° | | | | | - plantaardig afval van land- en bosbouw - plantaardig afval van de levensmiddelenindustrie - vezelachtig plantaardig afval, afkomstig van de productie van ruwe pulp en van de productie van papier uit pulp, dat op de plaats van productie wordt meeverbrand en waarvan de vrijgekomen energie wordt teruggewonnen - kurkafval - onbehandeld houtafval,met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 1° | | | | | 1° tot en met 5 MW | | | | | | 2 | ,O,T
2.3.4.1. | a) | | 1° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | a) | | 2° | | | | | niet-verontreinigd behandeld houtafval, met een nominaal thermisch vermogen van:
2.3.4.1. | a) | | 2° | | | | | 1° tot en met 5 MW | | | | | | 2 | M,O,T
2.3.4.1. | a) | | 2° | | | | | 2° meer dan 5 MW | | | | | | 1 | M,O,T | B | M2
2.3.4.1. | b) | | verontreinigd behandeld houtafval | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | c) | | afgewerkte olie | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | d) | | […]
2.3.4.1. | e) | | niet-gevaarlijke huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | f) | | niet-gevaarlijke bedrijfsafvalstoffen die vergelijkbaar zijn met huishoudelijke afvalstoffen | | | | | | | | | | | 1 | M,O,T | B | M2 | A
2.3.4.1. | g) | | vast niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | B | M2
2.3.4.1. | h) | | risicohoudend medisch afval en vloeibaar en pasteus niet-risicohoudend medisch afval | | | | | | | | | | | 1 | G,M,O,T | A | M2 | A
```

### flemish-energy-decree-2010 p-423535d35efda6188f7b01cc (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a.
Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd. Systemen, geïnstalle
[... 4514 characters after]
```

### flemish-energy-decree-2010 p-69297d33c7b22397b5547641 (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-4ec5adbee88f494fa282b8ec (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 1. De minister bepaalt minstens welke gegevens van de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning of een omgevingsvergunning voor stedenbouwkundige handelingen en welke gegevens over de startdatum of -data of einddatum of -data van de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen of van de melding, door de gemeente in de energieprestatiedatabank moeten worden opgenomen. De minister bepaalt de minimale voorwaarden waaraan de energieprestatiedatabank moet voldoen. De minister legt ook vast in welke vorm die gegevens uitgewisseld worden en bepaalt de nadere regels voor de toekenning van het energieprestatiedossiernummer.
```

### flemish-energy-decree-2010 p-53f324a0dac107b847d713ad (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
De subsidie wordt op de volgende wijze uitbetaald:
1° een eerste schijf van 40 % van de subsidie wordt uitbetaald na ondertekening van de subsidieovereenkomst en na indiening van een schuldvordering bij het VEKA;
2° een tweede schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat een derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
3° een derde schijf van 25 % wordt uitbetaald na:
a) indiening van een schuldvordering;
b) ontvangst door het VEKA van een vorderingsverslag nadat twee derde van de projecttermijn verlopen is. Dat vorderingsverslag bevat een gedetailleerd overzicht van de realisatie van de resultaatsverbintenissen;
4° het saldo wordt uitbetaald nadat de looptijd, vermeld in artikel 7.18.4 § 4, tweede lid, 4° is verstreken en na:
a) indiening van een schuldvordering bij het VEKA;
b) indiening van een verklaring op erewoord van de promotor dat de ingediende kosten niet gesubsidieerd zijn of zullen worden door andere subsidieverstrekkers;
c) goedkeuring door het VEKA van het eindverslag, met inbegrip van het financiële verslag.
```

### flemish-energy-decree-2010 p-a91b17d295c00e22315f4461 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
De personeelsleden van het VEKA worden aangesteld om de nodige controles met betrekking tot de openbaredienstverplichtingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, uit te voeren, alsook om de overtredingen van de bepalingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, op te sporen. Zij kunnen zich daarbij laten bijstaan door organisaties en personen die zij daartoe hebben aangewezen op grond van hun deskundigheid.
Het VEKA kan op elk moment bij de elektriciteitsdistributienetbeheerder of bij de beheerder van het plaatselijk vervoernet van elektriciteit alle inlichtingen en gegevens, inclusief individuele premiedossiers, opvragen die nodig zijn voor de uitvoering van de controle. De elektriciteitsdistributienetbeheerders bezorgen het VEKA op eenvoudig verzoek alle gevraagde informatie.
Met een schriftelijke en voorafgaande toestemming van de bewoner van een woning, wooneenheid of woongebouw of, in voorkomend geval, van de gebruiker van een ander gebouw dan een woning, wooneenheid of woongebouw kunnen de personeelsleden van het VEKA ter plaatse nagaan of aan de voorwaarden tot het verkrijgen van een premie, kortingbon of energiescan is voldaan.
Personeelsleden van het VEKA kunnen andere hen ter beschikking staande officiële documenten en gegevensbronnen, zoals de energieprestatiedatabank en de energieprestatiecertificaten zelf, consulteren om na te gaan of vermeldingen in premie-aanvraagdossiers correct zijn.
Als het VEKA vaststelt dat voor een elektriciteitsdistributienetbeheerder de op grond van artikel 6.4.1/12 uitgekeerde bedragen hoger zijn dan hetgeen nodig is ter dekking van de kosten voor de uitvoering van die openbaredienstverplichtingen, dan worden de eventueel onterecht uitgekeerde vergoedingen teruggevorderd.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in deze afdeling, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU verenigbaar is en houdt die gegevens ter beschikking van de Europese Commissie.
```

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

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

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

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

### flemish-energy-decree-2009 p-f087d6bd40bd71aa217d0238 (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
b) de entiteiten die zowel rechtstreeks door de publieke organisaties, vermeld in punt a), worden gefinancierd en beheerd, maar die niet van industriële of commerciële aard zijn;
97° /0/1 peer-to-peerhandel in hernieuwbare energie: de verkoop van hernieuwbare energie tussen actieve afnemers door een overeenkomst met vooraf bepaalde voorwaarden voor de automatische uitvoering en afwikkeling van de transactie, rechtstreeks tussen deelnemers of indirect via een derde marktdeelnemer, zoals een aggregator;
97° /1 peil van de energetische prestatie van de schil (of S-peil): peil dat de energetische prestatie van de schil van de EPB-eenheid weergeeft zoals vastgelegd door de Vlaamse Regering;
98° peil van globale warmte-isolatie (of K-peil) : peil van de globale warmte-isolatie zoals dat gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
99° peil van primair energieverbruik (of E-peil) : peil dat de globale energetische prestatie weergeeft en uitgedrukt wordt door de verhouding van het karakteristiek jaarlijks primair energieverbruik tot een referentiewaarde;
99° /1 persoonsgegevens: persoonsgegevens, vermeld in artikel 4, 1), van de algemene verordening gegevensbescherming;
100° plaatselijk vervoernet van elektriciteit : het geheel van elektrische leidingen met een nominale spanning tot en met 70 kilovolt en de bijbehorende installaties, die gelegen zijn in het Vlaamse Gewest, dat voornamelijk gebruikt wordt om het vervoer van elektriciteit naar distributienetten mogelijk te maken en dat wordt vastgesteld overeenkomstig artikel 4.1.2;
100°/0 planningsbeslissing: strategische keuzes op hoog niveau met betrekking tot energiesystemen en niet-energiesectoren, met de nadruk op trends, haalbaarheid en de beoordeling van energieoplossingen;
100/0/1° PMV/z-Leningen: de naamloze vennootschap PMV/z-Leningen, meer bepaald de dochtervennootschap van PMV met ondernemingsnummer 0553.802.890, vermeld in de beslissing van de Vlaamse Regering van 20 juni 2014 betreffende de overdracht van aandelen Participatiefonds (PF) Vlaanderen aan PMV en beheervergoeding 2014;
100/1° primaire energie: energie uit hernieuwbare en niet-hernieuwbare bronnen die geen omzetting of transformatie heeft ondergaan;
101° primair energieverbruik : de totale hoeveelheid energie die Vlaanderen nodig heeft om aan de energiebehoefte te voldoen;
101/1° ...
101°/2 privédistributienet : een elektriciteitslijn, aardgasleiding of net voor distributie van elektriciteit of aardgas dat niet wordt uitgebaat door een door de Vlaamse Nutsregulator aangewezen distributienetbeheerder noch door de beheerder van het plaatselijk vervoersnet, en dat geen gesloten distributienet, directe lijn of directe leiding is;
102° producent : iedere natuurlijke persoon of rechtspersoon die elektriciteit opwekt, biogas produceert en/of aardgas wint, met uitsluiting van prosumenten;
103° promotor-bouwheer : een natuurlijke persoon of rechtspersoon die als geregelde werkzaamheid heeft om gebouwen op te richten, te laten oprichten of te verbouwen om ze onder bezwarende titel te vervreemden;
104° prosument: elektriciteitsdistributienetgebruiker met toegangspunt voor afname, al dan niet rechtstreeks op een transformator aangesloten, en met een decentrale productie-eenheid met een maximaal AC-vermogen kleiner dan of gelijk aan 10 kVA die hem in staat stelt elektriciteit te injecteren op het elektriciteitsdistributienet;
104°/1 publieke organisatie:
a) de federale overheid, inclusief de parastatalen;
b) de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen;
c) de provinciale overheden;
```

### flemish-energy-decree-2009 p-1127c4881fdb0f307cc248d5 (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;
e) de intergemeentelijke samenwerkingsverbanden;
f) de politiezones;
g) de hulpverleningszones;
h) de overheidsbedrijven;
i) de onderwijsinstellingen;
j) de welzijnsvoorzieningen;
k) de gezondheidsvoorzieningen;
l) de polders en wateringen;
m) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat
werd gesloten tussen:
1) de federale overheid en een of meer gewesten of gemeenschappen;
2) meerdere gewesten of gemeenschappen onderling;
105° rationeel energiebeheer : het geheel van handelingen die ondernomen worden om het energiegebruik te meten, te analyseren, te verminderen en te volgen met het oog op het verkrijgen van een rationeel energiegebruik, met inbegrip van het volgen van vormingsactiviteiten rond rationeel energiegebruik en het ondernemen van haalbaarheidsstudies voor de installatie van een energiezuinig product, systeem of een energiezuinige techniek;
106° rationeel energiegebruik : het zo efficiënt mogelijke gebruik van energie;
107° reconciliatie : onderlinge verrekening tussen marktpartijen op basis van het verschil tussen gealloceerde en werkelijk gemeten energiehoeveelheden;
108° ...
109° referentieproject : project voor het installeren en monitoren bij een eerste gebruiker, die niet de ontwikkelaar, fabrikant of distributeur is, van voor het Vlaamse Gewest nieuwe energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën of van voor het Vlaamse Gewest nieuwe toepassingen van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën door de ontwikkelaar, fabrikant of distributeur ervan;
110° REG-actieplan : actieplan voor de bevordering van het rationeel energiegebruik, waarbij de acties minstens bestaan uit het geven van een financiële stimulans aan de afnemers voor het uitvoeren van maatregelen en uit het verlenen van informatie, waardoor de aandacht op de actie wordt gevestigd en de doelgroep de nodige informatie krijgt over de besparingsmogelijkheden ervan;
110° /1 relationele gegevens: gegevens die betrekking hebben op de verhouding tussen de netgebruiker en een marktpartij of tussen marktpartijen onderling;
```

### flemish-energy-decree-2009 p-2e2b6ba21ddeef2df7a124d2 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
111° rendabele investeringen : investeringen met een interne rentevoet na belastingen die hoger is dan een minimum, dat vastgelegd is door de Vlaamse Regering;
111°/0 residentieel gebouw: elk gebouw dat bestemd is voor individuele of collectieve bewoning;
111° /1 residentiële afnemer: elke natuurlijke persoon aangesloten op een elektriciteitsdistributienet op laagspanning, die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een onderneming, zoals bedoeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
112° richtlijn 2010/31/EU: richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen, zoals gewijzigd door richtlijn (EU) 2018/844 van het Europees Parlement en de Raad van 30 mei 2018;
113° richtlijn 2009/28/EG: de richtlijn 2009/28/EG van het Europees Parlement en de Raad van 23 april 2009 ter bevordering van het gebruik van energie uit hernieuwbare bronnen en houdende wijziging en intrekking van richtlijn 2001/77/EG en richtlijn 2003/30/EG;
113°/0 sector die een aanzienlijk risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unie- niveau ten minste 2% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau voor elke indicator ten minste 5% bedraagt;
113°/0/1 sector die risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unieniveau ten minste 0,6% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau respectievelijk ten minste 4% en 5% bedragen;
113°/1 ...
113°/1 SPF: de seizoensprestatiefactor van een warmtepomp;
113/1/1° stadsverwarming of -koeling: de distributie van thermische energie in de vorm van stoom, warm water of gekoelde vloeistoffen vanuit een centrale of decentrale productie-installatie via een netwerk dat verbonden is met meerdere gebouwen of locaties, voor het verwarmen of koelen van ruimten of processen;
113° /2 startdatum : voor wat betreft projecten die niet over een omgevingsvergunning dienen te beschikken, de datum van indienstneming van de installatie;
voor wat betreft projecten die over een omgevingsvergunning dienen te beschikken : de datum waarop een aanvraag voor de toekenning van certificaten voor het project is ingediend, of de datum waarop het project beschikt over de vereiste omgevingsvergunning, indien deze laatste datum een latere datum is. Deze startdatum blijft voor warmte-krachtinstallaties met een elektrisch vermogen groter dan 25 MW gedurende 48 maanden en voor andere installaties gedurende 36 maanden na de aanvraag.
Een project kan maar een nieuwe startdatum krijgen voor zover aan de volgende voorwaarden is voldaan :
a) de installatie is nog niet in gebruik genomen gedurende de geldigheidsduur van de startdatum en op voorwaarde dat de nieuwe aanvraag gebeurt in hetzelfde kalenderjaar als het jaar van de indienstname;
b) zij beschikt nog steeds over een omgevingsvergunning;
c) er zijn minstens 36 maanden verstreken sinds de vorige aanvraag voor de toekenning van certificaten werd ingediend;
114° startverklaring : een schriftelijke verklaring met de startdatum van de werkzaamheden en het overzicht van de prestaties inzake EPB-eisen die voor het gebouw worden nagestreefd;
114° /1 stookolieketel: het geheel van ketellichaam en brander dat de verbrandingswarmte uit de verbranding van stookolie op het water moet overbrengen, ter voorziening van ruimteverwarming of sanitair warm water;
114° /2 storing : elke overschrijding van de norm NBN EN 50160 in de elektriciteitstoevoer of elke afwijking van de toegelaten drukniveaus van het aardgasdistributienet;
114° /2/1 stroomafnameovereenkomst: een overeenkomst waarbij een natuurlijke persoon of rechtspersoon zich ertoe verbindt om elektriciteit of hernieuwbare energie rechtstreeks van een energieproducent af te nemen;
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-3100e3aa44fd8ec53098f51f (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. Nieuw op te richten kantoor- en schoolgebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, halen minimaal 10 kWh/jaar energie per m2 bruikbare vloeroppervlakte uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in artikel 9.1.12/2. Systemen, geïnstalleerd in dergelijke gebouwen, moeten niet voldoen aan de voorwaarden vermeld in 9.1.12/2, 1°, b en c, 2°, b, 3°, a en 4°, a.
Nieuw op te richten EPN-eenheden halen door middel van een of meer van de systemen, vermeld in artikel 9.1.12/2, minimaal:
1° 10 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017;
2° 15 kWh/jaar energie per m² bruikbare vloeroppervlakte uit hernieuwbare energiebronnen, als de melding gedaan wordt of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018.
Systemen die geïnstalleerd zijn in dergelijke gebouwen, hoeven niet te voldoen aan de voorwaarden vermeld in 9.1.12/2, eerste lid, 1°, b en c, 2°, b, 3°, a en 4°, a.
In afwijking van het tweede lid, behalen nieuw op te richten EPN-eenheden, waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2018 minimaal 15 kWh/jaar energie per m2 bruikbare vloeroppervlakte van de EPN-eenheid uit hernieuwbare energiebronnen door middel van een of meerdere van de systemen, vermeld in het eerste lid of wordt de volledige bruto energiebehoefte voor ruimteverwarming gedekt door middel van een of meerdere van de systemen, vermeld in 9.1.12/2, eerste lid, 3° en 4° of vermeld in het eerste lid, 5°, waarvan de warmte minstens voor 100% uit hernieuwbare energiebronnen wordt geproduceerd. Systemen, geïnstalle
[... 4764 characters after]
```

### flemish-energy-decree-2010-codex-2027-01-07 p-def04b45fc62006b1e9ef5a6 (cited by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
§ 2. In afwijking van § 1 geldt de verplichting voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt, of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010-codex-2027-01-07 p-b71e431b93ff359c1250eff4 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
[Onderafdeling III/3. Eisen aan technische installaties (ing. BVR 13 januari 2017, art. 13, I: 1 maart 2017)] (... - ...)
```

### flemish-energy-decree-2010-codex-2027-01-07 p-84e4548cca83777be08e28b2 (context by lk-69297d33-c7b2-4397-a554-7641c3d4e5f6)

```text
Artikel 9.1.12/3. ( 07/01/2027 - ... )
```

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

### flemish-vlarem-ii-1995 p-4be669dc62386a80440ae33e (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
Naast een correcte nominale afmeting is ook een correcte installatie van het grootste belang. De installatievoorschriften van de producent worden gerespecteerd.
Bij de installatie wordt ook rekening gehouden met het volgende:
1° het ondergrondse leidingwerk waardoor water loopt dat potentieel vervuild is met gevaarlijke vloeistoffen, voldoet aan de eisen van dit besluit;
2° aangezien KWS-afscheiders veelal enkelwandig zijn, worden ze conform de geldende normering binnen de daarin vastgelegde termijnen inwendig onderzocht op lekdichtheid en goede werking van de onderdelen. De installatie is zo geconstrueerd dat die onderzoeken uitgevoerd kunnen worden;
3° er wordt in een afname-/controlepunt voorzien waar op elk moment een monster van het effluent genomen kan worden;
4° KWS-afscheiders zijn uitgerust met een alarmsysteem.
3.2.3. Inspectie van een KWS-afscheider
De inspectie van de KWS-afscheider gebeurt overeenkomstig artikel 4.2.3.bis.4. en volgens de termijnen voor periodieke controles van dit besluit.
De enkelwandige KWS-afscheiders ondergaan minstens om de zes jaar tijdens het beperkte onderzoek een inwendig onderzoek door een deskundige om hun algemene toestand en lekdichtheid te controleren conform een code van goede praktijk. Dubbelwandige KWS-afscheiders die voorzien zijn van een sonore lekdetectie, een automatische afsluiter en een alarmsysteem, zijn vrijgesteld van dat inwendige onderzoek.
De exploitant registreert alle onderhoud en tussentijdse controles op de goede werking van de onderdelen (coalescentiefilter, afsluiter en dergelijke). Er wordt een logboek aangelegd waarin de reinigingsdata van de KWS-afscheider worden opgenomen, alsook de resultaten van de effluentmetingen ter hoogte van het afnamepunt.
De resultaten van die controles worden opgenomen in de verslagen van periodieke keuring.
De exploitant houdt de berekening van de nominale afmeting en de CE- prestatieverklaring ter beschikking van de deskundige die de indienststellingskeuring van de installatie uitvoert.
3.3. Andere opvangsystemen
KWS-afscheiders kunnen niet gebruikt worden voor hemelwater dat met andere stoffen dan koolwaterstoffen verontreinigd is, noch voor goed in water oplosbare koolwaterstoffen of voor koolwaterstoffen waarvan de dichtheid die van water benadert. In die gevallen wordt in alternatieven voor opvang voorzien.
Tijdens de verlaadoperatie is er geen rechtstreekse verbinding met de openbare riolering voor de afvoer van hemelwater of met oppervlaktewateren. De vloeistofdichte piste is voorzien van greppels, hellingen of opstaande randen voor opvang of afvoer van lekvloeistoffen. Alternatieven voor opvang op de piste zelf kunnen zijn: een piste die verbonden is met een calamiteitenopvang of de interne waterzuivering. Als de piste rechtstreeks in verbinding staat met de openbare riolering voor afvoer van hemelwater of met oppervlaktewateren, wordt die verbinding afgesloten vooraleer wordt gestart met de vuloperatie, zodat lekvloeistoffen niet in de riolering kunnen terechtkomen. Via een sluitkraan wordt de afvoer naar de riolering afgesloten ofwel automatisch, ofwel manueel met de nodige instructies om te verzekeren dat de lekvloeistoffen opgevangen worden.
Na het voltooien van de vuloperatie mag de afsluitkraan niet automatisch opnieuw geopend worden, maar alleen manueel, na controle op de aanwezigheid van vervuiling.
3.4 Overgangsbepaling
Uiterlijk 1 januari 2028 voldoen KWS-afscheiders aan de bepalingen van deze bijlage.
```

### flemish-vlarem-ii-1995 p-e4620d838f664fc18710ea44 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
ART 5.2.2.5bis.4. (vanaf 2025-06-02)
Afgedankte batterijen worden opgeslagen en verwerkt conform artikel 70, lid 1 tot en met lid 3, artikel 71, lid 1 tot en met lid 3, en bijlage XII van verordening (EU) 2023/1542 van het Europees Parlement en de Raad van 12 juli 2023 inzake batterijen en afgedankte batterijen, tot wijziging van Richtlijn 2008/98/EG en Verordening (EU) 2019/1020 en tot intrekking van Richtlijn 2006/66/EG.
Voor de opslag en verwerking van afgedankte lithiumbatterijen neemt de exploitant gepaste voorzorgs- en veiligheidsmaatregelen om de afgedankte batterijen te beschermen tegen blootstelling aan overmatige hitte, water, breken of andere fysieke schade, en om de risico’s op verhitting en brand te beheersen. De voorzorgs- en veiligheidsmaatregelen voldoen aan al de volgende voorwaarden:
1° ze zijn afgestemd op de activiteit;
2° ze zijn opgesteld in overleg met de hulpverleningszone of een onafhankelijke expert;
3° ze zijn minstens in overeenstemming met de voorschriften voor opslag en verwerking, vermeld in bijlage XII, deel A, van de voormelde verordening.
De voorzorgs- en veiligheidsmaatregelen, vermeld in het tweede lid, en de contactgegevens van de hulpverleningszone of de onafhankelijke expert, vermeld in het tweede lid, 2°, worden als document gevoegd bij het werkplan, vermeld in artikel 5.2.1.3 van dit besluit. Het document ligt ter inzage van de toezichthouder, en wordt geactualiseerd in geval van wijzigingen.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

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

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-8a16eb178b88f5a202741afe (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
ART 5.16.9.2. (vanaf 2025-01-01)
...
```

### flemish-vlarem-ii-1995 p-6b334ae5b20e77d351934b0b (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
ART. 5.17.4.1.16. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels :
1° de nodige maatregelen worden getroffen om het morsen van vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang die dient voor het bevoorraden wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen.
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld en dat hoorbaar is voor de leverancier. Dit systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om aan deze bepaling te voldoen;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Dit systeem kan mechanisch of elektronisch zijn. Bij opslagplaatsen die deel uitmaken van een brandstofverdeelinstallatie voor motorvoertuigen wordt in het voormelde overvulbeveiligingssysteem voorzien
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig, bestand tegen de vloeistoffen die er verladen worden, en brandbestendig in geval van verlading van gevaarlijke vloeistoffen van groep 1 of groep 2. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is de zone rond die punten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen, bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen van bijlage 5.17.7, die bij dit besluit is gevoegd.
Voor gevaarlijke vloeistoffen van groep 1 bevinden de standplaats van de tankwagen of -wagon en de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie zich steeds in open lucht of onder een luifel.
Onder de voormelde standplaats en zones mogen geen groeven, kruipkelders of lokalen worden ingericht. In geval van weegbruggen worden doeltreffende voorzieningen aangebracht om de verspreiding van lekken te begrenzen en om explosiegevaar te voorkomen
7° tijdens het vullen met gevaarlijke vloeistoffen van groep 1 worden maatregelen getroffen tot het afvoeren van statische elektriciteit; de elektrische verbinding tussen de tankwagen en de houder wordt tot stand gebracht alvorens de vuloperatie wordt aangevangen en mag slechts worden verbroken nadat de vulslang na het vullen is afgekoppeld;
```

### flemish-vlarem-ii-1995 p-77878aa4724510438b539c7d (cited by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
8° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk; het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
9° een houder kan niet worden gevuld met een andere vloeistof dan een vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegde deskundige is bewezen dat die houder daarvoor geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van gevaarlijke vloeistoffen van groep 2 die in klasse 3 zijn ingedeeld.
Voor vaste houders waarvoor de opslag van gevaarlijke vloeistoffen van groep 1 of groep 2 vergund is vóór 1 januari 2025, en nog altijd vergund is, zijn de strengere voorwaarden, vermeld in het eerste lid, 6°, voor de brandbestendigheid van de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie niet van toepassing. De voormelde houders blijven, zonder afbreuk te doen aan de bijzondere voorwaarden, voldoen aan de voormelde sectorale voorwaarden zoals die golden vóór 1 januari 2025.
```

### flemish-vlarem-ii-1995 p-5ef71edd6efdaf71a703d209 (context by lk-6d324318-4de9-4259-832a-4f4ec44387b9)

```text
ART. 5.17.4.1.17. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie vervaardigde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (cited by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c)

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

### flemish-vlarem-ii-1995 p-d1f185c01fc22afd4de66555 (context by lk-a94fcee1-aacf-48ce-923f-0cdfc153dff8)

```text
§ 3. De toezichthoudende over­heid kan een exploitant verzoeken om aan te tonen dat de ingedeelde inrich­ting of activiteit al of niet onder de toepassing van deze afdeling valt.
```

### flemish-vlarem-ii-1995 p-5de6622e78f87d177e2373dd (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-20c18d93c7eb9423bb9dad51 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART. 5.6.1.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-d0b761213e52dbe9459354ca (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-a212a2242eb578072d9cc995 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-b6ab68ec5b9a37883d709caf (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van deze termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning en bijkomend wordt aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.6.1.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder is verstreken. De voormelde levensduur wordt bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.6.1.2.13.
```

### flemish-vlarem-ii-1995 p-a13f0d5d316d3e7889767ba3 (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-be34f758add79b8a9acbefd7 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
ART. 5.17.4.2.8. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-f944a07956ca007ccff8f119 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-fcef8027ca7ba6b9d12538aa (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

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

### flemish-vlarem-ii-1995 p-04520f92d1dcb01a7a7d1822 (cited by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§3. Voor de houders gelegen buiten de waterwingebieden en de beschermingszones kan van de termijn, vermeld in paragraaf 1 en 2, afgeweken worden bij gebruik van een controlemethode die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten van de tank. De erkenning van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
Houders worden definitief uit dienst genomen conform artikel 5.17.4.2.13 op een van de volgende data die het eerste bereikt wordt:
1° de datum waarop de berekende of verwachte levensduur van de houder, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd, verstreken is;
2° de datum waarop de resterende minimale levensduur van de houder die is bepaald aan de hand van de controlemethode, vermeld in paragraaf 2, derde lid, 6°, verstreken is.
In afwijking van het tweede lid kan de levensduur verlengd worden nadat de berekende of verwachte levensduur of de minimaal resterende levensduur is bereikt, op voorwaarde dat een controlemethode gebruikt wordt die toelaat de kwaliteitstoestand en de resterende minimale levensduur in te schatten en die aanvaard wordt door de afdeling Milieu, bevoegd voor de omgevingsvergunning. De deskundige stelt een attest op van de levensduurverlenging van de houder. Op de datum waarop de verlengde levensduur is verstreken, wordt de houder definitief uit dienst genomen conform artikel 5.17.4.2.13.
```

### flemish-vlarem-ii-1995 p-3b4c56c273ebedf1806dface (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van brandbare vloeistoffen, bestemd voor de verwarming van gebouwen, door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-d015b3353cb10402ca09004f (context by lk-aca556d1-07ca-47a9-8593-559e4cec323b, lk-f27039f0-5b21-4326-aae1-00713850c28e)

```text
§4. De periodieke onderzoeken, vermeld in paragraaf 1 en 2, worden uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of door een bevoegd deskundige of voor opslagplaatsen van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen door een erkende stookolietechnicus.
De controle met betrekking tot corrosie en kathodische bescherming gebeurt in samenwerking met een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-02a2c95adbcd34c91222fc88 (context by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 4. Bij de opmaak van het milieujaarver­slag wordt er optimaal gebruikgemaakt van de resultaten van emis­siemetingen die aan de ex­ploitant zijn opgelegd door dit reglement, door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit en/of in het kader van de afvalwaterheffingen.
```

### flemish-vlarem-ii-1995 p-f9d0b6f5515eaa5a645745eb (cited by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 5. Het milieujaarverslag wordt ingediend door middel van de volgende deelformulieren van het integrale milieujaarverslag waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, is gevoegd:
1° inrichtingen als 'vermeld in § 1, 2°, 4° en 5° : het deelformulier « Identificatiegegevens », het deelformulier «Luchtemissies », het relevante gedeelte van het deelformulier « Energiegegevens » , deelformulier « Wateremissies » en deelformulier « Bodememissies, verontreinigende stoffen uit afval »;
2° inrichtingen als vermeld in artikel 4.1.8.1, § 1, 3° : het deelformulier « Identificatiegegevens » en het relevante gedeelte van het deelformulier « Energiegegevens ».
3° afvalwater afgevoerd voor zuivering in een externe afvalwaterzuiveringsinstallatie : het deelformulier « Identificatiegegevens » en het deelformulier « Wateremissies »;
4° inrichtingen als vermeld in paragraaf 1, tweede lid, 4°, die het deelformulier “Luchtemissies”, “Wateremissies” of “Afvalproducent” moeten indienen: het deelformulier “Productievolumes".
```

### flemish-vlarem-ii-1995 p-bc62252a70c9bd2a5f12ad17 (context by lk-b360a6c7-55bb-4f0b-8fa3-bab71d38878b)

```text
§ 6. ...
```

