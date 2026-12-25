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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 80dbd382e140e3f341fe88c5a4585bef286c152a"
 }
]
```

## lk-237081c2-3515-47eb-a742-0f7e95f7701f

- inputSha256: `f8f116c08a91830fa84a5284770f4bcc65a6600a04aa164ace1a596a4e03bc29`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (cited), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-237081c2-3515-47eb-a742-0f7e95f7701f","kind":"deadline","title":"VLAREM II art. 5.53.6.1.2 § 2, first subparagraph, second sentence (construction dewatering, subrubric 53.2, version from 8 April 2025): by the third working day after a dewatering pump is placed, the recognised drilling company sends, for each flow meter intended to register the volume pumped and returned underground, its brand and serial number and the time of placement and meter reading at placement through a Databank Ondergrond Vlaanderen web application; moved or added flow meters follow art. 5.53.3.3 § 6; not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:\n1° het merk en serienummer;\n2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."}],"actor":{"text":"The drilling company recognised under VLAREL that placed the dewatering pump (the text names it: 'het erkende boorbedrijf').","evidenceIds":["e3"]},"action":{"text":"Sends, for each flow meter intended to register the flow pumped and returned underground, the brand and serial number and the time of placement and the meter reading at placement, through a web application of the Databank Ondergrond Vlaanderen.","evidenceIds":["e3"]},"conditions":[{"text":"Applies within subsection 5.53.6.1, that is to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1).","evidenceIds":["e1"]},{"text":"Triggered by the placement of a dewatering pump.","evidenceIds":["e3"]},{"text":"If flow meters are moved or added, art. 5.53.3.3 § 6 applies (third subparagraph of § 2, which the transitional rule does not cover); that article is not stated here.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Transitional: the first and second subparagraphs of § 2 do not apply to activities permitted, or whose notification was acknowledged ('waarvan akte genomen is'), before 1 July 2025 and started by 31 December 2026 at the latest; both conditions must be met.","evidenceIds":["e5"]}],"timing":[{"text":"By the third working day after the dewatering pump is placed.","evidenceIds":["e3"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.6.1.1 and 5.53.6.1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text and permit or notification conditions were not checked. Subrubric 53.2 of annex 1 (dewatering technically necessary for works or utilities) is stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","VLAREL (flemish-vlarel-2010) art. 53/6, 12° (version from 8 April 2025 to 31 December 2026) requires the recognised drilling company to send the data of VLAREM II art. 5.53.6.1.2 § 2 within the set terms through a Databank Ondergrond Vlaanderen web application; that use requirement is stated in lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722.","The recognition status of a drilling company and whether a report was filed are facts Flie cannot verify; a reminder would be a convenience, never a confirmation that the report was filed.","LR5 improvement 2026-12-25: split from lk-8a43afdf-d5d4-459a-b13d-1fb56916d123 by rule: the placement report of § 2, first subparagraph, has its own trigger (placement of the pump) and is separate from the restriction on who may place the pump and from the dismantling report of the second subparagraph. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.2 § 2, first subparagraph, second sentence (report after placement)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3"],"note":"Start of the archived version of art. 5.53.6.1.2. The first and second subparagraphs of § 2 do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026 (exceptions)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff

- inputSha256: `133c3795cf6e2fc79f00b4c300240bdb36034a7aefdbc19dfe1bb49d12e6712b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (cited), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff","kind":"deadline","title":"VLAREM II art. 5.53.6.1.2 § 2, second subparagraph (construction dewatering, subrubric 53.2, version from 8 April 2025): when the dewatering installation is dismantled, the recognised drilling company sends the time of dismantling and the meter reading at that time through a Databank Ondergrond Vlaanderen web application by the third working day after dismantling; not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."}],"actor":{"text":"The drilling company recognised under VLAREL (the text names it: 'het erkende boorbedrijf').","evidenceIds":["e3"]},"action":{"text":"Sends the time of dismantling and the meter reading at the time of dismantling through a web application of the Databank Ondergrond Vlaanderen.","evidenceIds":["e3"]},"conditions":[{"text":"Applies within subsection 5.53.6.1, that is to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1).","evidenceIds":["e1"]},{"text":"Triggered by the dismantling of the dewatering installation.","evidenceIds":["e3"]}],"exceptions":[{"text":"Transitional: the first and second subparagraphs of § 2 do not apply to activities permitted, or whose notification was acknowledged ('waarvan akte genomen is'), before 1 July 2025 and started by 31 December 2026 at the latest; both conditions must be met.","evidenceIds":["e4"]}],"timing":[{"text":"By the third working day after the dismantling.","evidenceIds":["e3"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.6.1.1 and 5.53.6.1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text and permit or notification conditions were not checked. Subrubric 53.2 of annex 1 (dewatering technically necessary for works or utilities) is stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","VLAREL (flemish-vlarel-2010) art. 53/6, 12° (version from 8 April 2025 to 31 December 2026) requires the recognised drilling company to send the data of VLAREM II art. 5.53.6.1.2 § 2 within the set terms through a Databank Ondergrond Vlaanderen web application; that use requirement is stated in lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722.","The recognition status of a drilling company and whether a report was filed are facts Flie cannot verify; a reminder would be a convenience, never a confirmation that the report was filed.","LR5 improvement 2026-12-25: split from lk-8a43afdf-d5d4-459a-b13d-1fb56916d123 by rule: the dismantling report of § 2, second subparagraph, has its own trigger (dismantling of the installation) and is separate from the placement restriction and the placement report. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.2 § 2, second subparagraph (report after dismantling)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3"],"note":"Start of the archived version of art. 5.53.6.1.2. The first and second subparagraphs of § 2 do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026 (exceptions)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25

