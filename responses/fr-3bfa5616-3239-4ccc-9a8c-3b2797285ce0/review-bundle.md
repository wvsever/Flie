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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a1e375f364ef201d015b6f6a1c66078b04528960"
 }
]
```

## lk-1eae5233-c357-4937-8091-eec7f4db8996

- inputSha256: `509cce1782ce48d59129054cd194d3c3884bd439fdf863a5d8c16771121addb7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1eae5233-c357-4937-8091-eec7f4db8996","kind":"obligation","title":"VLAREM II art. 6.9.1.1, first paragraph, first sentence (chapter 6.9, non-classified groundwater extractions and borings, version from 6 October 2024): groundwater extractions and borings are constructed, changed, rebuilt and operated according to the rules of good workmanship in the code of good practice of annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Whoever constructs, changes, rebuilds or operates a non-classified groundwater extraction or boring (chapter 6.9). The sentence is worded passively and does not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Constructs, changes, rebuilds and operates the groundwater extraction or boring according to the rules of good workmanship laid down in the code of good practice for drilling, operating and closing boreholes for groundwater extraction (annex 5.53.1 to VLAREM II).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","The content of annex 5.53.1 is not restated here. The recognised-drilling-company requirement of the same paragraph is in lk-c13acc08-3737-4e12-88ab-5babd6f4b188 and the prior notice of the supervisor in lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the first sentence of art. 6.9.1.1, first paragraph (code of good practice). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2"],"note":"Atomic successor: art. 6.9.1.1, first paragraph, first sentence (code of good practice)."}]}
```

## lk-28099993-16c9-42bd-9550-af6116ada8b0

- inputSha256: `0bdd0a308ae2afa17589eb9f15fa1cab0f7ee02b7869adab526f2cc94bd3de2d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28099993-16c9-42bd-9550-af6116ada8b0","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 1 (borings for cathodic protection of gas pipelines, version from 1 October 2019): during execution a soil sample is taken every four metres and at each change of the formations drilled, to verify the presumed layering found in the preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"During the execution of the boring, takes a soil sample every four metres and at each change of the formations drilled, to verify the presumed layering of the subsoil established in the preliminary investigation.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"One soil sample every four metres, and one at each change of formation.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The annex explains that this information, with the cone resistance values, serves to place the clay plugs at the right depth so that aquifers are not connected; that purpose is context, not a separate duty. Other points of chapter 5 are in lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states point 1 of chapter 5 (soil samples). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 1 (soil samples)."}]}
```

## lk-441cd0bf-1c71-48e3-a915-7777a7c49b01

- inputSha256: `26e45badda1d78c1e6a41ba56f6192018aa2a5cb9916f4361fccaa6e488d63bc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (context), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (cited), flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-441cd0bf-1c71-48e3-a915-7777a7c49b01","kind":"threshold","title":"VLAREM II art. 5.4.3.2.4 § 1 (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): spray work in a vehicle refinishing installation is done with equipment of at least 65 % application efficiency, the air supply keeps the pressure at the spray-gun air cap at or below 70 kPa, and each installation has a device to measure that pressure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1): an installation of subrubric 59.3, 2°, of the classification list, or of subrubric 4.3 insofar as it coats vehicles or vehicle parts as part of their repair, protection or decoration outside the factory. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3","e6"]},"action":{"text":"Carries out all spray work with equipment that has an application efficiency of at least 65 %; during spraying sets the air supply so that the pressure at the air cap of the spray gun does not exceed 70 kPa; has a measuring device to measure that pressure.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only within subsection 5.4.3.2 (art. 5.4.3.2.1): installations of subrubric 59.3, 2°, and installations of subrubric 4.3 where vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory. The subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e5","e6"]},{"text":"Other spray equipment may be used if it can be shown that coatings can be applied with a spray efficiency of at least 65 %. The sentence concerns the 65 % efficiency; it does not say whether the 70 kPa air-cap limit and the pressure-measuring device also apply to such other equipment.","evidenceIds":["e2"]}],"exceptions":[{"text":"Subsection 5.4.3.2 does not apply where the spraying is directly linked to the production of new vehicles in the same installation (art. 5.4.3.2.1, last sentence).","evidenceIds":["e4"]}],"quantities":[{"text":"Application efficiency at least 65 % (for other equipment: spray efficiency at least 65 %); pressure at the air cap of the spray gun not above 70 kPa during spraying.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text, subrubrics 59.3 and 4.3 of the classification list, the scope rules before 7 September 2009 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20 (art. 5.4.3.2.1). General spray painting outside such vehicle refinishing installations, such as painting on construction sites, is not covered by this paragraph.","LR5 improvement 2026-12-25: the vehicle-refinishing scope of art. 5.4.3.2.1 and its exclusion for spraying directly linked to new-vehicle production were added to the title, actor, conditions and exceptions; the alternative-equipment sentence is stated as concerning the 65 % efficiency, and its effect on the air-cap limit is left open."]}
```

## lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f

- inputSha256: `5e925f3a5de7fe15eac2d970817feb7ea8c6d534a5278f7f7a0148a26d010ff0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","kind":"deadline","title":"VLAREM II art. 6.9.1.1 (part 6, non-classified groundwater extractions and boreholes, version from 6 October 2024): they are built and operated under the annex 5.53.1 code of good practice; since 1 January 2015 drilling, building or changing the well or borehole construction and taking it out of service may only be done by a VLAREL-recognised drilling company unless excluded from that discipline; the supervisor is notified at least two days before drilling for such extractions starts, for hand-pump extractions from 1 July 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.\nDe bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."}],"actor":{"text":"Owner of a non-classified groundwater extraction or borehole and the drilling company.","evidenceIds":["e2","e3"]},"action":{"text":"Builds and operates under the code of good practice, uses a recognised drilling company and notifies the supervisor before drilling.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"Activities excluded from the drilling-company discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e3"]}],"timing":[{"text":"Notification at least two days before the work starts; for hand-pump extractions from 1 July 2025; recognised-driller requirement from 1 January 2015.","evidenceIds":["e3","e4"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.9.1.1 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Part 6 covers non-classified installations; who the 'toezichthouder' is and how the notification is made are not stated in this passage.","The metering rules for non-classified extractions (art. 6.9.1.1quater §§ 1-9) are outside the batch; only its § 10 (from 1 July 2035 for installations installed before 1 July 2025) was assigned and is not made a separate proposition.","LR5 improvement 2026-12-25: split into lk-1eae5233-c357-4937-8091-eec7f4db8996 (code of good practice), lk-c13acc08-3737-4e12-88ab-5babd6f4b188 (recognised drilling company) and lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8 (prior notice of the supervisor). The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended version of art. 6.9.1.1 (from 6 October 2024). The original text is kept for history.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining three rules of art. 6.9.1.1 with different actors, triggers and dates: the code of good practice (first paragraph, first sentence), the recognised drilling company from 1 January 2015 with its exclusion (first paragraph, second sentence) and the two-day prior notice of the supervisor, from 1 July 2025 for hand-pump extractions (second and third paragraphs). Split by sentence and paragraph; the original text and history are kept.","successorIds":["lk-1eae5233-c357-4937-8091-eec7f4db8996","lk-c13acc08-3737-4e12-88ab-5babd6f4b188","lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8"]}}
```

## lk-467244ff-e31f-4389-aa22-bbeda7c49b02

- inputSha256: `a3fc5738795b33f88364ef9d3ae234a98b67a7517cc9f7fe03561c5b2e11581a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (cited), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-467244ff-e31f-4389-aa22-bbeda7c49b02","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 2 (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): when spray guns and spray installations are cleaned, a receptacle always collects the rinsing liquids; where organic solvents are used, the cleaning always takes place in a fully closed automatic cleaning device or in another cleaning machine with equal or lower emissions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-467244ffe31f33893a22bbed","versionStart":"2006-08-01","quote":"§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1: subrubric 59.3, 2°, or subrubric 4.3 insofar as vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory) that cleans its spray guns or spray installations. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e2","e5"]},"action":{"text":"(1) At every cleaning of spray guns and spray installations, provides a receptacle to collect the rinsing liquids. (2) Only where organic solvents are used in that cleaning: carries out the cleaning in a fully closed automatic cleaning device or in another cleaning machine with equal or lower emissions.","evidenceIds":["e1"]},"conditions":[{"text":"Requirement (2) applies only when organic solvents are used in the cleaning ('Als hierbij organische oplosmiddelen gebruikt worden'); requirement (1) applies at every cleaning ('steeds').","evidenceIds":["e1"]},{"text":"Applies only within subsection 5.4.3.2 (art. 5.4.3.2.1), without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e2","e4","e5"]}],"exceptions":[{"text":"Subsection 5.4.3.2 does not apply where the spraying is directly linked to the production of new vehicles in the same installation (art. 5.4.3.2.1, last sentence).","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text, subrubrics 59.3 and 4.3 of the classification list, the scope rules before 7 September 2009 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The two requirements are kept in one record because the second sentence of § 2 qualifies the same cleaning operation ('hierbij'); they are listed separately in the action. The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20. Cleaning of spray equipment outside such vehicle refinishing installations is not covered by this paragraph.","LR5 improvement 2026-12-25: the vehicle-refinishing scope of art. 5.4.3.2.1 and its exclusion for spraying directly linked to new-vehicle production were added; the unconditional receptacle requirement and the solvent-conditional cleaning-machine requirement are stated separately."]}
```

## lk-47810989-ee41-4c76-829d-309d24507c3e

- inputSha256: `59de204a1cc2547672ea159cbb374255013bf6d8212594af9260e8a557f0d671`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47810989-ee41-4c76-829d-309d24507c3e","kind":"obligation","title":"VLAREM archived cathodic-protection anode borings aquifer sealing and spoil disposal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren."}],"actor":{"text":"Drilling contractor and operator of a cathodic-protection anode boring for gas pipelines.","evidenceIds":["e1","e5"]},"action":{"text":"Take a soil sample every four metres and at each change of formation, seal between aquifers with swelling clay, remove flush-drilling sludge to a recognised soil storage site, and keep a drilling report.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies to borings for cathodic protection of gas pipelines, in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1"]}],"quantities":[{"text":"Soil sample every four metres.","evidenceIds":["e2"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","The vent-pipe and coke-fill details of the same passage are not analysed. The soil-movement rules on 'erkende opslagplaats voor gronden' are in VLAREBO, not read here.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-25: split into lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1), lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5) and lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, with the digital DOV format). The original text is kept for history.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining four points of annex 5.53.1, chapter 5 (borings for cathodic protection of gas pipelines) with different actors, moments and objects: soil samples (point 1), swelling-clay seal between aquifers (point 2), drilling sludge to a recognised soil storage site (point 5) and the drilling report kept by the operator (point 6). Split by point; the original text and history are kept.","successorIds":["lk-28099993-16c9-42bd-9550-af6116ada8b0","lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448","lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419","lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e"]}}
```

## lk-48bcf631-5399-4706-a791-82abc9e62d12

- inputSha256: `6f74fb2f9c5bda34bde024747362c5f16fa452eda7c0d80f0d84719b5fc40495`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (context), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (cited), flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995/p-e4626697a2ee015858ba56d8 (context), flemish-vlarem-ii-1995/p-5bacef40823507a6c9b93887 (cited), flemish-vlarem-ii-1995/p-ed1410d7f6ed6f3704c159e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48bcf631-5399-4706-a791-82abc9e62d12","kind":"obligation","title":"VLAREM II art. 5.41.1.5 § 1 (chapter 5.41 Textile, installations of rubric 41, version from 1 March 2009): the use of environmentally hazardous substances is limited and where possible avoided, totally biodegradable and/or bioeliminable substances with low human and ecological toxicity and low emission and odour levels are preferred, and where substitution is not possible the necessary measures keep the risk to people and the environment as low as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bacef40823507a6c9b93887","quote":"HOOFDSTUK 5.41. TEXTIEL"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :\n1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);\n2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B)."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :\n1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B\n2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum."}],"actor":{"text":"Textile installation of rubric 41 of the classification list (chapter 5.41, art. 5.41.1.1). The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Limits and where possible avoids the use of environmentally hazardous substances; preferably uses totally biodegradable and/or bioeliminable substances with low human and ecological toxicity and low emission and odour levels; where substitution is not possible, takes the necessary measures to keep the risk to people and the environment as low as possible.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to installations of rubric 41 of the classification list (chapter 5.41 Textile, art. 5.41.1.1).","evidenceIds":["e3","e4"]},{"text":"'Totally biodegradable' (§ 1): substances meeting the listed conditions: 1° at least 70 % removal of dissolved organic carbon (DOC) in 28 days in tests measuring degradation by reduction of dissolved C (e.g. OECD tests 301A, 301E); 2° at least 60 % degradation in 28 days in tests measuring O2 consumption or CO2 production (e.g. OECD test 301B).","evidenceIds":["e5"]},{"text":"'Bioeliminable' (§ 1): substances meeting the listed conditions: 1° at least 70 % DOC removal in 28 days according to OECD 302B; 2° at least 80 % DOC removal in 7 days according to OECD 302B with an adapted inoculum.","evidenceIds":["e6"]}],"quantities":[{"text":"Totally biodegradable: at least 70 % DOC removal in 28 days; at least 60 % degradation in 28 days. Bioeliminable: at least 70 % DOC removal in 28 days; at least 80 % DOC removal in 7 days (OECD 302B, adapted inoculum).","evidenceIds":["e5","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.41.1.5 in its version from 1 March 2009, without end date; the archived copy gives no version date for art. 5.41.1.1 ('vanaf' left blank). The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended version of art. 5.41.1.5. The authentic Belgian Official Gazette text, rubric 41 of the classification list and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The definitions list their two numbered conditions after 'voldoen aan volgende voorwaarden' without 'en' or 'of'; the text does not say expressly whether a substance must meet both or one of them. Paragraphs 2 to 4 of art. 5.41.1.5 (substances to be replaced as far as possible, prohibited substances and the discharge ban for process baths with brominated flame retardants or antimony) are not stated here.","LR5 improvement 2026-12-25: the textile scope of chapter 5.41 (art. 5.41.1.1, rubric 41) was added to the title, actor and conditions, and the § 1 definitions of 'totaal biodegradeerbaar' and 'bioëlimineerbaar' were added with quotations."]}
```

## lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8

- inputSha256: `bdf3d02552d86086a0fe4de22bcd21fec783eac8caa78e66530ccb249e08254b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8","kind":"deadline","title":"VLAREM II art. 6.9.1.1, second and third paragraphs (chapter 6.9, non-classified groundwater extractions, version from 6 October 2024): the supervisor is informed at least two days before the works start that borings for constructing the groundwater extractions of the first paragraph are carried out; for groundwater extractions for hand pumps this applies from 1 July 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Not named: the paragraph is worded passively ('De toezichthouder wordt ... op de hoogte gebracht'). It concerns borings for the construction of non-classified groundwater extractions (chapter 6.9).","evidenceIds":["e2","e5"]},"action":{"text":"Informs the supervisor (toezichthouder) at least two days before the start of the works that borings for the construction of the groundwater extractions referred to in the first paragraph are carried out.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e5"]},{"text":"Only borings for the construction of groundwater extractions; other borings of chapter 6.9 are not named in this paragraph.","evidenceIds":["e2"]}],"timing":[{"text":"At least two days before the start of the works.","evidenceIds":["e2"]},{"text":"For groundwater extractions for hand pumps, from 1 July 2025 (third paragraph); article version from 6 October 2024.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"At least two days.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","Who the 'toezichthouder' is and how the notice is given are not stated in this article. Whether earlier versions of art. 6.9.1.1 contained this notice was not checked. The code of good practice and the recognised drilling company of the first paragraph are in lk-1eae5233-c357-4937-8091-eec7f4db8996 and lk-c13acc08-3737-4e12-88ab-5babd6f4b188.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the second and third paragraphs of art. 6.9.1.1 (two-day prior notice, from 1 July 2025 for hand-pump extractions). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.9.1.1, second and third paragraphs (prior notice of the supervisor)."}]}
```

## lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419

- inputSha256: `ba2386ea837de356fd1ae45877a15bb3516148ed150fabaf0fa627c82aed01fe`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 5 (borings for cathodic protection of gas pipelines, version from 1 October 2019): the drilling sludge from the flush drilling is removed, in line with the legislation on its processing, to a recognised soil storage site","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines by flush drilling. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Removes the drilling sludge from the flush drilling to a recognised soil storage site, in line with the legislation on its processing.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The legislation on the processing of the sludge and the recognition of soil storage sites (soil legislation such as VLAREBO) is not named in the annex and was not read; its requirements stay unknown here. The other sentences of point 5 (topsoil finish of the last metre, restoring the site, vent pipe in a post) are not stated. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states the drilling-sludge sentence of point 5 of chapter 5. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 5 (drilling sludge to a recognised soil storage site)."}]}
```

## lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448

- inputSha256: `4e177446f728750f400f2fb3b3f855dee8a8c6ee76df0cbb29ba2bd029d93396`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 2 (borings for cathodic protection of gas pipelines, version from 1 October 2019): where the poorly permeable layer between two aquifers was drilled through, a swelling-clay filling seals the upper from the lower aquifer, with fine swelling clay for a quick seal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"At the place where the poorly permeable layer between two aquifers was drilled through, provides a filling of swelling clay that seals the overlying from the underlying aquifer, using fine swelling clay there for a quick seal.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Applies when the boring has drilled through a poorly permeable layer between two aquifers; the anode rod is placed once the required depth is reached and the surrounding space is filled with coke.","evidenceIds":["e3","e4"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e7","e8"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The point says the clay plugs may interrupt the coke column ('desgewenst'); that option is not a separate duty here. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states the swelling-clay seal of point 2 of chapter 5. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e5"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 2 (swelling-clay seal between aquifers)."}]}
```

## lk-c13acc08-3737-4e12-88ab-5babd6f4b188

- inputSha256: `a1cb9c0f473aa92c969cdc689f731190679bcb97bfd3ebae89de9249c7ce29b6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c13acc08-3737-4e12-88ab-5babd6f4b188","kind":"obligation","title":"VLAREM II art. 6.9.1.1, first paragraph, second sentence (chapter 6.9, non-classified groundwater extractions and borings, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the well construction of a groundwater extraction or the construction in a borehole, and taking a groundwater extraction or boring out of service may only be done by a drilling company recognised under VLAREL for the discipline of its art. 6, 7°, a), unless the activity is excluded from that discipline's scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Whoever has a boring carried out, a well or borehole construction built or changed, or a groundwater extraction or boring taken out of service, for a non-classified groundwater extraction or boring (chapter 6.9); the work itself may only be done by a drilling company recognised under VLAREL. The sentence does not name who must ensure this.","evidenceIds":["e2","e3"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Does not apply to an activity that is excluded from the scope of a drilling company under VLAREL art. 6, 7°, a).","evidenceIds":["e2"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","VLAREL art. 6, 7°, a) (the drilling-company discipline and the activities excluded from it) was not read for this record; which activities are excluded stays unknown here. The code of good practice of the same paragraph is in lk-1eae5233-c357-4937-8091-eec7f4db8996 and the prior notice of the supervisor in lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the second sentence of art. 6.9.1.1, first paragraph (recognised drilling company from 1 January 2015, with its exclusion). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2"],"note":"Atomic successor: art. 6.9.1.1, first paragraph, second sentence (recognised drilling company)."}]}
```

## lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e

- inputSha256: `0b56cf62ea856844625f3801e96414262573b3e4194d7b46e3a7693a404bdc45`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 6 (borings for cathodic protection of gas pipelines, version from 1 October 2019): the operator keeps a drilling report drawn up by the executing party, with the administrative data, the boring profile, the layers drilled and the materials and techniques used; the report is delivered digitally in the format of the Databank Ondergrond Vlaanderen","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"The operator (exploitant) of the boring for the cathodic protection of gas pipelines keeps the report; the report is drawn up by the executing party ('dienst uitvoerder').","evidenceIds":["e1","e3"]},"action":{"text":"Keeps a drilling report drawn up by the executing party, describing the administrative data of the boring (client, location, date and so on), the boring profile, the layers drilled and the materials and techniques used; the drilling report is delivered digitally in the format set by the Databank Ondergrond Vlaanderen.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"The digital delivery is met only for data validated under the DOV guidelines (XML files according to the guidelines on http://dov.vlaanderen.be).","evidenceIds":["e5"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The annex does not say how long the report is kept, nor who delivers the digital report or to whom ('worden bezorgd' is passive). The DOV guidelines and website were not consulted. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states point 6 of chapter 5 (drilling report kept by the operator, with its digital DOV format). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 6 (drilling report)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-c13acc08-3737-4e12-88ab-5babd6f4b188, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-c13acc08-3737-4e12-88ab-5babd6f4b188, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-c13acc08-3737-4e12-88ab-5babd6f4b188, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-c13acc08-3737-4e12-88ab-5babd6f4b188)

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

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (context by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-47810989-ee41-4c76-829d-309d24507c3e, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-47810989-ee41-4c76-829d-309d24507c3e, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-47810989-ee41-4c76-829d-309d24507c3e, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-93babcbeab799e994ba730f9 (context by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (cited by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (cited by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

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

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (cited by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (context by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-549852d09f39c1d310b97a3c (context by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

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

### flemish-vlarem-ii-1995 p-53074d115df3ddf2b421fb00 (cited by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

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

### flemish-vlarem-ii-1995 p-f67f4a01cf3861ebc94308f8 (context by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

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

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context by lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-47810989-ee41-4c76-829d-309d24507c3e, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448, lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (cited by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau.
Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden.
Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);
2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B).
Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B
2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum.
```

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (cited by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995 p-e4626697a2ee015858ba56d8 (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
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
5.38.0.1.
5.38.0.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-5bacef40823507a6c9b93887 (cited by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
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
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-ed1410d7f6ed6f3704c159e0 (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
5.41.1.4.
5.41.1.4. (23/02/2017 - ...)
5.41.1.5.
5.41.1.5. (01/03/2009 - ...)
[Afdeling 5.41.2. Inrichtingen voor het chemisch reinigen van textiel]
5.41.2.1.
5.41.2.1. (04/10/2014 - ...)
5.41.2.2.
5.41.2.2. (23/02/2017 - ...)
5.41.2.3.
5.41.2.3. (... - ...)
5.41.2.4.
5.41.2.4. (... - ...)
5.41.2.5.
5.41.2.5. (01/06/2015 - ...)
5.41.2.6.
5.41.2.6. (... - ...)
HOOFDSTUK 5.42. TRANSPORTMIDDELENFABRIEKEN
5.42.0.1.
5.42.0.1. (... - ...)
```

