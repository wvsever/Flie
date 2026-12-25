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
  "seconds": 16.0,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.0,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 }
]
```

## lk-43408afd-584e-4eac-81bd-cc1ace4fd191

- inputSha256: `0648d11d5a3671b4e13cf66652c0e743b1ff1fe94053ec229e10bf312aff4d84`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43408afd-584e-4eac-81bd-cc1ace4fd191","kind":"prohibition","title":"VLAREM II art. 5.53.6.1.3 § 3, first sentence (subrubric 53.2 dewatering, version from 8 April 2025): unless the environmental permit states otherwise, the part of the dewatering water that is not returned underground may be put to useful use, except the water from dewatering filters or extraction points lying wholly or partly on, or less than 20 m from, a parcel that meets at least one of four conditions: 1° it belongs to risk land (risicogrond) under the Soil Decree of 27 October 2006, unless a decree soil investigation under the VLAREBO decision of 14 December 2007 was carried out for the risk activity concerned; 2° a decree soil investigation under that VLAREBO decision was carried out for it; 3° a damage incident (schadegeval) as referred to in the VLAREBO decision of 27 October 2006 occurred on it; 4° the government has set conditions or restrictive measures on groundwater use for at least part of it because of the suspected or proven presence of pollutants","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded impersonally and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"May put the part of the dewatering water not returned underground to useful use; does not put to useful use the water from dewatering filters or extraction points wholly or partly on, or less than 20 m from, a parcel meeting at least one of conditions 1° to 4°.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities. Rubric 53.2 (annex 1, version from 3 November 2026) includes returning dewatering water underground and useful use up to at most 5000 m³ of dewatering water a year.","evidenceIds":["e1","e7"]},{"text":"The parcel meets at least one of the four conditions (minstens een van de volgende voorwaarden): 1° risk land under the Soil Decree of 27 October 2006 without a decree soil investigation for the risk activity concerned; 2° a decree soil investigation under the VLAREBO decision of 14 December 2007 was carried out for the parcel; 3° a damage incident as referred to in the VLAREBO decision of 27 October 2006 occurred on the parcel; 4° government conditions or restrictive measures on groundwater use apply to at least part of the parcel because of suspected or proven pollutants.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Unless the environmental permit for the operation of the classified installation or activity states otherwise.","evidenceIds":["e4"]},{"text":"The proviso in 1° (a decree soil investigation was carried out for the risk activity concerned) applies to condition 1° only; condition 2° separately covers a parcel for which a decree soil investigation was carried out.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e6"]}],"quantities":[{"text":"Exclusion distance: filters or extraction points wholly or partly on the parcel, or at a distance of less than 20 m from it (minder dan 20 meter).","evidenceIds":["e4"]},{"text":"Rubric 53.2 includes useful use up to at most 5000 m³ of dewatering water a year.","evidenceIds":["e7"]}],"limitations":["Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities. The full rubric 53.2 and its classes are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9. § 3 itself sets no volume limit; whether useful use above 5000 m³ a year falls under another rubric or needs another permit was not researched.","Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","Useful use is step 2 of the dewatering cascade of § 1 (lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c). The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","The Soil Decree, the VLAREBO decisions and the government measures referred to in 1° to 4° were not read; what counts as risk land, a decree soil investigation or a damage incident follows from those texts. The soil status of a parcel comes from the soil registers, which Flie does not hold; Flie must not infer it.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e1","e4","e5"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1","e7"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification is stated in the target."}]}
```

## lk-5e135bd3-7916-4d34-b943-f86b48c7016a

