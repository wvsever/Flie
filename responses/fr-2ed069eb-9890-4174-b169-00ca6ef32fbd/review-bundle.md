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
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.6,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93

- inputSha256: `40c0fa80849b853395a264ce7e0015350c59948e2231bba28f1c4796d12b1383`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2024-03-14/p-dada938609ad70edf55137ef (context), brussels-lez-decree-2024-03-14/p-dae1a769b48a1d947ffd58bf (cited), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context), brussels-lez-decree-2024-03-14/p-e51683e78c4cf5b158892870 (context), brussels-lez-decree-2024-03-14/p-e503f007db3deec9a824c91f (cited), brussels-lez-decree-2024-03-14/p-0236988158e4bc22d4716474 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (context), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a6b82fa335a36bfda09cac26 (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93","kind":"deadline","title":"Brussels low-emission zone, vehicles with a foreign number plate (decree of 25 January 2018, art. 9): registration is requested electronically before the vehicle enters the zone or, if that was impossible, at the latest on the fifth day after the day of entry","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit."},{"id":"e2","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren"},{"id":"e3","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed."},{"id":"e4","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."},{"id":"e5","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."},{"id":"e6","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad."},{"id":"e7","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-e503f007db3deec9a824c91f","quote":"Publicatie: 26 maart 2024"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat"},{"id":"e9","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie."},{"id":"e10","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"a) in het eerste lid worden de woorden \"met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° \" opgeheven;"},{"id":"e11","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025."},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e13","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e14","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."}],"actor":{"text":"Whoever brings a vehicle with a foreign number plate into the zone. Art. 9 does not say who must register; it names only the driver, for late registration.","evidenceIds":["e8","e1","e2"]},"action":{"text":"Request registration on the electronic form from Brussels Taxation (Brussel Fiscaliteit) before entering the zone. On 1 January 2027 at the latest the tax department of Atlas.brussels takes its place.","evidenceIds":["e1","e12","e13","e14"]},"conditions":[{"text":"The vehicle has a foreign number plate. Vehicles with a Belgian number plate do not have to be registered under art. 9.","evidenceIds":["e8"]},{"text":"Late application permitted where prior registration was impossible.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not required for number plates of countries for which Brussels Taxation has the information needed to check the access criteria. The registration portal names these countries.","evidenceIds":["e9"]},{"text":"Paper application in case of technical difficulty or impediment to electronic communication.","evidenceIds":["e4"]},{"text":"If stopped by mobile control, regularise on the spot.","evidenceIds":["e5"]}],"timing":[{"text":"Before entry, or conditionally by the fifth day following the day of entry.","evidenceIds":["e1","e2","e3"]},{"text":"Article 6(b) takes effect on publication, indicated as 26 March 2024.","evidenceIds":["e6","e7"]},{"text":"The change of authority takes place on the date set by the competent minister or, without such a decision, on 1 January 2027.","evidenceIds":["e13","e14"]}],"limitations":["Sources: archived Brussels decree of 14 March 2024 (NUMAC 2024002730), which amends the decree of 25 January 2018, and the archived Justel consolidation of that decree up to 9 July 2026. Later amendments, other than the decree of 17 September 2026, and the French text were not checked.","The whole of art. 9, with the supporting documents, the five-year validity and the fine, is in lk-aa61d969-30ad-4aec-8338-6f8ca0e23ea6.","Registration does not give access to a vehicle that fails the access criteria. The list of exempt countries is only in the portal, which was not read. No decision of a minister with an earlier date for the change to Atlas.brussels is archived.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e8","e6","e10","e11"],"note":"Latest start among the quoted parts. Art. 6, a) of the decree of 14 March 2024 gave the first sentence of art. 9 its present wording from 1 January 2025 (its art. 8). The rule on the electronic form and the fifth day, art. 6, b), applies from 26 March 2024. The change of authority does not apply from this date but on 1 January 2027 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text; only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-307e7e57-9e3d-491c-a35d-11b6410f0aef

- inputSha256: `a4e2e60f53c46072d6f9814514025a9c0f86232e5669d78f74110ff44b38be9f`
- dependencyDigests: `{}`
- passages: flemish-lez-amendment-decree-2023-09-22/p-d91f2a45902e61af10c23c9e (context), flemish-lez-amendment-decree-2023-09-22/p-77edff6124651ccc0d87333c (cited), flemish-lez-amendment-decree-2023-09-22/p-f0aae65fc568aab35e5e7188 (cited), flemish-lez-amendment-decree-2023-09-22/p-7bbc98139f770ebf4aef1ca9 (cited), flemish-lez-government-decree-2025-11-28/p-892dacde8be074035ca6b403 (context), flemish-lez-government-decree-2025-11-28/p-b6f2c08f8db2b3ab8b7bdbf2 (cited), flemish-lez-government-decree-2025-11-28/p-a354e8a9fef68c3e5fc882bc (context), flemish-lez-amendment-decree-2023-09-22/p-8f2a730ac4abe21fe8f43196 (context), flemish-lez-amendment-decree-2023-09-22/p-6be11df4baecf4b4f56119f9 (context), flemish-lez-amendment-decree-2023-09-22/p-a054d158df4241ca25d91d1a (cited), flemish-lez-amendment-decree-2023-09-22/p-21b3c77baf83c0c2aa412be5 (context), flemish-lez-amendment-decree-2024-04-26/p-4636eb36b2602903b8cccd3a (cited), flemish-lez-amendment-decree-2024-04-26/p-ac52739bd3a3f411b4e55eb5 (context), flemish-lez-government-decree-2025-11-28/p-5eb532cb5c7e17e243841078 (context), flemish-lez-government-decree-2025-11-28/p-b310428ff76e687f962ed399 (cited), flemish-lez-government-decree-2025-11-28/p-5b76479122165e8deabba71e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-307e7e57-9e3d-491c-a35d-11b6410f0aef","kind":"threshold","title":"Flemish low-emission zones, access conditions for category T under the 2023 wording (government decree of 26 February 2016, art. 2 § 1, first paragraph, 3°, as replaced by the decree of 22 September 2023; historical, applicable from 27 April 2024 to 14 December 2025): engine at least stage IIIa from 1 January 2016 to 31 December 2019, at least stage IIIb from 1 January 2020 to 31 December 2025, at least stage IV from 1 January 2026 and at least stage V from 1 January 2028; the stages from 2026 never took effect because the decree of 28 November 2025 replaced § 1 from 15 December 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-77edff6124651ccc0d87333c","versionId":"1485901","versionStart":"2024-04-27","quote":"1° paragraaf 1 wordt vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"3° de motorvoertuigen van de categorie T die voldoen aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"a) vanaf 1 januari 2016 tot en met 31 december 2019: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIa;"},{"id":"e4","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"b) vanaf 1 januari 2020 tot en met 31 december 2025: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e5","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"c) vanaf 1 januari 2026: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IV;"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-f0aae65fc568aab35e5e7188","versionId":"1485901","versionStart":"2024-04-27","quote":"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;"},{"id":"e7","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"b) vanaf 1 januari 2020: de motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase IIIb;"},{"id":"e8","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-7bbc98139f770ebf4aef1ca9","versionId":"1485901","versionStart":"2024-04-27","quote":"l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW."},{"id":"e9","sourceId":"flemish-lez-amendment-decree-2023-09-22","passageId":"p-a054d158df4241ca25d91d1a","versionId":"1485905","versionStart":"2024-04-27","quote":"Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e10","sourceId":"flemish-lez-amendment-decree-2024-04-26","passageId":"p-4636eb36b2602903b8cccd3a","versionId":"1503777","quote":"omdat op 27 april 2024 de wijzigingen aan het LEZ-besluit in werking treden"},{"id":"e11","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b6f2c08f8db2b3ab8b7bdbf2","versionId":"1535065","versionStart":"2025-12-15","quote":"wordt paragraaf 1 vervangen door wat volgt:"},{"id":"e12","sourceId":"flemish-lez-government-decree-2025-11-28","passageId":"p-b310428ff76e687f962ed399","versionId":"1535068","versionStart":"2025-12-15","quote":"Dit besluit treedt in werking op 15 december 2025."}],"actor":{"text":"Holder or driver of a motor vehicle of category T entering a Flemish LEZ.","evidenceIds":["e2"]},"action":{"text":"Under the 2023 wording, a T vehicle had access to a LEZ if its engine met at least the emission stage for the period concerned.","evidenceIds":["e1","e2"]},"conditions":[{"text":"1 January 2016 to 31 December 2019: at least stage IIIa.","evidenceIds":["e3"]},{"text":"1 January 2020 to 31 December 2025: at least stage IIIb.","evidenceIds":["e4"]},{"text":"Planned, never applied: from 1 January 2026: at least stage IV.","evidenceIds":["e5","e11","e12"]},{"text":"Planned, never applied: from 1 January 2028: at least stage V.","evidenceIds":["e6","e11","e12"]}],"exceptions":[{"text":"T vehicles with a power below 130 kW were always admitted until 31 December 2030 under 4°, l), stated in lk-81e0bab0-38ba-4889-8a90-c2e98896e33e.","evidenceIds":["e8"]}],"timing":[{"text":"This wording applied from 27 April 2024: the decree of 22 September 2023 entered into force six months after publication, and the decree of 26 April 2024 states that the changes enter into force on 27 April 2024.","evidenceIds":["e9","e10"]},{"text":"The decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025.","evidenceIds":["e11","e12"]},{"text":"The 2025 wording keeps for T only stage IIIa to 31 December 2019 and stage IIIb from 1 January 2020 without end date, so the stages IV and V of the 2023 wording never took effect.","evidenceIds":["e11","e7","e12"]}],"limitations":["Successors of lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036: lk-76c807dd-9df4-4d7c-98b5-a226f334174b (categories M and N, art. 2 § 1, first paragraph, 2°), lk-307e7e57-9e3d-491c-a35d-11b6410f0aef (category T, 3°), lk-81e0bab0-38ba-4889-8a90-c2e98896e33e (vehicles always admitted, 4°, points a) to l), with points m) and n) added in 2024) and lk-8ef552e0-68e2-417e-982f-d0d38536c638 (LPG, natural gas, bio-ethanol and hybrid vehicles, second paragraph), all in the 2023 wording.","Quoted from the Codex Vlaanderen copy of the Flemish government decree of 22 September 2023 (source flemish-lez-amendment-decree-2023-09-22, Codex document 1038882). The version dates the check prints are Codex's article-version dates; they are the dates the amendments took effect in the consolidated decree, not dates read from a Gazette.","Historical wording: it applied from 27 April 2024 (six months after publication; the date is stated in the preamble of the decree of 26 April 2024) until the decree of 28 November 2025 replaced art. 2 § 1 from 15 December 2025. The wording in force from 15 December 2025 is lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a (and lk-cd79b01a-eebc-4ca1-b72f-0ef742478cc3 for the always-admitted vehicles); the amending decree of 2023 itself is lk-5f794f4e-13c4-4abd-ba45-8a930abeb0d3.","The emission stages are defined in art. 2 § 6 of the government decree, which is not quoted here. The 2017 wording for T is lk-bffff4e5-fd40-4d86-8b02-deca459886f3.","A pending annulment action against the decree of 28 November 2025 is recorded in Codex metadata (see lk-bafa4bb9-15fd-487e-9d5b-351d96a5b223); what an annulment would mean for the 2023 wording was not examined. Municipal regulations may have announced dates based on the 2023 wording; they were not read here. Flie ships no zone criteria (ADR 0035); this is history and context for a company that records LEZ facts per vehicle.","LR5 improvement 2026-12-25: split from the compound record lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036, which joined the separately numbered points 2°, 3° and 4° and the second paragraph of art. 2 § 1 in the 2023 wording; this record states only the conditions for category T (3°). Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8af354ae-d323-4ab8-ac6e-2b9b836c3036","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the T conditions of the 2023 wording, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e1","e9","e10"],"note":"The decree of 22 September 2023 replaced art. 2 § 1 of the government decree of 26 February 2016. It started six months after its publication; the preamble of the decree of 26 April 2024 and the Codex give 27 April 2024. Stage IIIb already applied before under an earlier wording."},"applicationUntil":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e11","e12","e7"],"note":"Exclusive: 14 December 2025 was the last day. The decree of 28 November 2025 replaced art. 2 § 1 as a whole from 15 December 2025 and has no transitional clause. Stage IIIb stayed the requirement. The wording in force since then is in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a."},"verifiedOn":"2026-12-25"}}
```

## lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8

- inputSha256: `6d0c332677c8de947118551e538ed062a455f990ec5765b1c733e005ac6e8cc9`
- dependencyDigests: `{"lk-0e109133-60be-467e-acc4-311aaf612c7a": "acfe95e63eaabf9224799733c5ec4e5828378b9e2a405acf9b6c50ef7c398c0b"}`
- passages: brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-decree-2018-consolidated-2026-11/p-c92ddc9bf5e3fe842256af00 (context), brussels-lez-decree-2018-consolidated-2026-11/p-3929148ea663350266c4f04d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-amendment-2026-09-17/p-12dd24cd3b3d42ecfe0dedd6 (context), brussels-lez-amendment-2026-09-17/p-40345026e13b47144db22bd4 (cited), brussels-lez-amendment-2026-09-17/p-b23871f36bee008d4aa44184 (context), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 5 §§ 2-3 (consolidated to 9 July 2026): considering the nature, type or use of the motor vehicle as well as socio-economic criteria, access to the low-emission zone can be allowed after a derogation, granted by the Brussels tax authority (Brussel Fiscaliteit; from 1 January 2027 at the latest the tax department of Atlas.brussels) under the procedure of art. 8, for vehicles specially equipped for the maintenance and inspection of infrastructures and installations of general interest (art. 5 § 2, 9°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:"},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-3929148ea663350266c4f04d","quote":"Art. 5.[1 § 1."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e8","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e9","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e10","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-40345026e13b47144db22bd4","quote":"Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking."}],"actor":{"text":"The applicant for a derogation for a motor vehicle specially equipped for the maintenance and inspection of infrastructures and installations of general interest. Arts. 5 and 8 do not say who may apply; art. 8 speaks only of the applicant (aanvrager).","evidenceIds":["e3","e4","e12"]},"action":{"text":"May be allowed access to the low-emission zone after a derogation granted by the Brussels tax authority under the procedure of art. 8. That authority is Brussel Fiscaliteit until the change, the tax department of Atlas.brussels after it (1 January 2027 at the latest).","evidenceIds":["e2","e4","e7","e8","e9"]},"conditions":[{"text":"The vehicle is specially equipped for the maintenance and inspection of infrastructures and installations of general interest.","evidenceIds":["e3"]},{"text":"The derogation is given in view of the nature, type or use of the motor vehicle, as well as socio-economic criteria.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 5 in this wording (marked [1 … ]1) comes from the decree of 30 June 2022, art. 3, in force 11 July 2022; the text is consolidated up to 9 July 2026.","evidenceIds":["e5","e6","e1"]},{"text":"Which authority: art. 5 § 3 speaks of 'Brussel Fiscaliteit', and art. 1, 2° says what that means. Until the change it is the regional public service Brussel Fiscaliteit (Gewestelijke Overheidsdienst Brussel Fiscaliteit). After the change it is the tax department of Atlas.brussels (het departement Fiscale Diensten van Atlas.brussels), which takes over the tasks. The change takes place on the date set by the competent minister or, without such a decision, on 1 January 2027, so on 1 January 2027 at the latest.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Successors of lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54: lk-78ed5d5c-1758-42e0-9bbe-d13356e9aa31 (8°, emergency and rescue use), lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8 (9°, vehicles specially equipped for maintenance and inspection of infrastructure of general interest), lk-f69eba7c-e12d-4217-b0bb-fc3a2c264e25 (11°, exceptional transport with a permit) and lk-194459f8-1941-4862-9bcc-102b1b46877a (12°, mobile cranes). The prior electronic request of art. 8, first paragraph, which covers these categories, is stated in lk-0e109133-60be-467e-acc4-311aaf612c7a (a successor of lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee); the other art. 5 § 2 categories are not stated here.","'Specially equipped for the maintenance and inspection of infrastructures and installations of general interest' is not defined in the passage; whether a contractor's utility-works van qualifies is for the authority in charge to decide.","All quotations from the decree of 25 January 2018 come from one archived Justel copy, brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…), consolidated up to 9 July 2026 ('tekstbijwerking tot 09-07-2026'). Justel amendment markers such as '[2 … ]2' are part of the quoted text.","The decree of 17 September 2026 (brussels-lez-amendment-2026-09-17) is not worked into the archived consolidation; its arts. 29, 30 and 48 were read separately. It leaves the words of arts. 5, 6 and 8 as they are, but art. 29 changes the meaning of 'Brussel Fiscaliteit' for the whole decree. No decision of a minister with an earlier date for the change to Atlas.brussels is archived, so before 1 January 2027 check which of the two is in charge. The new address, portal and form were not checked. The change itself is in lk-79580889-f2a1-4f41-9581-ad14854a4f64. Other amendments made after 9 July 2026 were not checked.","Flie could keep the derogation reference and expiry date of a fleet vehicle as company data and remind the office; it must not tell users a vehicle is admitted.","Split on 25 December 2026 from lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54; this record states only the derogation category of art. 5 § 2, 9°, with § 3.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54","evidenceIds":["e3","e4"],"note":"Atomic successor of the compound original: the derogation category of art. 5 § 2, 9°, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-0e109133-60be-467e-acc4-311aaf612c7a","evidenceIds":["e4"],"note":"The derogation is granted under the procedure of art. 8, which starts with the prior electronic request for this category."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e5","e11"],"note":"Start of art. 5 in this wording, with § 2, 9° and § 3 (decree of 30 June 2022, art. 3), and of the present definition of 'Brussel Fiscaliteit' in art. 1, 2° (art. 1 of that decree). The points of § 2 that were changed later are not used here. A similar derogation may have applied before. The replacement of the authority by the tax department of Atlas.brussels does not apply from this date but later, on 1 January 2027 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule in the archived text. Only the authority changes, on 1 January 2027 at the latest. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-799edebd-327a-4146-a430-7ccc104f5993

- inputSha256: `07239e51f8d9739a6bf2c82aa0eadd8d89feef5e0ed35f99b47f0c5e823d3e3f`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7ab433abc97668e392cfe5ec (context), brussels-brudalex-2016/p-9c7ce398cca557a3ad03f919 (cited), brussels-brudalex-2016/p-38a13eac793df7410662e636 (cited), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-799edebd-327a-4146-a430-7ccc104f5993","kind":"definition","title":"Brudalex art. 1.1, 49° (definition inserted by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025): 'constructie' (construction) means a building (bouwwerk), engineering structure (kunstwerk), hydraulic work (waterbouwkundig werk) or a road","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9c7ce398cca557a3ad03f919","quote":"49° \"constructie\": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-38a13eac793df7410662e636","quote":"(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone applying a Brudalex provision that uses the term 'constructie', in particular the rules on rubble, recycled aggregates and soil.","evidenceIds":["e1"]},"action":{"text":"Reads 'constructie' as a building, engineering structure, hydraulic work or road.","evidenceIds":["e1"]},"timing":[{"text":"Inserted with marker [5 by art. 1.1 of the decree of 24 October 2024, in force from 1 August 2025.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef (art. 1.1, 48°-50°), one defined term per record; this record holds 49° ('constructie'). 'Openbare weg' (48°) is lk-80cdabf4-f7fd-468a-80d4-d51bf520a30c and 'partij' (50°) is lk-e17396d5-a6f0-44fa-8238-f3a9174af54b. Quotations re-checked against the archived text.","Archived Justel consolidation of the Brudalex decree of 1 December 2016 (brussels-brudalex-2016, SHA-256 97fb31bc…; header note 'tekstbijwerking tot 13-02-2025'), Dutch text. Its list of amending acts names a later decree of 17 September 2026 (published 30 November 2026) that amends only arts. 3.8.7, 3.8.10, 3.8.11 and 3.8.12. Points 48° to 54° carry marker [5, which the note under art. 1.1 dates (BESL 2024-10-24/16, art. 1.1; in force 1 August 2025). The consolidated text shows no later change to this point, and the later decree of 17 September 2026 in the list does not amend art. 1.1; an amendment not listed in the archived copy would not appear in it.","Context in the archived text: the term is used, among others, in art. 1.1, 52° ('puin': fractions of construction and demolition waste from works on 'constructies'), art. 4.8.1 § 3, 4 (a stabilising or load-bearing function for the construction), art. 4.9.1 § 1, 2° (use in or on the soil that is not part of a construction) and art. 4.9.5 § 3 (soils or aggregates not used under a construction).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions or exceptions exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2c80ae49-f89a-4f71-99ff-42d7eda4b6ef","evidenceIds":["e1"],"note":"Atomic successor: art. 1.1, 49° (definition of 'constructie')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e1","e2"],"note":"Justel shows 1 August 2025 as the start of Art. 1.1, 49° of the Brussels waste decree of 1 December 2016 (Brudalex), under Art. 1.1 of the decree of 24 October 2024. The amending decree, with any transitional rules, is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-910c345d-ab13-491f-a033-b7c545c75b20

- inputSha256: `ab421d20941242e0005face5bbf272c222c92d193cd70cf7c5170f017f4ec949`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (context), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (context), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-910c345d-ab13-491f-a033-b7c545c75b20","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 4: fees excluding VAT for an LEZ permission of 1 week, 1 month, 4 months or 1 year: EUR 35, 60, 170 or 455 (class A), EUR 50, 135, 455 or 1,275 (class B), EUR 60, 175, 630 or 1,815 (class C)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"Gewoon tarief 1 week 1 maand 4 maanden 1 jaar\n(in euro)\nTariefklasse A € 35 € 60 € 170 € 455\n(M1)\nTariefklasse B € 50 € 135 € 455 € 1.275\n(M2/N1)\nTariefklasse C € 60 € 175 € 630 € 1.815\n(M3/N2/N3)"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement"}],"actor":{"text":"Eligible paid-admission applicant.","evidenceIds":["e1"]},"action":{"text":"Article 4 sets the fee for an LEZ permission by tariff class and by length of the permission. The amounts exclude VAT (article 1).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only for vehicles that can get an LEZ permission under article 4 (see lk-c28f33ef-a8e3-40c3-839f-f2b9c196a810). A permission can never end after the period in which the vehicle qualifies, so a longer permission can be cut short.","evidenceIds":["e4"]}],"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e3"]}],"quantities":[{"text":"Class A (M1): 1 week EUR 35, 1 month EUR 60, 4 months EUR 170, 1 year EUR 455, excluding VAT.","evidenceIds":["e1","e2"]},{"text":"Class B (M2 and N1, such as vans up to 3.5 tonnes): 1 week EUR 50, 1 month EUR 135, 4 months EUR 455, 1 year EUR 1,275, excluding VAT.","evidenceIds":["e1","e2"]},{"text":"Class C (M3, N2 and N3): 1 week EUR 60, 1 month EUR 175, 4 months EUR 630, 1 year EUR 1,815, excluding VAT.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Not every vehicle that is refused can buy this permission; article 4 lists which ones can. The table columns were checked visually against page 2 of the official PDF.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e3"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e3"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. Fees for 2028 are not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621

- inputSha256: `42936be5346049fdcab18456e0ae27bb32a2410eb6636a66c5cfd77bbb1b2711`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-d1f313d8137a2155ef34b6eb (context), antwerp-lez-price-regulation-2026-2027/p-b48969c10da09deadf9e68e5 (cited), antwerp-lez-price-regulation-2026-2027/p-9c7b7e0d84b6e567eb498bd1 (cited), antwerp-lez-price-regulation-2026-2027/p-67c12f165b9ca6bba5b3f8d4 (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621","kind":"financial","title":"Antwerp LEZ fee regulation 2026-2027, art. 7 § 1: the fee for an LEZ permission is refunded in full on a written request within one week of its start date, or within three months if the plate was cancelled, the vehicle was a total loss or the plate moved to a compliant vehicle before that date","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-\ntoelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s)."},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel uiterlijk 1 week na de startdatum van de geldigheidsduur van de LEZ-\ntoelating;"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel uiterlijk drie maanden na de startdatum van de geldigheidsduur van de\nLEZ-toelating als vóór de startdatum van de geldigheidsduur van de LEZ-\ntoelating:"},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"LEZ-toelating werd aangevraagd, geschrapt is;"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel het motorvoertuig door de verzekering totaal verlies verklaard is;"},{"id":"e6","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Ofwel de nummerplaat verbonden is aan een motorvoertuig dat voldoet\naan de gewestelijke toegangsvoorwaarden"},{"id":"e7","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het\ninschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat"},{"id":"e8","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-9c7b7e0d84b6e567eb498bd1","quote":"geval bij de aanvraag tot terugbetaling toegevoegd."},{"id":"e9","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-9c7b7e0d84b6e567eb498bd1","quote":"wordt de betreffende LEZ-toelating ingetrokken (en wordt de ingetrokken LEZ-toelating geacht\nnooit te zijn verleend)."},{"id":"e10","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven"},{"id":"e11","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"§1. LEZ-toelatingen komen in aanmerking voor een volledige terugbetaling wanneer cumulatief\naan de volgende voorwaarden is voldaan"},{"id":"e12","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-b48969c10da09deadf9e68e5","quote":"De\npersoon die de terugbetaling aanvraagt wordt geacht hiervoor de toestemming te\nhebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager"}],"actor":{"text":"Original applicant, plate holder or their legal successor seeking refund.","evidenceIds":["e1"]},"action":{"text":"Article 7 § 1 gives a full refund of the fee for an LEZ permission if the request comes from an entitled person, in writing and in time. The permission is then withdrawn and counts as never granted.","evidenceIds":["e11","e1","e2","e3","e9"]},"conditions":[{"text":"Written request by the original applicant, the plate holder or their legal successor. The person who asks is presumed to have the consent of the plate holder or the original applicant.","evidenceIds":["e1","e12"]},{"text":"The three-month limit applies only if, before the start date of the permission, the number plate was cancelled, the insurer declared the vehicle a total loss, or the plate was attached to a vehicle that meets the regional access conditions. Proof of this must be added to the request.","evidenceIds":["e3","e4","e5","e6","e7","e8"]}],"timing":[{"text":"Request at the latest one week after the start date of the permission; or at the latest three months after it if one of the three events happened before the start date.","evidenceIds":["e2","e3"]},{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e10"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","A full refund withdraws the permission with effect from its start, so an entry that already took place would no longer be covered. A partial refund for a permission of four months or a year is in lk-f65e4d8c-fec2-4c84-a17d-d7b6acddbd2f.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e10"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. How a later refund request for a permission bought before that date is handled is not stated."},"verifiedOn":"2026-12-25"}}
```

