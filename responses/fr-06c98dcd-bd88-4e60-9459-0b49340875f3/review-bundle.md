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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-097a27f1-de15-4266-88fe-5f80711056b4

- inputSha256: `3135ff065f70dc189dbda5e99924cd2627aa90b477824f7cf97b1785bda2716b`
- dependencyDigests: `{"lk-dc05416d-5947-473a-92a6-ab4fcc813803": "48897716d858be201c6fdd0c88644bfdfa62709a6b1d68e4cbe3c93c9e44f653"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-794d3c376e17530093937b9d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-401794256d83afaad3adaaca (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ff0e4d2145fc4c2f19e8b3e4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-5bed4bc014c9de1f68493f4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2ce2508610037774e3a23e70 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3b8025923a30e177d7540711 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-8ae4c7b84f4b66858b660471 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-097a27f1-de15-4266-88fe-5f80711056b4","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 2, art. 18 § 3 (version from 1 April 2026): before a supervisor has measuring equipment imposed on the operator by legislation or by the environmental permit calibrated under § 2, the supervisor invites the operator or the operator's representative on site to attend the calibration","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-401794256d83afaad3adaaca","versionStart":"2026-04-01","quote":"BIJLAGE 2 (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-2ce2508610037774e3a23e70","versionStart":"2026-04-01","quote":"§2. De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-2ce2508610037774e3a23e70","versionStart":"2026-04-01","quote":"De toezichthouder mag een ijking van die meetapparatuur laten uitvoeren door een daartoe erkend laboratorium of door een daartoe erkende milieudeskundige. De ijkingskosten zijn voor rekening van de exploitant van de inrichting."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-3b8025923a30e177d7540711","versionStart":"2026-04-01","quote":"§3. Vóór de toezichthouder conform paragraaf 2 overgaat tot de ijking van meetapparatuur, nodigt de toezichthouder de exploitant of de vertegenwoordiger van de exploitant ter plaatse uit om die ijking bij te wonen."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"The supervisor (toezichthouder) who proceeds to the calibration of measuring equipment under § 2; the operator (exploitant) or its representative is the person invited.","evidenceIds":["e4","e5"]},"action":{"text":"Invites the operator or the operator's representative on site to attend the calibration of the measuring equipment.","evidenceIds":["e5"]},"conditions":[{"text":"The supervisor proceeds, in accordance with § 2, to the calibration of measuring equipment imposed on the operator by legislation or by the environmental permit for the operation of the classified installation or activity and used for on-site measurements or tests, by a laboratory or environmental expert recognised for that purpose.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"The invitation precedes the calibration.","evidenceIds":["e5"]},{"text":"Annex 2 version from 1 April 2026; the decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e1","e7"]}],"limitations":["Successor of lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed (split in LR5 improvement 2026-12-24): covers only the supervisor's prior invitation of annex 2, art. 18, § 3. The operator-borne calibration cost of § 2 is in lk-dc05416d-5947-473a-92a6-ab4fcc813803; the text does not state the invitation as a condition of that cost.","The decree sets no period or form for the invitation and does not say what follows if the operator does not attend or if no invitation was made. Applicable limit values (VLAREM II, permit conditions, municipal police regulations) were not researched.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites annex 2 in the consolidated text headed 'BIJLAGE 2 (vanaf 2026-04-01)', which holds arts. 1 to 19 of the annex. The archive also lists the annex article by article, where art. 10 alone is headed '(vanaf )'; since the consolidated annex of 1 April 2026 contains art. 10 with the same wording, that blank heading is treated as an extraction artefact. No later version of annex 2 is archived. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-24: created as an atomic successor of lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed after two blind Opus initial reviews (claude-w25-rev-a and -b) found that it joined the operator's cost liability and the supervisor's invitation duty; the application-date note now names the heading of annex 2 instead of art. 29.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed","evidenceIds":["e5"],"note":"Atomic successor: annex 2, art. 18, § 3 prior invitation to attend the calibration."},{"type":"DEPENDS_ON","target":"lk-dc05416d-5947-473a-92a6-ab4fcc813803","evidenceIds":["e5"],"note":"The invitation concerns a calibration carried out in accordance with § 2 ('conform paragraaf 2'), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen versions of the quoted passages (the heading of annex 2, annex 2, art. 18, and arts. 9 and 25 of the decree), the latest version start among them. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3de436d9-ae59-44c1-addb-1d98f3d1807e

- inputSha256: `146949091fc4652280bc6ff4d017681810b5b68dd925766feebdf65ffc46c525`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3de436d9-ae59-44c1-addb-1d98f3d1807e","kind":"obligation","title":"VLAREM II art. 6.5.1.1, second paragraph (private heating-oil storage installations under 5,000 kg for dwellings, version from 1 January 2025): the storage installation and its parts are built, transported, placed and connected under annex 5.17.2 and the applicable codes of good practice; under art. 6.5.7.1 the chapter's provisions on construction and installation methods do not apply to existing tanks, first filled before 1 August 1995, but a replacement tank meets the chapter except for the prohibition and distance rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Owner or user of a private storage installation with a fuel-oil tank of less than 5,000 kg heating a building used mainly as a dwelling, and the installer placing it.","evidenceIds":["e2","e3"]},"action":{"text":"Builds, transports, places and connects the storage installation and its parts under annex 5.17.2 and the applicable codes of good practice.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling.","evidenceIds":["e2"]}],"exceptions":[{"text":"Existing tanks, that is tanks first filled before 1 August 1995, are not subject to the provisions of chapter 6.5 on prohibition and distance rules and on construction and installation methods, without prejudice to the other provisions of the chapter.","evidenceIds":["e8","e9"]},{"text":"When an existing tank is replaced, the new tank meets the provisions of chapter 6.5 except the prohibition and distance rules.","evidenceIds":["e10"]}],"timing":[{"text":"Article versions from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Less than 5,000 kg fuel-oil tank.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Annex 5.17.2 itself (construction and control of fixed tanks) is not restated here; its point 6 transitional rules are stated in separate records.","For a heating installer, these are installation checklist items; Flie could offer them as a configurable office checklist, not as a compliance statement.","LR5 improvement 2026-12-24 (split from lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee): this record states art. 6.5.1.1, second paragraph only, now with the art. 6.5.7.1 existing-tank exception and replacement rule (e8 to e10); the tank equipment of art. 6.5.1.3 is stated in lk-65119e66-11d6-49bb-9543-b1b63f0428a5.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee","evidenceIds":["e3"],"note":"Atomic successor: art. 6.5.1.1, second paragraph (construction and placement under annex 5.17.2)."}]}
```

## lk-65119e66-11d6-49bb-9543-b1b63f0428a5

