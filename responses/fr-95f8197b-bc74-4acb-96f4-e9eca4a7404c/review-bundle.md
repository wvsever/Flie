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
  "detail": "run by the remote factory executor at 63ad476181068da9dcf3aa9ad21b80de0c6aab3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 63ad476181068da9dcf3aa9ad21b80de0c6aab3d"
 }
]
```

## lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27

- inputSha256: `c283e50ca000219de1a0a3c50b95b0a4955134aa850fad8595d9039cbfca906f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71a5cd3ca7099c51655d3138 (context), flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (cited), flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (context), flemish-vlarem-ii-1995/p-929c3aa338d66ace8bd0ab40 (context), flemish-vlarem-ii-1995/p-ee3b80a37c4f180be215d694 (cited), flemish-vlarem-ii-1995/p-81d1eea3fd23c10501bab82c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27","kind":"obligation","title":"VLAREM II art. 5.19.2.3.5 (version from 7 September 2009): in installations that impregnate wood in pressure vessels, a post-vacuum must always follow the actual preservation of the wood","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a672e2bbb41219d98cbca47","versionStart":"2009-09-07","quote":"Na de eigenlijke verduurzaming van het hout moet altijd een navacuüm volgen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ee3b80a37c4f180be215d694","quote":"De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling gebeurt in druktoestellen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1a672e2bbb41219d98cbca47","versionStart":"2009-09-07","quote":"ART. 5.19.2.3.5 (vanaf 2009-09-07)"}],"actor":{"text":"Operator of a wood impregnation installation that treats the wood in pressure vessels (VLAREM II, subsection 5.19.2.3).","evidenceIds":["e1","e2"]},"action":{"text":"Always apply a post-vacuum after the actual preservation of the wood.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the treatment takes place in pressure vessels (art. 5.19.2.3.1).","evidenceIds":["e2"]}],"limitations":["Reading of the archived Codex Vlaanderen text of VLAREM II. Installations that dip wood in liquids at atmospheric pressure fall under another subsection (5.19.2.2), which this record does not cover. Permit conditions were not checked. The article does not name the responsible person; the operator is inferred. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-09-07","evidenceIds":["e3","e1"],"note":"Start of the version of art. 5.19.2.3.5 of VLAREM II printed in the Codex Vlaanderen text. The scope article 5.19.2.3.1 has no printed start date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-307e7e57-9e3d-491c-a35d-11b6410f0aef