## lk-a21925a2-16fa-4f75-b2ac-449fba1c1880

- inputSha256: `913c07f1422f17a765c4bed755309984e4796bfab8bcbde6a9b304ebd254fdd3`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (cited), antwerp-lez-price-regulation-2026-2027/p-368b586e36a1599b62874a00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a21925a2-16fa-4f75-b2ac-449fba1c1880","kind":"definition","title":"Antwerp LEZ fee regulation 2026-2027, arts. 1 and 2: from 1 January 2026 up to and including 31 December 2027 the city charges a fee, excluding VAT, for access of vehicles that the Flemish LEZ order does not admit; terms follow the municipal LEZ regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een\nretributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de\nVlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone\nAntwerpen"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"},{"id":"e3","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-c22d4a76358daa1a6d0cbf04","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens\nde definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan."},{"id":"e4","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-\nregelgeving"},{"id":"e5","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,\ninclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en\nveilige ontsluiting van de lage-emissiezone"}],"actor":{"text":"Vehicles that have no access to the Antwerp low-emission zone under the Flemish LEZ order and use a paid service of the city.","evidenceIds":["e1"]},"action":{"text":"For 2026 and 2027 the city charges a fee for giving such vehicles access to the zone. The rates exclude VAT and follow the VAT rules in force. Terms have the meaning of the municipal LEZ regulation, including later changes to it.","evidenceIds":["e1","e5","e2","e4","e3"]},"timing":[{"text":"The fee regulation applies from 1 January 2026 up to and including 31 December 2027 (art. 1).","evidenceIds":["e1"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","This regulation does not decide which vehicles are admitted (Flemish LEZ order, lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a) and does not state the VAT rate.","No rule for the time after 31 December 2027 is archived; do not carry these terms or amounts over to 2028 without the next council decision.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1"],"note":"Art. 1 of the Antwerp fee regulation for 2026-2027 (council decision of 15 December 2025). What applied before 2026 is in an earlier fee regulation that is not archived."},"applicationUntil":{"status":"KNOWN","value":"2028-01-01","evidenceIds":["e1"],"note":"Exclusive end: art. 1 sets a period that ends on 31 December 2027. No regulation for 2028 is archived."},"verifiedOn":"2026-12-25"}}
```

## lk-b47bf89e-3148-443d-9649-c3d6d95daf08

- inputSha256: `a11c5d620aa32991d07a3e7cc041391cf1f091602bb623c221aa08681f5443be`
- dependencyDigests: `{}`
- passages: flemish-lez-annex-gazette-2017-05-09/p-e13c763ff0f3679c9af18ca7 (context), flemish-lez-annex-gazette-2017-05-09/p-1a1b3ef1cb7916630552e175 (cited), flemish-lez-annex-gazette-2017-05-09/p-ecef4e10eb0f8029cdd110a9 (cited), flemish-lez-annex-gazette-2017-05-09/p-447299839f12a3c70496ef7b (context), flemish-lez-annex-gazette-2017-05-09/p-3a0892bbced12c4a14a8ae46 (cited), flemish-lez-annex-gazette-2017-05-09/p-022a58ff544e0af7bc9f2ec2 (context), flemish-lez-amendment-decree-2019-09-06/p-ba1a447448efb2f95f1208a1 (context), flemish-lez-amendment-decree-2019-09-06/p-66cedbf30007429a51cd0639 (cited), flemish-lez-amendment-decree-2019-09-06/p-458f0fd5ef659b473d39ce57 (context), flemish-lez-amendment-decree-2019-09-06/p-ecd7a95b5786e8fed007a010 (context), flemish-lez-amendment-decree-2019-09-06/p-9549e4d5632fe24532f1c6d8 (cited), flemish-lez-amendment-decree-2019-09-06/p-5bf4a26f9af7b1baf8944688 (context), flemish-lez-government-decree-2016/p-3e56d708183beb457290c35a (cited), flemish-lez-government-decree-2016/p-cbb1937937a4eed606065065 (cited), flemish-lez-government-decree-2016/p-d767e9a6244b9658522eeb43 (context), flemish-lez-government-decree-2016/p-b399e5b695586432182a0f88 (cited), flemish-lez-government-decree-2016/p-cf8d891e07476c5bd28d61e3 (cited), flemish-lez-government-decree-2016/p-15e4740546e5c1f9ca6237d2 (context), flemish-lez-government-decree-2016/p-761ac3c954463815e1dbd353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b47bf89e-3148-443d-9649-c3d6d95daf08","kind":"definition","title":"Flemish low-emission zones, unknown Euro norm of heavy vehicles (government decree of 26 February 2016, art. 2 §§ 2 and 3, 5°; in this form since 1 January 2020): for M3, N3 and N2 vehicles with a reference mass of more than 2610 kg an unknown norm is derived from the date of first registration in Belgium or abroad: euro I from 1 October 1993, euro II from 1 October 1996, euro III from 1 October 2001, euro IV from 1 October 2006, euro V from 1 October 2009 and euro VI from 1 January 2014; the EEV norm counts as Euro V","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-1a1b3ef1cb7916630552e175","quote":"§ 2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm."},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 oktober 2009 tot en met 31 december 2013 euro V"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3a0892bbced12c4a14a8ae46","quote":"vanaf 1 januari 2014 euro VI"},{"id":"e6","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:"},{"id":"e7","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-9549e4d5632fe24532f1c6d8","versionId":"1387018","versionStart":"2019-11-01","quote":"met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020."},{"id":"e8","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cbb1937937a4eed606065065","versionId":"1535122","versionStart":"2025-12-15","quote":"Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ."},{"id":"e10","sourceId":"flemish-lez-government-decree-2016","passageId":"p-b399e5b695586432182a0f88","versionId":"1535122","versionStart":"2025-12-15","quote":"5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:\ndatum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm\nvanaf 1 oktober 1993 tot en met 30 september 1996 euro I\nvanaf 1 oktober 1996 tot en met 30 september 2001 euro II\nvanaf 1 oktober 2001 tot en met 30 september 2006 euro III\nvanaf 1 oktober 2006 tot en met 30 september 2009 euro IV\nvanaf 1 oktober 2009 tot en met 31 december 2013 euro V\nvanaf 1 januari 2014 euro VI"},{"id":"e11","sourceId":"flemish-lez-government-decree-2016","passageId":"p-3e56d708183beb457290c35a","versionId":"1535122","versionStart":"2025-12-15","quote":"§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm."},{"id":"e12","sourceId":"flemish-lez-government-decree-2016","passageId":"p-cf8d891e07476c5bd28d61e3","versionId":"1535122","versionStart":"2025-12-15","quote":"§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank."},{"id":"e13","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"in paragraaf 3 worden de woorden \"databank van DIV\" vervangen door het woord \"Kruispuntbank\";"},{"id":"e14","sourceId":"flemish-lez-amendment-decree-2019-09-06","passageId":"p-66cedbf30007429a51cd0639","versionId":"1387014","versionStart":"2020-01-01","quote":"de woorden \"of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ\" ingevoegd;"},{"id":"e15","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ecef4e10eb0f8029cdd110a9","quote":"voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse"}],"actor":{"text":"LEZ database administration and holders of M3, N3 and heavier N2 vehicles whose emission norm is not known.","evidenceIds":["e8","e10"]},"action":{"text":"The unknown norm is derived from the date of first registration using the table, and the derived norm is entered in the LEZ database; an EEV vehicle counts as Euro V.","evidenceIds":["e8","e10","e11","e12"]},"conditions":[{"text":"The norm counts as unknown for a Belgian vehicle when it is not in the Crossroads Bank for Vehicles, and for a foreign vehicle when it is not on the registration certificate or not in the foreign registers that can be reached through the national contact point.","evidenceIds":["e9"]}],"timing":[{"text":"The table and the EEV rule came with the decree of 31 March 2017 and have not changed since. Until 31 December 2019 the norm of a Belgian vehicle was unknown when it was not in the DIV database.","evidenceIds":["e1","e2","e3","e4","e5","e15","e6","e13","e7"]}],"quantities":[{"text":"Date of first registration: 1 October 1993 to 30 September 1996 euro I; 1 October 1996 to 30 September 2001 euro II; 1 October 2001 to 30 September 2006 euro III; 1 October 2006 to 30 September 2009 euro IV; 1 October 2009 to 31 December 2013 euro V; from 1 January 2014 euro VI.","evidenceIds":["e10"]},{"text":"Reference mass of more than 2610 kg for N2.","evidenceIds":["e10"]}],"limitations":["Quoted from the Codex Vlaanderen consolidation of the government decree of 26 February 2016 on low-emission zones (flemish-lez-government-decree-2016, art. 2 in the version from 15 December 2025) and, for the origin of the table, from the decree of 31 March 2017 (Belgian Official Gazette of 9 May 2017).","The general rule of art. 2 §§ 3-6 is also in lk-47e281fc-b2e5-4348-9642-409303d20271 and the EEV rule in lk-b3713c2a-3d5b-47e4-9d66-5f21c75e2d1a; this record adds the full table for heavy vehicles. Light vehicles: lk-67011b2d-b791-44e3-a830-19af9a184999. The earlier tables for N2 up to 2610 kg and for tractors: lk-8356c8f3-b4c2-4800-a2a5-6277392f5a65 and lk-a011a79e-c36a-47b5-8232-6285a69929da.","Interpretation note: the reference mass is defined by Regulation (EC) No 715/2007, art. 3(3), per § 6 of the same article; whether a given company vehicle is N2 or N3 depends on the classification in the royal decree of 15 March 1968, not checked here.","The annex with the emission limit values per standard (Gazette page 55502 onwards, PDF page 166) is printed in an embedded font that the extraction cannot read; it was not checked here. Municipal zone regulations may add conditions; none was read for this proposition.","Flie ships no zone criteria (ADR 0035).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e6","e13","e14","e7"],"note":"Since 1 January 2020 the test for an unknown norm refers to the Crossroads Bank for Vehicles and the foreign registers (decree of 6 September 2019, art. 2, 8° and 9°, and art. 6). The table and the EEV rule are older, with another test for an unknown norm."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked. The current consolidated text (version from 15 December 2025) holds the same table."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f4b11823-646d-41e2-ae82-fc50b75a0a9e","evidenceIds":["e10","e2"],"note":"Successor for the heavy-vehicle table and the EEV rule, which still apply."}]}
```

## lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc

- inputSha256: `aac7d4f81432ec51c3b945d66197f887f746bb85f86f4c1443322c07a7083f97`
- dependencyDigests: `{}`
- passages: brussels-lez-gazette-2022-07-11/p-bcf31ec2d216e141ec7ea368 (context), brussels-lez-gazette-2022-07-11/p-2e5ec32683a601d3cbef204f (cited), brussels-lez-gazette-2022-07-11/p-d5d30d1a60d7e0c17e3f9be1 (context), brussels-lez-gazette-2022-07-11/p-552ef62876efbe071fb10edc (context), brussels-lez-gazette-2022-07-11/p-8f02280cdf7a8401bdcf1840 (cited), brussels-lez-gazette-2022-07-11/p-b1c9bfa02d1c00679ef716f3 (context), brussels-lez-gazette-2022-07-11/p-7a58dd1f20aecd0a5df1cb47 (context), brussels-lez-gazette-2022-07-11/p-7a5f27bc7c30ebedddcf088f (cited), brussels-lez-gazette-2022-07-11/p-5af9e3e17b5bbba425d6626e (context), brussels-lez-gazette-2022-07-11/p-5f0ca26cfd5e1eefbc669d9e (context), brussels-lez-gazette-2022-07-11/p-ea878d9191ddf102690c80d1 (cited), brussels-lez-gazette-2022-07-11/p-346d6806cf8436039271cea5 (cited), brussels-lez-gazette-2022-07-11/p-fdbd9a0101ac056454001b02 (context), brussels-lez-gazette-2022-07-11/p-e0a32375f48ff0e21d6e0137 (cited), brussels-lez-gazette-2022-07-11/p-51296c12a5d7292f03f9eb8d (context), brussels-lez-gazette-2022-07-11/p-382b3c06d950bd1b9815bb93 (context), brussels-lez-gazette-2022-07-11/p-e77528766f491c72afbe4b29 (cited), brussels-lez-gazette-2022-07-11/p-14f03bb454ae41e3d0a41f91 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (context), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-b40343b9edc2fcfa3c93f431 (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-gazette-2022-07-11/p-d14b4cc1785c0b165de48666 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc","kind":"amendment","title":"Brussels Government decree of 30 June 2022 changing the low-emission-zone decree of 25 January 2018 (criteria for 2025-2036), art. 14: in force since its publication on 11 July 2022, except art. 13 on annex 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering"},{"id":"e2","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"emissiezone gericht op de invoering van de criteria voor 2025 - 2036"},{"id":"e3","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-2e5ec32683a601d3cbef204f","quote":"BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403"},{"id":"e4","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Art. 14. Het besluit treedt in werking op de dag van publicatie in het"},{"id":"e5","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-8f02280cdf7a8401bdcf1840","quote":"Belgisch Staatsblad, behalve wat betreft artikel 13, dat uitwerking heeft"},{"id":"e6","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-7a5f27bc7c30ebedddcf088f","quote":"lage-emissiezone, gewijzigd bij de besluiten van de Brusselse Hoofd-"},{"id":"e7","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-ea878d9191ddf102690c80d1","quote":"Art. 3. Artikel 5 van hetzelfde besluit, gewijzigd bij de besluiten van"},{"id":"e8","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-ea878d9191ddf102690c80d1","quote":"ber 2020, wordt vervangen als volgt:"},{"id":"e9","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"Art. 4. In artikel 6 van hetzelfde besluit worden de volgende"},{"id":"e10","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e77528766f491c72afbe4b29","quote":"Art. 11. Artikel 20, tweede lid van hetzelfde besluit, wordt vervan-"},{"id":"e11","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-a4a349373cc0624f3992e882","quote":"(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>"},{"id":"e13","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-346d6806cf8436039271cea5","quote":"3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en"},{"id":"e14","sourceId":"brussels-lez-gazette-2022-07-11","passageId":"p-e0a32375f48ff0e21d6e0137","quote":"kalenderjaar vanaf 15 juli 2022.”;"}],"actor":{"text":"Brussels-Capital Region Government, which changed its decree of 25 January 2018.","evidenceIds":["e1"]},"action":{"text":"Changes the decree of 25 January 2018 on the low-emission zone, among others by replacing art. 1 (definitions) and art. 5 (access criteria, derogations, unknown or corrected Euro standard), changing art. 6 (day pass) and replacing the second paragraph of art. 20 (transition period).","evidenceIds":["e2","e6","e11","e7","e8","e9","e10"]},"exceptions":[{"text":"Art. 13, which replaces annex 2, has its own earlier start: 1 April 2021 (record lk-cd991ff5-da3b-4f02-972f-7c7814da1ddf).","evidenceIds":["e5"]}],"timing":[{"text":"In force on the day of publication in the Belgian Official Gazette, 11 July 2022.","evidenceIds":["e4","e3","e12"]},{"text":"Two rules in the decree name a later first day themselves: the maximum of 24 day passes per calendar year runs from 15 July 2022, and the access table of art. 5 § 1, 3° from 1 January 2025.","evidenceIds":["e14","e13"]}],"limitations":["This is the changing decree as published. Use these records for the rules themselves: lk-cdba411a-ac3d-4b70-8c73-1912f4bbbe26 (access of cars and vans from 2025), lk-f291ba49-bb11-4dea-a56b-bbdba7ea242d (lorries N2 and N3), lk-e37a76e9-f322-467a-ae17-b08807ba8367 (unknown Euro standard), lk-90655a58-4fe1-462d-983d-6c21a480df3f (correction with the certificate of conformity), lk-fb3fb308-4736-4574-9e61-cdf10a6faad0, lk-1450dd83-b3b5-4dbd-8182-07f893d73aa8 and lk-563f7a9f-9df8-4dba-964e-b623db4183f5 (day pass, yearly maximum and fee) and lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b (transition period).","Later texts changed or concerned parts of this decree: the decree of 14 March 2024 (brussels-lez-decree-2024-03-14; among others the petrol cells for L1 and L2 in the table, one cell of annex 1 and the late purchase of a day pass), the ordinances of 17 October 2024 and 21 March 2025, Constitutional Court ruling 174/2025, which annulled the latter and holds that the 2025 timetable started on 1 January 2025, and the decree of 17 September 2026 on the change from Brussel Fiscaliteit to Atlas.brussels.","Archived Gazette issue of 11 July 2022 (brussels-lez-gazette-2022-07-11), extracted from the PDF. The Dutch and French columns are mixed line by line, so its quotes are short pieces of one column. Annexes 1 and 2 cannot be read in the text layer.","The decree also changes arts. 3, 8, 10, 11, 12, 18 and 19 and annex 1. These changes are not stated here.","Split on 25 December 2026 from lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3; this record states only what the decree changes and when it entered into force.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e3"]},"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e4","e3","e12"],"note":"Art. 14: the day of publication, 11 July 2022. Art. 13 (annex 2) is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text. Later decrees changed some of the replaced provisions."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-34f9f3d5-0ffb-4529-8ea9-0d4ed08c6ab3","evidenceIds":["e4"],"note":"Atomic successor: what the decree of 30 June 2022 changes and its entry into force."}]}
```

## lk-f686d01b-8ead-433e-810c-5acfaa67ef99

- inputSha256: `97c1c4bcf0dfb01b27626331f5375c50294881fbc557e4f6955762faf8a3784e`
- dependencyDigests: `{}`
- passages: flemish-lez-decree-2015/p-223bde785245491726227446 (context), flemish-lez-decree-2015/p-b393dce7e28eb2b98af31678 (cited), flemish-lez-decree-2015/p-d3541c15746e7eaee55773c6 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c226cbc231005e4f753bca8 (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-5736b664188779a284f8df12 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-3125e58fabc409bc9d5139c9 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-39c0b730522ee33b08f67242 (context), flemish-lez-government-decree-2016/p-7ec2adc337ffd1ad0a236fe7 (context), flemish-lez-government-decree-2016/p-73690381e41ae8e949c5f69c (cited), flemish-lez-government-decree-2016/p-f8a1c6741efd42183cf353ef (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-0c3ae8d803aed96d20c5818e (context), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-cecddfd43c81650a198d7d23 (cited), flemish-supplementary-traffic-regulations-decree-2008-05-16/p-260a894d4980a7ce4f3d8579 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f686d01b-8ead-433e-810c-5acfaa67ef99","kind":"obligation","title":"Flemish LEZ decree of 27 November 2015, art. 3 § 3 (version from 1 March 2016), with art. 4 of the decree of 16 May 2008 (version from 5 April 2009): the LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; where the signs of a municipal LEZ must be placed on a regional road, art. 4 of that decree always applies, so the municipality's supplementary regulation is submitted to the Flemish Government with the sign locations, the Government may approve, refuse, modify or replace it, and it enters into force only after approval, modification or replacement or after 60 days from notification without decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens."},{"id":"e2","sourceId":"flemish-lez-decree-2015","passageId":"p-b393dce7e28eb2b98af31678","versionId":"1278502","versionStart":"2016-03-01","quote":"Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing."},{"id":"e3","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-5736b664188779a284f8df12","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen."},{"id":"e4","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering."},{"id":"e5","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst."},{"id":"e12","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"De Vlaamse Regering kan het aanvullend reglement :"},{"id":"e6","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°."},{"id":"e7","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-3125e58fabc409bc9d5139c9","versionId":"1108478","versionStart":"2009-04-05","quote":"Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd."},{"id":"e9","sourceId":"flemish-lez-government-decree-2016","passageId":"p-73690381e41ae8e949c5f69c","versionId":"1286759","versionStart":"2016-03-01","quote":"De volgende regelgevende teksten treden in werking op 1 maart 2016:\n1° het decreet van 27 november 2015;"},{"id":"e13","sourceId":"flemish-supplementary-traffic-regulations-decree-2008-05-16","passageId":"p-cecddfd43c81650a198d7d23","versionId":"1108486","versionStart":"2009-04-05","quote":"Ten aanzien van de geadresseerde worden de termijnen die beginnen te lopen vanaf de kennisgeving met een aangetekende of gewone brief, berekend vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst."}],"actor":{"text":"The municipality that introduces a LEZ and whose LEZ traffic signs must be placed on a regional road (submits its supplementary regulation), and the Flemish Government (decides on it).","evidenceIds":["e2","e4","e12"]},"action":{"text":"The LEZ traffic signs F 117 and F 118 are placed under the decree of 16 May 2008; for a municipal LEZ whose signs must be placed on a regional road, the municipality's supplementary regulation goes through the approval procedure of art. 4 of that decree.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where the signs of a LEZ introduced by the municipality under art. 3 § 2 must be placed on a regional road, art. 4 of the decree of 16 May 2008 always applies.","evidenceIds":["e2"]},{"text":"Under art. 4 of the decree of 16 May 2008, the municipal supplementary regulation on a regional road is submitted to the Flemish Government for approval, with the locations where the municipality places the signs; the Government may approve, refuse, modify or replace it; it can enter into force only after approval, modification or replacement, and it is deemed approved if the Government has not decided within 60 days of notification.","evidenceIds":["e3","e4","e5","e12","e6","e7"]}],"timing":[{"text":"Government decision within 60 days of notification of the supplementary regulation, otherwise deemed approved. Where notification is by registered or ordinary letter, art. 12 of the decree of 16 May 2008 counts terms that run from notification, for the addressee, from the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise.","evidenceIds":["e7","e13"]},{"text":"Art. 3 of the LEZ decree in its version from 1 March 2016; arts. 4 and 12 of the decree of 16 May 2008 in their versions from 5 April 2009 (Codex version dates).","evidenceIds":["e1","e2","e3","e13","e9"]}],"quantities":[{"text":"60 days for the Government's decision.","evidenceIds":["e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish decree of 27 November 2015 on low-emission zones (source flemish-lez-decree-2015, SHA-256 fe615328…); the article versions quoted carry no end date in the copy. Whether they are still the versions in force on 25 December 2026, and any amendment after the copy was made, was not verified.","The decree of 16 May 2008 was read in its Codex copy (article versions from 5 April 2009, no end date in the copy); art. 4 § 1 is subject to arts. 3 and 6 of that decree, which are not stated here. Who places the traffic signs (art. 7) is in lk-c1f1ce17-c7e9-4f12-afad-ebc8d5f4cb17 and who bears their cost (art. 10, first sentence) in lk-4bb778cd-b951-495e-ab16-20117c1fab7d. The Highway Code (art. 71.2), which lays down signs F 117 and F 118, was not read; art. 3 of the archived Ghent LEZ regulation (source ghent-lez-regulation-2026) describes F117 and F118 as the signs that mark the start and end of the low-emission zone, which is a municipal text, not the Highway Code.","LR5 improvement 2026-12-25: split from lk-824b16a0-dd6f-40d7-86a0-9ea56788966c; this record states only the placing of the LEZ traffic signs (art. 3 § 3, both paragraphs) with the approval procedure of art. 4 of the decree of 16 May 2008 that art. 3 § 3, second paragraph, makes applicable on regional roads, and adds art. 12 of that decree on how a term from notification by letter is counted. Arts. 7 and 10, first sentence, of that decree are general rules on all traffic signs with their own actors and are stated in separate records. Quotations re-read against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-824b16a0-dd6f-40d7-86a0-9ea56788966c","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original: the placing of the LEZ traffic signs under art. 3 § 3 with the art. 4 approval procedure, from the same archived texts."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e9","e1","e2"],"note":"Art. 9 of the Flemish Government decree of 26 February 2016 puts the LEZ decree of 27 November 2015 in force on 1 March 2016; the quoted article version dates from that day, with no later version in the archived copy. A given zone starts only with the regulation of its municipality. The quoted arts. 4 and 12 of the decree of 16 May 2008 are older (5 April 2009)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-lez-decree-2024-03-14 p-dada938609ad70edf55137ef (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 5. In artikel 8, eerste lid, van hetzelfde besluit wordt het woord "2° /1," ingevoegd tussen de woorden "2°, " en "3° ".
```

### brussels-lez-decree-2024-03-14 p-dae1a769b48a1d947ffd58bf (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 6. In artikel 9 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° " opgeheven;
b) het derde lid wordt vervangen als volgt:
"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-e51683e78c4cf5b158892870 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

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
Dossiernummer : 2024031405
Naar boven
Naar boven
```

### brussels-lez-decree-2024-03-14 p-e503f007db3deec9a824c91f (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Titel
2024002730
14 MAART 2024. - Besluit van de Brusselse Hoofdstedelijke Regering van 14/03/2024 tot wijziging, met het oog op het instellen van meer flexibiliteit voor mantelzorgers en personen met beperkte mobiliteit, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 maart 2024
Nummer: 2024002730
bladzijde: 37271
Dossiernummer: 2024-03-14/05
Inwerkingtreding : 5 april 2024
Deze tekst wijzigt de volgende tekst:
2018030279
```

### brussels-lez-decree-2024-03-14 p-0236988158e4bc22d4716474 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Inhoudstafel
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a6b82fa335a36bfda09cac26 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93)