- inputSha256: `6dd2daae4b2d59c884bd1532b15a57c36e948e9b9e1c970c10ae8932cd65d0e4`
- dependencyDigests: `{"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20": "2d108c8ad14d8469ec8ce2d543ce837fb895503af392476c1c5ae37cb34912e0"}`
- passages: flemish-vlarem-ii-1995/p-35dde60243971620ec7f2878 (context), flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (cited), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (cited), flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-49d7101e816df36556b85cd6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2973c5eaed66ca4a36073450 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-37f9987095d3a082fcaec4b6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4e571e4b993a7b35a5243af9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-262753c76ea263c435b3da72 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ed92cc1e1a696c6c2c8891ad (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6dc65ca762d819d0660b58fc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a249681be0da670d987ce75 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8e1245ccf55aecae0323775 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e135bd3-7916-4d34-b943-f86b48c7016a","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 4, second sentence (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): in an installation within art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 insofar as vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory; not spraying directly linked to new-vehicle production in the same installation), cleaning cloths soaked with organic solvents are kept in closed containers after use","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93babcbeab799e994ba730f9","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9901f32affe21d748a0012f5","versionStart":"2006-08-01","quote":"Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2973c5eaed66ca4a36073450","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-262753c76ea263c435b3da72","versionStart":"2006-08-01","quote":"Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9a249681be0da670d987ce75","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1): an installation of subrubric 59.3, 2°, of the classification list, or of subrubric 4.3 insofar as it coats vehicles or vehicle parts as part of their repair, protection or decoration outside the factory; not where the spraying is directly linked to the production of new vehicles in the same installation. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Keeps cleaning cloths soaked with organic solvents in closed containers after use.","evidenceIds":["e2"]},"conditions":[{"text":"The installation falls within subsection 5.4.3.2 under art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 with the activity of coating vehicles or vehicle parts as part of their repair, protection or decoration outside the factory); the subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e4"]},{"text":"The cloths are soaked with organic solvents and have been used.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not where the spraying activities are directly linked to the production of new vehicles in the same installation.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e1","e5","e6","e7"]}],"limitations":["Source: VLAREM II, Codex Vlaanderen plain-text copy, and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 5.4.3.2.4 (version from 1 August 2006) and art. 5.4.3.2.1 (version from 7 September 2009) with no end date and the same wording. The Belgian Official Gazette text and the classification-list text of subrubrics 59.3, 2°, and 4.3 were not read.","Applicability: a sectoral condition for vehicle-refinishing installations only. It is not a general duty for other users of solvent-containing products, such as painting on a construction site; a construction company is concerned only if it operates such an installation. The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20.","The other sentence of § 4 is stated in lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6. §§ 1 to 3 of the article are in other records.","LR5 improvement 2026-12-25: split from lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04, which stated both sentences of art. 5.4.3.2.4 § 4 without the article number or the subsection scope; this record states one sentence with the scope of art. 5.4.3.2.1. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.4.3.2.4 § 4."},{"type":"DEPENDS_ON","target":"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20","evidenceIds":["e3"],"note":"Art. 5.4.3.2.1 sets the installations to which subsection 5.4.3.2, and so this paragraph, applies; the target states that scope."}]}
```

## lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6

- inputSha256: `0e26aa1bfd3910d6ae83ba64e99b6fc0a7ce6dc1c6c7921b4e003c4b04db79db`
- dependencyDigests: `{"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20": "2d108c8ad14d8469ec8ce2d543ce837fb895503af392476c1c5ae37cb34912e0"}`
- passages: flemish-vlarem-ii-1995/p-35dde60243971620ec7f2878 (context), flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (cited), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (cited), flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-49d7101e816df36556b85cd6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2973c5eaed66ca4a36073450 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-37f9987095d3a082fcaec4b6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-4e571e4b993a7b35a5243af9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-262753c76ea263c435b3da72 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-ed92cc1e1a696c6c2c8891ad (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-6dc65ca762d819d0660b58fc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9a249681be0da670d987ce75 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8e1245ccf55aecae0323775 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 4, first sentence (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): in an installation within art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 insofar as vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory; not spraying directly linked to new-vehicle production in the same installation), receptacles containing solvent-containing products or waste are kept tightly closed","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93babcbeab799e994ba730f9","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9901f32affe21d748a0012f5","versionStart":"2006-08-01","quote":"§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2973c5eaed66ca4a36073450","versionStart":"2006-08-01","quote":"ART. 5.4.3.2.4. (vanaf 2006-08-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-262753c76ea263c435b3da72","versionStart":"2006-08-01","quote":"§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9a249681be0da670d987ce75","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1): an installation of subrubric 59.3, 2°, of the classification list, or of subrubric 4.3 insofar as it coats vehicles or vehicle parts as part of their repair, protection or decoration outside the factory; not where the spraying is directly linked to the production of new vehicles in the same installation. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Keeps receptacles that contain solvent-containing products or waste tightly closed.","evidenceIds":["e2"]},"conditions":[{"text":"The installation falls within subsection 5.4.3.2 under art. 5.4.3.2.1 (subrubric 59.3, 2°, or subrubric 4.3 with the activity of coating vehicles or vehicle parts as part of their repair, protection or decoration outside the factory); the subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Not where the spraying activities are directly linked to the production of new vehicles in the same installation.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e1","e5","e6","e7"]}],"limitations":["Source: VLAREM II, Codex Vlaanderen plain-text copy, and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 5.4.3.2.4 (version from 1 August 2006) and art. 5.4.3.2.1 (version from 7 September 2009) with no end date and the same wording. The Belgian Official Gazette text and the classification-list text of subrubrics 59.3, 2°, and 4.3 were not read.","Applicability: a sectoral condition for vehicle-refinishing installations only. It is not a general duty for other users of solvent-containing products, such as painting on a construction site; a construction company is concerned only if it operates such an installation. The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20.","The other sentence of § 4 is stated in lk-5e135bd3-7916-4d34-b943-f86b48c7016a. §§ 1 to 3 of the article are in other records.","LR5 improvement 2026-12-25: split from lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04, which stated both sentences of art. 5.4.3.2.4 § 4 without the article number or the subsection scope; this record states one sentence with the scope of art. 5.4.3.2.1. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04","evidenceIds":["e2"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.4.3.2.4 § 4."},{"type":"DEPENDS_ON","target":"lk-e8e9ccdb-c348-4429-b339-e048b8d51c20","evidenceIds":["e3"],"note":"Art. 5.4.3.2.1 sets the installations to which subsection 5.4.3.2, and so this paragraph, applies; the target states that scope."}]}
```

## lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14

- inputSha256: `5e0f7c050abc2bfc3ec0f1ed78b31058d76921169df2d9e710a5e6bd5d494627`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-65f639a1b1ec43407f768e65 (cited), flemish-vlarem-ii-1995/p-943f3f258c6c29561a4585b4 (cited), flemish-vlarem-ii-1995/p-67fbec7900d5186c672d2cd9 (context), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-c939918421ef9bebe9b391cb (cited), flemish-vlarem-ii-1995/p-2a6390ca842e34f737d71419 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-a8fec272f66736192619896c (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-84fccee3cabcc65314793c8b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4489c3258c5589cad24d9b43 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-ed5b2bce4eaaf66d570353be (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e0788fff6733d6c7cafc4f1e (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f826c99e0a4e823d541da369 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14","kind":"obligation","title":"VLAREM II art. 2.12.0.2 (version from 25 August 2008): under § 3 an inventory of the closed waste facilities (gesloten afvalvoorzieningen) that have a serious negative impact on the environment, or that may in the medium or short term become a serious threat to human health or the environment, is drawn up, periodically updated and made public, first by 1 May 2012, taking account of the methodologies of art. 21 of Directive 2006/21/EC on waste from extractive industries where available; § 1 designates the division competent for natural resources to keep the inventory and § 2 makes the Databank Ondergrond Vlaanderen responsible for publishing it; a task of the Flemish administration, not a duty of operators","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-943f3f258c6c29561a4585b4","versionStart":"2008-08-25","quote":"§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c939918421ef9bebe9b391cb","versionStart":"2008-08-25","quote":"ART. 2.12.0.2. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2a6390ca842e34f737d71419","versionStart":"2008-08-25","quote":"§ 1. De afdeling, bevoegd voor natuurlijke rijkdommen, wordt aangewezen als bevoegde instantie om de inventaris van de gesloten afvalvoorzieningen bij te houden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-65f639a1b1ec43407f768e65","versionStart":"2008-08-25","quote":"§ 2. De Databank Ondergrond Vlaanderen zorgt voor de openbaarmaking van de inventaris, vermeld in § 1, en dit via geschikte toepassingen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-84fccee3cabcc65314793c8b","versionStart":"2008-08-25","quote":"ART. 2.12.0.2. (vanaf 2008-08-25)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e0788fff6733d6c7cafc4f1e","versionStart":"2008-08-25","quote":"§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd."}],"actor":{"text":"The Flemish administration: § 1 designates the division competent for natural resources (afdeling, bevoegd voor natuurlijke rijkdommen) as the competent body to keep the inventory, and under § 2 the Databank Ondergrond Vlaanderen makes it public through suitable applications. § 3 itself is worded passively and does not say who draws up the inventory.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Draw up, periodically update and make public an inventory of the closed waste facilities that have a serious negative impact on the environment or may in the medium or short term become a serious threat to human health or the environment, taking account of the methodologies of art. 21 of Directive 2006/21/EC where available.","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"Historical initial deadline 1 May 2012 for drawing up the inventory; afterwards periodic updates, with no interval stated.","evidenceIds":["e1"]},{"text":"Article in its version from 25 August 2008; the Codex consolidation of 13 December 2026 shows the same version and § 3 wording.","evidenceIds":["e2","e5","e6"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen plain-text copy and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 2.12.0.2 in its version from 25 August 2008 with no end date. The Belgian Official Gazette text was not read, and the methodologies of art. 21 of Directive 2006/21/EC were not read.","Applicability: an administrative task of the Flemish authorities; the article places no duty on an operator, a site owner or a construction company. Flie has nothing to record or compute for it.","Historical date or transition, not a new future compliance deadline.","LR5 improvement 2026-12-25: actor named from § 1 and § 2 of the same article (inventory kept by the division competent for natural resources, publication by the Databank Ondergrond Vlaanderen); title, action and timing restated with the article number, version and the 13 December 2026 consolidation.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION"}
```

## lk-98170aa2-3ec1-4caa-988e-5c9479d78173

- inputSha256: `8a5c907f1e3fc03bef38139840f7fe0c507ad2ab30fa6bf3e2f1a5bcaea3e3bb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (construction dewatering): unless the permit states otherwise, dewatering water not returned underground may be put to useful use, except water from filters or extraction points on or within 20 m of a parcel that is risk land under the Soil Decree (unless its soil investigation was done), had a decree soil investigation, had a damage incident, or is under government groundwater-use restrictions for pollution; taps carry a sign that the water is not for human consumption, are safely reachable, show the opening hours, and tapping into a motor vehicle is not allowed before 7:00, after 19:00 or on Sundays and public holidays unless the permit states otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2) making dewatering water available for use.","evidenceIds":["e1","e3","e6"]},"action":{"text":"May put dewatering water that is not returned underground to useful use, takes all possible measures against extra nuisance and signs and organises tapping points.","evidenceIds":["e3","e6"]},"conditions":[{"text":"Each tapping point clearly signals that the water is not intended for human consumption, unless the drinking-water decree of 13 December 2002 is complied with.","evidenceIds":["e5"]},{"text":"Tapping points are at safely reachable places and the hours of availability are clearly displayed.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not for water from dewatering filters or extraction points wholly or partly on, or less than 20 m from, a parcel meeting one of the listed soil conditions.","evidenceIds":["e3","e4"]},{"text":"The environmental permit may provide otherwise.","evidenceIds":["e3","e6"]}],"timing":[{"text":"When a motor vehicle transports the water, no tapping before 7:00, after 19:00, or on Sundays and public holidays, unless the permit states otherwise.","evidenceIds":["e6"]},{"text":"Article version shown in the archived heading: ART 5.53.6.1.3. (vanaf 2025-04-08).","evidenceIds":["e2"]}],"quantities":[{"text":"Exclusion distance: less than 20 m from a listed parcel.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.3 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","The step order of the cascade is in art. 5.53.6.1.3 § 1 (p-2cafc00278df0126aa3c5101), outside this batch and read as context only.","The soil status of neighbouring parcels comes from the Soil Decree registers, which Flie does not hold; Flie must not infer it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","successorIds":["lk-43408afd-584e-4eac-81bd-cc1ace4fd191","lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a","lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba","lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7","lk-a96696bd-f5d5-4be0-b5e6-263461c07651","lk-9a945029-d0c0-492b-9cdc-98163e29487b"],"reason":"Split by rule: art. 5.53.6.1.3 § 3 holds a useful-use permission with its soil-parcel exclusion and separate duties on signage, nuisance, tapping-point location, displayed hours and motor-vehicle tapping hours, each with its own exception or permit proviso."}}
```

## lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04

- inputSha256: `2fa572a9948741803898ae0c10cca4207652a75ef4f33e5d06f200fb48fb22c5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (cited), flemish-vlarem-ii-1995/p-81b839c1d1da40997a500fe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04","kind":"obligation","title":"Closed solvent product and waste containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9901f32affe21d748a0012f5","versionStart":"2006-08-01","quote":"§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard."}],"actor":{"text":"Operator holding solvent-containing products, waste or used solvent-soaked cloths","evidenceIds":["e1"]},"action":{"text":"Keep product and waste receptacles tightly closed and used solvent-soaked cleaning cloths in closed containers.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"lifecycle":{"state":"SPLIT","successorIds":["lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6","lk-5e135bd3-7916-4d34-b943-f86b48c7016a"],"reason":"Split by sentence: art. 5.4.3.2.4 § 4 sets one duty for receptacles of solvent-containing products or waste and another for used cleaning cloths soaked with organic solvents."}}
```

## lk-9a945029-d0c0-492b-9cdc-98163e29487b

- inputSha256: `eb2ce1618ed015177276418159b0f65318c997b63c622f3dcfc9e6ab59a843fc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a945029-d0c0-492b-9cdc-98163e29487b","kind":"prohibition","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): when a motor vehicle is used to transport dewatering water, no tapping takes place before 7:00, after 19:00, or on Sundays and public holidays, unless the environmental permit states otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded passively and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"Does not tap dewatering water before 7:00, after 19:00, or on Sundays and public holidays when a motor vehicle transports it.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]},{"text":"A motor vehicle is used to transport the dewatering water.","evidenceIds":["e4"]}],"exceptions":[{"text":"Unless the environmental permit for the operation of the classified installation or activity states otherwise; this permit proviso belongs to the tapping-hours rule only.","evidenceIds":["e4"]}],"timing":[{"text":"No tapping before 7:00 or after 19:00, and none on Sundays and public holidays.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","Which days count as public holidays is not defined in the article.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}]}
```

## lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28

- inputSha256: `4b797e16086508591b538d973c0d8e49a65ed8e5d212c34d42a183f170054717`
- dependencyDigests: `{"lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840": "d7e3b69d3a204e67f9ef0d6318772849157a2c8c1dea71172f5c0f4218846b99"}`
- passages: flemish-vlarem-ii-1995/p-1a672e2bbb41219d98cbca47 (context), flemish-vlarem-ii-1995/p-9cae96df4ab86f46dc7c5af2 (cited), flemish-vlarem-ii-1995/p-e0d4a4c29bd4285d81f5a785 (context), flemish-vlarem-ii-1995/p-8f3d86b3f8a916990ed963d7 (context), flemish-vlarem-ii-1995/p-e6602274ca4bd4c996879389 (cited), flemish-vlarem-ii-1995/p-3308133f00125722077959d6 (context), flemish-vlarem-ii-1995/p-c102f23fcde897b56dab7d1f (context), flemish-vlarem-ii-1995/p-4bd7e81b3c7c82088b1a2b02 (cited), flemish-vlarem-ii-1995/p-5d5140be6ee69c7640a2aee3 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e9553c98f06931bae186369a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-22a716965572fb16e2b89b87 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-908791b91642b4fbe396246c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28","kind":"prohibition","title":"VLAREM II art. 4.1.11.1 (Part 4, general environmental conditions for classified installations; version from 5 March 2010): as an environmental condition for classified installations, and in accordance with REACH art. 67, a substance on its own or in a preparation or article for which Annex XVII sets a restriction is not manufactured or used unless the conditions of that restriction are met; not for manufacture and use in scientific research and development, and Annex XVII sets when the restriction does not apply to product- and process-oriented research and development; the Flemish text restates the REACH rule and does not mention placing on the market","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9cae96df4ab86f46dc7c5af2","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9cae96df4ab86f46dc7c5af2","versionStart":"2010-03-05","quote":"ART. 4.1.11.1. (vanaf 2010-03-05)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6602274ca4bd4c996879389","quote":"DEEL 4 ALGEMENE MILIEUVOORWAARDEN VOOR INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4bd7e81b3c7c82088b1a2b02","quote":"De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-22a716965572fb16e2b89b87","versionStart":"2010-03-05","quote":"ART. 4.1.11.1. (vanaf 2010-03-05)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-22a716965572fb16e2b89b87","versionStart":"2010-03-05","quote":"Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd."}],"actor":{"text":"The operator of a classified installation that manufactures or uses a substance, on its own or in a preparation or article, for which REACH Annex XVII sets a restriction; Part 4 sets general environmental conditions for classified installations and applies to the whole environmental-technical unit (art. 4.1.0.1). The article is worded impersonally.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Does not manufacture or use the restricted substance, preparation or article unless the conditions of the Annex XVII restriction are met.","evidenceIds":["e1"]},"conditions":[{"text":"Substance on its own or in a preparation or article for which Annex XVII of Regulation (EC) No 1907/2006 sets a restriction.","evidenceIds":["e1"]},{"text":"Within a classified installation: the article is in Part 4 of VLAREM II (general environmental conditions for classified installations), which applies to the whole environmental-technical unit.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Not for the manufacture and use of a substance in scientific research and development.","evidenceIds":["e1"]},{"text":"Annex XVII sets when the restriction does not apply to product- and process-oriented research and development and specifies the exempted maximum quantity.","evidenceIds":["e1"]}],"timing":[{"text":"Article in its version from 5 March 2010, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e5","e6"]}],"limitations":["Source: VLAREM II, Codex Vlaanderen plain-text copy, and the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists art. 4.1.11.1 in its version from 5 March 2010 with no end date and the same wording. The Belgian Official Gazette text was not read.","Relation to REACH: art. 4.1.11.1 restates REACH art. 67(1) ('Overeenkomstig artikel 67') as a Flemish environmental condition for classified installations. The directly applicable EU rule, which also covers placing on the market and has the cosmetics carve-out of art. 67(2), is stated in lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840 and binds whether or not a classified installation is involved. This record holds only the Flemish restatement and its Part 4 scope; whether the cosmetics carve-out also applies under the Flemish text is not addressed by it. The Flemish text says 'preparaat' (preparation) where the archived REACH consolidation says 'mengsel' (mixture).","Not a universal ban: the scope, concentration limits, dates and derogations of the individual Annex XVII entry decide what is allowed; Annex XVII was not read for this record. How a breach of a Part 4 condition is enforced was not researched.","LR5 improvement 2026-12-25: narrowed to the Flemish restatement for classified installations, with the article number, Part 4 scope, version and a DEPENDS_ON link to the REACH art. 67 record that states the EU rule itself.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840","evidenceIds":["e1"],"note":"Art. 4.1.11.1 applies in accordance with REACH art. 67 and Annex XVII; the target states art. 67 from the EU text."}],"authorityType":"LEGISLATION"}
```