- inputSha256: `a4e2e60f53c46072d6f9814514025a9c0f86232e5669d78f74110ff44b38be9f`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-307e7e57-9e3d-491c-a35d-11b6410f0aef","kind":"threshold","title":"Flemish low-emission zones, access conditions for category T under the 2023 wording (government decree of 26 February 2016, art. 2 § 1, first paragraph, 3°, as replaced by the decree of 22 September 2023; historical, applicable from 27 April 2024 to 14 December 2025): engine at least stage IIIa from 1 January 2016 to 31 December 2019, at least stage IIIb from 1 January 2020 to 31 December 2025, at least stage IV from 1 January 2026 and at least stage V from 1 January 2028; the stages from 2026 never took effect because the decree of 28 November 2025 replaced § 1 from 15 December 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;"},{"id":"e7","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e11","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."}],"actor":{"text":"Holder or driver of a motor vehicle of category T entering a Flemish LEZ.","evidenceIds":["e2"]},"action":{"text":"Under the 2023 wording, a T vehicle had access to a LEZ if its engine met at least the emission stage for the period concerned.","evidenceIds":["e1","e2"]},"conditions":[{"text":"1 January 2016 to 31 December 2019: at least stage IIIa.","evidenceIds":["e3"]},{"text":"1 January 2020 to 31 December 2025: at least stage IIIb.","evidenceIds":["e4"]},{"text":"Planned, never applied: from 1 January 2026: at least stage IV.","evidenceIds":["e5","e11","e12"]},{"text":"Planned, never applied: from 1 January 2028: at least stage V.","evidenceIds":["e6","e11","e12"]}],"exceptions":[{"text":"T vehicles with a power below 130 kW were always admitted until 31 December 2030 under 4°, l), stated in lk-81e0bab0-38ba-4889-8a90-c2e98896e33e.","evidenceIds":["e8"]}],"timing":[{"text":"This wording applied from 27 April 2024: the decree of 22 September 2023 entered into force six months after publication, and the decree of 26 April 2024 states that the changes enter into force on 27 April 2024.","evidenceIds":["e9","e10"]},{"text":"The decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025.","evidenceIds":["e11","e12"]},{"text":"The 2025 wording keeps for T only stage IIIa to 31 December 2019 and stage IIIb from 1 January 2020 without end date, so the stages IV and V of the 2023 wording never took effect.","evidenceIds":["e11","e7","e12"]}],"limitations":["Successors of lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036: lk-76c807dd-9df4-4d7c-98b5-a226f334174b (categories M and N, art. 2 § 1, first paragraph, 2°), lk-307e7e57-9e3d-491c-a35d-11b6410f0aef (category T, 3°), lk-81e0bab0-38ba-4889-8a90-c2e98896e33e (vehicles always admitted, 4°, points a) to l), with points m) and n) added in 2024) and lk-8ef552e0-68e2-417e-982f-d0d38536c638 (LPG, natural gas, bio-ethanol and hybrid vehicles, second paragraph), all in the 2023 wording.","Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Historical wording: it applied from 27 April 2024 (six months after publication; the date is stated in the preamble of the decree of 26 April 2024) until the decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025. The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 for the always-admitted vehicles); the amending decree of 2023 itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","The emission stages are defined in art. 2 § 6 of the government decree, which is not quoted here. The 2017 wording for T is lk-bffff4e5-fd40-4d86-8b02-deca459886f3.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 wording was not examined. Municipal regulations may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","LR5 improvement 2026-12-25: split from the compound record lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036, which joined the separately numbered points 2°, 3° and 4° and the second paragraph of art. 2 § 1 in the 2023 wording; this record states only the conditions for category T (3°). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the T conditions of the 2023 wording, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e1","e9","e10"],"note":"The decree of 22 September 2023 replaced art. 2 § 1 of the government decree of 26 February 2016. It started six months after its publication; the preamble of the decree of 26 April 2024 and the Codex give 27 April 2024. Stage IIIb already applied before under an earlier wording."},"applicationUntil":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e11","e12","e7"],"note":"Exclusive: 14 December 2025 was the last day. The decree of 28 November 2025 replaced art. 2 § 1 as a whole from 15 December 2025 and has no transitional clause. Stage IIIb stayed the requirement. The wording in force since then is in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a."},"verifiedOn":"2026-12-25"}}
```

## lk-76c807dd-9df4-4d7c-98b5-a226f334174b

- inputSha256: `e4e6921b3fab2729368cf3d22b3c121991f8fa78917a17168c30bed5030dc5fa`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76c807dd-9df4-4d7c-98b5-a226f334174b","kind":"threshold","title":"Flemish low-emission zones, access conditions for categories M and N under the 2023 wording (government decree of 26 February 2016, art. 2 § 1, first paragraph, 2°, as replaced by the decree of 22 September 2023; historical, applicable from 27 April 2024 to 14 December 2025): diesel at least Euro IV/4 (or Euro III/3 with a certified soot filter capturing at least 30%) or petrol or natural gas at least Euro I/1 from 1 March 2016 to 31 December 2019; diesel at least Euro V/5 or petrol or natural gas at least Euro II/2 from 1 January 2020 to 31 December 2025; stricter stages for 2026, 2027, 2028 to 2030, 2031 to 2034 and from 2035 that never took effect because the decree of 28 November 2025 replaced § 1 from 15 December 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;"},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;"},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:"},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;"},{"id":"e18","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;"},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;"},{"id":"e20","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:"},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;"},{"id":"e22","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;"},{"id":"e23","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;"},{"id":"e24","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;"},{"id":"e25","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020:"},{"id":"e26","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e27","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e28","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e29","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."}],"actor":{"text":"Holder or driver of a motor vehicle of category M or N entering a Flemish LEZ.","evidenceIds":["e2"]},"action":{"text":"Under the 2023 wording, an M or N vehicle had access to a LEZ if it met one of the conditions for its fuel and the period concerned.","evidenceIds":["e1","e2"]},"conditions":[{"text":"1 March 2016 to 31 December 2019: diesel at least Euro IV or 4; diesel Euro III or 3 with a soot filter certified by the competent body capturing at least 30% of soot; petrol or natural gas at least Euro I or 1.","evidenceIds":["e3","e4","e5","e6"]},{"text":"1 January 2020 to 31 December 2025: diesel at least Euro V or 5; petrol or natural gas at least Euro II or 2.","evidenceIds":["e7","e8","e9"]},{"text":"Planned, never applied: 1 January to 31 December 2026: M and N diesel at least Euro VI or 6; petrol or natural gas at least Euro III or 3.","evidenceIds":["e10","e11","e12","e28","e29"]},{"text":"Planned, never applied: 1 January to 31 December 2027: M1, M2 and M3 of class III or B and N, diesel at least Euro VI or 6, petrol or natural gas at least Euro III or 3.","evidenceIds":["e13","e14","e15","e28","e29"]},{"text":"Planned, never applied: 1 January 2028 to 31 December 2030: diesel at least Euro 6d for M1, M2 class III or B and N, or at least Euro VI for M2 and M3 class III or B and N; petrol or natural gas at least Euro IV or 4 for M1, M2 and M3 class III or B and N.","evidenceIds":["e16","e17","e18","e19","e28","e29"]},{"text":"Planned, never applied: 1 January 2031 to 31 December 2034: diesel at least Euro VI for M2 and M3 class III or B, N2 and N3, or at least Euro 6d for M2 class III or B, N1 class II or III and N2; petrol or natural gas at least Euro VI or 6 for M1, M2 and M3 class III or B and N.","evidenceIds":["e20","e21","e22","e23","e28","e29"]},{"text":"Planned, never applied: from 1 January 2035: M2 and M3 of class III or class B, N2 and N3 with a petrol, natural gas or diesel engine of at least Euro VIe.","evidenceIds":["e24","e28","e29"]}],"timing":[{"text":"This wording applied from 27 April 2024: the decree of 22 September 2023 entered into force six months after publication, and the decree of 26 April 2024 states that the changes enter into force on 27 April 2024.","evidenceIds":["e26","e27"]},{"text":"The decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025.","evidenceIds":["e28","e29"]},{"text":"The 2025 wording keeps for M and N only the stage from 1 March 2016 to 31 December 2019 and a stage 'from 1 January 2020' without end date, so the stages from 1 January 2026 of the 2023 wording never took effect.","evidenceIds":["e28","e25","e29"]}],"limitations":["Successors of lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036: lk-76c807dd-9df4-4d7c-98b5-a226f334174b (categories M and N, art. 2 § 1, first paragraph, 2°), lk-307e7e57-9e3d-491c-a35d-11b6410f0aef (category T, 3°), lk-81e0bab0-38ba-4889-8a90-c2e98896e33e (vehicles always admitted, 4°, points a) to l), with points m) and n) added in 2024) and lk-8ef552e0-68e2-417e-982f-d0d38536c638 (LPG, natural gas, bio-ethanol and hybrid vehicles, second paragraph), all in the 2023 wording.","Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Historical wording: it applied from 27 April 2024 (six months after publication; the date is stated in the preamble of the decree of 26 April 2024) until the decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025. The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 for the always-admitted vehicles); the amending decree of 2023 itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","Point 1° (motor vehicles outside categories M, N and T are admitted), the always-admitted vehicles of 4° and the fuel and hybrid rule of the second paragraph are not stated here. The 2017 wording for M and N is lk-e0d92153-7351-4c90-af85-44b80950ee16.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 wording was not examined. Municipal regulations may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","LR5 improvement 2026-12-25: split from the compound record lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036, which joined the separately numbered points 2°, 3° and 4° and the second paragraph of art. 2 § 1 in the 2023 wording; this record states only the conditions for categories M and N (2°). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the M and N conditions of the 2023 wording, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e1","e26","e27"],"note":"The decree of 22 September 2023 replaced art. 2 § 1 of the government decree of 26 February 2016. It started six months after its publication; the preamble of the decree of 26 April 2024 and the Codex give 27 April 2024. Diesel Euro V/5 and petrol or gas Euro II/2 already applied before under an earlier wording."},"applicationUntil":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e28","e29"],"note":"Exclusive: 14 December 2025 was the last day. The decree of 28 November 2025 replaced art. 2 § 1 as a whole from 15 December 2025 and has no transitional clause. Those two requirements stayed. The wording in force since then is in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a."},"verifiedOn":"2026-12-25"}}
```

## lk-81e0bab0-38ba-4889-8a90-c2e98896e33e