```text
Art. 10.De in artikel 3.2.20 van het Wetboek bedoelde contractuele of statutaire personeelsleden zijn de personeelsleden die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek.
[1 Voor de mobiele controle zijn de contractuele of statutaire personeelsleden bedoeld in artikel 3.2.20 van het Wetboek de personeelsleden van Brussel Mobiliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek]1
----------
(1)<BESL 2022-06-30/02, art. 6, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Eedaflegging
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën zoals bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorieën M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14° Aardgas: vloeibaar of samengeperst aardgas;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16° Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19° ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26° : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, § 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27° mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28° mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-2db8a480-5cf3-4ba9-9b41-527c78ed2f93, lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2023-09-22 p-d91f2a45902e61af10c23c9e (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de volgende wijzigingen aangebracht:
1° een punt 7°/1 wordt ingevoegd, dat luidt als volgt:
“7°/1 koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;”;
2° een punt 12° en 13° worden toegevoegd, die luiden als volgt:
“12° ceremonieel vervoer: vervoer vermeld in artikel 2, 1°, van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer;
13° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;”.
```

### flemish-lez-amendment-decree-2023-09-22 p-77edff6124651ccc0d87333c (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-amendment-decree-2023-09-22 p-f0aae65fc568aab35e5e7188 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-amendment-decree-2023-09-22 p-7bbc98139f770ebf4aef1ca9 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-government-decree-2025-11-28 p-892dacde8be074035ca6b403 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-government-decree-2025-11-28 p-b6f2c08f8db2b3ab8b7bdbf2 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-government-decree-2025-11-28 p-a354e8a9fef68c3e5fc882bc (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-amendment-decree-2023-09-22 p-8f2a730ac4abe21fe8f43196 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-amendment-decree-2023-09-22 p-6be11df4baecf4b4f56119f9 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
De gemeenten bevestigen het ingaan van nieuwe voorwaarden vermeld in art.2, 1°, 2° en 3° zoals bepaald in art.3, §2 van het Decreet betreffende lage-emissiezones.
```

### flemish-lez-amendment-decree-2023-09-22 p-a054d158df4241ca25d91d1a (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
Dit besluit treedt in werking 6 maanden na de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-lez-amendment-decree-2023-09-22 p-21b3c77baf83c0c2aa412be5 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
De Vlaamse minister, bevoegd voor omgeving, is belast met de uitvoering van dit besluit.
```