## lk-a96696bd-f5d5-4be0-b5e6-263461c07651

- inputSha256: `f6d2d8476de82a3afb9f581ac96339f675d44de3324f8abc12648298a5b36c3a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a96696bd-f5d5-4be0-b5e6-263461c07651","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): the hours at which dewatering water is made available are clearly displayed at the tapping point","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded passively and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"Clearly displays at the tapping point the hours at which dewatering water is made available.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The display duty is not limited to tapping into motor vehicles; the motor-vehicle hours are a separate rule.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}]}
```

## lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba

- inputSha256: `5e3795c8f8947fc8627950a1b0c5b086a3cdebd6ca400a208caf5536d0d147a4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): when making dewatering water available, the operator takes all possible measures to prevent additional nuisance","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use.","evidenceIds":["e1","e4"]},"action":{"text":"Takes all possible measures to prevent additional nuisance (bijkomende hinder) when making dewatering water available.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]},{"text":"The operator makes dewatering water available (bij het beschikbaar stellen van bemalingswater).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The text does not say which measures are required or what counts as additional nuisance.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}]}
```

## lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7

- inputSha256: `ff3daddd469375231c8f4ba4f16fb5e9ae50db9cd63b3d4c902925ee0ccecbd5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): tapping points for dewatering water made available for useful use are provided at safely reachable places","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Er wordt in aftappunten voorzien op veilig bereikbare plaatsen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"Er wordt in aftappunten voorzien op veilig bereikbare plaatsen."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded passively and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"Provides the tapping points (aftappunten) at safely reachable places.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The text does not define a safely reachable place.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}]}
```

## lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a

- inputSha256: `b9647b9b77509ce3bc290b3562bf8f4e9b1ec82361c99abb2eb482aa86342acf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): the operator provides clear signage at each tapping point that the water is not intended for human consumption, unless the provisions of the Flemish government decree of 13 December 2002 on the quality and supply of water intended for human consumption are complied with; the legal effect of that reference is unresolved","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use.","evidenceIds":["e1","e4"]},"action":{"text":"Provides clear signage at each tapping point that the water is not intended for human consumption.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]}],"exceptions":[{"text":"Unless the provisions of the Flemish government decree of 13 December 2002 on the quality and supply of water intended for human consumption are complied with (status of that decree and effect of the reference unresolved; see limitations).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The exception names the Flemish government decree of 13 December 2002 by date and title; the archived amending decree of 21 June 2024 (flemish-vlarem-ii-water-amendment-decree-2024-06-21) reproduces that reference. The decree of 13 December 2002 and any later decree on water intended for human consumption are not archived, so whether the 2002 decree is still in force, was repealed or replaced, and how the reference now reads, is UNKNOWN. The non-binding report to the Flemish Government in the same 2024 file mentions, in another context, a Flemish government decree of 20 January 2023 on the quality, quantity and supply of water intended for human consumption; that is not evidence of a repeal. Until this is resolved from archived binding text the exception must not be treated as a verified exemption from the signage duty, and nothing here substitutes another decree.","Art. 5.53.6.1.3 § 3 does not itself allow dewatering water to be supplied for human consumption; it only sets when the signage is required.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fafb7cc88e7cb4bb49033ec8 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-189d62bb323299464c6216da (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-883da8326431dfea955dddd4 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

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

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-98170aa2-3ec1-4caa-988e-5c9479d78173, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a89e4be656c84cdff0289b4f (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2ef432f0721bdec21c046588 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51e15e1bc7bad57c3a8bb6c2 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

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

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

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

### flemish-vlarem-ii-1995 p-35dde60243971620ec7f2878 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.2.4.3.2. (vanaf 2006-08-01)
...
```