- inputSha256: `14968cb3a3756cd56ea8a132f434998b1764b4851d9a0b6a99e82a2cae75905a`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (cited), flemish-lez-amendment-decree-2024-04-26/p-69a8bec4e52f5a1823927523 (context), flemish-lez-amendment-decree-2024-04-26/p-47047d7638a6f757253f78fa (cited), flemish-lez-amendment-decree-2024-04-26/p-0f669f562bac441875b87748 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81e0bab0-38ba-4889-8a90-c2e98896e33e","kind":"exception","title":"Flemish low-emission zones, vehicles always admitted under the 2023 wording (government decree of 26 February 2016, art. 2 § 1, first paragraph, 4°, as replaced by the decree of 22 September 2023 and completed by the decree of 26 April 2024; historical, points a) to l) applicable from 27 April 2024 and points m) and n) from 16 May 2024, all to 14 December 2025): regardless of points 1° to 3°, always admitted were electric and hydrogen vehicles, priority vehicles, exceptional vehicles with a valid permit, armed-forces vehicles, vehicles linked to an increased-allowance holder with the special parking card, adapted vehicles for persons with a disability, vehicles of registered caregivers with social benefit where the person cared for or the plate holder lives in the LEZ, vehicles with automatic transmission for card holders with driving-fitness code 10.02 (each of these four for five years), vehicles used under the 2012 decree on transport of persons with a disability, vehicles with an integrated wheelchair system (not certain M2 and M3 classes; five years), mobile cranes, T vehicles below 130 kW until 31 December 2030 and, from the decree of 26 April 2024, vehicles in use for more than thirty years (foreign-registered for five years; Belgian under an art. 4 § 2 plate of the ministerial decree of 23 July 2001)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"a) elektrische voertuigen of door waterstof aangedreven voertuigen;"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"d) de voertuigen van de krijgsmacht;"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;"},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;"},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;"},{"id":"e11","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;"},{"id":"e12","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i)."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;"},{"id":"e15","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e16","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-ac52739bd3a3f411b4e55eb5","versionId":"1503778","versionStart":"2024-05-16","quote":"worden een punt m) en n) toegevoegd, die luiden als volgt:"},{"id":"e17","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-ac52739bd3a3f411b4e55eb5","versionId":"1503778","versionStart":"2024-05-16","quote":"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;"},{"id":"e18","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-ac52739bd3a3f411b4e55eb5","versionId":"1503778","versionStart":"2024-05-16","quote":"n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen."},{"id":"e19","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-47047d7638a6f757253f78fa","versionId":"1503780","versionStart":"2024-05-16","quote":"Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e20","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e21","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e22","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e23","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."}],"actor":{"text":"Holder or driver of a motor vehicle entering a Flemish LEZ that falls under one of the listed groups; for points e) to h) the plate holder or a person at the plate holder's address as specified.","evidenceIds":["e2","e7","e8","e9","e10"]},"action":{"text":"Under the 2023 wording, the listed vehicles had access to a LEZ regardless of points 1°, 2° and 3°.","evidenceIds":["e1","e2"]},"conditions":[{"text":"a) electric or hydrogen-powered vehicles; b) priority vehicles of art. 37 of the Highway Code; c) exceptional vehicles of art. 3 of the royal decree of 2 June 2010 with a valid permit; d) armed-forces vehicles.","evidenceIds":["e3","e4","e5","e6"]},{"text":"e) vehicles whose plate holder, or a person domiciled or in the residence register at the same address, is entitled to an increased allowance and holds the special card of art. 27.4.3 of the Highway Code; access for five years.","evidenceIds":["e7"]},{"text":"f) vehicles adapted for transporting or for being driven by a person with a disability, with an approval of the adaptation by the competent authority, where the plate holder or a person at the holder's address holds the special card of art. 27.4.3 or an equivalent document of art. 27.4.1 of the Highway Code; access for five years.","evidenceIds":["e8"]},{"text":"g) vehicles whose plate holder or a person domiciled at the holder's address is registered as caregiver with social benefit, where the person cared for or the plate holder is domiciled in the LEZ; access for five years.","evidenceIds":["e9"]},{"text":"h) vehicles with automatic transmission where the plate holder or a person domiciled at the holder's address holds the special card or an equivalent document and a driving-fitness certificate stating code 10.02; access for five years.","evidenceIds":["e10"]},{"text":"i) vehicles adapted for transporting persons with a disability used under the decree of 21 December 2012 on the public-service obligation for transport of persons with a disability or severely reduced mobility.","evidenceIds":["e11"]},{"text":"j) vehicles with an integrated system to place the wheelchair with its user in the vehicle, other than vehicles of e), f), g) or i); not granted to M2 and M3 vehicles of class A, body code CV, class I, body codes CE, CF, CG and CH, and class II, body codes CM, CN, CO and CP (art. 1 § 1 of the royal decree of 15 March 1968); access for five years.","evidenceIds":["e12","e13"]},{"text":"k) mobile cranes of art. 1 § 2, 74 of the royal decree of 15 March 1968; l) until 31 December 2030, T vehicles with a power below 130 kW.","evidenceIds":["e14","e15"]},{"text":"Added by art. 1 of the decree of 26 April 2024: m) vehicles not registered in Belgium first put into service more than thirty years ago, access for five years; n) vehicles registered in Belgium under one of the plates of art. 4 § 2 of the ministerial decree of 23 July 2001, if first put into service more than thirty years ago.","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"This wording applied from 27 April 2024: the decree of 22 September 2023 entered into force six months after publication, and the decree of 26 April 2024 states that the changes enter into force on 27 April 2024.","evidenceIds":["e20","e21"]},{"text":"Points m) and n) took effect on publication of the decree of 26 April 2024; Codex dates that version 16 May 2024.","evidenceIds":["e16","e19"]},{"text":"The decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025.","evidenceIds":["e22","e23"]}],"quantities":[{"text":"Five years of access for e), f), g), h), j) and m); T below 130 kW; vehicles over thirty years in m) and n).","evidenceIds":["e7","e8","e9","e10","e13","e15","e17","e18"]}],"limitations":["Successors of lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036: lk-76c807dd-9df4-4d7c-98b5-a226f334174b (categories M and N, art. 2 § 1, first paragraph, 2°), lk-307e7e57-9e3d-491c-a35d-11b6410f0aef (category T, 3°), lk-81e0bab0-38ba-4889-8a90-c2e98896e33e (vehicles always admitted, 4°, points a) to l), with points m) and n) added in 2024) and lk-8ef552e0-68e2-417e-982f-d0d38536c638 (LPG, natural gas, bio-ethanol and hybrid vehicles, second paragraph), all in the 2023 wording.","Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Historical wording: it applied from 27 April 2024 (six months after publication; the date is stated in the preamble of the decree of 26 April 2024) until the decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025. The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 for the always-admitted vehicles); the amending decree of 2023 itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","Registration duties for some of these groups (art. 4 of the government decree) are in other records, for example lk-9e7a2713-91dc-49d1-9ddb-e3ac19d1d7f6; the definitions used in the points (for example caregiver with social benefit) and the Highway Code and royal decrees referred to were not read. Plug-in hybrids are not in this list. The 2017 wording of the list is lk-676dac31-6049-4efc-8015-6664d1c266d2.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 wording was not examined. Municipal regulations may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","LR5 improvement 2026-12-25: split from the compound record lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036, which joined the separately numbered points 2°, 3° and 4° and the second paragraph of art. 2 § 1 in the 2023 wording; this record states only the vehicles always admitted (4°), now with the complete list of points a) to l) and the points m) and n) added in 2024. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the always-admitted vehicles of the 2023 wording, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-05-16","evidenceIds":["e16","e19","e1","e20","e21"],"note":"Latest start among the parts of the list: points m) and n), for vehicles over thirty years old, were added by the decree of 26 April 2024, which started on its publication (art. 3); the Codex gives 16 May 2024. Points a) to l) applied from 27 April 2024, when the decree of 22 September 2023 replaced art. 2 § 1. The Gazette pages are not archived."},"applicationUntil":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e22","e23"],"note":"Exclusive: 14 December 2025 was the last day. The decree of 28 November 2025 replaced art. 2 § 1 as a whole from 15 December 2025 and has no transitional clause. The new § 1 keeps the list of points a) to n); it is in lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3."},"verifiedOn":"2026-12-25"}}
```

## lk-8ef552e0-68e2-417e-982f-d0d38536c638

- inputSha256: `13ee0506e208474d6fe358eb92eabb7048817e1b7420fee6fad2fa439a8ef6bb`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (context), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (cited), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context), flemish-lez-government-decree-2025-11-28/p-dfa4006431711e90e86b8cf9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ef552e0-68e2-417e-982f-d0d38536c638","kind":"definition","title":"Flemish low-emission zones, fuel equivalence under the 2023 wording (government decree of 26 February 2016, art. 2 § 1, second paragraph, as replaced by the decree of 22 September 2023; historical, applicable from 27 April 2024 to 14 December 2025): for the decree, vehicles running on LPG, natural gas or bio-ethanol are treated as vehicles with a petrol engine, and hybrid vehicles get access on the basis of their combustion engine","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e5","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e6","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."},{"id":"e7","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-a354e8a9fef68c3e5fc882bc","versionId":"1535065","versionStart":"2025-12-15","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor."}],"actor":{"text":"No actor: an interpretation rule for applying the access conditions of the government decree.","evidenceIds":["e2"]},"action":{"text":"LPG, natural gas and bio-ethanol vehicles count as petrol vehicles; hybrid vehicles are judged on their combustion engine.","evidenceIds":["e1","e2"]},"timing":[{"text":"This wording applied from 27 April 2024: the decree of 22 September 2023 entered into force six months after publication, and the decree of 26 April 2024 states that the changes enter into force on 27 April 2024.","evidenceIds":["e3","e4"]},{"text":"The decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025.","evidenceIds":["e5","e6"]}],"limitations":["Successors of lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036: lk-76c807dd-9df4-4d7c-98b5-a226f334174b (categories M and N, art. 2 § 1, first paragraph, 2°), lk-307e7e57-9e3d-491c-a35d-11b6410f0aef (category T, 3°), lk-81e0bab0-38ba-4889-8a90-c2e98896e33e (vehicles always admitted, 4°, points a) to l), with points m) and n) added in 2024) and lk-8ef552e0-68e2-417e-982f-d0d38536c638 (LPG, natural gas, bio-ethanol and hybrid vehicles, second paragraph), all in the 2023 wording.","Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Historical wording: it applied from 27 April 2024 (six months after publication; the date is stated in the preamble of the decree of 26 April 2024) until the decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025. The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 for the always-admitted vehicles); the amending decree of 2023 itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","The 2025 wording (in force from 15 December 2025) closes with the same sentence on LPG, natural gas, bio-ethanol and hybrid vehicles, so the rule itself continues; for today use lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 wording was not examined. Municipal regulations may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","LR5 improvement 2026-12-25: split from the compound record lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036, which joined the separately numbered points 2°, 3° and 4° and the second paragraph of art. 2 § 1 in the 2023 wording; this record states only the fuel and hybrid rule (second paragraph). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","evidenceIds":["e2"],"note":"Atomic successor of the compound original: the fuel and hybrid rule of the 2023 wording, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e1","e3","e4"],"note":"The decree of 22 September 2023 replaced art. 2 § 1 of the government decree of 26 February 2016. It started six months after its publication; the preamble of the decree of 26 April 2024 and the Codex give 27 April 2024. How these vehicles were treated before was not examined."},"applicationUntil":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e5","e6","e7"],"note":"Exclusive: 14 December 2025 was the last day. The decree of 28 November 2025 replaced art. 2 § 1 as a whole from 15 December 2025 and has no transitional clause. The new § 1 closes with the same words, so the rule itself continues. The wording in force since then is in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a."},"verifiedOn":"2026-12-25"}}
```

## lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9

- inputSha256: `9a4f672e1d9b83790781781002935b73b124707b86030d6cef8e885f4003cc50`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context), brussels-brudalex-2016/p-bdd18307508ef50e6be87050 (context), brussels-brudalex-2016/p-1ff815e6ea54b2455ddb6842 (cited), brussels-brudalex-2016/p-767ba7273b3597589e6081b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9","kind":"obligation","title":"Brudalex art. 3.7.1 § 2 (sorting of waste listed in chapter 17 of the waste list): the waste holder sorts the waste listed in chapter 17 of the waste list, or transports it or has it transported to a permitted treatment facility for sorting; the exemptions of §§ 3 and 4 refer only to § 1 and do not mention § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Inwerkingtreding : 23 januari 2017"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"§ 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-1ff815e6ea54b2455ddb6842","quote":"Besluit (brussel) van 23-06-2022 gepubliceerd op 29-07-2022"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-1ff815e6ea54b2455ddb6842","quote":"3.7.1; 3.8.2"}],"actor":{"text":"Holder of waste listed in chapter 17 of the waste list, in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Sorts that waste, or transports it or has it transported to a permitted treatment facility for sorting.","evidenceIds":["e1"]},"conditions":[{"text":"No exemption from § 2 is stated: § 3 (building and demolition sites not subject to a declaration or environmental permit) and § 4 (waste arising on board vehicles, trains, aircraft and ships) exempt holders only from § 1, except for sorting hazardous waste; whether § 2 applies to those holders is therefore not lifted by the text.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587 (art. 3.7.1 §§ 1-3); this record holds § 2 only, which the 2022 replacement of § 1 did not change. The sixteen streams of § 1 with the § 3 and § 4 exemptions are lk-cdd56278-f35c-457d-8125-97b9d43531b1. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 23 June 2022 (published 29 July 2022) as the last act changing art. 3.7.1; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decrees themselves are not archived.","The waste list (Commission Decision 2000/532/EC, referred to in Brudalex art. 1.9) is not archived and was not read, so which waste falls under its chapter 17 is not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e1","e4","e5","e6","e7","e8"],"note":"Start of the Brussels waste decree of 1 December 2016 (Brudalex): ten days after its publication (art. 5.7 § 1), 23 January 2017 according to the Justel header. The only decree in the archived amendment list that names art. 3.7.1 is that of 23 June 2022, and the Justel note places its change in § 1 only. §§ 2, 3 and 4 are therefore read as original text. The amending decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.1 § 2 (chapter 17 waste sorted or taken to a sorting facility)."}]}
```

## lk-cdd56278-f35c-457d-8125-97b9d43531b1

- inputSha256: `d6401cb17b11e088d65059bce91bf562fa1d69472f611043d6ab478bdfcfb380`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-da344e4a8db687faaa2292fa (context), brussels-brudalex-2016/p-3e7cb22a324b8c7f6f9c008c (cited), brussels-brudalex-2016/p-8a8c23d6a792ded19845b76e (cited), brussels-brudalex-2016/p-8965177a059f3d222a656328 (cited), brussels-brudalex-2016/p-cba703c6d50ca7b1812ef74d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cdd56278-f35c-457d-8125-97b9d43531b1","kind":"obligation","title":"Brudalex art. 3.7.1 §§ 1, 3 and 4 (separate collection of non-household waste, § 1 in the wording of the decree of 23 June 2022): under art. 19 of the waste ordinance, the holder of non-household waste sorts sixteen listed streams (PMD packaging, paper and cardboard, packaging glass, bio-waste, hazardous waste, extended-producer-responsibility waste and used cooking oil, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film, plastic strapping, animal by-products, infectious care waste and rubble); holders of waste from building and demolition sites that need no declaration or environmental permit, and holders of waste arising on board vehicles, trains, aircraft and ships, are exempt from § 1 except for sorting hazardous waste; under art. 3.7.2 the streams may be collected in the same container or vehicle if kept apart in separate receptacles","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-3e7cb22a324b8c7f6f9c008c","quote":"1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;\n2. afvalstoffen van papier en karton, droog en proper;\n3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;\n4. bioafval bestaande uit volgende fracties:\na) biologisch afbreekbaar tuin- en parkafval;\nb) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;\n5. gevaarlijke afvalstoffen;\n6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;\n7. textielafvalstoffen;\n8. metaalafvalstoffen;\n9. houtafvalstoffen;\n10. afvalstoffen van harde kunststoffen;\n11. afvalstoffen van geëxpandeerd polystyreen;\n12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;\n13. afvalstoffen van plastic spanbanden;\n14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;\n15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;\n16. puin]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-8a8c23d6a792ded19845b76e","quote":"§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1"},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-8965177a059f3d222a656328","quote":"(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Holder of non-household waste in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Sorts the listed streams: PMD packaging without contents of at most 8 litres, dry and clean paper and cardboard, colourless and coloured packaging glass, bio-waste (garden and park waste; food and kitchen waste of offices, restaurants, wholesale, canteens, catering and shops and similar food-industry waste), hazardous waste, waste to be collected separately under extended producer responsibility and used cooking oils and fats, textiles, metals, wood, hard plastics, expanded polystyrene, plastic film other than PMD, plastic strapping, animal by-products, infectious care waste, and rubble.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Art. 3.7.2 (in force 1 August 2025 per the archived note): the streams of art. 3.7.1 § 1 collected in the Brussels-Capital Region may be gathered in the same container or the same vehicle, provided they are kept apart in separate receptacles.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"The holder of waste produced on building and demolition sites that are not subject to a declaration or an environmental permit under the permits ordinance is not subject to § 1, except for sorting hazardous waste (§ 3).","evidenceIds":["e4"]},{"text":"The holder of waste arising on board vehicles, trains, aircraft and ships is not subject to § 1, except for sorting hazardous waste (§ 4).","evidenceIds":["e6"]}],"timing":[{"text":"The archived note after the article gives 8 August 2022 as the entry into force of § 1 as replaced by the decree of 23 June 2022 (art. 1.29); whether every listed stream applied from that day is not established on the archived text (see legalValidity).","evidenceIds":["e5"]}],"quantities":[{"text":"PMD stream covers empty packaging of at most 8 litres.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587 (art. 3.7.1 §§ 1-3); this record holds § 1 with the § 3 and § 4 exemptions, which refer only to § 1. The chapter 17 rule of § 2 is lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9. Added § 4 (vehicles) and art. 3.7.2 (same container if kept apart). The amending decree of 23 June 2022 with its own start and transitional clauses is not archived, so whether one of the listed streams started later than 8 August 2022 is not established. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Its amendment list names the decree of 23 June 2022 (published 29 July 2022) as the last act changing art. 3.7.1; the decree of 17 September 2026 changes only arts. 3.8.7 and 3.8.10 to 3.8.12. The amending decrees themselves are not archived.","Which building and demolition sites are subject to a declaration or permit is set by the classification list (rubric 28 for worksites; separate proposition) and was not verified here. Art. 19 of the waste ordinance is held by lk-42fec2de-ed96-4293-afd9-a796190dd23a.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e8","e5"],"note":"Latest start among the parts this record states: art. 3.7.2 (streams in one container or vehicle) has its present wording from 1 August 2025. § 1 with the sixteen streams was replaced by art. 1.29 of the decree of 23 June 2022 from 8 August 2022; §§ 3 and 4 are older. The decrees of 23 June 2022 and 24 October 2024 are not archived; the dates are those in the Justel notes, and a separate start for single streams was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text updated to 13 February 2025; the decree of 17 September 2026 does not change this article. Later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-c0f6f808-56e7-46fb-bf63-0cfbacaea587","evidenceIds":["e1"],"note":"Atomic successor: art. 3.7.1 § 1 with the § 3 and § 4 exemptions (sixteen streams for holders of non-household waste)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-vlarem-ii-1995 p-929c3aa338d66ace8bd0ab40 (context by lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27)

```text
ART. 5.19.2.2.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling bestaat in het indompelen in vloeistoffen bij atmosferische druk.
```

### flemish-vlarem-ii-1995 p-ee3b80a37c4f180be215d694 (cited by lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27)

```text
ART. 5.19.2.3.1. (vanaf )
De bepalingen van deze subafdeling zijn van toepassing op de houtdrenkingsinstallaties waarbij de behandeling gebeurt in druktoestellen.
```

### flemish-vlarem-ii-1995 p-81d1eea3fd23c10501bab82c (context by lk-1a672e2b-bb41-419d-a8cb-ca47a7c49b27)

```text
ART. 5.20.4.2.1. (vanaf )
[Voor inrichtingen bedoeld in subrubriek 20.3.5 van de indelingslijst, gelden de bepalingen van hoofdstuk 5.30. (verv. B.V.R. 21 maart 2003, art. 3, I: 11 augustus 2003) ]
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020 tot en met 31 december 2025: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
c) vanaf 1 januari 2026 tot en met 31 december 2026: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
d) vanaf 1 januari 2027 tot en met 31 december 2027: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI of 6;
2) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm III of 3;
e) vanaf 1 januari 2028 tot en met 31 december 2030: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
```

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
2) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm IV of 4;
f) vanaf 1 januari 2031 tot en met 31 december 2034: een van de volgende soorten motorvoertuigen:
1) motorvoertuigen van de categorie M2, klasse III of B, de categorie M3, klasse III of B, de categorie N2 en de categorie N3 waarvan de dieselmotor ten minste voldoet aan Euronorm VI;
2) motorvoertuigen van de categorie M2, klasse III of B, van de categorie N1, klasse II of III en van de categorie N2 waarvan de dieselmotor ten minste voldoet aan Euronorm 6d;
3) motorvoertuigen van de categorie M1, de categorie M2, klasse III of B, de categorie M3, klasse III of B en de categorie N waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm VI of 6;
g) vanaf 1 januari 2035: motorvoertuigen van de categorie M2, klasse III of klasse B, de categorie M3, klasse III of klasse B, de categorie N2 en de categorie N3 waarvan de benzine-, aardgas- of dieselmotor ten minste voldoet aan Euronorm VIe;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;
d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
```

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De voormelde afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.”
2° in paragraaf 3, 4°, wordt de tabel vervangen door wat volgt:
“
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
”;
3° aan paragraaf 5 wordt de volgende zin toegevoegd:
“Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.”;
4° paragraaf 6 wordt vervangen door wat volgt:
```

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, § 1, eerste lid, en § 2, tweede lid.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies (KS/2025003362) gegeven op 17 september 2025.
- De Raad van State heeft advies 78.245/1 gegeven op 22 oktober 2025.
Motivering
Dit besluit is gebaseerd op de volgende motieven:
- Op basis van de huidige luchtkwaliteitsnormen is in het regeerakkoord opgenomen dat het wettelijk kader niet verder verstrengt dan de voorwaarden die op 1 september 2023 van kracht waren.
- De lokale overheden kunnen zelf bepalen aan welke voertuigen ze een individuele toelating toekennen om af te wijken van de toelatingsvoorwaarden in de LEZ.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 6 september 2019, 22 september 2023 en 26 april 2024, wordt paragraaf 1 vervangen door wat volgt:
"§ 1. Ter uitvoering van artikel 4, § 1, van het decreet van 27 november 2015 is de toegang tot een LEZ toegestaan voor de voertuigen die vallen onder een of meer van de volgende categorieën:
1° de motorvoertuigen die niet behoren tot de motorvoertuigen van categorie M, N of T;
2° de motorvoertuigen van de categorie M en N die voldoen aan de volgende voorwaarden:
a) vanaf 1 maart 2016 tot en met 31 december 2019:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm IV of 4;
2) motorvoertuigen waarvan de dieselmotor voldoet aan Euronorm III of 3, op voorwaarde dat die voertuigen uitgerust zijn met een roetfilter die de bevoegde instantie heeft gecertificeerd en die minstens 30% van het roet opvangt;
3) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm I of 1;
b) vanaf 1 januari 2020:
1) motorvoertuigen waarvan de dieselmotor ten minste voldoet aan Euronorm V of 5;
2) motorvoertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan Euronorm II of 2;
3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2016 tot en met 31 december 2019: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;
b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;
4° in afwijking van punt 1°, 2° en 3° zijn al de volgende voertuigen altijd toegelaten:
a) elektrische voertuigen of door waterstof aangedreven voertuigen;
b) de prioritaire voertuigen, vermeld in artikel 37 van de Wegcode;
c) uitzonderlijke voertuigen als vermeld in artikel 3 van het koninklijk besluit van 2 juni 2010 betreffende het wegverkeer van uitzonderlijke voertuigen, die beschikken over een geldige vergunning;
d) de voertuigen van de krijgsmacht;
e) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op hetzelfde adres als de titularis van de nummerplaat, recht heeft op een verhoogde tegemoetkoming en houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De toegang geldt voor vijf jaar;
```

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
f) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap of voor het besturen door een persoon met een handicap, waarvoor de bevoegde overheidsinstantie een goedkeuring van de aanpassing van een voertuig heeft afgeleverd, en waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is of in het verblijfsregister opgenomen is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode. De toegang geldt voor vijf jaar;
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, § 2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, § 2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.".
```

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
“§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.”.
```

