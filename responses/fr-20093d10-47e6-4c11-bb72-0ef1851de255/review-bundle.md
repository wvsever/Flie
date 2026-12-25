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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-864c8646-c0df-43cf-a00f-48977a8401b6

- inputSha256: `952b756b08f8d1287b41b8a2ef6739cec07849db39063e5875f29cf19cc56d7a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (cited), flemish-vlarem-ii-1995/p-26c8c6a1be363269fae2242a (context), flemish-vlarem-ii-1995/p-4ee05c09a86dcdb09e92a84c (cited), flemish-vlarem-ii-1995/p-79924a1a50601d346c0838ac (cited), flemish-vlarem-ii-1995/p-c803daf108b0f0d465b8aa8e (context), flemish-vlarem-ii-1995/p-3bdcc50dda005d462ea79c6e (cited), flemish-vlarem-ii-1995/p-4d0ef12bc95e0a21d0a32a0a (cited), flemish-vlarem-ii-1995/p-f88329a30b7cdfc6c9bd56e3 (cited), flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (cited), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (context), flemish-vlarem-ii-1995/p-726cf1a7afb0579acacec5e1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-864c8646-c0df-43cf-a00f-48977a8401b6","kind":"obligation","title":"VLAREM II art. 5.53.6.1/1.3 §§ 3-5 and art. 5.53.6.1/1.4 (dewatering of existing constructions, subrubric 53.5): water still pumped is preferably returned underground if it meets the groundwater quality requirements (same norms, 1600 µS/cm and 250 mg/l chloride as construction dewatering); otherwise it may be used usefully except from filters on or within 20 m of polluted or restricted parcels (permit duties of art. 6 of the Environmental Permit Decree remain above 5000 m³ per year), with the same signage and 7:00-19:00 tanker tapping rule; the rest goes to surface water or rainwater drains and to the public sewer only as a last resort, above 10 m³ per hour only with the treatment plant operator's consent; volumes not returned and used are metered per aquifer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f3ef1699b4485562e99b58f","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79924a1a50601d346c0838ac","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5.1, 53.5.2 en 53.5.3 van de indelingslijst, met uitzondering van de bepalingen van paragraaf 2 die alleen van toepassing zijn op de activiteiten, vermeld in subrubriek 53.5.1 en 53.5.3 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3bdcc50dda005d462ea79c6e","versionStart":"2025-04-08","quote":"§3. Het bemalingswater dat ondanks eventuele beperkende maatregelen nog opgepompt wordt, wordt bij voorkeur en als het voldoet aan de kwaliteitsvereisten van het tweede en derde lid, weer in de ondergrond gebracht. Het weer in de ondergrond brengen van het bemalingswater kan door het te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3bdcc50dda005d462ea79c6e","versionStart":"2025-04-08","quote":"1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;\n2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4d0ef12bc95e0a21d0a32a0a","versionStart":"2025-04-08","quote":"§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het deel van het bemalingswater dat niet opnieuw in de ondergrond gebracht kan worden, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4d0ef12bc95e0a21d0a32a0a","versionStart":"2025-04-08","quote":"Het eerste lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning als het nuttige gebruik meer dan 5000 m³ per jaar bedraagt."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4d0ef12bc95e0a21d0a32a0a","versionStart":"2025-04-08","quote":"Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f88329a30b7cdfc6c9bd56e3","versionStart":"2025-04-08","quote":"§5. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt wordt, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.\nLozing van het bemalingswater op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen.\nVolumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.\nDe lozing of het weer in de ondergrond brengen van het bemalingswater veroorzaakt geen wateroverlast voor derden."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f88329a30b7cdfc6c9bd56e3","versionStart":"2025-04-08","quote":"Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van lid 1 en lid 2 van deze paragraaf vanaf 1 juli 2026."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e7710e3981b3572eca59ec52","versionStart":"2025-04-08","quote":"Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ee05c09a86dcdb09e92a84c","versionStart":"2025-04-08","quote":"ART 5.53.6.1/1.3. (vanaf 2025-04-08)"}],"actor":{"text":"Operator of a dewatering of subrubrics 53.5.1, 53.5.2 or 53.5.3.","evidenceIds":["e1","e2"]},"action":{"text":"Applies the order: return underground where quality allows, useful use, discharge to surface water or rainwater drains, public sewer only as a last resort; meters the volumes not returned and used per aquifer.","evidenceIds":["e3","e5","e8","e10"]},"conditions":[{"text":"Return only if the water meets the quality requirements; conductivity above 1600 µS/cm or chloride above 250 mg/l only into groundwater with the same or a higher value.","evidenceIds":["e3","e4"]},{"text":"No useful use of water from filters or extraction points on or within 20 m of a risk parcel, a parcel with a decree soil investigation or damage incident, or a parcel under groundwater-use restrictions.","evidenceIds":["e5"]}],"exceptions":[{"text":"Useful use above 5000 m³ per year does not affect the duties of art. 6 of the Environmental Permit Decree.","evidenceIds":["e6"]}],"timing":[{"text":"Tanker tapping not before 7:00, after 19:00 or on Sundays and public holidays unless the permit states otherwise.","evidenceIds":["e7"]},{"text":"For activities permitted or acknowledged before 1 July 2025, the first two subparagraphs of § 5 apply from 1 July 2026.","evidenceIds":["e9"]},{"text":"Article version shown in the archived heading: ART 5.53.6.1/1.3. (vanaf 2025-04-08).","evidenceIds":["e11"]}],"quantities":[{"text":"Public sewer: volumes above 10 m³ per hour only into a sewer connected to a treatment plant with the operator's express consent.","evidenceIds":["e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/1.3 and 5.53.6.1/1.4 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1/1 applies to subrubric 53.5 (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The VLAREM I rubric text and any permit conditions were not checked.","§ 2 of art. 5.53.6.1/1.3 (limiting measures for subrubrics 53.5.1 and 53.5.3) is outside the batch and was not read; the quality norms of § 3 second subparagraph are summarised by reference to the construction-dewatering proposition of this batch.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-878ac20b-a193-446b-bf32-7089b8d51c11

- inputSha256: `b474807e569f15fca77d80e32c119e9108d01ddcfdac5bbd8e85423c22c0fde1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context), flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-878ac20b-a193-446b-bf32-7089b8d51c11","kind":"obligation","title":"Nonhazardous industrial wastewater in individually optimised outlying area","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."}],"actor":{"text":"Party discharging industrial wastewater","evidenceIds":["e1"]},"action":{"text":"Comply with conditions of article 4.2.2.1.1.","evidenceIds":["e1"]},"conditions":[{"text":"Final municipal zoning plan; discharge in individually optimised outlying area; industrial wastewater contains no dangerous substances.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-8880ed40-780a-4e85-a44f-5efc8dbb895c