### flemish-lez-amendment-decree-2024-04-26 p-4636eb36b2602903b8cccd3a (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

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

### flemish-lez-amendment-decree-2024-04-26 p-ac52739bd3a3f411b4e55eb5 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
Aan artikel 2, §1, 4°, van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones, vervangen bij het besluit van de Vlaamse Regering van 22 september 2023, worden een punt m) en n) toegevoegd, die luiden als volgt:
"m) de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor 5 jaar;
n) de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld in artikel 4, § 2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze sedert meer dan dertig jaar in gebruik zijn genomen.".
```

### flemish-lez-government-decree-2025-11-28 p-5eb532cb5c7e17e243841078 (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
In artikel 2 van hetzelfde besluit wordt een zesde paragraaf toegevoegd:
"§ 6. Op basis van het voortgangsrapport dat in het kader van het Luchtbeleidsplan wordt opgesteld, zal de Vlaamse Regering, en voor het eerst in 2027, de effecten van de LEZ evalueren. In functie hiervan zal zij een beslissing nemen over, indien nodig, het verstrengen van de toegangsvoorwaarden vermeld in § 1 of, indien mogelijk, het afschaffen van het LEZ-kader.".
```

### flemish-lez-government-decree-2025-11-28 p-b310428ff76e687f962ed399 (cited by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
Dit besluit treedt in werking op 15 december 2025.
```

### flemish-lez-government-decree-2025-11-28 p-5b76479122165e8deabba71e (context by lk-307e7e57-9e3d-491c-a35d-11b6410f0aef)

```text
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2870a172cbab2cf97a27f60d (cited by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
L3, L4, L5, L6, L7 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3** Minimum Euro 4 Minimum Euro 5 Verbod Interdiction Verbod Interdiction
*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse réf. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
(1)<BESL 2024-03-14/05, art. 2, 009; Inwerkingtreding : 05-04-2024>
§ 2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:
1° de voertuigen voor speciale doeleinden in de betekenis van het koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van kampeerwagen;
2° [3 de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;]3
[3 2/1° de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;]3
3° de voertuigen waarvan de titularis van de nummerplaat of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, [3 ...]3 houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking kan per speciale kaart slechts voor één enkel voertuig worden gevraagd;
4° de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen en die niet zijn vermeld in punt 2°. Deze afwijking wordt niet toegekend aan de voertuigen van categorie M2 en M3, klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968 ;
5° de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen;
6° de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld [2 artikel 4, § 2]2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer dan dertig jaar in gebruik zijn genomen;
7° de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden of andere commerciële doeleinden waarvoor het "oldtimer voertuig" deel uitmaakt van het "businessconcept";
8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;
10° de voertuigen die speciaal aangepast zijn voor markten, kermissen, optochten en ambulante handel, evenals voor de productie van audiovisuele films;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-99d42a57000233a4893b95ad (cited by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16° de voertuigen van de krijgsmacht;
17° de landbouwvoertuigen;
18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8aa4990fe358c97d792fb51a (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 6.§ 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
§ 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8° identiteit van de aanvrager.
§ 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden.
§ 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
§ 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-c92ddc9bf5e3fe842256af00 (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 4.§ 1 In uitvoering van artikel 3.2.16 van het Wetboek wordt op het grondgebied van het Brussels Hoofdstedelijk Gewest een lage-emissiezone in de zin van onderhavig besluit gecreëerd die het grondgebied van het administratief arrondissement "Brussel-Hoofdstad" omvat,[1 ...]1 afgezien van de weggedeelten die aangeduid zijn als "de Ring" in het Brussels Hoofdstedelijk Gewest.
§ 2 De toegangswegen tot bepaalde overstapparkings, alsook deze die de bereikbaarheid verzekeren tot de Ring voor het vekeer dat van buiten de zone komt, zoals opgenomen in bijlage 2, zijn uitgesloten van de lage-emissiezone.
§ 3 Zonder afbreuk te doen aan artikel 5, is deze lage-emissiezone overeenkomstig artikel 3.2.16, § 1 van het Wetboek, permanent en van toepassing op elk voertuig, ingeschreven in België of in het buitenland, dat de openbare weg in de voornoemde zone gebruikt.
----------
(1)<BESL 2018-09-27/04, art. 2, 002; Inwerkingtreding : 20-10-2018>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-3929148ea663350266c4f04d (cited by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 5.[1 § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de emissies van luchtverontreinigende stoffen van de gemotoriseerde voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor:
1° de gemotoriseerde voertuigen waarvan de motor geen luchtverontreinigende stoffen uitstoot, zoals elektrische voertuigen en de voertuigen die werken op waterstof;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die voldoen aan de volgende voorwaarden:
a) vanaf 1 januari 2018 tot en met 31 december 2018,:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II of 2;
2) de voertuigen met een benzine- of aardgasmotor;
b) vanaf 1 januari 2019 tot en met 31 december 2019:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
c) vanaf 1 januari 2020 tot en met 31 december 2021:
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
d) vanaf 1 januari 2022 tot en met 31 december 2024:
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V of 5, 5a of 5b;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de euronorm II of 2;
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens het tijdschema dat in diezelfde tabel is vastgesteld:
Categorieën van voertuigen/
Catégories de véhicules Brandstof/Carburant 2025 2028 2030 2035 2036
M1 Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
```

### brussels-lez-amendment-2026-09-17 p-12dd24cd3b3d42ecfe0dedd6 (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 september 2015 betreffende de uitvoering van de ordonnantie van 29 juli 2015 tot invoering van een kilometerheffing in het Brussels Hoofdstedelijk Gewest voor zware voertuigen bedoeld of gebruikt voor het vervoer van goederen over de weg, ter vervanging van het Eurovignet;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 april 2016 houdende uitvoering van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 14 juli 2016 tot uitvoering van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie en van de ordonnantie van 8 oktober 2015 houdende algemene regels betreffende de inhouding, de terugvordering en de niet-vereffening van subsidies op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 november 2016 betreffende de duurzame wijkcontracten;
Gelet op het besluit van de Regering van het Brussels Hoofdstedelijk Gewest van 1 december 2016 betreffende het beheer van afvalstoffen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot vaststelling van de modaliteiten van het gunstregime toepasselijk op de successierechten bij overdracht van familiale ondernemingen en familiale vennootschappen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot vaststelling van de modaliteiten van het gunstregime toepasselijk op de schenkingsrechten bij overdracht van familiale ondernemingen en familiale vennootschappen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot aanwijzing van de ambtenaren bedoeld in de ordonnantie van 23 december 2016 betreffende de gewestbelasting op de inrichtingen van toeristisch logies;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 betreffende het Stadsbeleid;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 19 januari 2017 tot aanwijzing van de ambtenaren bedoeld in de ordonnantie van 23 december 2016 betreffende de gewestbelasting op de inrichtingen van toeristisch logies;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 23 maart 2017 betreffende de Stadsvernieuwingscontracten;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 20 september 2018 tot aanwijzing van de instanties bedoeld in artikel 28 derde lid van de ordonnantie van 9 juli 2015 houdende geharmoniseerde regels betreffende de administratieve geldboeten bepaald bij de wetgeving op het vlak van werkgelegenheid en economie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 3 mei 2019 tot aanwijzing van de statutaire of contractuele personeelsleden bevoegd voor de uitoefening van de activiteiten van de Comités tot aankoop van onroerende goederen;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 september 2019 houdende de aanstelling van bevoegde ambtenaren in het kader van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 28 november 2019 houdende de aanstelling van de bevoegde dienst en agenten in het kader van de overname van de dienst van de verkeersbelasting op de autovoertuigen en van de belasting op de inverkeerstelling door het Brussels Hoofdstedelijk Gewest;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 433 tot 435 van het Wetboek van de inkomstenbelastingen 1992;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 433 tot 435 van het Wetboek van de inkomstenbelastingen 1992 betreffende de personen als bedoeld in artikel 439 van hetzelfde Wetboek;
```

### brussels-lez-amendment-2026-09-17 p-40345026e13b47144db22bd4 (cited by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8; excerpt; retrieve the complete passage with source.passages)

```text
[... 320 characters before]
 maart 2020 tot uitvoering van de artikelen 24 tot en met 26 van de ordonnantie van 21 december 2012 tot vaststelling van de fiscale procedure in het Brussels Hoofdstedelijk Gewest betreffende de personen als bedoeld in artikel 27/1 van dezelfde ordonnantie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 69 tot 71 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 26 maart 2020 tot uitvoering van de artikelen 69 tot 71 van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure betreffende de personen als bedoeld in artikel 75, eerste lid, van dezelfde ordonnantie;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 24 juni 2021 tot uitvoering van de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen;
Overwegende dat vanaf 1 januari 2027 het besluit van de Brusselse Hoofdstedelijke Regering van 15 december 2016 betreffende de oprichting van de Gewestelijke Overheidsdienst Brussel Fiscaliteit wordt opgeheven door artikel 22, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels;
Overwegende dat de opdrachten uitgevoerd door de Gewestelijke Overheidsdienst Brussel Fiscaliteit ten laatste vanaf 1 januari 2027, zullen worden uitgevoerd door het departement Fiscale Diensten binnen Atlas.brussels in uitvoering van de artikelen 8 en 23, §§ 2 en 3, van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels.
Overwegende dat het bijgevolg aangewezen is om in de betrokken regelgevende teksten de bepalingen met de aanduiding van de Gewestelijke Overheidsdienst Brussel Fiscaliteit en van zijn ambtenaren of personeelsleden te vervangen;
Overwegende evenwel dat de aanwijzingen van de bevoegde ambtenaren om de kohieren van de milieubelasting uitvoerbaar te verklaren, de moeilijkheden op te lossen die kunnen rijzen met betrekking tot de inning van de milieubelasting en de ontvangst van de kennisgevingen van overdracht van het voorwerp van de milieubelasting, respectievelijk geregeld door de artikelen 1, 3 en 4 van het besluit van de Brusselse Hoofdstedelijke Regering van 11 juli 2013 tot aanwijzing van ambtenaren in het kader van de inkohiering, de inning en de invordering van de milieubelasting bedoeld in de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, moeten worden opgeheven aangezien de fiscale procedure die van toepassing is op deze milieubelasting sinds 1 januari 2023 wordt geregeld door de ordonnantie van 6 maart 2019 betreffende de Brusselse Codex Fiscale Procedure; dat voor de uitvoering van deze bepalingen, de ambtenaren die bevoegd zijn om de kohieren uitvoerbaar te verklaren, de bezwaren en de kennisgevingen van overdracht van de b
[... 2852 characters after]
```

### brussels-lez-amendment-2026-09-17 p-b23871f36bee008d4aa44184 (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/09/17/2026007333/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-b40343b9edc2fcfa3c93f431 (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8, lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 2. Voor de toepassing van dit besluit worden met voertuigen die werken op een benzinemotor gelijkgesteld:
1° De voertuigen die werken op LPG;
2° De voertuigen die werken op bio-ethanol.
```

### brussels-lez-decree-2018-consolidated-2026-11 p-61ad6382c8ce2c216485d577 (context by lk-5e2b8712-b20f-46ec-9e57-d4717c6039e8)

```text
Art. 7. De in artikel 3.2.16 § 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-brudalex-2016 p-7ab433abc97668e392cfe5ec (context by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
13° "milieu-informatie": de informatie zoals omschreven door de ordonnantie van 18 maart 2004 inzake toegang tot milieu-informatie;
14° "batterijen en accu's": bron van door rechtstreekse omzetting van chemische energie verkregen elektrische energie, bestaande uit een of meer primaire (niet-oplaadbare) batterijcellen of uit een of meer secundaire (oplaadbare) batterijcellen;
15° "afgedankte batterijen of accu's": elke batterij of accu waarvan de houder zich ontdoet, of voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
16° "band": elke volle of met lucht gevulde rubberband, met inbegrip van bandages en met uitzondering van fietsbanden;
17° "versleten band": elke band die, zonder voorbereiding voor hergebruik, niet of niet meer kan gebruikt worden voor het doel waarvoor de band oorspronkelijk bestemd was en waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen;
18° "elektrische en elektronische apparatuur (EEA)": apparaten die afhankelijk zijn van elektrische stromen of elektromagnetische velden om naar behoren te werken en apparaten voor het opwekken, overbrengen en meten van die stromen en velden en die bedoeld zijn voor gebruik met een spanning van maximaal 1 000 volt bij wisselstroom en 1 500 volt bij gelijkstroom;
19° "afgedankte elektrische en elektronische apparatuur (AEEA)": de elektrische en elektronische apparatuur, met inbegrip van alle onderdelen, sub-eenheden en verbruiksmaterialen die volledig deel uitmaken van het product op het moment dat het wordt afgedankt, waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen en die een afvalstof vormt in de zin van de ordonnantie afvalstoffen;
20° "huishoudelijk AEEA": AEEA dat afkomstig is van particuliere huishoudens en AEEA dat afkomstig is van commerciële, industriële, institutionele en andere bronnen en die naar aard en hoeveelheid met die van particuliere huishoudens vergelijkbaar is. Afvalstoffen van EEA die waarschijnlijk zowel door particuliere huishoudens als door andere gebruikers dan particuliere huishoudens worden gebruikt, worden in elk geval als huishoudelijk AEEA aangemerkt; In geval van twijfel over het huishoudelijk of professionele karakter van een apparaat wordt de beslissing ter goedkeuring voorgelegd aan het Instituut;
21° "vennootschappen met sociaal oogmerk": verenigingen zonder winstoogmerk en vennootschappen met sociaal oogmerk, erkend overeenkomstig het besluit van 16 juli 2010 van de Brusselse Hoofdstedelijke Regering betreffende de erkenning en de betoelaging van verenigingen zonder winstoogmerk en van vennootschappen met sociaal oogmerk die bedrijvig zijn in de hergebruik- en recyclingsector in de zin van het besluit.
22° "valoriseerbare materialen" : afvalstoffen die het statuut van afvalstoffen kunnen verliezen in het Brussels Hoofdstedelijk Gewest :
- als ze de einde-afvalfase hebben bereikt in het Vlaams Gewest volgens artikel 36 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen of
- als ze de einde-afvalfase hebben bereikt in het Waals Gewest volgens artikel 4 ter van het decreet van 27 juni 1996 betreffende afvalstoffen of als ze gevaloriseerd kunnen worden volgens de bepalingen van het besluit van de Waalse Regering van 14 juni 2001 waarbij de nuttige toepassing van sommige afvalstoffen bevorderd wordt;
23° "ordonnantie milieuvergunningen": de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
24° "ordonnantie afvalstoffen": de ordonnantie van 14 juni 2012 betreffende afvalstoffen;
25° "ordonnantie bodem": de ordonnantie van 5 maart 2009 betreffende het beheer en de sanering van verontreinigde bodems;
26° "wetboek van inspectie": het wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid, zoals ingesteld door de ordonnantie van 8 mei 2014 tot wijziging van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu alsook andere wetgevingen inzake milieu, en tot instelling van een Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid;
27° "Minister": de Minister tot wiens bevoegdheid het leefmilieu behoort.
[3 28° "Verordening (EG) nr. 1013/2006": Verordening (EG) Nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen;
29° "Verordening (EG) nr. 1069/2009": Verordening (EG) Nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002;
30° "Verordening (EU) nr. 142/2011": Verordening (EU) nr. 142/2011 van de Commissie van 25 februari 2011 tot uitvoering van Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot uitvoering van Richtlijn 97/78/EG van de Raad wat betreft bepaalde monsters en producten die vrijgesteld zijn van veterinaire controles aan de grens krachtens die richtlijn;
```

### brussels-brudalex-2016 p-9c7ce398cca557a3ad03f919 (cited by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
31° "compostering": een aerobe gecontroleerde afbraak van biodegradeerbare materie, die door het vrijkomen van biologische warmte toelaat om geschikte temperaturen te bekomen voor het ontwikkelen van thermofiele bacteriën;
32° "bijkomend inzamelpunt": inrichting voor het inzamelen van afvalstoffen zoals bedoeld in punt 14 toegevoegd na de tabel van de bijlage van het besluit van de Brusselse Hoofdstedelijke regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
33° "matras": product bestemd om op te slapen en te rusten, geschikt voor het gebruik door elk persoon voor een lange periode, bestaand uit een sterke hoes, gevuld met kernmaterialen, en dat kan worden geplaatst op een bestaande ondersteunende bedstructuur, inclusief toppers die bovenop de matras worden gelegd;
34° "afgedankte matras": elke matras die onder de definitie van "afvalstof" valt zoals beoogd in artikel 3, 1°, van de ordonnantie afvalstoffen, ongeacht het gewicht, de vorm, het volume, de samenstelling of het gebruik;
35° "kunststof": een materiaal bestaande uit een polymeer zoals bedoeld in artikel 3, punt 5, van Verordening (EG) nr. 1907/2006, waaraan mogelijk additieven of andere stoffen zijn toegevoegd, en dat als een structureel hoofdbestanddeel van eindproducten kan worden gebruikt, met uitzondering van natuurlijke polymeren die niet chemisch zijn gewijzigd;
36° "product voor eenmalig gebruik": een product dat niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
37° "kunststofproduct voor eenmalig gebruik": een product dat geheel of gedeeltelijk van kunststof is gemaakt en niet werd bedacht, ontworpen of in de handel gebracht om binnen zijn levensduur meerdere cycli te maken door te worden teruggestuurd naar een producent om opnieuw gevuld te worden of opnieuw gebruikt te worden voor het doel waarvoor het gemaakt was;
38° "vistuig": elk voorwerp of onderdeel van een werktuig dat wordt gebruikt in de visserij of de aquacultuur om in zee levende organismen af te zonderen, te vangen of te kweken, of dat op het zeeoppervlak drijft en wordt uitgezet met als doel dergelijke in zee levende organismen aan te trekken, te vangen of te kweken;
39° "vistuigafval": elk vistuig dat valt onder de definitie van "afvalstoffen" in artikel 3, 1°, van de ordonnantie afvalstoffen, met inbegrip van alle afzonderlijke bestanddelen, stoffen of materialen die deel uitmaakten of bevestigd waren aan dergelijk vistuig toen het werd afgedankt, werd achtergelaten of verloren raakte;
40° "vochtige doekjes": alle vooraf bevochtigde doekjes voor persoonlijke hygiëne, en huishoudelijk gebruik;
41° "ballonnen": alle ballonnen, met uitzondering van ballonnen voor industriële of andere professionele toepassingen en die niet op particuliere basis aan consumenten worden verstrekt;
42° "tabaksproducten": producten die geconsumeerd kunnen worden en die, al is het slechts ten dele, bestaan uit tabak, ook indien genetisch gemodificeerd;
43° "peuken": alle afval van tabaksproducten met plastic filters voor eenmalig gebruik en alle afval van plastic filters voor eenmalig gebruik dat op de markt is gebracht als producten die in combinatie met tabaksproducten moeten worden gebruikt;
44° "cateringmateriaal": alles wat gebruikt wordt voor het aanbieden en het nuttigen van etenswaren en drank, met uitsluiting van voorverpakte dranken of etenswaren;
45° "cateringmateriaal voor eenmalig gebruik": cateringmateriaal dat een product voor eenmalig gebruik is;
46° "bereide voedingsmiddelen": voedingsmiddelen die ter plaatse worden klaargemaakt, samengesteld, geschikt, opgewarmd, geregenereerd of ontdooid;
47° "openbare entiteit": elke rechtspersoon die behoort tot één van de categorieën bedoeld in artikel 1.3.1, 4°, van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, met uitzondering van federale en gemeenschapsoverheden en van Europese en internationale instellingen]3;
[5 48° "openbare weg": een weg zoals gedefinieerd in artikel 2, 18° van de ordonnantie van 3 juli 2008 betreffende bouwplaatsen op de openbare weg;
49° "constructie": een bouwwerk, kunstwerk, waterbouwkundig werk of een weg;
50° "partij": een afgescheiden en identificeerbare hoeveelheid afvalstoffen, stoffen of materialen van homogene milieuhygiënische kwaliteit van maximum 5.000 ton;
```

### brussels-brudalex-2016 p-38a13eac793df7410662e636 (cited by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
51° "eindgebruiker": de eigenaar, exploitant of gebruiker van het ontvangende perceel die de opdracht heeft gegeven om het gerecycleerd granulaat of de grond te gebruiken, of bij ontstentenis de aannemer belast met deze werken;
52° "puin": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie van bouw- en sloopafval afkomstig van bouw-, renovatie- of sloopwerken van constructies;
53° "gerecycleerd granulaat": de granulometrische steenachtige en zandige fractie en de bitumineuze fractie afkomstig van de verwerking van puin;
54° "breker": een inrichting of een uitrusting voor de mechanische verwerking van puin tot gerecycleerd granulaat.]5
§ 2. [4 § 2. Onverminderd de definities in dit artikel zijn de definities van
- de ordonnantie milieuvergunningen,
- de ordonnantie afvalstoffen,
- de ordonnantie bodem,
- de Europese verordeningen bedoeld in paragraaf 1
van toepassing op het huidig besluit]4.
----------
(1)<BESL 2019-06-06/23, art. 1, 003; Inwerkingtreding : 15-08-2019>
(2)<ORD 2021-05-06/01, art. 40, 004; Inwerkingtreding : 22-05-2021>
(3)<BESL 2022-06-23/14, art. 1.1, 005; Inwerkingtreding : 08-08-2022>
(4)<BESL 2022-06-23/14, art. 1.2, 005; Inwerkingtreding : 08-08-2022>
(5)<BESL 2024-10-24/16, art. 1.1, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-799edebd-327a-4146-a430-7ccc104f5993)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### antwerp-lez-price-regulation-2026-2027 p-0cce1677d77bfe637d8cc2b1 (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Artikel 4 – Tarieven LEZ-toelating
Een LEZ-toelating kan aangevraagd worden voor volgende voertuigen:
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en
installaties van algemeen belang;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor
noodsituaties of voor reddingsoperaties;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die
gebruikt worden voor activiteiten die vallen onder één van volgende stedelijke
reglementen:
o Het retributiereglement standplaatsen openbare markten en standplaatsen
ambulante handel op het openbaar domein;
o Het retributiereglement op inname van het openbaar en privaat domein van de
stad Antwerpen voor evenementen en manifestaties;
o Het retributiereglement op de standplaatsen op de bovenlokale en lokale
kermissen;
```

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-a21925a2-16fa-4f75-b2ac-449fba1c1880)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-a21925a2-16fa-4f75-b2ac-449fba1c1880)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20, lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621, lk-a21925a2-16fa-4f75-b2ac-449fba1c1880)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### antwerp-lez-regulation-2023-12-18 p-0939a7c89af2812a376ea3dd (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
§1. Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een geldigheidsduur van een week, een maand, vier maanden of een jaar.
```

### antwerp-lez-regulation-2023-12-18 p-8db8190a6341970ad632f4d4 (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
§2. De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder. De ingangs- en einddatum van de LEZ-toelating worden vermeld in de definitieve goedkeuring. De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement.
Bijvoorbeeld: op 5 september 2025 wordt voor een dieselvoertuig Euro 4 een LEZ-toelating met een looptijd van 4 maanden aangevraagd. Deze LEZ-toelating zal als einddatum 31 december 2025 hebben aangezien vanaf 1 januari 2026 voor een LEZ-toelating minimum Euro 5 vereist is.
```

### antwerp-lez-regulation-2023-12-18 p-481d1d85147663c1ad2c4a30 (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
§3. De verleende LEZ-toelating is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-price-regulation-2026-2027 p-d1f313d8137a2155ef34b6eb (context by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621)

```text
Artikel 7 – Terugbetaling LEZ-toelating
```

### antwerp-lez-price-regulation-2026-2027 p-b48969c10da09deadf9e68e5 (cited by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621)

```text
§1. LEZ-toelatingen komen in aanmerking voor een volledige terugbetaling wanneer cumulatief
aan de volgende voorwaarden is voldaan:
o De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-
toelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s). De
persoon die de terugbetaling aanvraagt wordt geacht hiervoor de toestemming te
hebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager;
o De aanvraag tot terugbetaling gebeurt binnen één van onderstaande periodes:
o Ofwel uiterlijk 1 week na de startdatum van de geldigheidsduur van de LEZ-
toelating;
o Ofwel uiterlijk drie maanden na de startdatum van de geldigheidsduur van de
LEZ-toelating als vóór de startdatum van de geldigheidsduur van de LEZ-
toelating:
▪ Ofwel de nummerplaat verbonden aan het motorvoertuig waarvoor de
LEZ-toelating werd aangevraagd, geschrapt is;
▪ Ofwel het motorvoertuig door de verzekering totaal verlies verklaard is;
▪ Ofwel de nummerplaat verbonden is aan een motorvoertuig dat voldoet
aan de gewestelijke toegangsvoorwaarden zoals bepaald in artikel 2 van
het LEZ-besluit.
Het bewijs van schrapping of het bewijs van totaal verlies of een kopie van het
inschrijvingsbewijs van het motorvoertuig waaraan de nummerplaat verbonden is, wordt in dat
```

### antwerp-lez-price-regulation-2026-2027 p-9c7b7e0d84b6e567eb498bd1 (cited by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621)

```text
geval bij de aanvraag tot terugbetaling toegevoegd.
Als aan de hiervoor vermelde voorwaarden cumulatief is voldaan, wordt het betaalde tarief voor
de LEZ-toelating terugbetaald op het bij de aanvraag opgegeven rekeningnummer. In dat geval
wordt de betreffende LEZ-toelating ingetrokken (en wordt de ingetrokken LEZ-toelating geacht
nooit te zijn verleend).
```

### antwerp-lez-price-regulation-2026-2027 p-67c12f165b9ca6bba5b3f8d4 (context by lk-9bc5aa37-7f28-447a-b5ea-d66c161ef621)

```text
§2. De LEZ-toelatingen met een geldigheidsduur van vier maanden of een jaar komen in
aanmerking voor een gedeeltelijke terugbetaling wanneer cumulatief aan de volgende
voorwaarden is voldaan:
o De terugbetaling wordt schriftelijk gevraagd door de initiële aanvrager van de LEZ-
toelating of door de titularis van de nummerplaat, of door hun rechtsopvolger(s). De
persoon die de terugbetaling aanvraagt, wordt geacht hiervoor de toestemming te
hebben bekomen van de titularis van de nummerplaat dan wel de initiële aanvrager;
3
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
o De LEZ-toelating is nog minstens 1 maand geldig:
o Ofwel op het moment van de aanvraag tot terugbetaling, te rekenen vanaf de dag
na de aanvraag;
o Ofwel op de datum dat de nummerplaat verbonden aan het motorvoertuig
waarvoor de LEZ-toelating werd aangevraagd, geschrapt is, op voorwaarde dat de
aanvraag tot terugbetaling uiterlijk drie maanden na deze gebeurtenis wordt
ingediend;
o Ofwel op de datum dat het motorvoertuig door de verzekering totaal verlies
verklaard is, op voorwaarde dat de aanvraag tot terugbetaling uiterlijk drie
maanden na deze gebeurtenis wordt ingediend;
```

### antwerp-lez-price-regulation-2026-2027 p-368b586e36a1599b62874a00 (context by lk-a21925a2-16fa-4f75-b2ac-449fba1c1880)

```text
Artikel 3 – Tariefklassen
Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:
Tariefklasse Geldt voor Omschrijving
Tariefklasse A Voertuigcategorie M1 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
ten hoogste acht zitplaatsen, die van de
bestuurder niet meegerekend.
Tariefklasse B Voertuigcategorie M2 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
meer dan acht zitplaatsen, die van de
bestuurder niet meegerekend, en met een
maximale massa van ten hoogste 5 ton.
Voertuigcategorie N1 Voor het vervoer van goederen ontworpen
en gebouwde voertuigen met een
maximummassa van ten hoogste 3,5 ton.
Tariefklasse C Voertuigcategorie M3 Voertuig voor het vervoer van passagiers
ontworpen en gebouwde voertuigen met
meer dan acht zitplaatsen, die van de
bestuurder niet meegerekend, en met een
maximale massa van meer dan 5 ton.
```

### flemish-lez-annex-gazette-2017-05-09 p-e13c763ff0f3679c9af18ca7 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
artikel 27.4.1 van de Wegcode. De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van
de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de
nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2°;
g) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld
in het kader van het decreet van 21 december 2012 tot compensatie van de openbare dienstverplichting tot het vervoer
van personen met een handicap of een ernstig beperkte mobiliteit;
h) de voertuigen die uitgerust zijn met een rolstoellift en die geen voertuigen zijn als vermeld in punt e), f) of g).
De toegang geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2°;
i) mobiele kranen als vermeld in artikel 1, § 1, 9, van het koninklijk besluit van 15 maart 1968.
```