- inputSha256: `534589d36e08d93dea0009eb4f36ac4a06689fd83e037444c8a59de2b3ab793e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad30a20f6025448d136739c9 (context), flemish-vlarem-ii-1995/p-8baa740c3c3505d5fe1cc54b (cited), flemish-vlarem-ii-1995/p-18d02a4e9fe22d487735f4f0 (context), flemish-vlarem-ii-1995/p-6c350a43fa02988eb67a60c7 (context), flemish-vlarem-ii-1995/p-a139f31467f71f14fda83059 (cited), flemish-vlarem-ii-1995/p-cf033635967c00564125098f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25","kind":"obligation","title":"VLAREM II art. 5.7.3.3 (section 5.7.3, rubric 7 installations for the production of sulphur dioxide, sulphur trioxide, sulphuric acid or oleum, version from 7 September 2009): to detect an abnormal increase in sulphur dioxide emissions as soon as possible, suitable process parameters are monitored continuously on the operator's initiative and at the operator's cost; the data are kept for at least three years and held available to the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8baa740c3c3505d5fe1cc54b","versionStart":"2009-09-07","quote":"Om een abnormale toename van de emissies van zwaveldioxide zo snel mogelijk vast te stellen, wordt een continue monitoring van geschikte procesparameters uitgevoerd op initiatief en kosten van de exploitant. De gegevens worden voor minstens drie jaar bijgehouden en ter beschikking gehouden van de toezichthoudende overheid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a139f31467f71f14fda83059","versionStart":"2009-09-07","quote":"§ 1. De bepalingen van deze afdeling zijn van toepas­sing op de in ru­briek 7 van de inde­lingslijst bedoelde inrichtingen voor de produktie van zwavel­dioxyde, zwavel­trioxyde, zwavel­zuur of oleum."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8baa740c3c3505d5fe1cc54b","versionStart":"2009-09-07","quote":"ART. 5.7.3.3. (vanaf 2009-09-07)"}],"actor":{"text":"Operator of an installation referred to in rubric 7 of the classification list for the production of sulphur dioxide, sulphur trioxide, sulphuric acid or oleum (art. 5.7.3.1 § 1).","evidenceIds":["e1","e2"]},"action":{"text":"Has suitable process parameters monitored continuously, on own initiative and at own cost, to detect an abnormal increase in sulphur dioxide emissions as soon as possible, and keeps the data for at least three years available to the supervising authority.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.7.3 applies only to the installations referred to in rubric 7 of the classification list for the production of sulphur dioxide, sulphur trioxide, sulphuric acid or oleum (art. 5.7.3.1 § 1).","evidenceIds":["e2"]}],"timing":[{"text":"Continuous monitoring; data kept for at least three years.","evidenceIds":["e1"]},{"text":"Article version from 7 September 2009.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.7.3.1 and 5.7.3.3 in their versions from 7 September 2009, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists both in the same open-ended versions and shows them with the same wording. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 7 and permit conditions were not checked.","Sources of sulphur dioxide outside the art. 5.7.3.1 § 1 scope, such as combustion plants or building sites, are not covered by this article. Monitoring and retention are kept in one record: the retention concerns the data of that monitoring and has no separate trigger. The article does not say which process parameters are suitable.","LR5 improvement 2026-12-25: article number, version and the section 5.7.3 scope (art. 5.7.3.1 § 1) added with quotations; actor no longer circular.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."]}
```

## lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20

- inputSha256: `4fb6ae3e2b01b390c34f2508c3923eb34beacfc2981425dbd832e89f003e42d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-708dcd5c53bb0456b9209ea1 (context), flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (cited), flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20","kind":"obligation","title":"VLAREM II art. 6.5.1.4 (chapter 6.5, private heating-oil storage installations with a tank of less than 5,000 kg serving the heating of property mainly used as a dwelling, version from 1 March 2009): all openings and connections of the tank are placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves; art. 6.5.7.1 disapplies the chapter's construction and installation rules to tanks first filled before 1 August 1995, but not to a replacement tank","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de5ce5db15598241ea54e7e","versionStart":"2009-03-01","quote":"Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.\nOnverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de5ce5db15598241ea54e7e","versionStart":"2009-03-01","quote":"ART. 6.5.1.4. (vanaf 2009-03-01)"}],"actor":{"text":"Person who places or keeps the tank of a private heating-oil storage installation within chapter 6.5 (inferred: the sentence is worded passively, 'dienen geplaatst', and does not name the person).","evidenceIds":["e1","e2"]},"action":{"text":"Places all openings and connections of the tank above the maximum level of the stored fuel.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank has a content of less than 5,000 kg; the storage installation is the whole of fixed tanks, overfill system, pipes, any bund and leak detection system and all accessories up to the combustion installation, serving the heating of an immovable property mainly used as a dwelling (art. 6.5.1.1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e1"]},{"text":"Existing tanks, that is tanks first filled before 1 August 1995: without prejudice to the other provisions of the chapter, its provisions on prohibition and distance rules and on construction and installation methods do not apply to them (art. 6.5.7.1). The placement of openings and connections reads as such a provision, but the article does not list the provisions concerned.","evidenceIds":["e3"]},{"text":"A tank that replaces an existing tank must meet the provisions of the chapter, except the prohibition and distance rules (art. 6.5.7.1, third subparagraph).","evidenceIds":["e4"]}],"timing":[{"text":"Art. 6.5.1.4 is archived in its version from 1 March 2009.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.5.1.4 in its version from 1 March 2009 and arts. 6.5.1.1 and 6.5.7.1 in their versions from 1 January 2025, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists them in the same open-ended versions and shows art. 6.5.1.4 with the same wording. The authentic Belgian Official Gazette text was not checked.","Tanks outside the art. 6.5.1.1 scope, such as a company's fuel tank that does not serve the heating of a dwelling, are not governed by this article; their rules were not read here. Art. 6.5.1.1 requires these installations to be built and placed according to annex 5.17.2; annex 5.17.2, point 1 (version from 1 January 2025) contains the same placement rule for private heating-oil tanks of less than 5000 kg, stated in lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5.","LR5 improvement 2026-12-25: article number, version, the chapter 6.5 scope (art. 6.5.1.1) and the rule for existing and replacement tanks (art. 6.5.7.1) added with quotations; the actor is marked as inferred.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."]}
```

## lk-8e8f155e-d451-4942-ad8e-1d1913385c4b