### flemish-lez-amendment-decree-2023-09-22 p-6be11df4baecf4b4f56119f9 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
De gemeenten bevestigen het ingaan van nieuwe voorwaarden vermeld in art.2, 1°, 2° en 3° zoals bepaald in art.3, §2 van het Decreet betreffende lage-emissiezones.
```

### flemish-lez-amendment-decree-2023-09-22 p-a054d158df4241ca25d91d1a (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2023-09-22 p-21b3c77baf83c0c2aa412be5 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
De Vlaamse minister, bevoegd voor omgeving, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2024-04-26 p-4636eb36b2602903b8cccd3a (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 november 2015 betreffende lage-emissiezones, artikel 4, §1, artikel 5, gewijzigd bij de decreten van 8 juni 2018 en 7 december 2018, artikel 8, vervangen bij het decreet van 3 mei 2019, en artikel 10, gewijzigd bij het decreet van 3 mei 2019.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 maart 2024.
- De Raad van State heeft spoedeisend advies gegeven op 26 april 2024 omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden. Om te vermijden dat er boetes uitgeschreven worden aan eigenaars van oldtimers die vanaf 27 april 2024 12 keer per jaar tegen betaling de lage emissiezone kunnen binnenrijden, is een aanpassing van het besluit op korte termijn nodig..
Motivering
Dit besluit is gebaseerd op het volgende motief:
- oldtimers die ouder dan dertig jaar zijn, toelaten in de lage-emissiezones in Vlaanderen.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-lez-amendment-decree-2024-04-26 p-ac52739bd3a3f411b4e55eb5 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:
"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;
n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef, lk-76c807dd-9df4-4d7c-98b5-a226f334174b, lk-81e0bab0-38ba-4889-8a90-c2e98896e33e, lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2024-04-26 p-69a8bec4e52f5a1823927523 (context by lk-81e0bab0-38ba-4889-8a90-c2e98896e33e)

```text
In artikel 4, §1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 6 september 2019 en gewijzigd bij het besluit van de Vlaamse Regering van 22 september 2023, wordt het eerste lid vervangen door wat volgt:
“Ter uitvoering van artikel 4, §1, van het decreet van 27 november 2015 is de registratie verplicht voor de volgende voertuigen:
1° buitenlandse voertuigen die vallen onder categorie M, N of T en die voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 1° tot en met 4°, a), en 4°, m), van dit besluit;
2° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, e), f), g), h) en j), als ze niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 2°, en 4°, a), van dit besluit;
3° tot en met 31 december 2030 voor de voertuigen van categorie T met een vermogen lager dan 130 kW die niet voldoen aan de toegangsvoorwaarden, vermeld in artikel 2, §1, eerste lid, 3°, b) tot en met d), van dit besluit;
4° de voertuigen, vermeld in artikel 2, §1, eerste lid, 4°, n), van dit besluit.”.
```

### flemish-lez-amendment-decree-2024-04-26 p-47047d7638a6f757253f78fa (cited by lk-81e0bab0-38ba-4889-8a90-c2e98896e33e)

```text
Dit besluit treedt in werking op de datum van de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2024-04-26 p-0f669f562bac441875b87748 (context by lk-81e0bab0-38ba-4889-8a90-c2e98896e33e)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### flemish-lez-government-decree-2025-11-28 p-dfa4006431711e90e86b8cf9 (context by lk-8ef552e0-68e2-417e-982f-d0d38536c638)