### flemish-lez-annex-gazette-2017-05-09 p-1a1b3ef1cb7916630552e175 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§ 2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm.
EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton.
55500 MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD
```

### flemish-lez-annex-gazette-2017-05-09 p-ecef4e10eb0f8029cdd110a9 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§ 3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend
is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse
voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de databank van DIV. Voor buitenlandse
voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat. De volgende data worden
gebruikt om de norm te bepalen als die niet bekend is:
1° voor voertuigen van de categorie M1:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 juli 1992 tot en met 31 december 1996 euro 1
vanaf 1 januari 1997 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
;
2° voor voertuigen van de categorie N1, gewichtsklasse I:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2000 euro 2
```

### flemish-lez-annex-gazette-2017-05-09 p-447299839f12a3c70496ef7b (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
;
3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2001 euro 2
vanaf 1 januari 2002 tot en met 31 december 2006 euro 3
vanaf 1 januari 2007 tot en met 31 december 2011 euro 4
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 augustus 2020 euro 6
vanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp
vanaf 1 januari 2022 euro 6d
;
4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
```

### flemish-lez-annex-gazette-2017-05-09 p-3a0892bbced12c4a14a8ae46 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro V
vanaf 1 september 2016 euro VI
;
5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55501
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV
vanaf 1 oktober 2009 tot en met 31 december 2013 euro V
vanaf 1 januari 2014 euro VI
;
6° voor voertuigen van de categorie T:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
```