- inputSha256: `7c44e1fd1837d373e44626ef379357b207745926e2dd02fe58cbe6a769481d1d`
- dependencyDigests: `{"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248": "8043b657ed6362ce505f6cecc133853bae0f5b822b42ac1514978904c4bd23e7"}`
- passages: flemish-vlarem-ii-1995/p-7129ccafae14db76a2b47a44 (context), flemish-vlarem-ii-1995/p-f4c6e7add427974e0a8752f5 (cited), flemish-vlarem-ii-1995/p-93aa58bf82172f74882bb71d (context), flemish-vlarem-ii-1995/p-440a23799222a08235b5ab85 (context), flemish-vlarem-ii-1995/p-03bb45cd283eda9c97502b53 (cited), flemish-vlarem-ii-1995/p-92279ebd0cde43d48ec0d600 (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-a969a7b615e4aa654c03e17e (context), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-1d36e56dc9d1e611c8d8e99e (cited), flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03/p-8c8f4a37d3cee0bcfccd9a14 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-39b336b16847afda14b7141e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e8f155e-d451-4942-ad8e-1d1913385c4b","kind":"obligation","title":"VLAREM II art. 5.36.0.2 § 2, second sentence (classified rubber installations, rubric 36): the operator keeps the inspection certificates of the electrical installations available for the supervising official","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"De desbe­treffende keuringsat­tes­ten worden door de exploitant ter inzage gehou­den van de toe­zicht­hou­den­de ambtenaar."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-03bb45cd283eda9c97502b53","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 36 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"Rubber (rubber en andere elastomeren)"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-30-36-2026-11-03","passageId":"p-1d36e56dc9d1e611c8d8e99e","versionId":"1553169","versionStart":"2026-11-03","quote":"opslagplaatsen voor rubber en voor rubberen voorwerpen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f4c6e7add427974e0a8752f5","quote":"§ 2. Onverminderd de bepalingen van het Algemeen Reglement op de Elektri­sche Instal­laties dienen de elektrische installaties van de inrichting re­gelmatig gecontroleerd door een ter zake bevoegde deskun­dige."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-945987c178061e6f5023bffc","quote":"5.36.0.2. (... - ...)"}],"actor":{"text":"Operator of a classified rubber installation (rubric 36).","evidenceIds":["e1","e2"]},"action":{"text":"Keep the inspection certificates of the electrical installations available for inspection by the supervising official.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 5.36 applies to the installations of rubric 36 of the classification list, rubber and other elastomers (art. 5.36.0.1). Storage of rubber (subrubric 36.4) is only one of them.","evidenceIds":["e2","e3","e4"]},{"text":"The certificates are those of the regular inspection of the electrical installations required by the first sentence.","evidenceIds":["e5","e1"]}],"timing":[{"text":"The archived Codex lists art. 5.36.0.2 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e6"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.36.0.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article gives no retention period and no form for the certificates.","LR5 improvement 2026-12-23: split from lk-7016b71a-2f4a-42a2-af92-000000000025; scope corrected from rubber storage to all rubric 36 installations.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","LR5 improvement 2026-12-25: start of application set to UNKNOWN, because the archived text gives art. 5.36.0.2 no start date and the version date of the annex quoted for the scope is not the start of this rule.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-7016b71a-2f4a-42a2-af92-000000000025","evidenceIds":["e1"],"note":"Atomic successor: art. 5.36.0.2 § 2, second sentence (certificates)."},{"type":"DEPENDS_ON","target":"lk-5e15ae5c-27fd-4b32-bf04-beae1d834248","evidenceIds":["e5","e1"],"note":"'De desbetreffende keuringsattesten' are the certificates of the inspection stated in the target."}],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Not shown in the archived text: the Codex Vlaanderen prints art. 5.36.0.2 and the scope article 5.36.0.1 as a single version without a start date ('(... - ...)'), also in the copy with the versions in force on 13 December 2026. 3 November 2026 is only the start of the archived version of annex 1 (rubric 36) quoted for the scope, not the date from which this rule applies."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-afbc099c-4ebf-4589-a819-04e8f175c3c0

- inputSha256: `c10714f7585bdb70f82135d2227fe10f35c15527f8a694636a801f5d2e94b4e2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (cited), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afbc099c-4ebf-4589-a819-04e8f175c3c0","kind":"prohibition","title":"VLAREM II art. 5.53.6.1.2 § 2, first subparagraph, first sentence (construction dewatering, subrubric 53.2, version from 8 April 2025): a dewatering pump may only be placed by a drilling company recognised under VLAREL of 19 November 2010 for the discipline of its art. 6, 7°, a), 1); not for activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."}],"actor":{"text":"Operator of a subrubric 53.2 dewatering who has a dewatering pump placed. The sentence is worded passively: it names only who may place the pump, a drilling company recognised under VLAREL for the discipline of art. 6, 7°, a), 1).","evidenceIds":["e1","e3"]},"action":{"text":"Has the dewatering pump placed only by a drilling company recognised under VLAREL of 19 November 2010 for the discipline of art. 6, 7°, a), 1).","evidenceIds":["e3"]},"conditions":[{"text":"Applies within subsection 5.53.6.1, that is to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1).","evidenceIds":["e1"]}],"exceptions":[{"text":"Transitional: the first and second subparagraphs of § 2 do not apply to activities permitted, or whose notification was acknowledged ('waarvan akte genomen is'), before 1 July 2025 and started by 31 December 2026 at the latest; both conditions must be met.","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.6.1.1 and 5.53.6.1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text and permit or notification conditions were not checked. Subrubric 53.2 of annex 1 (dewatering technically necessary for works or utilities) is stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9.","VLAREL art. 6, 7°, a), 1) (flemish-vlarel-2010) names dewatering, including test dewatering as referred to in rubric 53.1, 1°; the discipline is stated in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b. The reports the recognised drilling company then files are stated in lk-237081c2-3515-47eb-a742-0f7e95f7701f and lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff.","The recognition status of a drilling company and whether a report was filed are facts Flie cannot verify; a reminder would be a convenience, never a confirmation that the report was filed.","LR5 improvement 2026-12-25: split from lk-8a43afdf-d5d4-459a-b13d-1fb56916d123 by rule: the restriction on who may place a dewatering pump binds the dewatering for which the pump is placed, whereas the placement and dismantling reports of the same paragraph are deadlines of the recognised drilling company with their own triggers. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.2 § 2, first sentence (placement only by a recognised drilling company)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3"],"note":"Start of the archived version of art. 5.53.6.1.2. The first and second subparagraphs of § 2 do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026 (exceptions)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-237081c2-3515-47eb-a742-0f7e95f7701f, lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff, lk-afbc099c-4ebf-4589-a819-04e8f175c3c0)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-237081c2-3515-47eb-a742-0f7e95f7701f, lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff, lk-afbc099c-4ebf-4589-a819-04e8f175c3c0)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (cited by lk-237081c2-3515-47eb-a742-0f7e95f7701f, lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff, lk-afbc099c-4ebf-4589-a819-04e8f175c3c0)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-29bcdbf5c41399bc0d098737 (context by lk-237081c2-3515-47eb-a742-0f7e95f7701f, lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff, lk-afbc099c-4ebf-4589-a819-04e8f175c3c0)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-21a8abe9eb453e638317e326 (cited by lk-237081c2-3515-47eb-a742-0f7e95f7701f, lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff, lk-afbc099c-4ebf-4589-a819-04e8f175c3c0)

```text
§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:
1° het merk en serienummer;
2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing.
Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen.
Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6.
Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-c173523186ba029dda012685 (context by lk-237081c2-3515-47eb-a742-0f7e95f7701f, lk-4f5d24a7-e0a3-48fe-a745-b3bf989728ff, lk-afbc099c-4ebf-4589-a819-04e8f175c3c0)

```text
§3. Met behoud van de toepassing van artikel 5.53.3.3, §8, wordt de tellerstand van elke debietmeter op de eerste vijf werkdagen na de opstart en vervolgens wekelijks geregistreerd. Bij die registratie wordt ook de goede werking van de debietmeter gecontroleerd.
In afwijking van artikel 5.53.3.3, §8, hoeft geen tellerstand genoteerd te worden op de laatste dag van het jaar als de bemaling al is stopgezet en de tellerstand met toepassing van paragraaf 2 is doorgegeven via de webapplicatie van de Databank Ondergrond Vlaanderen.
Het eerste lid van deze paragraaf is niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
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

### flemish-vlarem-ii-1995 p-6c350a43fa02988eb67a60c7 (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
ART. 5.7.3.1. (vanaf 2009-09-07)
```

### flemish-vlarem-ii-1995 p-a139f31467f71f14fda83059 (cited by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
§ 1. De bepalingen van deze afdeling zijn van toepas­sing op de in ru­briek 7 van de inde­lingslijst bedoelde inrichtingen voor de produktie van zwavel­dioxyde, zwavel­trioxyde, zwavel­zuur of oleum.
```

### flemish-vlarem-ii-1995 p-cf033635967c00564125098f (context by lk-8baa740c-3c35-45d5-ae1c-c54ba7c49b25)

```text
§ 2. Voor de toepassing van deze bepalingen wordt "omzettings­graad van SO2 naar SO3" gedefinieerd als volgt:
omzettingsgraad = | SO2 in - SO2 uit | x 100 (%)
SO2 in
In deze formule zijn SO2in en SO2uit de SO2-vrachten in respectievelijk de gasstroom voor conversie en na conversie.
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

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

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