- inputSha256: `5cce2906c31cbe7f3c224ce90f13407c9f47942af1a4c8e63f11c4921f3964e6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65119e66-11d6-49bb-9543-b1b63f0428a5","kind":"obligation","title":"VLAREM II art. 6.5.1.3 (private heating-oil storage installations under 5,000 kg for dwellings, version from 1 January 2025): the tank has an overfill system under annex 5.17.7 (an audible warning at 95% that the supplier can hear, or automatic shut-off at no more than 98%; an alarm whistle on a tank placed before 1 January 2025 suffices until 31 December 2035), a vent ending where nuisance to neighbours is as limited as possible with measures against water entering, and a level-measuring facility","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"De houder is uitgerust met:\n1° een van de volgende systemen conform bijlage 5.17.7:\na) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;\nb) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"3° een mogelijkheid tot peilmeting."}],"actor":{"text":"Owner or user of a private storage installation with a fuel-oil tank of less than 5,000 kg heating a building used mainly as a dwelling, and the installer placing it.","evidenceIds":["e2","e5"]},"action":{"text":"Equips the tank with an overfill system, a vent and a level-measuring facility.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"Applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and that serve to heat a building used mainly as a dwelling.","evidenceIds":["e2"]},{"text":"Overfill system under annex 5.17.7: an audible warning when the tank is 95% full that the supplier can hear, or automatic shut-off at no more than 98% (mechanical or electronic).","evidenceIds":["e5"]},{"text":"The vent ends where possible nuisance to the neighbourhood is as limited as possible, with all necessary measures against water infiltration through it.","evidenceIds":["e6"]}],"exceptions":[{"text":"A tank placed before 1 January 2025 with only an alarm whistle as warning system complies until 31 December 2035.","evidenceIds":["e5"]}],"timing":[{"text":"Alarm-whistle transition until 31 December 2035; article version from 1 January 2025.","evidenceIds":["e5","e4","e1"]}],"quantities":[{"text":"Less than 5,000 kg fuel-oil tank; 95% warning; at most 98% shut-off.","evidenceIds":["e2","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 are shown in the version 'vanaf 2025-01-01'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 6.5.1.1, 6.5.1.3 and 6.5.7.1 in its table of contents only with the version '01/01/2025 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","Art. 6.5.7.1 makes the chapter's provisions on prohibition and distance rules and on construction and installation methods inapplicable to existing tanks (first filled before 1 August 1995); whether that also covers the equipment required by art. 6.5.1.3 is not settled by the text and stays open. Annex 5.17.7 has a parallel private-tank alarm-whistle transition to 31 December 2035 for tanks built ('gebouwd') before 1 January 2025, where art. 6.5.1.3 speaks of a tank placed ('geplaatst') before that date; how the two dates relate for a given tank is not settled here (lk-33c517bf-b7f5-48bc-90d9-55b274939d26 covers annex 5.17.7, point 1).","For a heating installer, these are installation checklist items; Flie could offer them as a configurable office checklist, not as a compliance statement.","LR5 improvement 2026-12-24 (split from lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee): this record states art. 6.5.1.3 only; the construction rule of art. 6.5.1.1, second paragraph, is stated in lk-3de436d9-ae59-44c1-addb-1d98f3d1807e.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e04c5bbd-a55b-40e6-868b-4396e89cf4ee","evidenceIds":["e5","e6","e7"],"note":"Atomic successor: art. 6.5.1.3 (overfill system, vent and level measurement, with the alarm-whistle transition)."}]}
```

## lk-783d48c6-357c-45fb-88ab-a2201ed648b3

- inputSha256: `92f40a910ab824b61fb0476dd258f5da5487c5c2116734ec18ea38fa44e6bed9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (cited), flemish-vlarem-ii-1995/p-61bf4941f949521bf1d92da1 (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783d48c6-357c-45fb-88ab-a2201ed648b3","kind":"obligation","title":"VLAREM II art. 5.17.3.3.9 § 1 (stores of dangerous gases in fixed tanks, version from 23 February 2017): precise written instructions are given to the appointee for the various operations to be carried out, and an appointee keeps constant attentive supervision of the operations in progress","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b005421b0bf524ab8e5bcd0","versionStart":"2017-02-23","quote":"§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2), and the appointee ('aangestelde') who carries out or supervises the operations.","evidenceIds":["e1","e2"]},"action":{"text":"Gives the appointee precise written instructions for the various operations; an appointee keeps constant attentive supervision of the operations in progress.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","The article heading is 'Vullen van de houders' (filling of the tanks); § 1 itself speaks of 'the various operations' without limiting them further.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 1 only; it says, as the text does, that an appointee keeps the supervision (the original title said 'the person filling'). § 4 is stated in lk-9a38ce33-3804-474f-846a-c886e15eaa5b and § 5 in lk-92e88f14-941a-4514-87c5-d19bbf6f3e76.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e2"],"note":"Atomic successor: art. 5.17.3.3.9 § 1 (written instructions and constant supervision)."}]}
```

## lk-89cb50ab-75fa-4001-ae1b-076790a38d5b

- inputSha256: `8c8a4ec2926e6eecb1b9c486414cae6d8c2bbe0a679d02c3b5e0bf9604d13ae0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ada0f334b0bfda3e43f2c72b (context), flemish-vlarem-ii-1995/p-1d79e3cfab5097dc64ab6660 (cited), flemish-vlarem-ii-1995/p-39d07117689ee416171611be (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89cb50ab-75fa-4001-ae1b-076790a38d5b","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 9 (LPG refuelling stations, version from 1 October 2019): it is prohibited to fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d79e3cfab5097dc64ab6660","versionStart":"2019-10-01","quote":"Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's appointee.","evidenceIds":["e6","e7"]},"action":{"text":"Does not fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Art. 5.6.2.1.3 § 3 (fuel dispensing installations for motor vehicles, rubric 6.5, version from 1 June 2015) states the same prohibition for those installations; it is not claimed here.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 9 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.7 § 9 (no simultaneous filling of LPG and diesel or petrol tanks)."}]}
```

## lk-92e88f14-941a-4514-87c5-d19bbf6f3e76

- inputSha256: `126555f65576c00feb3268adb2861c634fbae1fb3d72670eabc7e3b3f6df997a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (context), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (cited), flemish-vlarem-ii-1995/p-1309ce0598ea5f664496fa23 (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92e88f14-941a-4514-87c5-d19bbf6f3e76","kind":"prohibition","title":"VLAREM II art. 5.17.3.3.9 § 5 (stores of dangerous gases in fixed tanks, version from 23 February 2017): it is prohibited to fill a fixed tank that shows visible defects that may harm safety, or that is not covered by a report of an approved body or an environmental expert in the discipline of containers for gases or dangerous substances showing that the store meets the regulatory rules and the imposed conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f983229eba08444a4a6e629f","versionStart":"2017-02-23","quote":"§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) and whoever fills it.","evidenceIds":["e1","e5"]},"action":{"text":"Does not fill a fixed tank that shows visible defects that may harm safety or that is not covered by a compliance report.","evidenceIds":["e5"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 5 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e5"],"note":"Atomic successor: art. 5.17.3.3.9 § 5 (no filling of a defective tank or one without a compliance report)."}]}
```

## lk-9a38ce33-3804-474f-846a-c886e15eaa5b