### flemish-lez-annex-gazette-2017-05-09 p-022a58ff544e0af7bc9f2ec2 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
vanaf 1 januari 2014 fase IV
```

### flemish-lez-amendment-decree-2019-09-06 p-ba1a447448efb2f95f1208a1 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
In artikel 1 van het besluit van de Vlaamse Regering van 26 februari 2016 betreffende lage-emissiezones worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° Kruispuntbank: de Kruispuntbank van de voertuigen, vermeld in artikel 4 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen;";
2° er wordt een punt 11° toegevoegd, dat luidt als volgt:
"11° nationaal contactpunt: het Nationaal contactpunt, vermeld in artikel 2, 16°, van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen.".
```

### flemish-lez-amendment-decree-2019-09-06 p-66cedbf30007429a51cd0639 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
In artikel 2 van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 31 maart 2017, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1, 3°, wordt een punt d) toegevoegd, dat luidt als volgt:
"d) vanaf 1 januari 2028: motorvoertuigen waarvan de motor ten minste voldoet aan de emissienorm van fase V;";
2° in paragraaf 1, 4°, e), wordt de zin "De toegang kan slechts voor één voertuig per speciale kaart aangevraagd worden en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
3° in paragraaf 1, 4°, f), worden tussen de woorden "personen met een handicap" en de zinsnede ", waarvoor" de woorden "of voor het besturen door een persoon met een handicap" ingevoegd;
4° in paragraaf 1, 4°, f), wordt de zin "De toegang kan alleen aangevraagd worden voor voertuigen die vóór de invoering van de toegangsvoorwaarden, vermeld in punt 2°, ingeschreven zijn op naam van de betrokken titularis van de nummerplaat, en geldt tot de eerstvolgende wijziging van de toegangsvoorwaarden, vermeld in punt 2° ;" vervangen door de zin "De toegang geldt voor vijf jaar;";
5° in paragraaf 1, 4°, h), worden de woorden "een rolstoellift" vervangen door de woorden "een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen";
6° in paragraaf 1, 4°, wordt een punt j) toegevoegd dat luidt als volgt:
"j) tot en met 31 december 2028 de motorvoertuigen van de categorie T met een vermogen lager dan 130kW.
7° aan paragraaf 1 wordt een tweede lid toegevoegd, dat luidt als volgt:
"Voor de toepassing van dit besluit worden voertuigen die werken op lpg of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor.";
8° in paragraaf 3 worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
9° in paragraaf 3 worden tussen het woord "staat" en de woorden "De volgende" de woorden "of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ" ingevoegd;
10° in paragraaf 3 wordt punt 6° vervangen door wat volgt:
"6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
```

### flemish-lez-amendment-decree-2019-09-06 p-458f0fd5ef659b473d39ce57 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
11° in paragraaf 5 wordt de zinsnede "24 uur" vervangen door de woorden "de dag" en worden de woorden "databank van DIV" vervangen door het woord "Kruispuntbank";
12° in paragraaf 6, 1°, wordt de zinsnede "en IV" vervangen door de zinsnede ", IV en V";
13° aan paragraaf 6, 1°, wordt de zinsnede "en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG" toegevoegd;
14° in paragraaf 6 wordt punt 8° opgeheven.
```

### flemish-lez-amendment-decree-2019-09-06 p-ecd7a95b5786e8fed007a010 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
In artikel 7 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "inning bedoeld" vervangen door de zinsnede "inning en de consignatie, vermeld";
2° in het eerste lid wordt de zinsnede "artikel 10, § 9" vervangen door de zinsnede "artikel 10, § 9 en § 10,";
3° het tweede lid wordt opgeheven;
4° in het bestaande derde lid, dat het tweede lid wordt, wordt het woord "betaling" vervangen door het woord "inning";
5° na het bestaande derde lid, dat het tweede lid wordt, wordt een lid ingevoegd, dat luidt als volgt:
"Van de betaling die wordt uitgevoerd in het kader van een consignatie, wordt melding gemaakt in het verslag van vaststelling dat overeenkomstig artikel 10, § 10, vijfde lid, van het decreet van 27 november 2015, persoonlijk overhandigd wordt aan de overtreder.";
6° in het vijfde lid wordt tussen het woord "inning" en het woord "bepalen" de zinsnede "en de consignatie, vermeld in artikel 10, § 9 en § 10, van het decreet van 27 november 2015," ingevoegd.
```

### flemish-lez-amendment-decree-2019-09-06 p-9549e4d5632fe24532f1c6d8 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
Dit besluit treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen, die ingaat op de dag na de bekendmaking ervan in het Belgisch Staatsblad, met uitzondering van artikel 2, dat in werking treedt op 1 januari 2020.
```

### flemish-lez-amendment-decree-2019-09-06 p-5bf4a26f9af7b1baf8944688 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-lez-government-decree-2016 p-3e56d708183beb457290c35a (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§2. Voor de voertuigen, vermeld in paragraaf 1, 2°, geldt dat de EEV-norm gelijkgesteld wordt aan de euro V-norm. EEV is de formele Europese term voor een schoon voertuig van categorie N2 en N3, zwaarder dan 3,5 ton.
```

### flemish-lez-government-decree-2016 p-cbb1937937a4eed606065065 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§3. Voor de voertuigen, vermeld in paragraaf 1, 2° en 3°, geldt dat, als de emissienorm van het voertuig niet bekend is, die norm wordt bepaald aan de hand van de datum van de eerste inschrijving van het voertuig. Voor binnenlandse voertuigen is de emissienorm niet bekend als die norm niet is opgenomen in de Kruispuntbank. Voor buitenlandse voertuigen is de emissienorm niet bekend als die norm niet op het inschrijvingsbewijs staat of als de emissienorm niet is opgenomen in de gegevens uit de buitenlandse kentekenregisters die via het nationaal contactpunt toegankelijk zijn voor het beheer en de handhaving van een LEZ. De volgende data worden gebruikt om de norm te bepalen als die niet bekend is:
1° voor voertuigen van de categorie M1:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 juli 1992 tot en met 31 december 1996 euro 1
vanaf 1 januari 1997 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
vanaf 1 januari 2021 euro 6d
2° voor voertuigen van de categorie N1, gewichtsklasse I:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2000 euro 2
vanaf 1 januari 2001 tot en met 31 december 2005 euro 3
vanaf 1 januari 2006 tot en met 31 december 2010 euro 4
vanaf 1 januari 2011 tot en met 31 augustus 2015 euro 5
vanaf 1 september 2015 tot en met 31 augustus 2019 euro 6
vanaf 1 september 2019 tot en met 31 december 2020 euro 6d-temp
```

### flemish-lez-government-decree-2016 p-d767e9a6244b9658522eeb43 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
vanaf 1 januari 2021 euro 6d
3° voor voertuigen van de categorie M2 of N1, gewichtsklasse II of III:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1994 tot en met 31 december 1997 euro 1
vanaf 1 januari 1998 tot en met 31 december 2001 euro 2
vanaf 1 januari 2002 tot en met 31 december 2006 euro 3
vanaf 1 januari 2007 tot en met 31 december 2011 euro 4
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 augustus 2020 euro 6
vanaf 1 september 2020 tot en met 31 december 2021 euro 6d-temp
vanaf 1 januari 2022 euro 6d
4° voor voertuigen van de categorie N2 met een referentiemassa van maximaal 2610 kg:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 31 december 2011 euro IV
vanaf 1 januari 2012 tot en met 31 augustus 2016 euro 5
vanaf 1 september 2016 tot en met 31 december 2021 euro 6
Vanaf 1 januari 2022 euro 6d
```

### flemish-lez-government-decree-2016 p-b399e5b695586432182a0f88 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
5° voor voertuigen van de categorie M3, N2 met een referentiemassa van meer dan 2610 kg of N3:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 oktober 1993 tot en met 30 september 1996 euro I
vanaf 1 oktober 1996 tot en met 30 september 2001 euro II
vanaf 1 oktober 2001 tot en met 30 september 2006 euro III
vanaf 1 oktober 2006 tot en met 30 september 2009 euro IV
vanaf 1 oktober 2009 tot en met 31 december 2013 euro V
vanaf 1 januari 2014 euro VI
6° voor voertuigen van de categorie T met een vermogen gelijk aan of hoger dan 130 kW:
datum van de eerste inschrijving van het voertuig in het binnen- of buitenland emissienorm
vanaf 1 januari 1999 tot en met 31 december 2001 fase I
vanaf 1 januari 2002 tot en met 31 december 2005 fase II
vanaf 1 januari 2006 tot en met 31 december 2010 fase IIIa
vanaf 1 januari 2011 tot en met 31 december 2013 fase IIIb
vanaf 1 januari 2014 tot en met 31 december 2018 fase IV
vanaf 1 januari 2019 fase V
```

### flemish-lez-government-decree-2016 p-cf8d891e07476c5bd28d61e3 (cited by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank.
```

### flemish-lez-government-decree-2016 p-15e4740546e5c1f9ca6237d2 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
g) de voertuigen waarvan de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, geregistreerd is als mantelzorger met sociaal voordeel en waarbij de zorgvrager of de titularis van de nummerplaat gedomicilieerd is in de LEZ. De toegang geldt voor vijf jaar;
h) de voertuigen die voorzien zijn van een automatische schakeling, waarbij de titularis van de nummerplaat of een persoon die gedomicilieerd is op het adres van de titularis van de nummerplaat, houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode, of van een daarmee gelijkgesteld document als vermeld in artikel 27.4.1 van de Wegcode, en bovendien beschikt over een rijgeschiktheidsattest waarop de code 10.02 vermeld wordt. De toegang geldt voor vijf jaar;
i) de voertuigen die aangepast zijn voor het vervoer van personen met een handicap en die worden ingeschakeld in het kader van de toepassing van het decreet van 21 december 2012 tot compensatie van de openbaredienstverplichting tot het vervoer van personen met een handicap of een ernstig beperkte mobiliteit;
j) de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen, en die geen voertuigen zijn als vermeld in punt e), f), g) of i). De afwijking wordt niet toegekend aan de voertuigen van de categorie M2 en M3 voor klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP als vermeld in artikel 1, §1, van het koninklijk besluit van 15 maart 1968. De toegang geldt voor vijf jaar;
k) mobiele kranen als vermeld in artikel 1, §2, 74, van het koninklijk besluit van 15 maart 1968;
l) tot en met 31 december 2030: de motorvoertuigen van de categorie T met een vermogen lager dan 130kW;
m) de voertuigen die niet in België ingeschreven zijn die sinds meer dan dertig jaar in gebruik zijn genomen. De toegang geldt voor vijf jaar;
n) de voertuigen die in België ingeschreven zijn onder een van de kentekenplaten, vermeld in artikel 4, §2, van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, als ze sinds meer dan dertig jaar in gebruik zijn genomen.
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen toegang op basis van hun verbrandingsmotor.
```

### flemish-lez-government-decree-2016 p-761ac3c954463815e1dbd353 (context by lk-b47bf89e-3148-443d-9649-c3d6d95daf08)