```text
Artikel 3 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, wordt vervangen door wat volgt:
"Art. 3. Bij de onderwerping aan voorwaarden voor toegang tot een LEZ ter uitvoering van artikel 4, § 2, van het decreet van 27 november 2015 gelden de volgende bepalingen:
1° de toegangsvoorwaarden worden gedifferentieerd op basis van de emissie van de voertuigen, waarbij voertuigen met hogere emissies aan strengere voorwaarden worden onderworpen. Er kan op die verplichting een uitzondering gemaakt worden voor ceremonieel vervoer, voor voertuigen die door hun bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust voor toezicht, controle, onderhoud van infrastructuur en installaties van algemeen belang, en voor voertuigen die, door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties of voor reddingsoperaties;
2° een individuele toelating voor een voertuig wordt altijd in de tijd beperkt tot maximaal een jaar en is hernieuwbaar;
3° met behoud van de toepassing van punt 2° kan aan alle voertuigen voor maximaal twaalf dagen per jaar een LEZ-dagpas toegekend worden. Bij de toekenning van een LEZ-dagpas is geen verdere differentiatie op basis van emissies vereist;
4° de gemeenten bepalen de verdere toekenningsvoorwaarden van een individuele toelating en van de LEZ-dagpas. Bij de toekenning van een individuele toelating, vermeld in punt 2°, houdt de gemeente rekening met een mogelijk beperkte financiële draagkracht van de titularis van de nummerplaat. Er is sprake van een beperkte financiële draagkracht als de titularis recht heeft op een verhoogde tegemoetkoming.
Als een voertuig een LEZ betreedt zonder voorafgaande individuele toelating, kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.".
```