- inputSha256: `59a6ff560e983989fb0b36adf45f50dd4dd4de5aeeadd0fb01a77eaf291c1bb1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-1e20de527da9e06bf4572687 (cited), flemish-vlarem-ii-1995/p-fa2203a8e7942053626ee5ad (cited), flemish-vlarem-ii-1995/p-f771d7c29977bd6ad86e3028 (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (context), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (cited), flemish-vlarem-ii-1995/p-7f590c72c314921548115c99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8880ed40-780a-4e85-a44f-5efc8dbb895c","kind":"prohibition","title":"VLAREM II annex 5.2.4.1, appendix A, points 1.2.9 and 2.4 (underground storage of waste, version from 1 August 2006): to protect workers, waste may only be stored in an underground storage that is completely separated from mining activities","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e20de527da9e06bf4572687","versionStart":"2006-08-01","quote":"Ter bescherming van werknemers mogen afvalstoffen alleen in een ondergrondse opslagplaats worden opgeborgen die volledig is gescheiden van mijnbouwactiviteiten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa2203a8e7942053626ee5ad","versionStart":"2006-08-01","quote":"2.4. Aanvaardbaarheidsvoorwaarden\nAfvalstoffen mogen alleen worden opgeborgen in een ondergrondse opslagplaats die volledig is gescheiden van mijnbouwactiviteiten."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)\nBijlage A\nVEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-188d8e25c16e6961d869ba1a","versionStart":"2014-10-04","quote":"Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling."}],"actor":{"text":"Operator of an underground storage for waste (ondergrondse opslagplaats); the annex does not name the addressee.","evidenceIds":["e3","e4"]},"action":{"text":"Store waste only in an underground storage that is completely separated from mining activities.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to the acceptance of waste in underground storage, which is allowed only in accordance with the site-specific safety assessment defined in annex 5.2.4.1 (art. 5.2.4.1.11).","evidenceIds":["e4"]}],"timing":[{"text":"Annex version from 1 August 2006.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Location: annex 5.2.4.1, appendix A ('Veiligheidsbeoordeling voor het aanvaarden van afval in ondergrondse opslagplaatsen'); the passage label 'Art. 5.2.6.10.1 § 3' in the passage index is an extraction artefact. Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows annex 5.2.4.1 in its version from 1 August 2006 and art. 5.2.4.1.11 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Actor: the annex does not name the addressee; art. 5.2.4.1.11 makes acceptance of waste in an underground storage depend on the site-specific safety assessment defined in annex 5.2.4.1, so the rule is read as binding whoever accepts waste in an underground storage (its operator). The 'richtlijn afvalstoffen' referred to in point 2.1 is not archived.","LR5 improvement 2026-12-25: split from lk-1e20de52-7da9-406b-a457-2687c9e62d0c: point 1.2.9 of appendix A holds two rules with different objects, the separation of the storage from mining activities (repeated in point 2.4) and the refusal of waste harmful to human health (see point 2.1 h)); this record states the separation. The acceptance ban is lk-18acbe6f-bf44-40eb-be35-50c557dffd72. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e20de52-7da9-406b-a457-2687c9e62d0c","evidenceIds":["e1"],"note":"Atomic successor: annex 5.2.4.1, appendix A, point 1.2.9, first sentence, with point 2.4 (separation from mining activities)."}]}
```

## lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14