### flemish-vlarem-ii-1995 p-93babcbeab799e994ba730f9 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-81b839c1d1da40997a500fe9 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6, lk-9901f32a-ffe2-4d74-aa00-12f5a7c49b04)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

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

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-549852d09f39c1d310b97a3c (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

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

### flemish-vlarem-ii-1995 p-53074d115df3ddf2b421fb00 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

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

### flemish-vlarem-ii-1995 p-f67f4a01cf3861ebc94308f8 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-49d7101e816df36556b85cd6 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.2.4.3.2. (vanaf 2006-08-01)
...
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2973c5eaed66ca4a36073450 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-37f9987095d3a082fcaec4b6 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4e571e4b993a7b35a5243af9 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-262753c76ea263c435b3da72 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-ed92cc1e1a696c6c2c8891ad (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
§ 5. Washprimers op basis van organische oplosmid­de­len mogen enkel worden gebruikt als ze noodzake­lijk zijn voor de aanhechting van opeenvolgende lagen op blote metalen, op aluminium, zinkplaat of gegalvani­seerde metalen. Het gebruik van zulke washprimers moet worden be­perkt tot ten hoogste 5 volumepercent van alle bedekkingsmiddelen, uitge­zon­derd wanneer beitsprimer wordt aangebracht als eerste laag op alu­minium en uitgezon­derd voor voer­tuigen met een massa die groter is dan 3,5 ton.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-6dc65ca762d819d0660b58fc (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9a249681be0da670d987ce75 (cited by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c8e1245ccf55aecae0323775 (context by lk-5e135bd3-7916-4d34-b943-f86b48c7016a, lk-74d67ace-3482-4759-a4b2-49e7b8ba35c6)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-65f639a1b1ec43407f768e65 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 2. De Databank Ondergrond Vlaanderen zorgt voor de openbaarmaking van de inventaris, vermeld in § 1, en dit via geschikte toepassingen.
```

### flemish-vlarem-ii-1995 p-943f3f258c6c29561a4585b4 (cited by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
§ 3. Een inventaris van de gesloten afvalvoorzieningen die een ernstige negatieve impact hebben op het milieu, of die op middellange of korte termijn een ernstige bedreiging kunnen vormen voor de gezondheid van de mens of voor het milieu, wordt opgemaakt en periodiek geactualiseerd. Die inventaris moet openbaar worden gemaakt en wordt uiterlijk op 1 mei 2012 opgemaakt, rekening houdend met de methodologieën, vermeld in artikel 21 van Richtlijn 2006/21/EG van 15 maart 2006 betreffende het beheer van afval van winningsindustrieën, als die voorhanden zijn.
```

### flemish-vlarem-ii-1995 p-67fbec7900d5186c672d2cd9 (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

```text
ART. 5.2.6.0.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-943f3f25-8c6c-4956-ba45-85b4b8d51c14)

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

### flemish-vlarem-ii-1995 p-1a672e2bbb41219d98cbca47 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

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

### flemish-vlarem-ii-1995 p-9cae96df4ab86f46dc7c5af2 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995 p-e0d4a4c29bd4285d81f5a785 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

### flemish-vlarem-ii-1995 p-8f3d86b3f8a916990ed963d7 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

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

### flemish-vlarem-ii-1995 p-e6602274ca4bd4c996879389 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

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

### flemish-vlarem-ii-1995 p-3308133f00125722077959d6 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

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

### flemish-vlarem-ii-1995 p-c102f23fcde897b56dab7d1f (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 2.7.0.3. (vanaf )
(ing. B.V.R. 24 maart 1998, art. 5) ] [... (opgeh. B.V.R. 5 december 2003, art. 10.2.1, I: 1 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-4bd7e81b3c7c82088b1a2b02 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.0.1. (vanaf )
De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid.
```

### flemish-vlarem-ii-1995 p-5d5140be6ee69c7640a2aee3 (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.1.1. (vanaf )
Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.
Deze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e9553c98f06931bae186369a (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-22a716965572fb16e2b89b87 (cited by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.1. (vanaf 2010-03-05)
Overeenkomstig artikel 67 van de Verordening (EG) nr. 1907/2006 mag een stof als zodanig of in een preparaat of voorwerp waarvoor in bijlage XVII van de Verordening (EG) nr. 1907/2006 een beperking is opgenomen, niet worden vervaardigd of worden gebruikt tenzij aan de voorwaarden van die beperking wordt voldaan. Dit geldt niet voor de vervaardiging en het gebruik van een stof bij wetenschappelijk onderzoek en wetenschappelijke ontwikkeling. In bijlage XVII wordt bepaald wanneer de beperking niet van toepassing is op onderzoek en ontwikkeling gericht op producten en procedés en wordt de vrijgestelde maximum hoeveelheid gespecificeerd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-908791b91642b4fbe396246c (context by lk-9cae96df-4ab8-4f46-ac7c-5af2a7c49b28)

```text
ART. 4.1.11.2. (vanaf 2010-03-05)
Overeenkomstig artikel 56 van de Verordening (EG) nr. 1907/2006 mag een fabrikant, importeur of downstreamgebruiker een in bijlage XIV van de Verordening (EG) nr. 1907/2006 opgenomen stof niet voor een bepaald gebruik gebruiken, tenzij voldaan is aan de bepalingen gesteld in artikel 56 van deze Verordening.
```