### brussels-brudalex-2016 p-da344e4a8db687faaa2292fa (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
1. een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 8 van titel IV heeft voldaan, met uitzondering van een gerecycleerd granulaat in een tijdelijke toepassing zoals bedoeld in artikel 4.8.1 § 4;
2. een grond die of een gerecycleerd granulaat dat aan de verplichtingen van hoofdstuk 9 van titel IV heeft voldaan.
§ 2. Gerecycleerde granulaten en gronden die niet zijn gebruikt in overeenstemming met het granulaten- of grondbeheerrapport voor de betrokken partij opgesteld door de uitbater van de breker, verliezen de einde-afvalfase.]1
----------
(1)<BESL 2024-10-24/16, art. 1.15, 006; Inwerkingtreding : 13-08-2027>
HOOFDSTUK 7. - Gescheiden inzameling van afvalstoffen andere dan huishoudelijke
```

### brussels-brudalex-2016 p-3e7cb22a324b8c7f6f9c008c (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.7.1.§ 1.[1 . Conform artikel 19 van de ordonnantie afvalstoffen sorteert de afvalstoffenhouder van andere dan huishoudelijke afvalstoffen de volgende stromen:
1. afvalstoffen van PMD-verpakkingen zonder inhoud met een maximumvolume van 8 liter: plastic verpakkingen, metalen verpakkingen en drankkartons;
2. afvalstoffen van papier en karton, droog en proper;
3. afvalstoffen van kleurloos en gekleurd verpakkingsglas;
4. bioafval bestaande uit volgende fracties:
a) biologisch afbreekbaar tuin- en parkafval;
b) levensmiddelen- en keukenafval van kantoren, restaurants, groothandel, kantines, cateringfaciliteiten en winkels en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
5. gevaarlijke afvalstoffen;
6. afvalstoffen die selectief ingezameld moeten worden in het kader van de uitgebreide producentenverantwoordelijkheid conform titel II van dit besluit en de afgewerkte voedingsolie en -vetten;
7. textielafvalstoffen;
8. metaalafvalstoffen;
9. houtafvalstoffen;
10. afvalstoffen van harde kunststoffen;
11. afvalstoffen van geëxpandeerd polystyreen;
12. afvalstoffen van plasticfolie andere dan de afvalstoffen bedoeld in punt 1;
13. afvalstoffen van plastic spanbanden;
14. dierlijke bijproducten, andere dan de afvalstoffen bedoeld in punten 4 en 6, volgens de bepalingen van hoofdstuk 5 van titel IV;
15. risicohoudende afvalstoffen van de zorg, volgens de bepalingen van hoofdstuk 7 van titel IV;
16. puin]1.
§ 2. De afvalstoffenhouder sorteert de afvalstoffen opgenomen in hoofdstuk 17 van de lijst van afvalstoffen of vervoert ze of laat ze vervoeren naar een toegelaten verwerkingsinrichting voor uitsortering.
```