- inputSha256: `21662550611875567fde06f87193c5f3129f433a2d6bd5cf379f83dc32f8ba90`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (context), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (cited), flemish-vlarem-ii-1995/p-b9a2e7fa2aa5f433ebaf1fb4 (context), flemish-vlarem-ii-1995/p-ca6741de7b2dc0a7d3051966 (cited), flemish-vlarem-ii-1995/p-3c9450ba5ae30e8738b31cb6 (cited), flemish-vlarem-ii-1995/p-f1d9e86878415bba510a5fb8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14","kind":"obligation","title":"VLAREM II art. 5.55.2.7 §§ 2-3 (closed borehole thermal energy storage, rubric 55, version from 6 October 2024): where antifreeze is needed only permitted antifreeze is used unless the permit states otherwise, namely monopropylene glycol or a beet derivative (the VMM may add or change agents, published in the Belgian Official Gazette); the antifreeze composition and mixing ratio with water are kept available for the supervisors; for installations permitted before 1 January 2012, § 2 applies from 1 January 2015 and § 1 (antifreeze only after leak tests) does not apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-15b510e355fbecf7c011b01b","versionStart":"2024-10-06","quote":"ART. 5.55.2.7. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca6741de7b2dc0a7d3051966","versionStart":"2024-10-06","quote":"§2. Als het gebruik van een antivriesmiddel noodzakelijk is, worden alleen toegelaten antivriesmiddelen gebruikt, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.\nDe samenstelling van het antivriesmiddel en de mengverhouding met het water wordt ter inzage gehouden van de toezichthouders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca6741de7b2dc0a7d3051966","versionStart":"2024-10-06","quote":"Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca6741de7b2dc0a7d3051966","versionStart":"2024-10-06","quote":"De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen aanvullen of wijzigen. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3c9450ba5ae30e8738b31cb6","versionStart":"2024-10-06","quote":"§3. Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in paragraaf 1 van dit artikel niet en gelden de verplichtingen, vermeld in paragraaf 2 van dit artikel, vanaf 1 januari 2015."}],"actor":{"text":"Operator (and installer) of a classified closed borehole heat-exchanger system.","evidenceIds":["e2"]},"action":{"text":"Uses only permitted antifreeze and keeps its composition and mixing ratio available for inspection.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Permitted antifreeze: monopropylene glycol or beet derivative, as supplemented or changed by the VMM and published in the Belgian Official Gazette.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"The environmental permit may provide otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"Installations permitted before 1 January 2012: § 1 does not apply and § 2 applies from 1 January 2015.","evidenceIds":["e5"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.55.2.7 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraph 1 (p-b9a2e7fa2aa5f433ebaf1fb4, outside the batch, read as context) allows antifreeze only when all leak tests of art. 5.55.2.6 exclude leaks. Whether the VMM has published other permitted agents was not checked.","For non-classified systems art. 6.9.1.3 § 2 has a similar rule (context only).","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8a43afdf-d5d4-459a-b13d-1fb56916d123

- inputSha256: `a2477c5551341885ac3fdc8d66442097cc8dc9c7c4cf64fb9707bfb0a52962d5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (cited), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123","kind":"deadline","title":"VLAREM II art. 5.53.6.1.2 § 2 (construction dewatering, subrubric 53.2, version from 8 April 2025): a dewatering pump may only be placed by a VLAREL-recognised drilling company (discipline art. 6, 7°, a), 1)), which by the third working day after placement reports for each flow meter its brand, serial number, time of placement and meter reading through the Databank Ondergrond Vlaanderen web application, and by the third working day after dismantling the time and final meter reading","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:\n1° het merk en serienummer;\n2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."}],"actor":{"text":"VLAREL-recognised drilling company placing the dewatering pump; the dewatering operator relies on it.","evidenceIds":["e1","e3"]},"action":{"text":"Only a recognised drilling company places the dewatering pump and it reports the flow-meter data at placement and at dismantling through the Databank Ondergrond Vlaanderen web application.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Reported per flow meter used to register the volume pumped and the volume returned underground: brand and serial number, time of placement and meter reading at placement.","evidenceIds":["e3"]}],"exceptions":[{"text":"Moving or adding flow meters follows art. 5.53.3.3 § 6.","evidenceIds":["e5"]},{"text":"Transitional: the first and second subparagraphs (placement only by a recognised drilling company and the two reports) do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026; the third subparagraph on moved or added flow meters is not covered by this transition.","evidenceIds":["e6"]}],"timing":[{"text":"By the third working day after the pump is placed; by the third working day after the dewatering installation is dismantled.","evidenceIds":["e3","e4"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","A dewatering firm's own recognition status and the identity of the drilling company are facts Flie cannot verify; a reminder of the three-working-day report would be a convenience, never a confirmation that it was filed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","VLAREL art. 53/6, 12° (source flemish-vlarel-2010, lk-665d775a-17cd-46af-8a23-a553b05a875a) repeats as a use requirement of the recognised drilling company that these data are sent within the set terms through the Databank Ondergrond Vlaanderen web application; discipline art. 6, 7°, a), 1) covers dewatering including test dewatering (lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)."]}
```

## lk-8b00bccb-39a7-4b45-816d-f2e9812c481e