- inputSha256: `4511ad4316f5fa64927076a0244245e1a95ca5b98d57f0c50992c8918d129f21`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-057439a9494883b3b4b750ab (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (cited), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-2bebc1da23844a1b6dccd45b (context), flemish-vlarem-ii-1995/p-37eed3bb264da00dfff1e590 (cited), flemish-vlarem-ii-1995/p-f983229eba08444a4a6e629f (context), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-8650d85109c6ddb841583765 (context), flemish-vlarem-ii-1995/p-e1c7d90d00c103fc8f7291b2 (cited), flemish-vlarem-ii-1995/p-0b005421b0bf524ab8e5bcd0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a38ce33-3804-474f-846a-c886e15eaa5b","kind":"obligation","title":"VLAREM II art. 5.17.3.3.9 § 4 (stores of dangerous gases in fixed tanks, version from 23 February 2017): unless the environmental permit says otherwise, filling hoses are used only in the open air; for class 3 stores the approved environmental expert may allow part of the hose not to be used in the open air, if stated expressly in the examination report of the store","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-aebfeaa35e2e35ad48ad398b","versionStart":"2014-10-04","quote":"is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37eed3bb264da00dfff1e590","versionStart":"2017-02-23","quote":"Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1c7d90d00c103fc8f7291b2","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.9. (vanaf 2017-02-23)"}],"actor":{"text":"Operator of a store of dangerous gases in fixed tanks (rubric 17.1.2.2) and whoever fills it.","evidenceIds":["e1","e3"]},"action":{"text":"Uses the hoses for filling only in the open air.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to stores of dangerous gases in fixed tanks of rubric 17.1.2.2 in the scope of subsection 5.17.3.3 and, through art. 5.17.3.3.17, also to stores existing on 1 May 1999.","evidenceIds":["e1","e6","e7"]},{"text":"The hose rule applies unless the environmental permit provides otherwise.","evidenceIds":["e3"]}],"exceptions":[{"text":"For class 3 stores an approved environmental expert may allow part of the hose not to be in the open air, if stated expressly in the examination report.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists art. 5.17.3.3.9 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.17.3.3.9 and art. 5.17.3.3.17 in its table of contents only with the version '23/02/2017 - ...' and art. 5.17.3.3.1 with the version '04/10/2014 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The federal royal decree of 21 October 1968 on stores of liquefied commercial propane, commercial butane or their mixtures in fixed unrefrigerated tanks, which art. 5.17.3.3.1 § 1 preserves, is archived as a Justel copy (propane-butane-stores-royal-decree-1968, text updated to 28 July 2005). Its publisher note says that it was repealed for the Flemish Community by a Flemish executive decree of 7 January 1992 (art. 813, 5°, from 1 January 1993) and that this decree was annulled by Council of State judgment no. 52.260 of 16 March 1995, not published in the Official Gazette. Its art. 15 has parallel filling rules (15.1 written instructions and an appointee who stays near the tank lorries and keeps attentive supervision; 15.4 hoses only in the open air; 15.5 no filling of a tank with visible safety defects; 15.6 no filling without a report of an approved body). Its current force in the Flemish Region and how it relates to art. 5.17.3.3.9 are not settled here.","LR5 improvement 2026-12-24 (split from lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a): this record states § 4 only.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e0d29f2e-73d6-46f7-a981-6d4c35100d1a","evidenceIds":["e3","e4"],"note":"Atomic successor: art. 5.17.3.3.9 § 4 (filling hoses only in the open air, with the class 3 exception)."}]}
```

## lk-dc05416d-5947-473a-92a6-ab4fcc813803

- inputSha256: `48897716d858be201c6fdd0c88644bfdfa62709a6b1d68e4cbe3c93c9e44f653`
- dependencyDigests: `{"lk-754a5c77-51e7-4028-87d3-5102248bdeaa": "ad91285847ffb51902b87843f7a1aaa2aa769f63ab3c7ae29183992b60b0efbd"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-794d3c376e17530093937b9d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-401794256d83afaad3adaaca (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ff0e4d2145fc4c2f19e8b3e4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-0a0bc733404cb3bcdb975903 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-5bed4bc014c9de1f68493f4a (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-2ce2508610037774e3a23e70 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3b8025923a30e177d7540711 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-f2f2fadb1de3aecef10809ab (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-1d3d0b442baafc410ee58c78 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-ec957f8218bf12426b6c4866 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc05416d-5947-473a-92a6-ab4fcc813803","kind":"financial","title":"Omgevingshandhavingsbesluit annex 2, art. 18 § 2 (version from 1 April 2026): when supervisors carry out on-site measurements or tests with measuring equipment imposed on the operator by legislation or by the environmental permit, they may have that equipment calibrated by a recognised laboratory or recognised environmental expert; the calibration costs are borne by the operator of the installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-401794256d83afaad3adaaca","versionStart":"2026-04-01","quote":"BIJLAGE 2 (vanaf 2026-04-01)"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-5bed4bc014c9de1f68493f4a","versionStart":"2026-04-01","quote":"Art. 18. §1. De toezichthouders voeren conform artikel 9, §2, van dit besluit, metingen of beproevingen uit of geven opdracht om ze uit te voeren. De toezichthouders bepalen ook het tijdstip waarop en de bedrijfsomstandigheden waaronder de meting of beproeving wordt uitgevoerd."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-2ce2508610037774e3a23e70","versionStart":"2026-04-01","quote":"§2. De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-2ce2508610037774e3a23e70","versionStart":"2026-04-01","quote":"De toezichthouder mag een ijking van die meetapparatuur laten uitvoeren door een daartoe erkend laboratorium of door een daartoe erkende milieudeskundige. De ijkingskosten zijn voor rekening van de exploitant van de inrichting."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1d3d0b442baafc410ee58c78","versionStart":"2026-04-01","quote":"§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."}],"actor":{"text":"The operator (exploitant) of the installation whose legally or permit-imposed measuring equipment is used for on-site measurements or tests.","evidenceIds":["e3","e4"]},"action":{"text":"Bears the calibration costs when the supervisor has the operator's legally or permit-imposed measuring equipment, used for on-site measurements or tests, calibrated by a recognised laboratory or recognised environmental expert.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The measurement or test takes place on site with measuring equipment imposed on the operator by legislation or by the environmental permit for the operation of the classified installation or activity; such measurements are technical controls carried out under art. 9, § 1 and annex 2.","evidenceIds":["e3","e6"]},{"text":"The supervisor has that measuring equipment calibrated by a laboratory or environmental expert recognised for that purpose.","evidenceIds":["e4"]}],"timing":[{"text":"Annex 2 version from 1 April 2026; the decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e1","e7"]}],"limitations":["Successor of lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed (split in LR5 improvement 2026-12-24): covers only the operator-borne calibration cost of annex 2, art. 18, § 2. The supervisor's duty to invite the operator or its representative to attend the calibration (§ 3) is in lk-097a27f1-de15-4266-88fe-5f80711056b4. Paragraph 2 places the calibration costs on the operator without referring to the invitation of § 3; what follows for the costs if no invitation was made is not stated in the decree and was not researched. The measurement report is in lk-5709d3b2-f122-486e-86e3-c8b740189aab; the reference-method hierarchy of art. 9, § 2 is in lk-754a5c77-51e7-4028-87d3-5102248bdeaa.","Context, not restated as separate records: art. 18, § 1 (e2) has supervisors carry out or order measurements or tests in accordance with art. 9, § 2 and set the time and operating conditions; annex 2, arts. 5 to 7 state that technical controls of noise, vibration and light nuisance consist in measuring the sound level, vibrations and light intensity. Art. 18 applies to all measurements and tests of annex 2, chapter 3, not only to noise, vibration and light.","Art. 18 sets no amount or ceiling for the calibration costs. The decree gives the operator no right to a counter-measurement comparable to the counter-sample of annex 2, arts. 12 and 16; whether such a right exists elsewhere was not checked. Applicable limit values (VLAREM II, permit conditions, municipal police regulations) were not researched.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). This record cites annex 2 in the consolidated text headed 'BIJLAGE 2 (vanaf 2026-04-01)', which holds arts. 1 to 19 of the annex. The archive also lists the annex article by article, where art. 10 alone is headed '(vanaf )'; since the consolidated annex of 1 April 2026 contains art. 10 with the same wording, that blank heading is treated as an extraction artefact. No later version of annex 2 is archived. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-24: created as an atomic successor of lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed after two blind Opus initial reviews (claude-w25-rev-a and -b) found that it joined the operator's cost liability and the supervisor's invitation duty and stated the invitation as a condition of the costs; the application-date note now names the heading of annex 2 instead of art. 29.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ef8d34e5-d1d0-4d76-a0d1-5d28ae09b6ed","evidenceIds":["e3","e4"],"note":"Atomic successor: annex 2, art. 18, § 2 calibration at the operator's cost."},{"type":"DEPENDS_ON","target":"lk-754a5c77-51e7-4028-87d3-5102248bdeaa","evidenceIds":["e2"],"note":"Measurements and tests are carried out in accordance with art. 9, § 2 (reference methods), stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e1","e2","e3","e4","e6","e7"],"note":"Start of the archived Codex Vlaanderen versions of the quoted passages (the heading of annex 2, annex 2, art. 18, and arts. 9 and 25 of the decree), the latest version start among them. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ddee66b7-4a51-492c-a506-62c2b523b05f

- inputSha256: `d66d2b00730e5ec1aad35f9de080f35b4f68ce157409e1222ec0504be1095964`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-186a4a6b2618825fd93c0fc6 (cited), flemish-vlarem-ii-1995/p-58d00983b70148a53179f1fe (cited), flemish-vlarem-ii-1995/p-40254d6378318b79cb429433 (context), flemish-vlarem-ii-1995/p-bb7d19af952fe53e9c986cc0 (cited), flemish-vlarem-ii-1995/p-b57d1eac1efe1065468121a3 (cited), flemish-vlarem-ii-1995/p-4cd7f8a87622a826c1a4ac89 (cited), flemish-vlarem-ii-1995/p-a56bdcf2e9b4cfdf5fe07d82 (cited), flemish-vlarem-ii-1995/p-e54b1929670da5b80b7ea8d7 (context), flemish-vlarem-ii-1995/p-8993d9f3bf3c2c1964d12c1c (context), flemish-vlarem-ii-1995/p-c97a5ee1dde2bda1758a9a6d (context), flemish-vlarem-ii-1995/p-44902fa42b579fdec8c3c1c5 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ddee66b7-4a51-492c-a506-62c2b523b05f","kind":"deadline","title":"VLAREM II arts. 5.16.1.8 § 2 and 5.17.3.1.8 §§ 1-2: the examinations by an environmental expert in the discipline of containers for gases or dangerous substances are repeated at least every five years from the commissioning examination and after each major change or repair (six years for vacuum-insulated gas storage tanks, but at most three years for checking their safety valves; a shorter term in the previous certificate prevails); for LPG tanks of at most 13,000 litres the periodic examination may be limited to an external examination, and above 13,000 litres the internal examination interval becomes twenty years while the external one stays five","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-58d00983b70148a53179f1fe","versionStart":"2017-02-23","quote":"Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b57d1eac1efe1065468121a3","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb7d19af952fe53e9c986cc0","versionStart":"2017-02-23","quote":"De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a56bdcf2e9b4cfdf5fe07d82","versionStart":"2017-02-23","quote":"Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:\nHet periodiek onderzoek mag zich beperken tot een uitwendig onderzoek."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44902fa42b579fdec8c3c1c5","versionStart":"2017-02-23","quote":"Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-186a4a6b2618825fd93c0fc6","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4cd7f8a87622a826c1a4ac89","versionStart":"2017-02-23","quote":"Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;"}],"actor":{"text":"Operator of a gas installation (chapter 5.16) or a store of dangerous gases (section 5.17.3), such as a fixed LPG or propane tank, for which the decree prescribes expert examinations.","evidenceIds":["e5","e6"]},"action":{"text":"Have the periodic examinations carried out by an environmental expert in the discipline of containers for gases or dangerous substances.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The five-year rule applies unless another term is set under § 1 of the article or in the following sections.","evidenceIds":["e1","e5"]},{"text":"A shorter maximum term set in the previous certificate must be respected.","evidenceIds":["e2"]}],"exceptions":[{"text":"LPG tanks of at most 13,000 litres: the periodic examination may be limited to an external examination.","evidenceIds":["e3","e8"]},{"text":"LPG tanks over 13,000 litres: internal examination at most every twenty years, external examination every five years.","evidenceIds":["e4","e9"]},{"text":"Safety valves of vacuum-insulated gas storage tanks are checked at most every three years instead of six (§ 1, 5° of both articles); the safety valves of other gas storage tanks are readjusted at least every ten years.","evidenceIds":["e10","e11"]}],"timing":[{"text":"At least every five years, counted from the commissioning examination, and after each major change or major repair; six years for vacuum-insulated gas storage tanks, except that their safety valves are checked at most every three years.","evidenceIds":["e1","e5","e7","e10","e11"]}],"quantities":[{"text":"13,000 litres capacity separates the LPG regimes.","evidenceIds":["e3","e4","e8","e9"]}],"limitations":["Read from the Codex Vlaanderen plain-text copy of VLAREM II (SHA-256 1acee144…), whose table of contents lists arts. 5.16.1.8 and 5.17.3.1.8 with the version '23/02/2017 - ...'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists arts. 5.16.1.8 and 5.17.3.1.8 in its table of contents only with the version '23/02/2017 - ...', and no other version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The two articles carry the same rule for chapter 5.16 (gases) and section 5.17.3 (stores of dangerous gases). Compared at review: § 1, b) is the same in both for LPG tanks and vacuum-insulated tanks. They differ for compressed-air vessels, which always need an internal examination: art. 5.16.1.8 sets the threshold at PS x V above 3,000 bar.litre (PS more than 4 bar gauge) or PS above 3,000 bar, art. 5.17.3.1.8 at a content above 300 litres. Other gas tanks need an internal examination as well, unless an expert's risk analysis shows no internal corrosion can occur. These points are not claimed here. Rubric 17.1.2.2 (annex 1, version from 3 November 2026, read at review) classifies every store of dangerous gases in fixed reservoirs: class 3 up to 3,000 litres water capacity, class 2 up to 10,000 litres, class 1 above.","§ 1 also allows the expert to change internal-examination intervals (up to ten years, or twenty in the permit) and to accept alternative methods; those options are not claimed here. The federal royal decree of 21 October 1968 on LPG stores is saved (source propane-butane-stores-royal-decree-1968) but was not compared for this proposition.","LR5 improvement 2026-12-24: the three-year maximum interval for checking the safety valves of vacuum-insulated tanks and the ten-year readjustment of other safety valves (§ 1, 5° of both articles, e10 and e11) are now stated, so the six-year term is not read as covering the safety valves; that point is also stated for art. 5.17.3.1.8 in lk-eebadd1d-c24b-4c03-ab25-849e8debb100. The vacuum-insulated six-year term and the LPG rules are now also quoted from art. 5.16.1.8 (e7 to e9), where the wording is the same.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-environmental-enforcement-government-decree-2025-05-23 p-794d3c376e17530093937b9d (context by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
Art. 28. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006, en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
6, lid 1 | Exploitanten van apparatuur die ingevolge artikel 4, lid 1, op lekken moet worden gecontroleerd, belasten zich voor elk hieronder vallend apparaat met het verrichten en bijhouden van registraties waarin de volgende informatie wordt gespecificeerd: a) de hoeveelheid en het type geïnstalleerde gefluoreerde broeikasgassen; b) de hoeveelheden tijdens installatie, onderhoud en service of door lekkage toegevoegde gefluoreerde broeikasgassen; c) of de hoeveelheden geïnstalleerde gefluoreerde broeikasgassen gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf en, waar van toepassing, het certificeringsnummer; d) de hoeveelheid teruggewonnen gefluoreerde broeikasgassen; e) de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, gerepareerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat; f) de datums en resultaten van de volgens artikel 4, leden 1 tot en met 3, uitgevoerde controles; g) indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gefluoreerde broeikasgassen terug te winnen en te verwijderen.
6, lid 2 | Tenzij de in lid 1 bedoelde registraties in een door de bevoegde autoriteiten van de lidstaten opgezette databank worden opgenomen, gelden de volgende regels: a) de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde registraties; b) ondernemingen die de in lid 1, onder e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde registraties. De in lid 1 bedoelde registraties worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of de Commissie. Voor zover dergelijke registraties informatie in verband met het milieu bevatten, is naargelang het geval Richtlijn 2003/4/EG van het Europees Parlement en de Raad of Verordening (EG) nr. 1367/2006 van het Europees Parlement en de Raad van toepassing.
19, lid 1 | Uiterlijk op 31 maart 2015 en vervolgens elk jaar rapporteert iedere producent, invoerder en uitvoerder die tijdens het voorgaande kalenderjaar een metrische ton of 100 ton CO2 -equivalent of meer gefluoreerde broeikasgassen en in bijlage II vermelde gassen heeft geproduceerd, ingevoerd of uitgevoerd, aan de Commissie de in bijlage VII beschreven gegevens over elk van deze stoffen voor het betrokken kalenderjaar. Deze bepaling is ook van toepassing op ondernemingen die een quotum ontvangen ingevolge artikel 18, lid 1.
Bijlage VII | KRACHTENS ARTIKEL 19 MEE TE DELEN GEGEVENS 1. Elke in artikel 19, lid 1, bedoelde producent brengt verslag uit over: a) de totale hoeveelheid van elke stof van de lijst in de bijlagen I en II, die hij in de Unie heeft geproduceerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan; b) de hoeveelheden van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie op de markt heeft gebracht, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor gebruik als grondstof, rechtstreekse uitvoer, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; c) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycleerd, geregenereerd en vernietigd; d) aan het begin en het einde van de verslagperiode bestaande voorraden; e) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden. 2. Elke in artikel 19, lid 1, bedoelde invoerder brengt verslag uit over: a) de hoeveelheid van elke stof van de lijst in bijlage I en, indien van toepassing, bijlage II, die hij in de Unie heeft ingevoerd en geeft daarbij de belangrijkste categorieën toepassingen waarvoor de stof wordt gebruikt aan, met afzonderlijke specificatie van de hoeveelheden die op de markt zijn gebracht voor vernietiging, gebruik als grondstof, rechtstreekse uitvoer, herverpakking, vervaardiging van doseerinhalatoren voor de toediening van geneesmiddelen, gebruik in militaire apparatuur en gebruik bij het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector van de productie van halfgeleiders; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die respectievelijk zijn gerecycled, geregenereerd en vernietigd; c) een eventuele toestemming om van een quotum gebruik te maken voor het doel van artikel 14, met specificatie van de relevante hoeveelheden; d) aan het begin en het einde van de verslagperiode bestaande voorraden. 3. Elke in artikel 19, lid 1, bedoelde uitvoerder brengt verslag uit over: a) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij uit de Unie heeft uitgevoerd voor andere doeleinden dan recycling, regeneratie of vernietiging; b) de hoeveelheden van elke stof van de lijst in de bijlagen I en II, die hij heeft uitgevoerd uit de Unie om respectievelijk te worden gerecycled, geregenereerd en vernietigd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-401794256d83afaad3adaaca (cited by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
Art. 29. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in Bijlage 2 van het Verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en Binnenvaart van 9 september 1996 en dit in het licht van de Vlaamse bevoegdheden ter bescherming van het leefmilieu zoals bepaald in artikel 6, §1, II, eerste lid, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
7.09 | De verlader vermeldt in de vervoersovereenkomst en vervoersdocumenten de volgende informatie: - de naam en het viercijferige nummer overeenkomstig Aanhangsel III van elke goederensoort die hij voor vervoer heeft aangeboden en, - het UN-nummer overeenkomstig Aanhangsel IIIa en, - de variabele AVFL-waarde (afhankelijk van de samenstelling van het mengsel) indien deze niet is vermeld in kolom 3 van de tabellen I tot en met III van Aanhangsel IIIa.
BIJLAGE 2 (vanaf 2026-04-01)
Modaliteiten voor de technische controles als vermeld in artikel 9, §1
Hoofdstuk 1. Technische controles – algemeen
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ff0e4d2145fc4c2f19e8b3e4 (context by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
Artikel 1. De technische controles op de lozing van afvalwater kunnen al de volgende elementen omvatten:
1° de volgende monsters nemen en die monsters analyseren:
a) minstens één monster van het geloosde water;
b) minstens één monster van het opgenomen oppervlaktewater als dat toepasselijk is;
c) eventueel minstens één monster van het opgenomen grondwater;
d) eventueel minstens twee monsters van het ontvangende water, minstens één stroomopwaarts van de lozing en minstens één stroomafwaarts van de lozing;
e) eventueel minstens één monster van water bestemd voor menselijke consumptie als vermeld in artikel 2.1.2, 32°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° schade onderzoeken aan mens, dieren, planten en materialen die wordt veroorzaakt door de lozing van afvalwater;
3° metingen ter plaatse uitvoeren van de emissies, stromen die de emissies kunnen beïnvloeden en immissies.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-5bed4bc014c9de1f68493f4a (cited by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
Art. 18. §1. De toezichthouders voeren conform artikel 9, §2, van dit besluit, metingen of beproevingen uit of geven opdracht om ze uit te voeren. De toezichthouders bepalen ook het tijdstip waarop en de bedrijfsomstandigheden waaronder de meting of beproeving wordt uitgevoerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2ce2508610037774e3a23e70 (cited by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
§2. De metingen of beproevingen ter plaatse kunnen worden uitgevoerd met meetapparatuur die aan de exploitant is opgelegd door de wetgeving of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De toezichthouder mag een ijking van die meetapparatuur laten uitvoeren door een daartoe erkend laboratorium of door een daartoe erkende milieudeskundige. De ijkingskosten zijn voor rekening van de exploitant van de inrichting.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3b8025923a30e177d7540711 (cited by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
§3. Vóór de toezichthouder conform paragraaf 2 overgaat tot de ijking van meetapparatuur, nodigt de toezichthouder de exploitant of de vertegenwoordiger van de exploitant ter plaatse uit om die ijking bij te wonen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8ae4c7b84f4b66858b660471 (context by lk-097a27f1-de15-4266-88fe-5f80711056b4)

```text
Art. 19. De toezichthouders stellen een verslag van de meting op.
De toezichthouders stellen een verslag op, en ondertekenen het met vermelding van de datum van de meting of beproeving. De andere toezichthouder of een getuige die wordt opgeroepen om bij de meting of beproeving aanwezig te zijn, ondertekent dat verslag mee.
De toezichthouders die de meting of beproeving hebben uitgevoerd of hebben laten uitvoeren, overhandigen of sturen, binnen vijf werkdagen die volgen op de datum van de meting of beproeving, een kopie van het verslag naar de persoon tegen wie het resultaat van de meting of beproeving kan worden ingeroepen of aan een vertegenwoordiger van die persoon.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-f2f2fadb1de3aecef10809ab (context by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
ART 9. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1d3d0b442baafc410ee58c78 (cited by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
§1. Technische controles, meer bepaald monsternemingen, metingen, proeven, analyses en verificaties als vermeld in artikel 15, §3, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, worden uitgevoerd conform de bepalingen, vermeld in paragraaf 2, en bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ec957f8218bf12426b6c4866 (context by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
§2. Technische controles worden uitgevoerd op basis van een referentiemeetmethode door toezichthouders of door daartoe erkende natuurlijke personen of rechtspersonen.
De volgende methoden worden beschouwd als referentiemeetmethode en worden toegepast in de volgende volgorde, die ook van toepassing is bij onderlinge tegenstrijdigheden:
a) de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
b) de methoden, vermeld in Belgische normen die worden uitgegeven door het NBN;
c) de methoden, vermeld in normen die worden uitgegeven door het Comité Européen de Normalisation (CEN);
d) de methoden, vermeld in normen die worden uitgegeven door de International Organization for Standardization (ISO);
e) de methoden die worden uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO);
In afwijking van het tweede lid kan de toezichthouder op gemotiveerde wijze beslissen dat een bepaalde referentiemeetmethode kan gebruikt worden, ook al wordt daardoor afgeweken van de hiërarchie geregeld in de punten b tot en met e van het tweede lid.
Als er voor een specifieke technische controle als vermeld in paragraaf 1, eerste lid, geen referentiemeetmethode bestaat, wordt die technische controle uitgevoerd volgens een methode die de toezichthouder in kwestie aanvaardt.
Als er voor een specifieke technische controle als vermeld in paragraaf 1, eerste lid, geen natuurlijke persoon of rechtspersoon die daarvoor is erkend, bestaat, kan die technische controle ook uitgevoerd worden door een geaccrediteerd laboratorium of bij gebreke daaraan door een natuurlijke persoon of rechtspersoon die door de betrokken toezichthouder wordt aanvaard.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-097a27f1-de15-4266-88fe-5f80711056b4, lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e, lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-3de436d9-ae59-44c1-addb-1d98f3d1807e)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-65119e66-11d6-49bb-9543-b1b63f0428a5)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-057439a9494883b3b4b750ab (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-e1c7d90d00c103fc8f7291b2 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.9. (vanaf 2017-02-23)
Vullen van de houders
```

### flemish-vlarem-ii-1995 p-0b005421b0bf524ab8e5bcd0 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§1. Nauwkeurige en schriftelijke onderrichtingen worden aan de aangestelde gegeven voor de verschillende te verrichten handelingen. Een aangestelde moet voortdurend aandachtig toezicht houden op de behandelingen die aan de gang zijn.
```

### flemish-vlarem-ii-1995 p-61bf4941f949521bf1d92da1 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3)

```text
§2. Bij het vullen van de houders mag het percentage van vulling van de hierna opgegeven tabel in functie van de dichtheid van de vloeistof op 15 °C niet overschreden worden, het percentage van vulling zijnde het quotiënt van het gewicht van de ingehouden vloeistof en het gewicht water dat de houder zou kunnen bevatten:
1° maximaal percentage van vulling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan:
Dichtheid van het gas of van het mengsel op 15 °C kg/l | bovengrondse houders | ingegraven houders alle inhoudsvermogens
| van 0 tot 4,5 m³ | groter dan 4,5 m³
0,497 - 0,504 | 41% | 44% | 45%
0,505 - 0,511 | 42% | 45% | 46%
0,512 - 0,520 | 43% | 46% | 47%
0,521 - 0,528 | 44% | 47% | 48%
0,529 - 0,537 | 45% | 48% | 49%
0,538 - 0,545 | 46% | 49% | 50%
0,546 - 0,553 | 47% | 50% | 51%
0,554 - 0,561 | 48% | 51% | 52%
0,562 - 0,568 | 49% | 52% | 53%
0,569 - 0,576 | 50% | 53% | 54%
0,577 - 0,585 | 51% | 54% | 55%
0,586 - 0,592 | 52% | 55% | 56%
0,593 - 0,601 | 53% | 56% | 57%
0,602 - 0,609 | 54% | 57% | 58%
0,610 - 0,618 | 55% | 58% | 59%
0,619 - 0,627 | 56% | 59% | 60%
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-8650d85109c6ddb841583765 (context by lk-783d48c6-357c-45fb-88ab-a2201ed648b3, lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Voor opslagplaatsen van gassen andere dan vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste, vacuüm-geïsoleerde tanks kunnen in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit scheidingsafstanden worden opgelegd die afwijken van deze vermeld in paragraaf 1.
```

### flemish-vlarem-ii-1995 p-ada0f334b0bfda3e43f2c72b (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 8. Geen enkele bedrijfsbewerking mag worden uitgevoerd zo de installatie niet in volmaakte staat van werking is.
```

### flemish-vlarem-ii-1995 p-1d79e3cfab5097dc64ab6660 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-39d07117689ee416171611be (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf )
Vuloperaties
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-37eed3bb264da00dfff1e590 (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§4. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mogen de slangen die voor het vullen aangewend worden slechts in open lucht gebruikt worden.
Voor de opslagplaatsen, ingedeeld in klasse 3, kan de erkende milieudeskundige toestemming verlenen om een gedeelte van de slang niet in open lucht te gebruiken. Deze toestemming dient uitdrukkelijk vermeld in het verslag van onderzoek van de opslagplaats.
```

### flemish-vlarem-ii-1995 p-f983229eba08444a4a6e629f (cited by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76, lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§5. Het is verboden een vaste houder te vullen die zichtbare gebreken vertoont die de veiligheid kunnen schaden of die niet het voorwerp uitmaakt van een verslag opgesteld door een erkend organisme of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, verslag waaruit blijkt dat de opslagplaats voldoet aan de reglementaire voorschriften en aan de opgelegde voorwaarden.
```

### flemish-vlarem-ii-1995 p-1309ce0598ea5f664496fa23 (context by lk-92e88f14-941a-4514-87c5-d19bbf6f3e76)

```text
ART. 5.17.3.3.12. (vanaf 2017-02-23)
Herstelling van de houders voor vloeibaar gemaakt handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-2bebc1da23844a1b6dccd45b (context by lk-9a38ce33-3804-474f-846a-c886e15eaa5b)

```text
§3. Het is verboden een niet gekoelde en niet-vacuüm-geïsoleerde houder, zelfs gedeeltelijk, te vullen met een vloeistof waarvan de dampspanning, bij 50 °C voor de houders met een inhoudsvermogen van minder dan 5000 l, en bij 40 °C voor de houders met een inhoudsvermogen van minstens 5000 l, hoger is dan de maximale dienstdruk waarvoor de houder werd afgenomen.
Lpg-systemen mogen slechts met vloeistof worden gevuld nadat ze vooreerst met de gasfase op minimale druk zijn gebracht.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-0a0bc733404cb3bcdb975903 (context by lk-dc05416d-5947-473a-92a6-ab4fcc813803)

```text
Art. 17. Elk deel van het genomen monster wordt bewaard en verstuurd in fysische omstandigheden die wijzigingen in de samenstelling van het monster zo veel mogelijk vermijden.
Tenzij anders bepaald in de referentiemeetmethode, wordt uiterlijk op de eerste werkdag na de monsterneming elk deel van het genomen monster aan het laboratorium bezorgd dat de analyses uitvoert. Het laboratorium deelt het protocol van de analyse mee aan de persoon die de analyse aanvraagt.
Een eventuele tegenanalyse wordt uitgevoerd op kosten van de persoon tegen wie het resultaat van de monsterneming kan worden ingeroepen, of op kosten van de exploitant, door een daartoe erkend laboratorium.
Hoofdstuk 3. De uitvoering van metingen of beproevingen
```

### flemish-vlarem-ii-1995 p-186a4a6b2618825fd93c0fc6 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht maar nooit bij ingebruikname wanneer voor het desbetreffende onderdeel of wanneer voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen.
De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.17.3.1.9, op.
```

### flemish-vlarem-ii-1995 p-58d00983b70148a53179f1fe (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald overeenkomstig paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, bepaald in het attest.
```

### flemish-vlarem-ii-1995 p-40254d6378318b79cb429433 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.3.3. (vanaf 2017-02-23)
Scheidingsafstanden voor opslagplaatsen van gassen andere dan vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders
```

### flemish-vlarem-ii-1995 p-bb7d19af952fe53e9c986cc0 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in deze afdeling voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van deze afdeling, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie dient deze test evenwel niet te worden uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de constructeur of zijn aangestelde persoon, conform het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur, maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
```

### flemish-vlarem-ii-1995 p-b57d1eac1efe1065468121a3 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium,
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de i maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht met een inhoud van meer dan 300 liter is steeds een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen;
```

### flemish-vlarem-ii-1995 p-4cd7f8a87622a826c1a4ac89 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
De voormelde milieudeskundige stelt een ondertekend attest op van de aanvaarding van de alternatieve onderzoeksmethode en gebruikte code van goede praktijk, alsook de verplichte periodiciteit op basis van de risicoanalyse. De exploitant houdt dit attest ter beschikking van de toezichthouder.
Aanvullende onderzoeken op basis van vaststellingen tijdens het periodiek onderzoek:
Als een reservoir sterk gecorrodeerd is, kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, aanvullende onderzoeken, met inbegrip van een hydrostatische druktest, van het reservoir opleggen.
Aanvullende onderzoeken voor ondergrondse houders:
1° zonder kathodische bescherming
In verband met het nagaan van de uitwendige invreting van de platen van de gasreservoirs wordt bij de ingegraven reservoirs zonder kathodische bescherming dit onderzoek verricht met behulp van ultrasone stralingen of van elk ander procedé dat de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als toereikend beschouwt.
2° met kathodische bescherming
Bij de ingegraven reservoirs met kathodische bescherming volstaat het de kathodische bescherming jaarlijks door een milieudeskundige in de discipline bodemcorrosie te laten nazien;
5° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen controleert de goede werking van de veiligheidsvoorzieningen. Voor het nazicht van de veiligheidskleppen van vacuümgeïsoleerde gasopslagreservoirs wordt de maximumtussentijd van zes jaar vervangen door een maximumtussentijd van drie jaar. De veiligheidskleppen van de andere gasopslagreservoirs worden ten minste om de tien jaar herafgesteld;
6° alleen als de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen het nodig acht, maar nooit bij ingebruikname als voor het desbetreffende onderdeel of als voor het samenstel een EG-verklaring van overeenstemming voorhanden is, wordt een drukweerstandproef uitgevoerd, gewoonlijk een hydrostatische druktest van de drukvaten: de beproevingsdruk is minstens gelijk aan de hoogste van de volgende waarden:
a) de druk die overeenstemt met de maximale gebruiksbelasting die het apparaat kan weerstaan gelet op de maximaal toelaatbare druk en de maximaal toelaatbare temperatuur, vermenigvuldigd met 1,25;
b) de maximaal toelaatbare druk, vermenigvuldigd met 1,43;
voor een drukvat zonder EG-verklaring van overeenstemming mag deze factor 1,43 vervangen worden door de factor voorzien in de code van goede praktijk, die gehanteerd werd bij het ontwerp van het drukvat; bij vacuümgeïsoleerde reservoirs wordt de proefdruk echter 1 bar hoger genomen. De hoger bepaalde beproevingsdruk mag op aanvraag van de constructeur verhoogd worden, op voorwaarde dat deze schriftelijk aantoont dat de voorgestelde beproevingdruk geen overdreven spanning in de verschillende delen van het reservoir zal veroorzaken; gedurende de proef mag in het apparaat geen significant lek of een vervorming boven een vastgestelde drempel optreden; de proef mag tot geen enkele blijvende vervorming aanleiding geven; ingeval de hydrostatische druktest schadelijk is of zeer hinderlijk voor de exploitatie, kunnen er alternatieve onderzoeksmethodes worden toegepast om te achterhalen of de sterkte nog voldoende gewaarborgd blijft;
7° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt het attest, vermeld in artikel 5.16.1.9, op.
```

### flemish-vlarem-ii-1995 p-a56bdcf2e9b4cfdf5fe07d82 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§2. De periodieke onderzoeken, vermeld in paragraaf 1, worden, tenzij een andere termijn is bepaald conform paragraaf 1 of in de volgende afdelingen, uitgevoerd ten minste om de vijf jaar, beginnend bij het onderzoek bij ingebruikname, en na elke belangrijke aanpassing of belangrijke herstelling van de installatie. Voor vacuümgeïsoleerde gasopslagreservoirs is de maximumtermijn evenwel zes jaar in plaats van vijf jaar.
Als in het voorgaande afgeleverde attest een kleinere maximumtermijn is opgelegd, wordt deze kleinere maximumtermijn geëerbiedigd, eventueel alleen voor de controles, vermeld in het attest.
```

### flemish-vlarem-ii-1995 p-e54b1929670da5b80b7ea8d7 (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.16.2.1.1. (vanaf 2017-02-23)
Deze subafdeling is van toepassing op de inrichtingen, vermeld in de rubrieken 16.1, 16.2 en 16.6 van de indelingslijst.
Tenzij het met inachtneming van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaagafbrekende stoffen anders is vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de productie en het gebruik van de volgende stoffen verboden:
1° chloorfluorkoolstoffen;
2° andere volledig gehalogeneerde chloorfluorkoolstoffen;
3° halonen;
4° tetrachloorkoolstof;
5° 1,1,1-trichloorethaan;
6° broomfluorkoolwaterstoffen;
7° broomchloormethaan.
```

### flemish-vlarem-ii-1995 p-8993d9f3bf3c2c1964d12c1c (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
ART. 5.17.3.1.8. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-c97a5ee1dde2bda1758a9a6d (context by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
§1. De onderzoeken, vermeld in dit hoofdstuk voor bepaalde installaties, uit te voeren door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, omvatten, tenzij uitdrukkelijk anders vermeld in de betrokken afdeling, het volgende:
1° de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen onderzoekt de EG-verklaring van overeenstemming, de attesten en de gebruiksaanwijzing, die hem worden voorgelegd door de exploitant;
2° hij gaat na of de installatie voldoet aan de voorwaarden van dit hoofdstuk, aan de bijzondere vergunningsvoorwaarden, alsmede aan alle andere eisen die de goede en veilige werking van de installatie moeten waarborgen. Hij gaat eveneens na of de goede werking van de installatie niet in het gedrang wordt gebracht door de opstelling ervan, door de voorziene gebruiksomstandigheden of door enig ander zichtbaar gebrek;
3° behalve bij installaties met samengeperste lucht, onderwerpt de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de gehele installatie aan een lekdichtheidstest volgens een code van goede praktijk. Bij de ingebruikname van de installatie wordt deze test evenwel niet uitgevoerd op de onderdelen of het geheel waarvoor een EG-verklaring van overeenstemming voorhanden is;
Voor een station tot bevoorrading van motorvoertuigen met lpg wordt een lekdichtheidstest uitgevoerd op de ondergrondse leidingen met een periodiciteit van:
a) vijf jaar voor de ondergrondse leidingen die niet voorzien zijn van een kathodische bescherming;
b) twintig jaar voor de ondergrondse leidingen die voorzien zijn van een kathodische bescherming;
4° de installatie wordt volgens een code van goede praktijk gecontroleerd op de staat van bewaring en op de bescherming tegen corrosie.
a) Onderzoeken bij (her)ingebruikname
Met uitzondering van de vacuümgeïsoleerde reservoirs waarvan de binnenmantel uit roestvrij staal of aluminium bestaat, omvat het onderzoek bij (her)ingebruikname steeds een inwendig onderzoek van de houder.
Het inwendig onderzoek van de houders bij ingebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de constructeur onderworpen aan een inwendig onderzoek conform de bepalingen van het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de constructeur of zijn aangestelde persoon conform het Koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor ingebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de nieuwe houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
Het inwendig onderzoek van de houders bij heringebruikname kan worden weggelaten in de volgende omstandigheden:
1) de houder wordt bij de leverancier onderworpen aan een inwendig onderzoek door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;
2) de houder wordt onmiddellijk na het inwendig onderzoek gevuld met een inert gas en op een permanente overdruk van ten minste 100 mbar bewaard. Voor lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter mag in plaats van een inert gas, propaan gebruikt worden;
3) de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen maakt een attest op, met de naam van het inert gas en waarin ondubbelzinnig verklaard wordt dat het inwendige van de tank in goede staat is en de vulling met het inert gas op voldoende druk gebeurd is;
```

### flemish-vlarem-ii-1995 p-44902fa42b579fdec8c3c1c5 (cited by lk-ddee66b7-4a51-492c-a506-62c2b523b05f)

```text
4) de exploitant legt dit attest voor aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen bij de keuring voor heringebruikname;
5) bij twijfel over de staat van bewaring en de bescherming tegen corrosie van de houder kan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen steeds een nieuw inwendig onderzoek uitvoeren.
b) Periodieke onderzoeken
1) Vacuümgeïsoleerde reservoirs
Als aan een of meerdere van de drie onderstaande condities is voldaan, mag het periodiek onderzoek zich beperken tot een uitwendig onderzoek, zo niet wordt het periodiek onderzoek steeds aangevuld met een inwendig onderzoek:
a. het dauwpunt van het opgeslagen product is lager dan -10 °C,
b. de binnenmantel bestaat uit roestvrij staal of aluminium
c. als uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
2) lpg-reservoirs met een inhoudsvermogen van maximaal 13.000 liter:
Het periodiek onderzoek mag zich beperken tot een uitwendig onderzoek.
3) lpg-reservoirs met een inhoudsvermogen van meer dan 13.000 liter:
Het periodiek onderzoek bestaat uit een uitwendig onderzoek aangevuld met een inwendig onderzoek. Wat het inwendig onderzoek betreft, wordt de maximumtermijn, vermeld in paragraaf 2, van de periodieke onderzoeken van vijf jaar op twintig jaar gebracht. De termijn voor het uitwendig periodiek onderzoek blijft echter vijf jaar.
4) Voor houders met samengeperste lucht waarvan het product van de toelaatbare druk (PS) en het volume (V) groter is dan 3000 bar.liter, als de toelaatbare druk (PS) meer dan 4 bar hoger is dan de normale atmosferische druk (1013 mbar), of waarvan PS groter is dan 3000 bar, is altijd een inwendig onderzoek vereist.
5) Andere reservoirs voor opslag van gassen, dan deze vermeld in punt 1) tot en met 4):
Het periodiek onderzoek betreft naast een uitwendig onderzoek steeds een inwendig onderzoek, tenzij uit een risicoanalyse van een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen blijkt dat, gelet op de eigenschappen van het opgeslagen product, het materiaal van het reservoir, de gebruikshistoriek van het reservoir, de opslagcondities en eventuele andere relevante parameters, geen inwendige corrosie kan optreden.
Deze bepalingen gelden zowel voor bovengrondse, ondergrondse als ingeterpte opslaghouders.
Wijziging termijnen periodieke onderzoeken:
Bovendien kan, in het algemeen, de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen de periodiciteit van de onderzoeken, vermeld in paragraaf 2, wat betreft de inwendige onderzoeken, in functie van de gedane vaststellingen of ervaring, mits motivatie, wijzigen, evenwel zonder dat de termijn tussen twee opeenvolgende inwendige onderzoeken bij verhoging van de termijn meer dan tien jaar mag bedragen. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan deze termijn van tien jaar verlengd worden tot maximaal twintig jaar.
Alternatieve onderzoeksmethoden ter vervanging van het inwendig onderzoek:
Het periodieke inwendige onderzoek mag vervangen worden door een alternatieve onderzoeksmethode die dezelfde waarborgen biedt. Elk deelonderzoek wordt hierbij uitgevoerd volgens een code van goede praktijk. De voormelde alternatieve onderzoeksmethode en code van goede praktijk worden aanvaard door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Bij het gebruik van een alternatieve onderzoeksmethode moet de periodieke herhaling korter of gelijk zijn aan de termijn, die door dit besluit of in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is opgelegd. Deze termijn wordt vastgelegd op basis van een risicoanalyse uitgevoerd door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