### brussels-brudalex-2016 p-8a8c23d6a792ded19845b76e (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
§ 3. De houder van afvalstoffen geproduceerd op bouw- en afbraakwerven die niet meldings- of milieuvergunningsplichtig zijn in de zin van de ordonnantie milieuvergunningen, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
§ 4. De houder van afvalstoffen die aan boord van voertuigen, treinen, vliegtuigen en schepen zijn ontstaan, is niet onderworpen aan de bepalingen van § 1 met uitzondering van de sortering van de gevaarlijke afvalstoffen.
----------
(1)<BESL 2022-06-23/14, art. 1.29, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-8965177a059f3d222a656328 (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9, lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.7.2.[1 De verschillende afvalstromen bedoeld in artikel 3.7.1 § 1 en ingezameld in het Brussels Hoofdstedelijk Gewest, mogen in dezelfde container of in hetzelfde vervoersmiddel verzameld worden, voor zover deze stromen van elkaar gescheiden worden in verschillende houders.]1
----------
(1)<BESL 2024-10-24/16, art. 1.17, 006; Inwerkingtreding : 01-08-2025>
HOOFDSTUK 8. - Verbranding van afvalstoffen
Afdeling 1. - Het energetisch rendement
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-brudalex-2016 p-bdd18307508ef50e6be87050 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Gelet op de verordening (EG) nr. 1013/2006 van het Europees parlement en de raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
Gelet op het advies van de Inspectie van Financiën, gegeven op 2/05/2016;
Gelet op het akkoord van de Minister van Begroting uitgebracht op 2/06/2016 ;
Gelet op de uitgevoerde gender test zoals opgelegd door artikel 3 van de ordonnantie van 29 maart 2012 houdende de integratie van de genderdimensie in de beleidslijnen van het Brussels Hoofdstedelijk Gewest;
Gelet op het advies van de Raad voor het Leefmilieu voor het Brussels Hoofdstedelijk Gewest, gegeven op 29 juni 2016;
Gelet op het advies van de Economische en Sociale Raad voor het Brussels Hoofdstedelijk Gewest, gegeven op 7 juli 2016;
Gelet op advies nr. 60/161/1 van de Raad van State, gegeven op 28 oktober 2016 met toepassing van artikel 84, § 1, 1ste lid, 1° van de gecoördineerde wetten op de Raad van State;
Op voorstel van de Minister van Leefmilieu;
Na beraadslaging,
Besluit :
```

### brussels-brudalex-2016 p-1ff815e6ea54b2455ddb6842 (cited by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
Wijziging(en)
Besluit (brussel) van 17-09-2026 gepubliceerd op 30-11-2026
Gewijzigde artikelen :
3.8.7; 3.8.10; 3.8.11; 3.8.12
Besluit (brussel) van 24-10-2024 gepubliceerd op 13-02-2025
Gewijzigde artikelen :
1.1; 1.4; 1.5; 1.7; 1.10.3; 1.10.6; 1.10.7; 1.10.8; 1.10.9; 1.11.2; 1.11.6; 1.12.1; 3.1.5; 3.6.3; 3.6.2; 3.7.2; 3.9.2; 4.8.1; 4.8.2; 4.8.3; 4.8.4; 4.8.5; 4.8.6; 4.8.7; 4.8.8; 4.8.9; 4.8.10; 4.8.11; 4.8.12; 4.8.13; 4.8.14; 4.8.15; 4.8.16; 4.8.17; 4.8.18; 4.8.19; 4.8.20; 4.8.21; 4.8.22; 4.8.23; 4.8.24; 4.8.25; 4.8.26; 4.8.27; 4.8.28; 4.8.29; 4.8.30; 4.9.1; 4.9.2; 4.9.3; 4.9.4; 4.9.5; 4.9.6; 4.9.7; 4.9.8; 4.9.9; 4.9.10; 4.9.11; 4.9.12; 4.9.13
Gewijzigde artikelen :
4.9.14; 4.9.15; 4.9.16; 4.9.17; 4.9.18; 4.9.19; 4.9.20; 4.9.21; 4.9.22; 4.9.23
Gewijzigd artikel :N
Besluit (brussel) van 23-06-2022 gepubliceerd op 29-07-2022
Gewijzigde artikelen :
1.1; 1.2; 1.4; 1.5; 1.6; 1.7; 1.8; 1.10.1-1.12.1; 2.1.1; 2.2.2; 2.2.14; 2.3.1; 2.4.46; 2.4.68-2.4.82; 3.1.1; 3.1.2; 3.1.3; 3.1.4; 3.1.5; 3.2.1; 3.3.3; 3.4.2; 3.5.4; 3.5.9; 3.5.15; 3.5.18-3.5.19; 3.7.1; 3.8.2; 3.9.1-3.9.26; 4.1.2; 4.1.3; 4.1.6; 4.1.13; 4.5.1-4.5.17; 4.6.3; N
Ordonnantie (brussel) van 06-05-2021 gepubliceerd op 12-05-2021
Gewijzigd artikel :1.1
Besluit (brussel) van 06-06-2019 gepubliceerd op 05-08-2019
Gewijzigde artikelen :
1.1; 2.4.49; 2.4.66
Besluit (brussel) van 25-04-2019 gepubliceerd op 20-05-2019
Gewijzigde artikelen :
```

### brussels-brudalex-2016 p-767ba7273b3597589e6081b1 (context by lk-c3f4d968-00b7-4d56-94cd-a3daccbd17d9)

```text
3.8.2-3.8.12; N
```

### brussels-brudalex-2016 p-cba703c6d50ca7b1812ef74d (context by lk-cdd56278-f35c-457d-8125-97b9d43531b1)

```text
Art. 3.8.1. De waarde van de energie-efficiëntieformule, zoals bedoeld in voetnoot (*) van bijlage II van de ordonnantie afvalstoffen wordt vermenigvuldigd met een klimaatcorrectiefactor (CCF), zoals bepaald in bijlage 11.
Afdeling 2. [1 - Belasting op het verbranden van afvalstoffen]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
Onderafdeling 1. [1 - Definities]1
----------
(1)<Ingevoegd bij BESL 2019-04-25/24, art. 1, 002; Inwerkingtreding : 30-05-2019>
```