- inputSha256: `41e4ff033c9c6026dcbb08aebc037ddab20f981482c979e94892857014cf9b83`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (cited), flemish-vlarem-ii-1995/p-17031be3c8fba332794300aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b00bccb-39a7-4b45-816d-f2e9812c481e","kind":"threshold","title":"VLAREM II annex 1, rubric 53.3 (version from 3 November 2026 to 25 September 2027): drainage to make or keep grounds usable is classified (agricultural drainage of 50 ha or more class 1; new drainage within or less than 500 m from special protection zones, the Flemish Ecological Network or valley areas class 2; other drainage class 3), drainage at private dwelling units or to meet legal obligations for operating installations, public roads, tunnels or public-transport infrastructure is not classified, and where drained groundwater is not discharged by gravity rubric 53.2, 53.5, 53.8, 53.10 or 53.11 applies instead","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d162f367b04abe444413af8","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | 1\n2° andere bestaande drainering dan de drainering, vermeld in punt 1° | 3\n3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | 3 | | N\n4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of \"valleigebied\" of \"vallei- en brongebied\" ligt | 2\n5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 3"}],"actor":{"text":"The operator of a drainage system that makes or keeps grounds usable.","evidenceIds":["e1"]},"action":{"text":"Falls under subrubric 53.3 in class 1, 2 or 3 according to the kind and location of the drainage, unless it is drainage at a private dwelling unit or required by law for operating installations, public roads or public-transport infrastructure.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The subrubric includes re-infiltration and discharge of drainage water.","evidenceIds":["e1"]},{"text":"Where the drained groundwater is not discharged by gravity (for example pumped), subrubric 53.2, 53.5, 53.8, 53.10 or 53.11 applies according to the application, not 53.3.","evidenceIds":["e1"]}],"exceptions":[{"text":"Not classified, wherever located (also in protection zone type III): drainage at private dwelling units, and drainage to comply with legal obligations for operating installations or public roads (including tunnels) or public-transport infrastructure.","evidenceIds":["e2"]}],"quantities":[{"text":"Agricultural drainage on contiguous parcels of 50 ha or more: class 1; other existing and historical drainage: class 3; new drainage at least partly within or less than 500 m from special protection zones, the Flemish Ecological Network or 'valleigebied'/'vallei- en brongebied': class 2; other drainage: class 3.","evidenceIds":["e3"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubrics 46 to 56.2 are shown in the annex 1 version headed 'Rubriek 46 tot 56.2. (vanaf 2026-11-03 tot 2027-09-25)'. Codex lists a later version from 26 September 2027 whose text is not archived, so the thresholds may change from that date. Whether the archived version is in force on 9 December 2026 was not verified against the Belgian Official Gazette.","Only the description and the class (1, 2 or 3) are read from each row; whether a class needs an environmental permit or a notification follows from the decree of 25 April 2014 on the environmental permit, which is not quoted here. The further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","The passage boundary falls inside subrubric 53.3: its heading is in p-e81a5ebb6b77c37ef6410193 and its classes 1° to 5° start p-3d162f367b04abe444413af8; the reading that the classes belong to 53.3 rests on that sequence.","'Private dwelling unit' (particuliere wooneenheid) is not defined in the quoted text; whether drainage around a new single-family house built by a contractor falls under the exception was not verified.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25

- inputSha256: `21e14a7daf43596cfb34366c6c9a206db755d29a7b47713d0f570472db63af46`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad30a20f6025448d136739c9 (context), flemish-vlarem-ii-1995/p-8baa740c3c3505d5fe1cc54b (cited), flemish-vlarem-ii-1995/p-18d02a4e9fe22d487735f4f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25","kind":"obligation","title":"Sulphur dioxide process monitoring and data retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8baa740c3c3505d5fe1cc54b","versionStart":"2009-09-07","quote":"Om een abnormale toename van de emissies van zwaveldioxide zo snel mogelijk vast te stellen, wordt een continue monitoring van geschikte procesparameters uitgevoerd op initiatief en kosten van de exploitant. De gegevens worden voor minstens drie jaar bijgehouden en ter beschikking gehouden van de toezichthoudende overheid."}],"actor":{"text":"Operator of the installation covered by article 5.7.3.3","evidenceIds":["e1"]},"action":{"text":"Continuously monitor suitable process parameters at own initiative and expense to detect abnormal sulphur dioxide emission increases; retain data for supervisory inspection.","evidenceIds":["e1"]},"timing":[{"text":"Continuous monitoring; retain data at least three years.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20

- inputSha256: `983737ef4ed65127403d14108aaff1a71ca498a1cd822477c663ada805d82a15`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-708dcd5c53bb0456b9209ea1 (context), flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (cited), flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20","kind":"obligation","title":"Fuel tank openings above maximum fuel level","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de5ce5db15598241ea54e7e","versionStart":"2009-03-01","quote":"Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."}],"actor":{"text":"Party installing a fuel tank in scope of chapter 6.5","evidenceIds":["e1"]},"action":{"text":"Place all openings and connections above maximum stored fuel level.","evidenceIds":["e1"]},"exceptions":[{"text":"Above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-8e8f155e-d451-4942-ad8e-1d1913385c4b

- inputSha256: `98e2e9145c681b40de722059e3cd25dc54a51c1d4ebf7ce7bd8080380e0dfe78`
- dependencyDigests: `{"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248": "8043b657ed6362ce505f6cecc133853bae0f5b822b42ac1514978904c4bd23e7"}`
- passages: flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (context), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (cited), flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e8f155e-d451-4942-ad8e-1d1913385c4b","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 2, second sentence (classified rubber installations, rubric 36): the operator keeps the inspection certificates of the electrical installations available for the supervising official","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36).","evidenceIds":["e1","e2"]},"action":{"text":"Keep the inspection certificates of the electrical installations available for inspection by the supervising official.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). Storage of rubber (subrubric 36.4) is only one of them.","evidenceIds":["e2","e3","e4"]},{"text":"The certificates are those of the regular inspection of the electrical installations required by the first sentence.","evidenceIds":["e5","e1"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article gives no retention period and no form for the certificates.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): split from lk-7016b71a-2f4a-42a2-af92-000000000025; scope corrected from rubber storage to all rubric 36 installations.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000025","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 2, second sentence (certificates)."},{"type":"DEPENDS_ON","target":"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248","evidenceIds":["e5","e1"],"note":"'De desbetreffende keuringsattesten' are the certificates of the inspection stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e1","e2","e6"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 36), which sets the scope, is quoted in its version from 3 November 2026. The Codex Vlaanderen prints Art. 5.36.0.2 and the scope article 5.36.0.1 as a single version without a start date, so the rule itself is older and the date is later than strictly necessary; since when it has applied is not shown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a