```text
§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt de gegevens in de Kruispuntbank niet. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### brussels-lez-gazette-2022-07-11 p-bcf31ec2d216e141ec7ea368 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 2. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad bekendgemaakt wordt.
Namen, 9 juni 2022.
Voor de Regering:
De Minister-President,
E. DI RUPO
De Minister van Economie, Buitenlandse Handel, Onderzoek, Innovatie, Digitale Technologieën,
Ruimtelijke Ordening, Landbouw, het ″IFAPME″, en de Vaardigheidscentra,
W. BORSUS
De Vice-Minister-President en Minister van Klimaat, Energie, Infrastructuren en Mobiliteit,
Ph. HENRY
De Minister van Werk, Vorming, Gezondheid, Sociale Actie en Sociale Economie,
Gelijke Kansen en Vrouwenrechten,
Ch. MORREALE
De Minister van Ambtenarenzaken, Informatica, Administratieve Vereenvoudiging, belast met Kinderbijslag,
Toerisme, Erfgoed en Verkeersveiligheid,
V. DE BUE
De Minister van Huisvesting, Plaatselijke Besturen, en Stedenbeleid,
Ch. COLLIGNON
De Minister van Begroting en Financiën, Luchthavens en Sportinfrastructuren,
A. DOLIMONT
```

### brussels-lez-gazette-2022-07-11 p-2e5ec32683a601d3cbef204f (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
De Minister van Leefmilieu, Natuur, Bossen, Landelijke Aangelegenheden en Dierenwelzijn,
C. TELLIER
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55403
BRUSSELS HOOFDSTEDELIJK GEWEST — REGION DE BRUXELLES-CAPITALE
BRUSSELS HOOFDSTEDELIJK GEWEST REGION DE BRUXELLES-CAPITALE
[C − 2022/15259] [C − 2022/15259]
30 JUNI 2022. — Besluit van de Brusselse Hoofdstedelijke Regering 30 JUIN 2022. — Arrêté du Gouvernement de la Région de Bruxelles-
tot wijziging van het besluit van de Brusselse Hoofdstedelijke Capitale modifiant l’arrêté du Gouvernement de la Région de
Regering van 25 januari 2018 betreffende het instellen van een lage- Bruxelles-Capitale du 25 janvier 2018 relatif à la création d’une
emissiezone gericht op de invoering van de criteria voor 2025 - 2036 zone de basses émissions visant à introduire les critères pour la
période 2025-2036
De Brusselse Hoofdstedelijke Regering, Le Gouvernement de la Région de Bruxelles-Capitale,
Gelet op de bijzondere wet van 8 augustus 1980 tot hervorming der Vu la loi spéciale du 8 août 1980 de réformes institutionnelles,
instellingen, artikel 87, het laatst gewijzigd bij de bijzondere wet l’article 87, modifié en dernier lieu par la loi spéciale du 6 janvier 2014;
van 6 januari 2014;
Gelet op de bijzondere wet van 12 januari 1989 met betrekking tot de Vu la loi spéciale du 12 janvier 1989 relative aux Institutions
Brusselse Instellingen, artikel 40, § 1; bruxelloises, l’article 40, § 1er
Gelet op het Brussels Wetboek van Lucht, Klimaat en Energiebeheer- Vu le Code bruxellois de l’Air, du Climat et de la Maîtrise de
sing, artikel 1.5.1, vervangen bij de ordonnantie van 17 juni 2021, l’Énergie, l’article 1.5.1, remplacé par l’ordonnance du 17 juin 2021,
```

### brussels-lez-gazette-2022-07-11 p-d5d30d1a60d7e0c17e3f9be1 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
artikel 3.2.16, vervangen bij de ordonnantie van 7 december 2017, en de l’article 3.2.16, remplacé par l’ordonnance du 7 décembre 2017, et les
artikelen 3.2.17, 3.2.19, en 3.4.1/1, ingevoegd bij de ordonnantie articles 3.2.17, 3.2.19, et 3.4.1/1, insérés par l’ordonnance du 7 décem-
van 7 december 2017; bre 2017 ;
Gelet op het besluit van de Brusselse Hoofdstedelijke Regering Vu l’arrêté du Gouvernement de la Région de Bruxelles-Capitale
van 25 januari 2018 betreffene het instellen van een lage-emissiezone; du 25 janvier 2018 relatif à la création d’une zone de basses émissions ;
Gelet op het advies van de Inspectie van Financiën van 27 mei 2021; Vu l’avis de l’Inspection des Finances donné le 27 mai 2021 ;
Gelet op de toestemming van de minister van Begroting, gegeven Vu l’accord du Ministre du Budget donné le 25 mai 2021 ;
op 25 mei 2021;
Gelet op de Gelijke kansentest zoals beoogd in artikel 2, § 1 van de Vu le test d’égalité des chances visé à l’article 2, § 1er de l’ordonnance
ordonnantie van 4 oktober 2018 tot invoering van de gelijke kansentest, du 4 octobre 2018 tendant à l’introduction du test d’égalité des chances,
uitgevoerd op 25/05/2021; réalisé le 25/05/2021 ;
Gelet op het advies van de Gewestelijke Mobiliteitscommissie van Vu l’avis de la Commission régionale de la Mobilité de la Région de
het Brussels Hoofdstedelijk Gewest gegeven op 06/09/2021; Bruxelles-Capitale donné le 06/09/2021 ;
Gelet op het advies van de Raad voor het Leefmilieu van het Brussels Vu l’avis du Conseil de l’environnement de la Région de Bruxelles-
Hoofdstedelijk Gewest, gegeven op 15/09/2021; Capitale donné le 15/09/2021 ;
Gelet op het advies van de Economische en Sociale Raad van het Vu l’avis du Conseil économique et social de la Région de Bruxelles-
Brussels Hoofdstedelijk Gewest, gegeven op 16/09/2021; Capitale, rendu le 16/09/2021
Gelet op het advies van de Gegevensbeschermingsautoriteit, gegeven Vu l’avis de l’Autorité de protection des données, donné
op 22/04/2022; le 22/04/ 2022 ;
Gelet op de mededeling aan de Europese Commissie, op 17 augus- Vu la notification auprès de la Commisison européenne du 17 août 2021
```

### brussels-lez-gazette-2022-07-11 p-552ef62876efbe071fb10edc (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 13. Bijlage 2 van hetzelfde besluit wordt vervangen door de Art. 13. L’annexe 2 du même arrêté est remplacée par l’annexe 2 du
bijlage 2 van dit besluit. présent arrêté.
```

### brussels-lez-gazette-2022-07-11 p-8f02280cdf7a8401bdcf1840 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 14. Het besluit treedt in werking op de dag van publicatie in het Art. 14. Le présent arrêté entre en vigueur le jour de sa publication
Belgisch Staatsblad, behalve wat betreft artikel 13, dat uitwerking heeft au Moniteur belge, à l’exception de l’article 13 qui produit ses effets à
met ingang vanaf 1 april 2021. compter du 1er avril 2021.
```

### brussels-lez-gazette-2022-07-11 p-b1c9bfa02d1c00679ef716f3 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 15. De minister bevoegd voor Leefmilieu, de minister bevoegd Art. 15. Le Ministre qui a l’Environnement dans ses attributions, le
voor Financiën en de minister bevoegd voor Mobiliteit worden, elk ministre qui a les Finances dans ses attributions et le ministre qui a la
voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering Mobilité dans ses attributions sont chargés, chacun en ce qui le
van dit besluit. concerne, de l’exécution du présent arrêté.
Brussel, 30 juni 2022. Bruxelles, le 30 juin 2022.
De Minister-President van de Le Ministre-Président du
Brusselse Hoofdstedelijke Regering, Gouvernement de la Région de Bruxelles-Capitale,
R. VERVOORT R. VERVOORT
De Minister van Mobiliteit, La Ministre de la Mobilité,
Openbare Werken en verkeersveiligheid, des Travaux publics et de la sécurité routière,
E. VAN DEN BRANDT E. VAN DEN BRANDT
De Minister van Klimaattransitie, Le Ministre de la Transition climatique,
Leefmilieu, Energie en Participatieve Democratie, de l’Environnement, de l’Énergie et de la Démocratie participative,
A. MARON A. MARON
De Minister van Financiën, Begroting, Openbaar Ambt, Le Ministre des Finances, du Budget, de la Fonction publique,
de Promotie van Meertaligheid en van het Imago van Brussel, de la Promotion du Multilinguisme et de l’Image de Bruxelles,
S. GATZ S. GATZ
De Minister belast met Werk en Beroepsopleiding, Le Ministre de l’Emploi et de la Formation professionnelle, de la
Digitalisering, de Plaatselijke Besturen en Dierenwelzijn, Transition numérique, des Pouvoirs locaux et du Bien-être animal,
B. CLERFAYT B. CLERFAYT
```

### brussels-lez-gazette-2022-07-11 p-7a58dd1f20aecd0a5df1cb47 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Klimaatplan 2030 dat op 24 oktober 2019 door de Brusselse Hoofdste- adopté par le Gouvernement de la Région de Bruxelles-Capitale
delijke Regering werd aangenomen; le 24 octobre 2019 ;
Overwegende het Gewestelijke Mobiliteitsplan, maatregel D.5, dat Considérant le Plan Régional de Mobilité, mesure D.5, adopté par le
op 25 maart 2020 door de Brusselse Hoofdstedelijke Regering werd Gouvernement de la Région de Bruxelles-Capitale le 25 mars 2020 ;
goedgekeurd;
Overwegende de beslissing van 31 mei 2018 van de Brusselse Considérant la décision du 31 mai 2018 du Gouvernement de la
Hoofdstedelijke Regering betreffende de invoering van een verbod op Région de Bruxelles-Capitale relatif à l’interdiction des véhicules diesel
dieselvoertuigen tegen uiterlijk 2030, het verbod op benzinevoertuigen au plus tard en 2030, l’interdiction des véhicules essence dans une étape
in een volgende fase, de ontwikkeling op korte en middellange termijn suivante, le développement à court et moyen terme des technologies
van alternatieve technologieën, en met name de reeds beschikbare alternatives, et notamment celles déjà disponibles comme les véhicules
technologieën zoals elektrische, hybride en aardgasvoertuigen (CNG/ électriques, hybrides et roulant au gaz naturel (CNG/LNG) de laquelle
LNG) waaruit een raadpleging en de uitvoering van effectenstudies zijn à découlé une consultation et la réalisation d’études d’impacts ;
voortgevloeid;
55404 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
Op voordracht van de Minister van Leefmilieu; Sur la proposition du Ministre de l’Environnement ;
Na beraadslaging, Après délibération,
Besluit : Arrête :
```

### brussels-lez-gazette-2022-07-11 p-7a5f27bc7c30ebedddcf088f (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Artikel 1. Artikel 1 van het besluit van de Brusselse Hoofdstedelijke Article 1er. L’article 1er de l’arrêté du Gouvernement de la Région de
Regering van 25 januari 2018 betreffende het instellen van een Bruxelles-Capitale du 25 janvier 2018 relatif à la création d’une zone de
lage-emissiezone, gewijzigd bij de besluiten van de Brusselse Hoofd- basses émissions, modifié par les arrêtés du Gouvernement de la
stedelijke Regering van 27 september 2018 en 17 december 2020, wordt Région de Bruxelles-Capitale du 27 septembre 2018 et du 17 décem-
vervangen als volgt: bre 2020 est remplacé par ce qui suit’’’ :
“Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder: « Article 1er. Pour l’application du présent arrêté on entend par :
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels 1° Code : l’ordonnance du 2 mai 2013 portant le Code bruxellois de
Wetboek van Lucht, Klimaat en Energiebeheersing; l’Air, du Climat et de la Maîtrise de l’Énergie ;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscali- 2° Bruxelles Fiscalité : Service public régional de Bruxelles Fiscalité ;
teit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest; 3° CIRB : Centre d’Informatique pour la Région Bruxelloise ;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie 4° Véhicules à moteur de la catégorie M1 : les véhicules à moteur
M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit relevant de la catégorie M1, visée à l’article 1er, § 1er, 1., de l’arrêté royal
van 15 maart 1968; du 15 mars 1968 ;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, 5° Véhicules à moteur de la catégorie M2 et M3 de Classe I, Classe II,
Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën Classe III, Classe A, Classe B : les véhicules à moteur relevant de ces
zoals bedoeld in artikel 1, §1, 1., van het Koninklijk besluit catégories telles que visées à l’article 1er, § 1er, 1., de l’arrêté royal
van 15 maart 1968; du 15 mars 1968 ;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit catego- 6° Véhicules à moteur de la catégorie N1-I : véhicules à moteur
rie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
```

### brussels-lez-gazette-2022-07-11 p-5af9e3e17b5bbba425d6626e (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
van 15 maart 1968 en waarvan de referentiemassa minder is dan of du 15 mars 1968 et dont la masse de référence est inférieure ou égale
gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I; à 1 305 kg, correspondant aux classes de poids N1-I ;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit catego- 7° Véhicules à moteur de la catégorie N1-II : véhicules à moteur
rie N1, bedoeld in artikel 1, §1, 2., van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan du 15 mars 1968 et dont la masse de référence est supérieure à 1 305 kg
1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend et inférieure ou égale à 1 760 kg, correspondant aux classes de poids
met gewichtsklassen N1-II; N1-II ;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit cate- 8° Véhicules à moteur de la catégorie N1-III : véhicules à moteur
gorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit relevant de la catégorie N1, visée à l’article 1er, § 1er, 2., de l’arrêté royal
van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan du 15 mars 1968 et dont la masse de référence est supérieure à 1 760 kg,
1.760 kg, overeenstemmend met gewichtsklassen N1-III; correspondant aux classes de poids N1-III ;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, 9° Masse de référence : la masse de référence, reprise dans
van Verordening (EG) nr. 715/2007 van het Europees Parlement en de l’article 3, 3, du Règlement (CE) n° 715/2007 du Parlement européen et
Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoer- du Conseil du 20 juin 2007 relatif à la réception des véhicules à moteur
tuigen met betrekking tot emissies van lichte personen- en bedrijfsvoer- au regard des émissions des véhicules particuliers et utilitaires légers
tuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoud- (Euro 5 et Euro 6) et aux informations sur la réparation et l’entretien des
sinformatie; het betreft de massa van het voertuig in rijklare toestand, véhicules ; il s’agit de la masse du véhicule en ordre de marche moins
verminderd met een massa van 75 kg voor de bestuurder en la masse uniforme du conducteur de 75 kg, augmentée d’une masse
vermeerderd met een massa van 100 kg; uniforme de 100 kg ;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit 10° Véhicules à moteur de la catégorie N2 et N3 : les véhicules à
```

### brussels-lez-gazette-2022-07-11 p-5f0ca26cfd5e1eefbc669d9e (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 2. Artikel 3 van hetzelfde besluit wordt vervangen als volgt: Art. 2. L’article 3 du même arrêté est remplacé par ce qui suit :
“Art. 3. Voor de toepassing van dit besluit worden hybride voertui- « Art. 3. Pour l’application du présent arrêté, les véhicules hybrides
gen op dezelfde wijze behandeld als de andere motorvoertuigen..” sont traités comme les autres véhicules ’à moteur. ».
```

### brussels-lez-gazette-2022-07-11 p-ea878d9191ddf102690c80d1 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 3. Artikel 5 van hetzelfde besluit, gewijzigd bij de besluiten van Art. 3. L’article 5 du même arrêté, modifié par les arrêtés du
de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en 17 decem- Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et
ber 2020, wordt vervangen als volgt: du 17 décembre 2020, est remplacé par ce qui suit :
« Art. 5. § 1. Zonder afbreuk te doen aan paragraaf 2, gezien de « Art. 5. § 1er. Sans préjudice du paragraphe 2, compte tenu des
emissies van luchtverontreinigende stoffen van de gemotoriseerde émissions de polluants atmosphériques du véhicule concerné, l’accès à
voertuigen, is de toegang tot de lage-emissiezone enkel toegelaten voor: la zone de basses émissions est uniquement autorisé pour :
1° de gemotoriseerde voertuigen waarvan de motor geen luchtver- 1° les véhicules dont le moteur n’émet aucun polluant atmosphéri-
ontreinigende stoffen uitstoot, zoals elektrische voertuigen en de que, tels que les véhicules électriques et les véhicules qui fonctionnent
voertuigen die werken op waterstof; à hydrogène ;
2° de motorvoertuigen van categorie M1, M2 en M3 van klasse I, 2° les véhicules à moteur de la catégorie M1, M2 et M3 de Classe I,
klasse II, klasse III, klasse A, klasse B en N1-1, N1-II, en N1-III die Classe II, Classe III, Classe A, Classe B, N1-I, N1-II et N1-III qui
voldoen aan de volgende voorwaarden: remplissent les conditions suivantes :
a) vanaf 1 januari 2018 tot en met 31 december 2018,: a) à partir du 1er janvier 2018 jusqu’au 31 décembre 2018 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm II 1) dont le moteur diesel répond au moins à l’euronorme II ou 2 ;
of 2;
2) de voertuigen met een benzine- of aardgasmotor; 2) avec moteur à essence ou au gaz naturel ;
b) vanaf 1 januari 2019 tot en met 31 december 2019: b) à partir du 1er janvier 2019 jusqu’au 31 décembre 2019 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm III 1) dont le moteur diesel répond au moins à l’euronorme III ou 3 ;
of 3;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de 2) dont le moteur à essence ou au gaz naturel répond au moins à
```