- inputSha256: `b4c122e4f08fdaadd0dbee4171c745f3bc28358f7b6da5d0991689e27219ae44`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (context), flemish-vlarem-ii-1995/p-93f6a434e3a851ccb4f8290c (cited), flemish-vlarem-ii-1995/p-9f25b060a2ff10d0a28390bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a","kind":"deadline","title":"Bathing water designation publication and notice","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-93f6a434e3a851ccb4f8290c","versionStart":"2008-05-15","quote":"Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren."}],"actor":{"text":"Authority responsible for bathing water designation","evidenceIds":["e1"]},"action":{"text":"Publish the designation decision in the Belgian Official Gazette, communicate designation on site and notify the Commission including reasons for list changes where applicable.","evidenceIds":["e1"]},"timing":[{"text":"On-site notice by the day before bathing season; Commission notification without delay.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-26c8c6a1be363269fae2242a (context by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
ART 5.53.6.1/1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4ee05c09a86dcdb09e92a84c (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
ART 5.53.6.1/1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-79924a1a50601d346c0838ac (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
§1. De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5.1, 53.5.2 en 53.5.3 van de indelingslijst, met uitzondering van de bepalingen van paragraaf 2 die alleen van toepassing zijn op de activiteiten, vermeld in subrubriek 53.5.1 en 53.5.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c803daf108b0f0d465b8aa8e (context by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
§2. Bij bemalingen mag alleen het lekdebiet verpompt worden. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Het weer in de ondergrond brengen van het bemalingswater is mogelijk door te retourneren via retourputten, of door te infiltreren via een infiltratievoorziening zoals een infiltratieput, infiltratiebekken of infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Voor constructies die al voor 1 juli 2025 stedenbouwkundig zijn vergund of waarvan akte genomen is, of zijn aangelegd, geldt deze paragraaf niet, maar worden bij elke wijziging aan de constructieve elementen zo veel mogelijk maatregelen genomen om de bemalingsdebieten te beperken.
```

### flemish-vlarem-ii-1995 p-3bdcc50dda005d462ea79c6e (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
§3. Het bemalingswater dat ondanks eventuele beperkende maatregelen nog opgepompt wordt, wordt bij voorkeur en als het voldoet aan de kwaliteitsvereisten van het tweede en derde lid, weer in de ondergrond gebracht. Het weer in de ondergrond brengen van het bemalingswater kan door het te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt gebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen opnieuw in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
```

### flemish-vlarem-ii-1995 p-4d0ef12bc95e0a21d0a32a0a (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het deel van het bemalingswater dat niet opnieuw in de ondergrond gebracht kan worden, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het eerste lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning als het nuttige gebruik meer dan 5000 m³ per jaar bedraagt.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-f88329a30b7cdfc6c9bd56e3 (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
§5. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt wordt, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
Lozing van het bemalingswater op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing of het weer in de ondergrond brengen van het bemalingswater veroorzaakt geen wateroverlast voor derden.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van lid 1 en lid 2 van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (cited by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (context by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-726cf1a7afb0579acacec5e1 (context by lk-864c8646-c0df-43cf-a00f-48977a8401b6)

```text
§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.
Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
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

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (context by lk-878ac20b-a193-446b-bf32-7089b8d51c11)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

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

### flemish-vlarem-ii-1995 p-1e20de527da9e06bf4572687 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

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

### flemish-vlarem-ii-1995 p-fa2203a8e7942053626ee5ad (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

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

### flemish-vlarem-ii-1995 p-f771d7c29977bd6ad86e3028 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c; excerpt; retrieve the complete passage with source.passages)

```text
4. AANVULLENDE OVERWEGINGEN : HARD GESTEENTE
Diepe opslag in hard gesteente wordt hier gedefinieerd als ondergrondse opslag op een diepte van enkele honderden meters, waarbij hard gesteente verschillende soorten stollingsgesteenten omvat zoals graniet of gneis, en ook sedimentgesteente zoals kalksteen en zandsteen kan omvatten.
4.1. Veiligheidsfilosofie
Diepe opslag in hard gesteente is een geschikte manier om te voorkomen dat toekomstige generaties met de verantwoordelijkheid voor de afvalstoffen worden belast, aangezien de opslagplaats een zodanige constructie dient te hebben dat deze passief is en geen onderhoud behoeft. Bovendien mag de constructie terugwinning van de afvalstoffen of de mogelijkheid tot het nemen van corrigerende maatregelen in de toekomst niet in de weg staan. Voorts dient de opslagplaats zo te zijn ontworpen, dat negatieve milieueffecten of mogelijke problemen die het resultaat zijn van de activiteiten van de huidige generatie, niet op toekomstige generaties worden afgewenteld.
Het hoofduitgangspunt van de veiligheidsfilosofie ten aanzien van de ondergrondse opslag van afvalstoffen is isolatie van de afvalstoffen van de biosfeer, alsmede natuurlijke binding aan de grond van verontreinigende stoffen die uit het afval weglekken. Voor sommige typen gevaarlijke stoffen en afvalstoffen is de noodzaak gebleken om de samenleving en het milieu te beschermen tegen voortdurende blootstelling gedurende lange perioden. Een lange periode betekent enkele duizenden jaren. Diepe opslag van afvalstoffen in hard gesteente kan inderdaad zulk een beschermingsniveau bieden. Deze opslag kan plaatsvinden in een voormalige mijn, waar de mijnbouwactiviteiten zijn beëindigd, of in een nieuwe opslaginstallatie.
In geval van opslag in hard gesteente is totale insluiting niet mogelijk. In dat geval moet een ondergrondse opslagplaats zodanig worden geconstrueerd, dat natuurlijke binding aan de grond in de omringende lagen de effecten van verontreinigende stoffen dermate opvangt, dat deze geenonomkeerbare negatieve effecten hebben op het milieu. Dit betekent dat het vermogen van de directe omgeving om verontreinigende stoffen af te zwakken en af te breken de aanvaardbaarheid van het vrijkomen van stoffen uit een dergelijke installatie zal bepalen.
Aan de eisen van de waterkaderrichtlijn van de EU (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). De beoordeling van een systeem voor diepe opslag dient op holistische wijze te geschieden, rekening houdend met de coherente functie van verschillende onderdelen van het systeem. Bij diepe opslag in hard gesteente zullen de afvalstoffen onder de grondwaterspiegel liggen. Artikel 11, lid 3, onder j), van de richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen. Voor diepe opslag in hard gesteente wordt aan deze eis voldaan door te voorkomen dat lozingen van gevaarlijke stoffen uit de opslagplaats de biosfeer en de voor de biosfeer toegankelijke bovenste delen van het grondwatersysteem bereiken in hoeveelheden of concentraties die schadelijke effecten zullen hebben. Daarom is een beoordeling van de waterstroombanen naar en in de biosfeer nodig.
Het effect van variabiliteit op het geohydraulische systeem dient te worden beoordeeld.
Bij diepe opslag in hard gesteente kan gasvorming optreden ten gevolge van aantasting van afvalstoffen, verpakking en aangelegde structuren op lange termijn. Hiermee dient rekening te worden gehouden bij het ontwerpen van locaties voor diepe opslag in hard gesteente.
Bijlage B
OVERZICHT VAN DE OPTIESVOOR STORTPLAATSEN WAARIN DE RICHTLIJN STORTEN VAN AFVALSTOFFEN VOORZIET
(Subafdeling 5.2.4.1)
Inleiding
Figuur 1 geeft een overzicht van de opties voor stortplaatsen voor afvalstoffen zoals die in de richtlijn betreffende het storten van afvalstoffen zijn opgenomen, samen met enkele voorbeelden van subcategorieën van de voornaamste stortplaatsklassen. Het uitgangspunt (linkerbovenhoek) is een afvalstof die moet worden gestort. Overeenkomstig artikel 6, onder a), van de richtlijn afvalstoffen is vóór het storten van de meeste afvalstoffen enige vorm van behandeling vereist. De algemene definitie van « behandeling « is vrij ruim en de invulling ervan wordt grotendeels aan de bevoegde instanties in de lidstaten overgelaten. Er wordt van uitgegaan dat de afvalstoffen niet tot een van de in artikel 5, lid 3, van de richtlijn afvalstoffen genoemde categorieën behoren.
Stortplaats voor inerte afvalstoffen
De eerste vraag die een antwoord behoeft, zou kunnen zijn of de afvalstoffen al dan niet als gevaarlijk zijn ingedeeld. Als de afvalstoffen niet gevaarlijk zijn (overeenkomstig de richtlijn betreffende gevaarlijke afvalstoffen (91/689/EG) en de huidige lijst van afvalstoffen), zou de volgende vraag kunnen zijn of de afvalstoffen al dan niet inert zijn. Als de afvalstoffen aan de criteria voor op een inerte stortplaats te storten afvalstoffen voldoen (klasse A, zie figuur 1 en tabel 1), is het toegestaan ze op een stortplaats voor inerte afvalstoffen te storten.
Inerte afvalstoffen kunnen ook op stortplaatsen voor niet gevaarlijke afvalstoffen worden gestort, mits ze voldoen aan de daarvoor geldende criteria (wat in het algemeen het geval zal zijn).
Stortplaats voor niet gevaarlijke afvalstoffen, met inbegrip van subcategorieën
Als de afvalstoffen noch gevaarlijk noch inert zijn, zijn ze niet gevaarlijk en moeten ze op een stortplaats voor niet gevaarlijke afvalstoffen worden gestort. De lidstaten kunnen in overeenstemming met hun nationale afvalbeheersstrategieën subcategorieën van stortplaatsen voor niet gevaarlijke afvalstoffen definiëren, zolang aan de eisen van de richtlijn afvalstoffen wordt voldaan. In figuur 1 worden de dr
[... 1670 more characters]
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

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

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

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

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-16f0a978c65455df75aa2af3 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters
(behalve opgeloste organische koolstof ( « Dissolved Organic Carbon « of « DOC « ) in artikel 5.2.4.1.7, § 4, 1°, artikel 5.2.4.1.8, § 5, artikel 5.2.4.1.9, § 3 en artikel 5.2.4.1.10, § 4, BTEX, PCB's en minerale olie in artikel 5.2.4.1.7, § 4, 2°, totaal organische koolstof ( « Total Organic Carbon « of « TOC « ) en pH in artikel 5.2.4.1.9, § 4 en gewichtsverlies bij gloeien ( « Loss on Ignition « « LOI « ) en/of TOC in artikel 5.2.4.1.10, § 5, en met beperking van de mogelijke verhoging van de grenswaarde voor TOC in artikel 5.2.4.1.7, § 4, 2° tot twee maal de grenswaarde) aanvaardbaar, indien :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving, en
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de in dit punt voor die specifieke parameters genoemde grenswaarden, op basis van een risicoanalyse geen extra risico voor het milieu zullen opleveren.
```

### flemish-vlarem-ii-1995 p-188d8e25c16e6961d869ba1a (cited by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
ART. 5.2.4.1.11. (vanaf 2014-10-04)
Criteria voor ondergrondse opslagplaatsen
Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling.
Op ondergrondse opslagplaatsen voor inerte afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.7 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor niet gevaarlijke afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.8 en artikel 5.2.4.1.9 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor gevaarlijke afvalstoffen is aanvaarding van afvalstoffen alleen toegestaan als ze in overeenstemming zijn met de veiligheidsbeoordeling voor deze specifieke opslagplaatsen. In dit geval zijn de onder artikel 5.2.4.1.10 vermelde criteria niet van toepassing. Wel dienen de afvalstoffen te worden onderworpen aan de in punt A beschreven aanvaardingsprocedure.
```

### flemish-vlarem-ii-1995 p-7f590c72c314921548115c99 (context by lk-8880ed40-780a-4e85-a44f-5efc8dbb895c)

```text
ART. 5.2.4.6.2. (vanaf 2014-10-04)
Water-, percolaat- en gascontrole
Monsters van percolaat en eventueel aanwezig opper­vlaktewater worden op representatieve plaatsen ver­gaard. Het bemonsteren en meten (volume en samen­stelling) van het percolaat gebeurt afzonderlijk op elk punt waar percolaat uit de stortplaats vrijkomt. De controle van het eventueel aanwezige oppervlakte­water wordt uitgevoerd op ten minste twee punten, één stroomopwaarts en één stroom­af­waarts van de stort­plaats.
De gascontrole moet representatief zijn voor elk gedeel­te van de stortplaats.
Voor percolaat en water wordt voor controle een mon­ster genomen dat representatief is voor de ge­middelde samenstelling.
Voor categorie 1 en 2 stortplaatsen wordt het perco­laatwater volgens de frequentie aangegeven in onder­staande tabel bemonsterd en geanalyseerd door een erkend laboratorium in de discipline water, deeldomein afvalwater als vermeld in artikel 6, 5°, a), van het VLAREL. Het gezuiverde percolaat dat wordt geloosd wordt minstens maandelijks bemon­sterd en geanalyseerd. Deze controle (bemonstering en ana­lyse) worden voortgezet gedurende de periode van nazorg tot zolang percolaatwater wordt gevormd. De te analyseren stoffen omvatten ten minste de algemene kwaliteitsparameters (temperatuur, pH, geleidbaarheid, normale kationen en anionen) aange­vuld met de rele­vante verontreinigingsparameters (zware metalen, orga­nische stoffen) die worden vast­gelegd op basis van de samenstelling van de gestorte afvalstoffen. De lijst van parameters die bij de ana­lyses bepaald worden, draagt de goedkeuring van de Openbare Vlaamse Afvalstoffenmaat­schappij .
Op stortplaatsen met een actieve ontgassing wordt de samenstelling van het stortgas bepaald volgens de fre­quentie aangegeven in onderstaande tabel:
| Exploitatiefase | Nazorgfase
1.1 Hoeveelheid percolaat | Maandelijks 1,3 | Halfjaarlijks 3
1.2 Samenstelling percolaat 2 | Driemaandelijks 3 | Halfjaarlijks
1.3 Hoeveelheid en samenstelling van het oppervlaktewater 7 | Driemaandelijks 3 | Halfjaarlijks
2.4 Potentiële gasuitstoot en atmosferische druk 4 (CH4, CO2, O2, H2S, H2 enz...) | Maandelijks 1, 5 | Halfjaarlijks 6
Nota's: (1) De frequentie kan worden aangepast aan de hand van de mofologie van het gestorte afval in tumulusvorm, bedolven, enz. Dit moet in de vergunning worden vermeld. (2) De te meten parameters en te analyseren stoffen variëren naargelang van de samenstelling van het gestorte afval. Ze worden vermeld in de vergunning en weerspiegelen de uitloogkenmerken van de afvalstoffen. (3) Als de evaluatie van de gegevens aangeeft dat langere tussenpozen even effectief zijn, kunnen deze tussenpozen worden aangepast. Voor percolaten wordt de geleidbaarheid minstens eenmaal per jaar bepaald. (4) Deze metingen hebben hoofdzakelijk betrekking op het gehalte organisch materiaal in de afvalstoffen. (5) Ch4, CO2, O2 regelmatig, andere gassen naar behoefte, afhankelijk van de samenstelling van de gestorte afvalstoffen, waarbij ernaar gestreefd wordt de uitloogeigenschappen te weerspiegelen. (6) De doelmatigheid van het gasopvangsysteem wordt regelmatig gecontroleerd. (7) Op grond van de kenmerken van het stortterrein mag de bevoegde instantie bepalen dat deze metingen niet vereist zijn.
| Exploitatiefase | Nazorgfase
1.1 Neerslaghoeveelheid | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.2 Temperatuur min. max., 14.00 h MET) | Dagelijks | Maandgemiddelde
1.3 Heersende windrichting en -kracht | Dagelijks | Niet vereist
1.4 Verdamping lysimeter (1) | Dagelijks | Dagelijkse waarden, opgeteld tot maandwaarden
1.5 Luchtvochtigheid 14.00 h MET | Dagelijks | Maandgemiddelde
(1) of met een ander geschikte methode
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-b9a2e7fa2aa5f433ebaf1fb4 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
§1. Alleen als alle testen, vermeld in artikel 5.55.2.6, het bestaan van lekken uitsluiten, kan er aan het water een antivriesmiddel worden toegevoegd.
```

### flemish-vlarem-ii-1995 p-ca6741de7b2dc0a7d3051966 (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
§2. Als het gebruik van een antivriesmiddel noodzakelijk is, worden alleen toegelaten antivriesmiddelen gebruikt, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De samenstelling van het antivriesmiddel en de mengverhouding met het water wordt ter inzage gehouden van de toezichthouders.
Toegelaten antivriesmiddelen zijn monopropyleenglycol of bietenderivaat. De Vlaamse Milieumaatschappij kan de toegelaten antivriesmiddelen aanvullen of wijzigen. De toegelaten antivriesmiddelen worden bekendgemaakt in het Belgisch Staatsblad. De Vlaamse Milieumaatschappij kan alleen een antivriesmiddel toelaten of wijzigen als het gebruik van het antivriesmiddel bij een accidenteel lek niet leidt tot een aantasting van de kwaliteit van het grondwater die ernstiger is dan bij een lek van monopropyleenglycol.
```

### flemish-vlarem-ii-1995 p-3c9450ba5ae30e8738b31cb6 (cited by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
§3. Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in paragraaf 1 van dit artikel niet en gelden de verplichtingen, vermeld in paragraaf 2 van dit artikel, vanaf 1 januari 2015.
```

### flemish-vlarem-ii-1995 p-f1d9e86878415bba510a5fb8 (context by lk-8a116a87-9a88-40e2-8997-d4c5ac4a9c14)

```text
ART 5.64.1. (vanaf 2025-04-08)
Voor inrichtingen als vermeld in rubriek 64 van de indelingslijst, worden geen sectorale voorschriften bepaald. De algemene bepalingen en eventuele bijzondere voorwaarden zijn onverminderd van toepassing.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-8a43afdf-d5d4-459a-b13d-1fb56916d123)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-8a43afdf-d5d4-459a-b13d-1fb56916d123)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (cited by lk-8a43afdf-d5d4-459a-b13d-1fb56916d123)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-29bcdbf5c41399bc0d098737 (context by lk-8a43afdf-d5d4-459a-b13d-1fb56916d123)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-21a8abe9eb453e638317e326 (cited by lk-8a43afdf-d5d4-459a-b13d-1fb56916d123)

```text
§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:
1° het merk en serienummer;
2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing.
Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen.
Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6.
Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-c173523186ba029dda012685 (context by lk-8a43afdf-d5d4-459a-b13d-1fb56916d123)

```text
§3. Met behoud van de toepassing van artikel 5.53.3.3, §8, wordt de tellerstand van elke debietmeter op de eerste vijf werkdagen na de opstart en vervolgens wekelijks geregistreerd. Bij die registratie wordt ook de goede werking van de debietmeter gecontroleerd.
In afwijking van artikel 5.53.3.3, §8, hoeft geen tellerstand genoteerd te worden op de laatste dag van het jaar als de bemaling al is stopgezet en de tellerstand met toepassing van paragraaf 2 is doorgegeven via de webapplicatie van de Databank Ondergrond Vlaanderen.
Het eerste lid van deze paragraaf is niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-8b00bccb-39a7-4b45-816d-f2e9812c481e)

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

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-8b00bccb-39a7-4b45-816d-f2e9812c481e)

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

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (cited by lk-8b00bccb-39a7-4b45-816d-f2e9812c481e)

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

### flemish-vlarem-ii-1995 p-17031be3c8fba332794300aa (context by lk-8b00bccb-39a7-4b45-816d-f2e9812c481e)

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

### flemish-vlarem-ii-1995 p-708dcd5c53bb0456b9209ea1 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.1.2. (vanaf 2009-03-01)
De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput.
```

### flemish-vlarem-ii-1995 p-8de5ce5db15598241ea54e7e (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.1.4. (vanaf 2009-03-01)
Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
```

### flemish-vlarem-ii-1995 p-e8d1f4c179641346b27c22a1 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.3.2. (vanaf 2009-03-01)
De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa.
```

### flemish-vlarem-ii-1995 p-7129ccafae14db76a2b47a44 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
§ 1. In de lokalen waarin rubber of rub­beren voor­werpen worden opge­slagen is het ver­boden wand- en plafondbedekking uit te voeren in licht brandba­re materialen, of materialen die bij brand giftige gassen afgeven.
Het gebruik van poreuze materialen is slechts toege­laten wanneer deze zelfdovend zijn (NBN S21 - 203 categorie AO). Een attest, afgeleverd door een des­kundige, de leverancier of de installateur, dient door de exploitant ter inzage gehouden van de toezicht­houden­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-f4c6e7add427974e0a8752f5 (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige. De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar.
```

### flemish-vlarem-ii-1995 p-93aa58bf82172f74882bb71d (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.37.0.1. (vanaf )
Voor de uitbating van sloperijen gelden, benevens de algemene en eventuele bijzondere voor-waarden, de sectorale voorwaarden van hoofdstuk 5.2.
```

### flemish-vlarem-ii-1995 p-440a23799222a08235b5ab85 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.30.1.1. (vanaf )
[De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 20.3.5, 30.2.1° en 30.9 van de indelingslijst. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003) ]
```

### flemish-vlarem-ii-1995 p-03bb45cd283eda9c97502b53 (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.36.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-92279ebd0cde43d48ec0d600 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
ART. 5.36.0.2. (vanaf )
```

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-a969a7b615e4aa654c03e17e (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-1d36e56dc9d1e611c8d8e99e (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03 p-8c8f4a37d3cee0bcfccd9a14 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

```text
36.4. | 1° meer dan 10 ton in een lokaal | | | | | | | | | | | 2 | T
36.4. | 2° meer dan 100 ton in openlucht | | | | | | | | | | | 2 | T
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-39b336b16847afda14b7141e (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (cited by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (context by lk-8e8f155e-d451-4942-ad8e-1d1913385c4b)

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

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (context by lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-93f6a434e3a851ccb4f8290c (cited by lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a)

```text
ART. 2.3.7.2.3. (vanaf 2008-05-15)
Het besluit vermeld in artikel 2.3.7.2.1 wordt bekendgemaakt in het Belgisch Staatsblad. De vaststelling als zwemwater in de zin van dit besluit wordt ook uiterlijk de dag voor de aanvang van het badseizoen ter plaatse kenbaar gemaakt overeenkomstig artikel 2.3.7.2.1. De Commissie wordt onverwijld in kennis gesteld van het besluit en, in voorkomend geval, van de redenen van een wijziging in de lijst van zwemwateren.
```

### flemish-vlarem-ii-1995 p-9f25b060a2ff10d0a28390bc (context by lk-93f6a434-e3a8-41cc-b4f8-290cb8d51c0a)

```text
ART. 2.3.7.3.1. (vanaf 2008-05-15)
Op basis van de resultaten van de zwemwaterkwaliteitsbeoordeling, uitgevoerd overeenkomstig artikel 3 van deel II van bijlage 2.3.3, deelt de Vlaamse Milieumaatschappij het zwemwater, overeenkomstig de criteria, vermeld in artikel 4 van deel II van de bijlage 2.3.3., als volgt in :
1° slecht;
2° aanvaardbaar;
3° goed, of
4° uitstekend.
```