### brussels-lez-gazette-2022-07-11 p-346d6806cf8436039271cea5 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
euronorm II of 2; l’euronorme II ou 2 ;
c) vanaf 1 januari 2020 tot en met 31 december 2021: c) à partir du 1er janvier 2020 jusqu’au 31 décembre 2021 :
1) de voertuigen waarvan de dieselmotor ten minste voldoet aan de 1) dont le moteur diesel répond au moins à l’euronorme IV ou 4 ;
euronorm IV of 4;
2) de voertuigen waarvan de benzine- of aardgasmotor ten minste 2) dont le moteur à essence ou au gaz naturel répond au moins à
voldoet aan de euronorm II of 2; l’euronorme II ou 2 ;
d) vanaf 1 januari 2022 tot en met 31 december 2024: d) à partir du 1er janvier 2022 jusqu’au 31 décembre 2024 :
1) waarvan de dieselmotor ten minste voldoet aan de euronorm V 1) dont le moteur diesel répond au moins à l’euronorme V ou 5, 5a
of 5, 5a of 5b; ou 5b ;
2) waarvan de benzine- of aardgasmotor ten minste voldoet aan de 2) dont le moteur à essence ou au gaz naturel répond au moins à
euronorm II of 2; l’euronorme II ou 2 ;
55406 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
3° Vanaf 1 januari 2025, in functie van hun categorie, brandstof en 3° à partir du 1er janvier 2025, en fonction de leur catégorie, carburant
euronorm, de voertuigen zoals vermeld in de volgende tabel, volgens et norme euro, les véhicules tels que mentionnés dans le tableau suivant
het tijdschema dat in diezelfde tabel is vastgesteld: selon l’échéancier déterminé par le même tableau :
Categorieën van voertuigen/ Brandstof/ 2025 2028 2030 2035 2036
Catégories de véhicules Carburant
M1 Diesel Minimum Minimum Verbod Verbod Verbod
Euro 6 Euro 6d Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
```

### brussels-lez-gazette-2022-07-11 p-fdbd9a0101ac056454001b02 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door § 6. Si, en cas de déviation ou contournement du trafic imposé par la
politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van police ou le gestionnaire de voirie, le trafic de transit de l’extérieur de
buiten de lage-emissiezone verplicht wordt omgeleid via de lage- la zone de basses émissions est obligatoirement dévié en passant à
emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet l’intérieur de la zone de basses émissions et que cette situation fait en
beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, sorte qu’un véhicule ne répondant pas aux critères d’accès circule dans
zal er voor dit voertuig geen administratieve boete worden opgelegd.” la zone de basses émissions, aucune amende administrative ne sera
infligée pour ce véhicule. ».
55408 BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE
```

### brussels-lez-gazette-2022-07-11 p-e0a32375f48ff0e21d6e0137 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 4. In artikel 6 van hetzelfde besluit worden de volgende Art. 4. Dans l’article 6 du même arrêté, les modifications suivantes
wijzigingen aangebracht: sont apportées :
1° in §2, eerste lid wordt de zin “De LEZ-dagpas kan maximaal 8 keer 1° au paragraphe 2, alinéa 1er, la phrase « Le pass LEZ d’une journée
per kalenderjaar aangekocht en gebruikt worden door de betrokken peut être acheté au maximum 8 fois sur une année calendrier et utilisé
nummerplaat” aangevuld met de woorden “en maximaal 24 keer per par la plaque d’immatriculation concernée » est complétée par les mots
kalenderjaar vanaf 15 juli 2022.”; « et au maximum 24 fois par année à partir du 15 juillet 2022 » ;
2° in §4 wordt de zin “Het retributietarief wordt vastgesteld op 35 2° au paragraphe 4, la phrase « Le tarif de rétribution est fixé à 35
EUR.” vervangen door de volgende zin: “Het retributietarief wordt EUR. » est remplacée par la phrase « Le tarif de rétribution est fixé à 20
vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de EUR pour les véhicules à moteur des catégories L1, L2, L3, L4, L5, L6 et
categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die L7 ; à 50 EUR pour les véhicules à moteur des catégories N2 et N3 et à
vallen onder categorie N2 en N3 en op 35 EUR voor alle andere 35 euros pour tous les autres véhicules concernés. ».
betrokken voertuigen.”.
```

### brussels-lez-gazette-2022-07-11 p-51296c12a5d7292f03f9eb8d (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 5. In artikel 8 van hetzelfde besluit, gewijzigd bij de besluiten Art. 5. Dans l’article 8 du même arrêté, modifié par les arrêtés du
van de Brusselse Hoofdstedelijke Regering van 20 mei 2020 en Gouvernement de la Région de Bruxelles-Capitale du 20 mai 2020 et du
17 december 2020, worden de volgende wijzigingen aangebracht : 17 décembre 2020, les modifications suivantes sont apportées :
1° in het eerste lid, worden de woorden “zoals bedoeld in artikel 5, 1° à l’alinéa 1er, les mots « telle que visée à l’article 5, § 3 » sont
§3” vervangen door de woorden “met betrekking tot een voertuig remplacés par les mots « concernant un véhicule visé à l’article 5, § 2,
opgenomen in artikel 5, §2, 1° (indien het voertuig niet ingeschreven is 1° (si le véhicule n’est pas immatriculé en Belgique), 2°, 3°, 4° et 7° à
in België), 2°, 3°, 4° en 7° tot en met 14°”. 14 » ;
2° Tussen lid 9 en lid 10 wordt een volgend lid opgenomen: 2° un alinéa rédigé comme suit est inséré entre les alinéas 9 et 10 :
“ Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de « Bruxelles-Fiscalité accorde les dérogations concernant les véhicules
voertuigen opgenomen in artikel 5, §2, 1° (indien de voertuigen visés à l’article 5, § 2, 1° (si les véhicules sont immatriculés en Belgique),
ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de 5°, 6° et 15° à 18° sur la base des informations visées à l’article 17, 1° et
informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit 5°. Bruxelles-Fiscalité publie les dérogations sur son site internet. ».
publiceert de afwijkingen op zijn website.
```

### brussels-lez-gazette-2022-07-11 p-382b3c06d950bd1b9815bb93 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 10. In artikel 19, tweede lid van hetzelfde besluit worden de Art. 10. À l’article 19, alinéa 2 du même arrêté, les mots « ou
woorden “of een verwitting in het geval van een overgangsperiode in l’avertissement dans la situation d’une période de transition en
uitvoering van artikel 20 van dit besluit” ingevoegd tussen de woorden exécution de l’article 20 de cet arrêté » sont insérés entre les mots « pour
“waarvoor een boete” en “werd opgelegd”. laquelle l’amende » et « a été infliguée ».
BELGISCH STAATSBLAD — 11.07.2022 — MONITEUR BELGE 55409
```

### brussels-lez-gazette-2022-07-11 p-e77528766f491c72afbe4b29 (cited by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Art. 11. Artikel 20, tweede lid van hetzelfde besluit, wordt vervan- Art. 11. Dans l’article 20, du même arrêté, l’alinéa 2 est remplacé par
gen als volgt: ce qui suit :
“Voor de voertuigen die door de verstrenging van de toegangscriteria « Pour les véhicules qui sont nouvellement exclus de la zone de
van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en basses émissions en vertu du renforcement de la réglementation lié à
2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een l’entrée en vigueur des phases de la zone de basses émissions pour les
overgangsperiode van 3 maanden voorzien. années 2019, 2020 et 2022, la période transitoire visée à l’article 3.4.1/1.,
```

### brussels-lez-gazette-2022-07-11 p-14f03bb454ae41e3d0a41f91 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
§ 3, du Code est de 3 mois.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging Pour les véhicules qui sont nouvellement exclus de la zone de basses
van de toegangscriteria in 2025 of latere jaren, eindigt de overgangspe- émissions en vertu du renforcement de la réglementation lié à l’entrée
riode, zoals voorzien in artikel 3.4.1/1, §3 van het Wetboek, per en vigueur de la phase de la zone de basses émissions pour l’année 2025
betrokken voertuig, de eerste dag dat een overtreding wordt vastge- et les années suivantes, la période transitoire, visée à l’article 3.4.1/1,
steld voor het voertuig.”. § 3, du Code se termine, par véhicule concerné, le jour où une première
infraction a été constatée pour le véhicule concerné. ».
```

### brussels-lez-gazette-2022-07-11 p-d14b4cc1785c0b165de48666 (context by lk-ea2c7ac9-91aa-4ee7-a36a-43d9488e7cfc)

```text
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
N1-I Diesel Minimum Minimum Verbod Verbod Verbod
Euro 6 Euro 6d Interdiction Interdiction Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
N1-II; N1-III; M2 Diesel Minimum Minimum Minimum Verbod Verbod
Euro 6 Euro 6d- Euro 6d Interdiction Interdiction
TEMP
Benzine, LPG, CNG Minimum Minimum Minimum Verbod Verbod
Essence, LPG, CNG Euro 3 Euro 4 Euro 6d Interdiction Interdiction
M3 van klasse I, II en A / Diesel Minimum Minimum Minimum Minimum Verbod
M3 de classe I, II, et A Euro VI Euro VI Euro VI Euro VId Interdiction
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Verbod
Essence, LPG, CNG Euro III Euro IV Euro VI Euro VId Interdiction
M3 van klasse III en B / Diesel Minimum Minimum Minimum Minimum Minimum
M3 de classe III et B Euro VI Euro VI Euro VI Euro VId Euro VIe
Benzine, LPG, CNG Minimum Minimum Minimum Minimum Minimum
Essence LPG, CNG Euro III Euro IV Euro VI Euro VId Euro VIe
N2; N3 Diesel Minimum Minimum Minimum Minimum Minimum
Euro VI Euro VI Euro VId Euro VIe* Euro VIe*
```

### flemish-lez-decree-2015 p-223bde785245491726227446 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 2. Een gemeente kan met een gemeentelijk reglement een LEZ invoeren op de gemeente- en de gewestwegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
```

### flemish-lez-decree-2015 p-b393dce7e28eb2b98af31678 (cited by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 3. Het plaatsen van de verkeersborden betreffende de LEZ, meer bepaald de verkeersborden F 117 en F 118, vermeld in artikel 71.2 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg, gebeurt conform de bepalingen van het decreet van 16 mei 2008 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
Als de verkeersborden betreffende de LEZ die ingevoerd werd door de gemeente overeenkomstig paragraaf 2 geplaatst moeten worden op een gewestweg, is artikel 4 van het voormelde decreet altijd van toepassing.
```

### flemish-lez-decree-2015 p-d3541c15746e7eaee55773c6 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 1. De Vlaamse Regering bepaalt de motorvoertuigen waarvoor de toegang tot een LEZ zonder meer toegelaten is, met in voorkomend geval een registratie bij een gemeente die een LEZ op haar grondgebied invoert.
De Vlaamse Regering bepaalt de gevallen waarin de registratie, vermeld in het eerste lid, verplicht is.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c226cbc231005e4f753bca8 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De Vlaamse Regering stelt de aanvullende reglementen op de gewest- en provinciewegen vast.
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op de aanwijzing van de bebouwde kommen, wanneer die zich over meer dan één gemeente uitstrekken.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-5736b664188779a284f8df12 (cited by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 1. Onverminderd artikel 3 en onder voorbehoud van artikel 6, kan de gemeente aanvullende reglementen vaststellen op de gewest- en provinciewegen die zich op haar grondgebied bevinden, met uitzondering van de autosnelwegen.
In afwijking van artikel 43, § 2, 2°, van het Gemeentedecreet van 15 juli 2005 kan de gemeenteraad die bevoegdheid toevertrouwen aan het college van burgemeester en schepenen.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-3125e58fabc409bc9d5139c9 (cited by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
§ 2. Het aanvullend reglement, vermeld in § 1, wordt ter goedkeuring voorgelegd aan de Vlaamse Regering.
De gemeente vermeldt bij haar goedkeuringsaanvraag de locaties waar ze de verkeersborden ter uitvoering van het aanvullend reglement plaatst.
De Vlaamse Regering kan het aanvullend reglement :
1° goedkeuren;
2° afkeuren;
3° wijzigen;
4° door haar eigen beslissing vervangen.
Het aanvullend reglement kan pas in werking treden nadat de Vlaamse Regering een beslissing genomen heeft als vermeld in het derde lid, 1°, 3° of 4°.
Als de Vlaamse Regering binnen een termijn van 60 dagen vanaf de kennisgeving van het aanvullend reglement niet heeft beslist, wordt het aanvullend reglement geacht te zijn goedgekeurd.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-39c0b730522ee33b08f67242 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De Vlaamse Regering stelt de aanvullende reglementen vast die betrekking hebben op voor het openbaar verkeer openstaande wegen in de domeinbossen en de bosreservaten zoals bedoeld in het bosdecreet van 13 juni 1990, en in de natuurreservaten, het VEN of onderdelen ervan en de speciale beschermingszones of onderdelen ervan zoals bedoeld in het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu.
In afwijking van het eerste lid kan de Vlaamse Regering onder de door haar gestelde voorwaarden de gemeenten eveneens toelaten aanvullende reglementen vast te stellen op de in het eerste lid bedoelde wegen.
```

### flemish-lez-government-decree-2016 p-7ec2adc337ffd1ad0a236fe7 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
Aan artikel 2.63 van de Wegcode, ingevoegd bij het koninklijk besluit van 21 juli 2014, wordt de volgende zin toegevoegd:
"Voor het Vlaamse Gewest wordt het selectieve toelatingsbeleid geregeld door het decreet van 27 november 2015 betreffende lage-emissiezones.".
```

### flemish-lez-government-decree-2016 p-73690381e41ae8e949c5f69c (cited by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De volgende regelgevende teksten treden in werking op 1 maart 2016:
1° het decreet van 27 november 2015;
2° dit besluit.
```

### flemish-lez-government-decree-2016 p-f8a1c6741efd42183cf353ef (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-0c3ae8d803aed96d20c5818e (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
De aanvullende reglementen en de locaties van de verkeersborden worden opgenomen in een gegevensbank die beheerd wordt door de overheidsdienst die de Vlaamse Regering heeft aangewezen.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot het beheer, de werking, en de toegang tot de gegevensbank.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-cecddfd43c81650a198d7d23 (cited by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
Ten aanzien van de geadresseerde worden de termijnen die beginnen te lopen vanaf de kennisgeving met een aangetekende of gewone brief, berekend vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst.
```

### flemish-supplementary-traffic-regulations-decree-2008-05-16 p-260a894d4980a7ce4f3d8579 (context by lk-f686d01b-8ead-433e-810c-5acfaa67ef99)

```text
In de gecoördineerde wetten van 16 maart 1968 betreffende de politie over het wegverkeer worden voor wat betreft het Vlaamse Gewest de volgende artikelen opgeheven :
- artikel 2;
- artikel 2bis ;
- artikel 3;
- artikel 7;
- artikel 13;
- artikel 14;
- artikel 17.
```

