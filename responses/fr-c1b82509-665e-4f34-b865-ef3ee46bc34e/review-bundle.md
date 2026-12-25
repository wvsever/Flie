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
  "detail": "run by the remote factory executor at 376927c8d937e166d9cd1a67866e0d504c5fc6ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 376927c8d937e166d9cd1a67866e0d504c5fc6ea"
 }
]
```

## lk-1b766a60-1bdd-49cf-b54f-7617c7038741

- inputSha256: `961354da3be1a0ee88edaa666a03074a4bbf2670091e4aeb4a5255acdc83d943`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (context), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (cited), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1aa54fe1b57e83edc3294d53 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-738c0b6bfb58582ed58ae2a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4382f18c7a06180f368ce9db (context), flemish-dabm-decree-1995/p-f78b3ee15b37d1454c124823 (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (cited), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1b766a60-1bdd-49cf-b54f-7617c7038741","kind":"obligation","title":"VLAREM II art. 2.3.1bis/1, third paragraph (version from 21 January 2011; section 2.3.1bis, environmental quality standards for water sediments): the Flemish Government evaluates the environmental quality standards at regular intervals and at least when the river basin management plans are revised, and adjusts them where appropriate, as provided in art. 2.2.3, § 4, of the decree of 5 April 1995 (DABM)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"ART. 2.3.1bis/1. (vanaf 2011-01-21)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"2.3.1bis/1. (21/01/2011 - ...)"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-bae0fcdf3ef16f734e8ffc04","quote":"§ 4. De Vlaamse regering evalueert en herziet zo nodig op gezette tijden de milieukwaliteitsnormen evenals de gebieden waarvoor bijzondere milieukwaliteitsnormen zijn vastgesteld."}],"actor":{"text":"Flemish Government.","evidenceIds":["e1"]},"action":{"text":"Evaluates the environmental quality standards for water sediments and adjusts them where appropriate.","evidenceIds":["e1","e3","e5"]},"timing":[{"text":"At regular intervals and at least when the river basin management plans are revised.","evidenceIds":["e1"]},{"text":"Article version from 21 January 2011, listed with no end date in the Codex copy of 13 December 2026 (21/01/2011 - ...).","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists art. 2.3.1bis/1 from 21 January 2011 with no end date; force rests on that consolidation, and the Official Gazette texts were not read.","A task of the Flemish Government; it places no duty on a company or a person assessing water sediments. The dates of the river basin management plan revisions are not stated in this text and were not looked up.","The status of the guideline values (first and second paragraphs) is lk-2337827a-fa00-4e06-97ef-eff42185c73f.","LR5 improvement 2026-12-25: created from the third paragraph of art. 2.3.1bis/1; DABM art. 2.2.3, § 4, and the section heading were added as evidence.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23094e71-cba3-420e-b667-b22bb8d51c27","evidenceIds":["e1"],"note":"Successor for the third paragraph of art. 2.3.1bis/1, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-21","evidenceIds":["e1","e2","e4"],"note":"Start of the only archived version of VLAREM II art. 2.3.1bis/1. The amending decree of 21 May 2010 is not archived. The general duty in DABM art. 2.2.3, § 4 is printed without a start date and may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1eae5233-c357-4937-8091-eec7f4db8996

- inputSha256: `fc9edb94269a762b4cc38c608a5dc9368e917ed7fd7e96623dbd1719230d0acd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-0927fee846853838b956c29c (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-c53f779b0b9e2a8d918c1732 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-32b420f7b5b707b8080665b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1eae5233-c357-4937-8091-eec7f4db8996","kind":"obligation","title":"VLAREM II art. 6.9.1.1, first paragraph, first sentence (chapter 6.9, non-classified groundwater extractions and borings, version from 6 October 2024): groundwater extractions and borings are constructed, changed, rebuilt and operated according to the rules of good workmanship in the code of good practice of annex 5.53.1","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e4","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-c53f779b0b9e2a8d918c1732","versionStart":"2024-10-06","quote":"1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;"}],"actor":{"text":"Whoever constructs, changes, rebuilds or operates a non-classified groundwater extraction or boring (chapter 6.9). The sentence is worded passively and does not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Constructs, changes, rebuilds and operates the groundwater extraction or boring according to the rules of good workmanship laid down in the code of good practice for drilling, operating and closing boreholes for groundwater extraction (annex 5.53.1 to VLAREM II).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","The content of annex 5.53.1 is not restated here. The recognised-drilling-company requirement of the same paragraph is in lk-c13acc08-3737-4e12-88ab-5babd6f4b188 and the prior notice of the supervisor in lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the first sentence of art. 6.9.1.1, first paragraph (code of good practice). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2"],"note":"Atomic successor: art. 6.9.1.1, first paragraph, first sentence (code of good practice)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e4","e1","e2","e3"],"note":"Start of the archived version of VLAREM II art. 6.9.1.1. Until then the article excluded groundwater extractions for hand pumps: art. 48, 1°, of the Flemish government decree of 21 June 2024 removed that exclusion. For other extractions and borings an earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1f30ead0-ad14-4960-b144-4017b8d51c1f

- inputSha256: `3cdeee73dbd747cb67334f009f6568ad6b495fbaba5edb88847b44d5e7ba6d37`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (context), flemish-vlarem-ii-1995/p-1f30ead0ad14996071444017 (cited), flemish-vlarem-ii-1995/p-5a1087e678330f8392145bde (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3ad3ae279e34634dac9acb3b (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (context), flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (cited), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f30ead0-ad14-4960-b144-4017b8d51c1f","kind":"prohibition","title":"VLAREM II art. 5.41.1.5, § 4 (chapter 5.41 textile, installations in rubric 41 of the classification list): process baths containing brominated flame retardants or antimony may not be discharged","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f30ead0ad14996071444017","versionStart":"2009-03-01","quote":"§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.41. TEXTIEL"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1ee20e5ed501a245ef32253b","quote":"5.41.1.5. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2a5e9be407513beec617d45","versionStart":"2009-03-01","quote":"ART. 5.41.1.5. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation in rubric 41 of the classification list (chapter 5.41, textile; art. 5.41.1.1); the paragraph itself names no addressee.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Does not discharge process baths that contain brominated flame retardants or antimony.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 41 of the classification list, to which chapter 5.41 applies (art. 5.41.1.1).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 5.41.1.5 in the version from 1 March 2009; the Codex copy of 13 December 2026 lists that version with no end date (01/03/2009 - ...).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording; force rests on that consolidation, and the Official Gazette texts were not read. Art. 5.41.1.1 carries no start date in either copy.","The classification list (rubric 41) was not read, so which textile activities fall under rubric 41 is not stated here. The environmental permit may set other or additional conditions.","Art. 5.41.1.5, §§ 1 to 3 (limiting environmentally hazardous substances, the substitution list and the banned substances) are separate records: lk-48bcf631-5399-4706-a791-82abc9e62d12, lk-df5211b6-97bf-4147-a795-cc1bc9e62d13 and lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14.","LR5 improvement 2026-12-25: the scope article 5.41.1.1 (rubric 41), the chapter heading and the current-version entry of the Codex copy were added; actor, title and condition are limited to installations in rubric 41.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e5","e1","e4","e2"],"note":"Start of the archived version of VLAREM II art. 5.41.1.5. The scope provision, art. 5.41.1.1, is printed as one version without a start date. An earlier wording of art. 5.41.1.5 may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2004d9b3-c754-40de-aca5-6af1a7c49b23

- inputSha256: `a1101c591150b51923206f86ade41bc37b79d474c6eaf0ce7ea18bfca0fe41d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (context), flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (cited), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2017aed61506e6027dc736dd (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1d30507da1cb9fc087cb820c (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (context), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (cited), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2004d9b3-c754-40de-aca5-6af1a7c49b23","kind":"obligation","title":"VLAREM II art. 6.5.3.4 (chapter 6.5, private heating-oil storage installations whose tank holds less than 5,000 kg; section 6.5.3, installations with underground tanks): where there is a risk that immersion in (ground)water lifts the tank, the tank is fixed firmly and rigidly to a foundation or ballast heavier than the greatest possible upward force","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2004d9b3c754b0decca56af1","versionStart":"2009-03-01","quote":"Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"6.5.3.4. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2004d9b3c754b0decca56af1","versionStart":"2009-03-01","quote":"ART. 6.5.3.4. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c947bf759a4d40ece351b1a","versionStart":"2025-01-01","quote":"Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"}],"actor":{"text":"Whoever places a private heating-oil storage installation with an underground tank under chapter 6.5 (art. 6.5.1.1); the article names no addressee, and the installation is placed under the supervision of a recognised technician or an environmental expert in the discipline of containers for gases or dangerous substances (art. 6.5.4.1).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Fixes the tank firmly and rigidly to a foundation or ballast whose weight exceeds the greatest upward force that can occur.","evidenceIds":["e1"]},"conditions":[{"text":"Private storage installation whose heating-oil tank holds less than 5,000 kg, serving the heating of an immovable property used mainly as a dwelling (art. 6.5.1.1), with an underground tank (section 6.5.3).","evidenceIds":["e2","e3"]},{"text":"There is a risk that the tank is lifted by immersion in (ground)water.","evidenceIds":["e1"]}],"exceptions":[{"text":"For existing tanks, meaning tanks first filled before 1 August 1995, the provisions of chapter 6.5 on ban and/or distance rules and on construction and installation methods do not apply; a tank that replaces an existing tank must meet the chapter except for the ban and/or distance rules (art. 6.5.7.1). Whether the anchorage rule is such an installation-method provision is a reading of the text.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 6.5.3.4 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); arts. 6.5.1.1, 6.5.4.1 and 6.5.7.1 in the version from 1 January 2025.","evidenceIds":["e4","e5","e2","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists the section heading quoted; force rests on that consolidation, and the Official Gazette texts were not read.","Heating-oil tanks outside chapter 6.5 (for example classified storage of rubric 6.4 or 17) fall under other provisions that are not covered here. Art. 6.5.3.1 (permitted tank types buried directly in the ground or placed in a pit) and art. 6.5.3.3 (distances) were read and are not claimed here; annex 5.17.2 and the codes of good practice were not read.","LR5 improvement 2026-12-25: the scope article 6.5.1.1 (private heating-oil tanks under 5,000 kg for mainly residential heating), the section heading on underground tanks, the supervised placement (art. 6.5.4.1) and the existing-tank exception (art. 6.5.7.1) were added; the title and actor no longer state a rule for any tank.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e2","e7","e8","e9","e5","e1"],"note":"Start of the archived versions of VLAREM II arts. 6.5.1.1 (scope), 6.5.4.1 (supervised placement) and 6.5.7.1 (existing tanks), on which the record relies. The anchorage rule of art. 6.5.3.4 is printed in its version from 1 March 2009, so it applied earlier with older wordings of those articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d

- inputSha256: `ec4127f3779b4e0df35443e4718d1bfc1a9ae459027d8454c2e25518f2d93e42`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d552c45d03d3b6d875316c0a (context), flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (cited), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-782ce479f1ad7ea19f0ab8f4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e7fb8ed43c6d5f0885c7a6f8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d87f0afa2dd79037ba300f82 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4962dfceb61566bdb09628e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d","kind":"obligation","title":"VLAREM II art. 5.9.11.1 (chapter 5.9 animals, section 5.9.11 additional conditions on manure treatment and/or processing at stables): the operator keeps a register of the manure treatment and/or processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2120cfb36ecbd76aaa64ad80","versionStart":"2009-03-01","quote":"De exploitant houdt een register bij van de mestbewerking en/of mestverwerking."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e7fb8ed43c6d5f0885c7a6f8","quote":"[Afdeling 5.9.11. Bijkomende voorwaarden met betrekking tot mestbewerking en/of mestverwerking bij stallen (ing. B.V.R. 19 september 2003, art. 19)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-d87f0afa2dd79037ba300f82","quote":"5.9.11.1. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2120cfb36ecbd76aaa64ad80","versionStart":"2009-03-01","quote":"ART. 5.9.11.1. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"ART. 5.9.1.1. (vanaf 2022-11-26)"}],"actor":{"text":"Operator of an installation to which chapter 5.9 applies (subrubrics 9.1 to 9.9 of the classification list and the animal-manure stores of subrubric 28.2 attached to them; art. 5.9.1.1) where manure is treated and/or processed at the stables (section 5.9.11).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keeps a register of the manure treatment and/or processing.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under chapter 5.9 (art. 5.9.1.1).","evidenceIds":["e2"]},{"text":"Manure is treated and/or processed at the stables (section 5.9.11).","evidenceIds":["e3"]}],"timing":[{"text":"Art. 5.9.11.1 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); scope article 5.9.1.1 in the version from 26 November 2022.","evidenceIds":["e4","e5","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists the section heading quoted; force rests on that consolidation, and the Official Gazette texts were not read.","The article does not state the content, form or retention period of the register. Manure treatment or processing outside chapter 5.9 (for example a stand-alone installation under another rubric) is not covered here; chapter 5.28 was not read for this record. Art. 5.9.11.2 refers manure processing and treatment installations to arts. 5.28.3.4.2 and 5.28.3.5.1 to 5.28.3.5.3; those were not read.","LR5 improvement 2026-12-25: the scope article 5.9.1.1 and the heading of section 5.9.11 were added; the actor is limited to installations under chapter 5.9 that treat or process manure at the stables.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e6","e2","e5","e1","e4"],"note":"Start of the archived version of VLAREM II art. 5.9.1.1, which lists the installations covered. The register duty of art. 5.9.11.1 is printed in its version from 1 March 2009, so it applied earlier under an older scope provision."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2337827a-fa00-4e06-97ef-eff42185c73f

- inputSha256: `6d296acae06ea805dd5c6505d140f7c6f4de6baaca9faa909347487d290b02ad`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (context), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (cited), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1aa54fe1b57e83edc3294d53 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-738c0b6bfb58582ed58ae2a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4382f18c7a06180f368ce9db (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (context), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (cited), flemish-dabm-decree-1995/p-e68143a872cbf8ec79cb7720 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2337827a-fa00-4e06-97ef-eff42185c73f","kind":"definition","title":"VLAREM II art. 2.3.1bis/1, first and second paragraphs (version from 21 January 2011; section 2.3.1bis, environmental quality standards for water sediments): the guideline values meant in art. 2.2.4 of the decree of 5 April 1995 (DABM) and set out in annex 2.3.1bis are the basic environmental quality standards for water sediments; they set the environmental quality level to be reached or maintained as far as possible and are neither a remediation criterion nor a remediation objective under the soil decree of 27 October 2006","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"ART. 2.3.1bis/1. (vanaf 2011-01-21)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"2.3.1bis/1. (21/01/2011 - ...)"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd."}],"actor":{"text":"No addressee: the paragraphs fix the status of the guideline values for water sediments (Title II, chapter 2.3, environmental quality standards).","evidenceIds":["e1","e4"]},"action":{"text":"The guideline values in annex 2.3.1bis apply as the basic environmental quality standards for water sediments; they set the environmental quality level to be reached or maintained as far as possible and do not apply as a remediation criterion or remediation objective under the soil decree of 27 October 2006.","evidenceIds":["e1","e2","e6"]},"timing":[{"text":"Article version from 21 January 2011, listed with no end date in the Codex copy of 13 December 2026 (21/01/2011 - ...).","evidenceIds":["e3","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists art. 2.3.1bis/1 from 21 January 2011 with no end date; force rests on that consolidation, and the Official Gazette texts were not read.","The values of annex 2.3.1bis were not read (the Codex copy lists annex 2.3.1bis/1 in a version from 22 May 2023). Which remediation criteria or objectives apply to water sediments under the soil decree of 27 October 2006 is not covered here; that decree was not read for this record.","The evaluation task of the Flemish Government in the third paragraph is lk-1b766a60-1bdd-49cf-b54f-7617c7038741.","LR5 improvement 2026-12-25: created from the first and second paragraphs of art. 2.3.1bis/1; DABM art. 2.2.4 (meaning of guideline values) and the section heading were added as evidence.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23094e71-cba3-420e-b667-b22bb8d51c27","evidenceIds":["e1","e2"],"note":"Successor for the first and second paragraphs of art. 2.3.1bis/1, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-21","evidenceIds":["e1","e2","e3","e5"],"note":"Start of the only archived version of VLAREM II art. 2.3.1bis/1. This is the date of the status of the guideline values, not of the values: the annex with the values is archived in a version from 22 May 2023, and other values may have applied before. The amending decree of 21 May 2010 is not archived. DABM art. 2.2.4 is printed without a start date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-28099993-16c9-42bd-9550-af6116ada8b0

- inputSha256: `96164594b114a5302db5212c2923de2150cd1f8e9b3ff3b1abd8b4fd5b2b5207`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28099993-16c9-42bd-9550-af6116ada8b0","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 1 (borings for cathodic protection of gas pipelines, version from 1 October 2019): during execution a soil sample is taken every four metres and at each change of the formations drilled, to verify the presumed layering found in the preliminary investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"During the execution of the boring, takes a soil sample every four metres and at each change of the formations drilled, to verify the presumed layering of the subsoil established in the preliminary investigation.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"One soil sample every four metres, and one at each change of formation.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The annex explains that this information, with the cone resistance values, serves to place the clay plugs at the right depth so that aquifers are not connected; that purpose is context, not a separate duty. Other points of chapter 5 are in lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states point 1 of chapter 5 (soil samples). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 1 (soil samples)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 5 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-35492122-e6e7-4656-9d04-8586dd17b29d

- inputSha256: `91198b95e554d9e80e19d5e24ccd21108f2a8927135e20c2570c6df8822f8fa6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (context), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (cited), flemish-vlarem-ii-1995/p-0526ab84272b6643dc045a96 (context), flemish-vlarem-ii-1995/p-35ade0d11276f3da02893ce9 (context), flemish-vlarem-ii-1995/p-577faf214a349a9bf2fde6ea (cited), flemish-vlarem-ii-1995/p-d57f2bcad2753e59ab08f457 (context), flemish-vlarem-ii-1995/p-70fa94df61a7cdb3035a659b (context), flemish-vlarem-ii-1995/p-b2ab1df428daa155fede2989 (cited), flemish-vlarem-ii-1995/p-0ff0b4b248f93a418db81c97 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35492122-e6e7-4656-9d04-8586dd17b29d","kind":"obligation","title":"VLAREM II art. 5.2.2.4.3, third sentence (version from 1 August 2006): in an establishment for the storage and treatment of non-hazardous solid waste (subsection 5.2.2.4, rubric 2) that holds collected waste with asbestos in bonded form, all necessary measures are taken to prevent the spread of asbestos fibres","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06108d05439a19ec28b4557b","versionStart":"2006-08-01","quote":"Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-577faf214a349a9bf2fde6ea","versionStart":"2014-10-04","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b2ab1df428daa155fede2989","quote":"Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen"}],"actor":{"text":"Operator of an establishment classified under rubric 2 of the VLAREM classification list for the storage and treatment of non-hazardous solid waste (VLAREM II subsection 5.2.2.4) that holds collected asbestos-cement waste or other waste with asbestos in bonded form.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Takes all necessary measures to prevent the spread of asbestos fibres.","evidenceIds":["e1"]},"conditions":[{"text":"The establishment falls under chapter 5.2, which applies to the establishments of rubric 2 of the classification list (art. 5.2.1.1 § 1), and under subsection 5.2.2.4 (establishments for the storage and treatment of non-hazardous solid waste), in which art. 5.2.2.4.3 is placed.","evidenceIds":["e2","e3"]},{"text":"Collected asbestos-cement waste or other asbestos-containing waste in which asbestos is present in bonded form.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 August 2006 in the archived text.","evidenceIds":["e1"]}],"limitations":["Archived plain-text VLAREM II version (SHA-256 1acee144…); art. 5.2.2.4.3 is shown '(vanaf 2006-08-01)' and reads the same in the archived Codex texts of 10 and 13 December 2026; later amendments, permit conditions and annexes were not verified.","Art. 5.2.2.4.3 has three sentences with separate requirements; this record holds the third sentence; the first sentence (separate storage) is lk-b772fc98-4d80-44da-80a6-1593c897dabc and the second (no operation other than sorting) lk-08fce15b-79e0-4ec4-9d27-9523aef0f3e3.","The article is placed in subsection 5.2.2.4; establishments of subsection 5.2.2.1 (recycling parks, held in lk-9c7bcb2d-59c2-41d0-a553-09296c0b559d) and of subsection 5.2.2.4bis (installations for waste from one specific construction and demolition site or road works) have their own subsections. A contractor that keeps bonded asbestos waste on its own construction site without operating such a classified establishment is not addressed by this article; other rules (waste, transport, occupational safety) may apply and are not covered here.","Art. 5.2.1.1 § 3 disapplies the conditions on the acceptance of waste, the work plan and the establishment and infrastructure for storage of waste, pending its regular removal, in the establishment where the waste is produced; whether that covers this article was not determined.","LR5 improvement 2026-12-25: split from lk-06108d05-439a-49ec-a8b4-557ba7c49b00; the scope of chapter 5.2 (art. 5.2.1.1 § 1) and the subsection heading are cited and the actor is limited to the operator of a covered establishment.","Research proposition only, not legal advice and not an executable rule; not authorisation to remove or handle asbestos; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-06108d05-439a-49ec-a8b4-557ba7c49b00","evidenceIds":["e1"],"note":"Atomic successor (art. 5.2.2.4.3, third sentence) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e3","e1","e2"],"note":"Start of the present heading of subsection 5.2.2.4 of VLAREM II, which fixes the establishments covered: its marker names art. 48 of the Flemish government decree of 3 May 2019, in force on 1 October 2019. Art. 5.2.2.4.3 itself is printed in its version from 1 August 2006 and art. 5.2.1.1 in its version from 4 October 2014. The same requirement applied before 1 October 2019 under an earlier heading, whose scope is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f

- inputSha256: `e737662d29e5a2a34e3f0c769240885ebc6c7f09f9300910b488a7d7e23a2cfc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 4, point 5 (geotechnical borings for ground-stability investigation, version from 1 October 2019): immediately after the tests a clear sketch with usable references is made and a digital photo taken of every boring, and the main data of the test are summarised in a technical sheet with the label of the investigation point, the specifications of the tests, measurements or sampling and a clear photo of the location","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"- het label van het onderzoekspunt;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);\n- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a geotechnical boring for the investigation of ground stability. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Of every boring, makes a clear sketch with usable references and takes a digital photo immediately after the tests; summarises the main data of the test and its investigation location in a technical sheet showing the label of the investigation point, the specifications of the in-situ tests, measurements or sampling carried out (date, depth, findings) and a clear photo of the location with some clear, lasting reference points in the background.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Sketch and digital photo immediately after the tests; the text sets no separate time for the technical sheet.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","Other requirements of points 5 and 6 of chapter 4 are in lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-fed8c22b-f362-4d88-a6cc-41aec3abc573 (campaign report), lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states point 5 of chapter 4 (sketch, photo and technical sheet). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 5 (sketch, photo and technical sheet)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-440f909f-6cb9-4470-8f39-052bc6265508

- inputSha256: `9f6df58ba200714d324bc8c0ad22b0d961ecbfd39b148626b3b02bf677de6909`
- dependencyDigests: `{"lk-33691ffe-4944-446a-9ff3-45331b83ccfe": "1bd22ec3abc438603e6ea70bb8e81372e19a9218786c53314437b6d2d5193647"}`
- passages: flemish-vlarem-ii-1995/p-e7710e3981b3572eca59ec52 (context), flemish-vlarem-ii-1995/p-4026e9f42b4fc21cec648144 (cited), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (context), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-440f909f-6cb9-4470-8f39-052bc6265508","kind":"exception","title":"VLAREM II art. 5.53.6.1/2.3 (drainage, subrubric 53.3, version from 6 October 2024): by derogation from art. 5.53.3.1, the obligation to provide a measuring device does not apply to drainages of subrubric 53.3","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4026e9f42b4fc21cec648144","versionStart":"2024-10-06","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"ART 5.53.6.1/2.3. (vanaf 2024-10-06)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"9° indelingsrubriek 53.3 wordt vervangen door wat volgt:\nrubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO\n53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd,"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025."}],"actor":{"text":"Operator of a drainage classified under subrubric 53.3.","evidenceIds":["e1","e5"]},"action":{"text":"Need not provide the measuring device required by art. 5.53.3.1.","evidenceIds":["e3","e4"]},"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1/2.1 to 5.53.6.1/2.3 only in their version from 6 October 2024 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: subsection 5.53.6.1/2 applies to the activities of subrubric 53.3 of the classification list (art. 5.53.6.1/2.1): drainage to make or keep the use or exploitation of land possible, where the drained groundwater is discharged by gravity (VLAREM II annex 1, subrubric 53.3, archived version from 3 November 2026 to 25 September 2027). The archived version of annex 1 from 26 September 2027 keeps the description of subrubric 53.3 but splits point 3° (historical drainage) by distance to a habitat-directive area, which changes the class, not the subrubric.","LR5 improvement 2026-12-25: split from lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7 by article: art. 5.53.6.1/2.3 derogates from the meter duty of art. 5.53.3.1 and does not qualify the drainage design duty of art. 5.53.6.1/2.2, which is lk-33c871f6-53f9-4d7a-9acf-0db1e10da82c. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e6df3ba-811c-4a32-b432-e45cfde73ec7","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/2.3 (no measuring device for subrubric 53.3 drainages)."},{"type":"EXCEPTION_TO","target":"lk-33691ffe-4944-446a-9ff3-45331b83ccfe","evidenceIds":["e3","e4"],"note":"'In afwijking van artikel 5.53.3.1': the art. 5.53.3.1 measuring-device duty does not apply to subrubric 53.3 drainages."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e6","e7","e2","e3","e5"],"note":"Later than the start of the article: VLAREM II art. 5.53.6.1/2.3 is printed in its version from 6 October 2024. The description of subrubric 53.3 on which the record relies (land or sites, drainage by gravity) replaced the earlier one on 8 April 2025 (art. 55, 9°, of the Flemish government decree of 21 June 2024 and the ministerial decree of 30 September 2024). From 6 October 2024 to 7 April 2025 the exemption applied to subrubric 53.3 in its earlier description, which was not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-441cd0bf-1c71-48e3-a915-7777a7c49b01

- inputSha256: `79b68afb1b87a2d7d028f99efb77b473bb22cf2224375be3dbdf28f1aa72c252`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (context), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (cited), flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-441cd0bf-1c71-48e3-a915-7777a7c49b01","kind":"threshold","title":"VLAREM II art. 5.4.3.2.4 § 1 (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): spray work in a vehicle refinishing installation is done with equipment of at least 65 % application efficiency, the air supply keeps the pressure at the spray-gun air cap at or below 70 kPa, and each installation has a device to measure that pressure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"ART. 5.4.3.2.1. (vanaf 2009-09-07)"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1): an installation of subrubric 59.3, 2°, of the classification list, or of subrubric 4.3 insofar as it coats vehicles or vehicle parts as part of their repair, protection or decoration outside the factory. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3","e6"]},"action":{"text":"Carries out all spray work with equipment that has an application efficiency of at least 65 %; during spraying sets the air supply so that the pressure at the air cap of the spray gun does not exceed 70 kPa; has a measuring device to measure that pressure.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only within subsection 5.4.3.2 (art. 5.4.3.2.1): installations of subrubric 59.3, 2°, and installations of subrubric 4.3 where vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory. The subsection applies without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e5","e6"]},{"text":"Other spray equipment may be used if it can be shown that coatings can be applied with a spray efficiency of at least 65 %. The sentence concerns the 65 % efficiency; it does not say whether the 70 kPa air-cap limit and the pressure-measuring device also apply to such other equipment.","evidenceIds":["e2"]}],"exceptions":[{"text":"Subsection 5.4.3.2 does not apply where the spraying is directly linked to the production of new vehicles in the same installation (art. 5.4.3.2.1, last sentence).","evidenceIds":["e4"]}],"quantities":[{"text":"Application efficiency at least 65 % (for other equipment: spray efficiency at least 65 %); pressure at the air cap of the spray gun not above 70 kPa during spraying.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text, subrubrics 59.3 and 4.3 of the classification list, the scope rules before 7 September 2009 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20 (art. 5.4.3.2.1). General spray painting outside such vehicle refinishing installations, such as painting on construction sites, is not covered by this paragraph.","LR5 improvement 2026-12-25: the vehicle-refinishing scope of art. 5.4.3.2.1 and its exclusion for spraying directly linked to new-vehicle production were added to the title, actor, conditions and exceptions; the alternative-equipment sentence is stated as concerning the 65 % efficiency, and its effect on the air-cap limit is left open."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-09-07","evidenceIds":["e7","e3","e4","e1"],"note":"Start of the archived version of VLAREM II art. 5.4.3.2.1, which sets the scope and the exclusion the record states. Art. 5.4.3.2.4 is printed in its version from 1 August 2006, so the requirement applied earlier under an older scope provision."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-467244ff-e31f-4389-aa22-bbeda7c49b02

- inputSha256: `2138e9a7718dde9b61e36a1ce108ffdd20c701a6843c160f581f185289ff64c3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (cited), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-467244ff-e31f-4389-aa22-bbeda7c49b02","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 2 (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): when spray guns and spray installations are cleaned, a receptacle always collects the rinsing liquids; where organic solvents are used, the cleaning always takes place in a fully closed automatic cleaning device or in another cleaning machine with equal or lower emissions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-467244ffe31f33893a22bbed","versionStart":"2006-08-01","quote":"§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"ART. 5.4.3.2.1. (vanaf 2009-09-07)"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1: subrubric 59.3, 2°, or subrubric 4.3 insofar as vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory) that cleans its spray guns or spray installations. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e2","e5"]},"action":{"text":"(1) At every cleaning of spray guns and spray installations, provides a receptacle to collect the rinsing liquids. (2) Only where organic solvents are used in that cleaning: carries out the cleaning in a fully closed automatic cleaning device or in another cleaning machine with equal or lower emissions.","evidenceIds":["e1"]},"conditions":[{"text":"Requirement (2) applies only when organic solvents are used in the cleaning ('Als hierbij organische oplosmiddelen gebruikt worden'); requirement (1) applies at every cleaning ('steeds').","evidenceIds":["e1"]},{"text":"Applies only within subsection 5.4.3.2 (art. 5.4.3.2.1), without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e2","e4","e5"]}],"exceptions":[{"text":"Subsection 5.4.3.2 does not apply where the spraying is directly linked to the production of new vehicles in the same installation (art. 5.4.3.2.1, last sentence).","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text, subrubrics 59.3 and 4.3 of the classification list, the scope rules before 7 September 2009 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The two requirements are kept in one record because the second sentence of § 2 qualifies the same cleaning operation ('hierbij'); they are listed separately in the action. The scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20. Cleaning of spray equipment outside such vehicle refinishing installations is not covered by this paragraph.","LR5 improvement 2026-12-25: the vehicle-refinishing scope of art. 5.4.3.2.1 and its exclusion for spraying directly linked to new-vehicle production were added; the unconditional receptacle requirement and the solvent-conditional cleaning-machine requirement are stated separately."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-09-07","evidenceIds":["e6","e2","e3","e1"],"note":"Start of the archived version of VLAREM II art. 5.4.3.2.1, which sets the scope and the exclusion the record states. Art. 5.4.3.2.4 is printed in its version from 1 August 2006, so the requirement applied earlier under an older scope provision."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-48bcf631-5399-4706-a791-82abc9e62d12

- inputSha256: `6f9c1be52c9dde496ef830bec0a2acd603925b4c14d81dc98229abcb34960de4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (cited), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (cited), flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995/p-e4626697a2ee015858ba56d8 (context), flemish-vlarem-ii-1995/p-5bacef40823507a6c9b93887 (cited), flemish-vlarem-ii-1995/p-ed1410d7f6ed6f3704c159e0 (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48bcf631-5399-4706-a791-82abc9e62d12","kind":"obligation","title":"VLAREM II art. 5.41.1.5 § 1 (chapter 5.41 Textile, installations of rubric 41, version from 1 March 2009): the use of environmentally hazardous substances is limited and where possible avoided, totally biodegradable and/or bioeliminable substances with low human and ecological toxicity and low emission and odour levels are preferred, and where substitution is not possible the necessary measures keep the risk to people and the environment as low as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5bacef40823507a6c9b93887","quote":"HOOFDSTUK 5.41. TEXTIEL"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :\n1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);\n2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B)."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :\n1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B\n2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2a5e9be407513beec617d45","versionStart":"2009-03-01","quote":"ART. 5.41.1.5. (vanaf 2009-03-01)"}],"actor":{"text":"Textile installation of rubric 41 of the classification list (chapter 5.41, art. 5.41.1.1). The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Limits and where possible avoids the use of environmentally hazardous substances; preferably uses totally biodegradable and/or bioeliminable substances with low human and ecological toxicity and low emission and odour levels; where substitution is not possible, takes the necessary measures to keep the risk to people and the environment as low as possible.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to installations of rubric 41 of the classification list (chapter 5.41 Textile, art. 5.41.1.1).","evidenceIds":["e3","e4"]},{"text":"'Totally biodegradable' (§ 1): substances meeting the listed conditions: 1° at least 70 % removal of dissolved organic carbon (DOC) in 28 days in tests measuring degradation by reduction of dissolved C (e.g. OECD tests 301A, 301E); 2° at least 60 % degradation in 28 days in tests measuring O2 consumption or CO2 production (e.g. OECD test 301B).","evidenceIds":["e5"]},{"text":"'Bioeliminable' (§ 1): substances meeting the listed conditions: 1° at least 70 % DOC removal in 28 days according to OECD 302B; 2° at least 80 % DOC removal in 7 days according to OECD 302B with an adapted inoculum.","evidenceIds":["e6"]}],"quantities":[{"text":"Totally biodegradable: at least 70 % DOC removal in 28 days; at least 60 % degradation in 28 days. Bioeliminable: at least 70 % DOC removal in 28 days; at least 80 % DOC removal in 7 days (OECD 302B, adapted inoculum).","evidenceIds":["e5","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.41.1.5 in its version from 1 March 2009, without end date; the archived copy gives no version date for art. 5.41.1.1 ('vanaf' left blank). The dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended version of art. 5.41.1.5. The authentic Belgian Official Gazette text, rubric 41 of the classification list and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The definitions list their two numbered conditions after 'voldoen aan volgende voorwaarden' without 'en' or 'of'; the text does not say expressly whether a substance must meet both or one of them. Paragraphs 2 to 4 of art. 5.41.1.5 (substances to be replaced as far as possible, prohibited substances and the discharge ban for process baths with brominated flame retardants or antimony) are not stated here.","LR5 improvement 2026-12-25: the textile scope of chapter 5.41 (art. 5.41.1.1, rubric 41) was added to the title, actor and conditions, and the § 1 definitions of 'totaal biodegradeerbaar' and 'bioëlimineerbaar' were added with quotations."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e7","e1","e3"],"note":"Start of the archived version of VLAREM II art. 5.41.1.5. The scope provision, art. 5.41.1.1, is printed as one version without a start date. An earlier wording of art. 5.41.1.5 may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12

- inputSha256: `78601155e8082c803fdbb3f87ee673a176e6460cb512ce20b1b793a781019a0a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (cited), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-ca218ef03b41c02d4bdccda2 (context), flemish-vlarem-ii-1995/p-f3c31035d6bd16f1f0309ea1 (cited), flemish-vlarem-ii-1995/p-babac1b7475ab9c097dcd10e (context), flemish-vlarem-ii-1995/p-c2ca2bb2b687b1228c3b0499 (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (context), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (cited), flemish-sewage-plant-discharge-decree-2014/p-29361e8d12a648e6f96c6f0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12","kind":"deadline","title":"VLAREM II art. 4.2.2.3.3 (subsection 4.2.2.3, discharge of company wastewater without dangerous substances, version from 1 August 2008): for existing permitted or notified discharges, the conditions of the subsection that are stricter than the situation before the final adoption of the municipal zoning plan take effect on the first day of the 29th month after that final adoption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3c31035d6bd16f1f0309ea1","versionStart":"2014-04-19","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-878ac20ba193d46bbf327089","versionStart":"2008-08-01","quote":"In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-15128e1911ae8518f0c7f65f","versionId":"1237974","versionStart":"2014-04-19","quote":"ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt"}],"actor":{"text":"Operator of an existing permitted or notified discharge of company wastewater that contains no dangerous substances, governed by subsection 4.2.2.3 (arts. 4.2.2.3.1 and 4.2.2.3.2), in a municipality whose municipal zoning plan has been finally adopted. The article does not name the responsible person.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Meets the conditions of subsection 4.2.2.3 that are stricter than the situation before the final adoption of the municipal zoning plan from the first day of the 29th month after that final adoption.","evidenceIds":["e1"]},"conditions":[{"text":"Subsection 4.2.2.3 is headed 'Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering'. Its conditions apply in a municipality whose municipal zoning plan has been finally adopted: art. 4.2.2.3.1 to discharges in the central area, the collectively optimised outer area and/or the collectively to be optimised outer area (general conditions), art. 4.2.2.3.2 to discharges in the individually to be optimised outer area (conditions of art. 4.2.2.1.1).","evidenceIds":["e2","e3","e4"]},{"text":"Only discharges that were already permitted or notified ('bestaande vergunde of gemelde lozingen') and only conditions that are stricter than the situation before the final adoption of the zoning plan.","evidenceIds":["e1"]}],"timing":[{"text":"First day of the 29th month after the final adoption of the municipal zoning plan of the municipality concerned.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.2.3.3 and art. 4.2.2.3.2 in their versions from 1 August 2008 and art. 4.2.2.3.1 in its version from 19 April 2014, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text, permit conditions and the dates on which municipal zoning plans were finally adopted were not checked. Actor may be implicit. Empty arrays are not findings of absence. No executable rule.","The transition runs from the final adoption of each municipal zoning plan and is open-ended in the archived text, so it also applies to plans adopted later; it is not limited to a past date. The text does not say how it applies to conditions added by later versions of art. 4.2.2.3.1.","LR5 improvement 2026-12-25: the scope of subsection 4.2.2.3 (heading and arts. 4.2.2.3.1 and 4.2.2.3.2) was added to the title, actor and conditions; the statement that the rule is only a historical transition was replaced by the running transition from each plan's final adoption."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-19","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Later than strictly necessary. VLAREM II art. 4.2.2.3.3, which holds the transition rule, is archived in its version from 1 August 2008. The date is that of the archived version of art. 4.2.2.3.1, whose point 7° was replaced on that day. This is the start of the rule in this wording; for each municipality the stricter conditions start on the first day of the 29th month after the final adoption of its zoning plan, which can be earlier or later."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8

- inputSha256: `140c62e64ae9081fc409c84f6f14ce6e9da1c4619e515b61ab86d6461f310462`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8","kind":"deadline","title":"VLAREM II art. 6.9.1.1, second and third paragraphs (chapter 6.9, non-classified groundwater extractions, version from 6 October 2024): the supervisor is informed at least two days before the works start that borings for constructing the groundwater extractions of the first paragraph are carried out; for groundwater extractions for hand pumps this applies from 1 July 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Not named: the paragraph is worded passively ('De toezichthouder wordt ... op de hoogte gebracht'). It concerns borings for the construction of non-classified groundwater extractions (chapter 6.9).","evidenceIds":["e2","e5"]},"action":{"text":"Informs the supervisor (toezichthouder) at least two days before the start of the works that borings for the construction of the groundwater extractions referred to in the first paragraph are carried out.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies within chapter 6.9 of VLAREM II, which covers non-classified discharges into groundwater, groundwater extraction and borings (art. 6.9.0.1).","evidenceIds":["e5"]},{"text":"Only borings for the construction of groundwater extractions; other borings of chapter 6.9 are not named in this paragraph.","evidenceIds":["e2"]}],"timing":[{"text":"At least two days before the start of the works.","evidenceIds":["e2"]},{"text":"For groundwater extractions for hand pumps, from 1 July 2025 (third paragraph); article version from 6 October 2024.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"At least two days.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.9.1.1 in its version from 6 October 2024 and art. 6.9.0.1 in its version from 5 March 2010, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions with the same wording of art. 6.9.1.1. The authentic Belgian Official Gazette text was not checked.","Who the 'toezichthouder' is and how the notice is given are not stated in this article. Whether earlier versions of art. 6.9.1.1 contained this notice was not checked. The code of good practice and the recognised drilling company of the first paragraph are in lk-1eae5233-c357-4937-8091-eec7f4db8996 and lk-c13acc08-3737-4e12-88ab-5babd6f4b188.","LR5 improvement 2026-12-25: split from the compound record lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; this record states the second and third paragraphs of art. 6.9.1.1 (two-day prior notice, from 1 July 2025 for hand-pump extractions). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.9.1.1, second and third paragraphs (prior notice of the supervisor)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e3","e1","e2"],"note":"First day on which the whole record applies: VLAREM II art. 6.9.1.1, third paragraph, applies the prior notice to groundwater extractions for hand pumps only from 1 July 2025. For all other groundwater extractions of chapter 6.9 the notice already applied from 6 October 2024, the start of the archived version, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e

- inputSha256: `4ddb95209cd18fc7829f778d8f55ff7de10d51ca98976af584c7a8c1a75f06c3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context), flemish-vlarem-ii-1995/p-68d1a37a8f3433d58c2298ae (context), flemish-vlarem-ii-1995/p-16f0a978c65455df75aa2af3 (cited), flemish-vlarem-ii-1995/p-188d8e25c16e6961d869ba1a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e","kind":"obligation","title":"VLAREM II art. 2.7.1.2, first paragraph (version from 1 August 2006): OVAM draws up a report every year on the number of permits issued under art. 5.2.4.1.6 § 2 (landfill acceptance with limit values up to three times higher for specific parameters)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16f0a978c65455df75aa2af3","versionStart":"2014-10-04","quote":"§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters"}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij).","evidenceIds":["e1"]},"action":{"text":"Draws up a report on the number of permits issued under art. 5.2.4.1.6 § 2.","evidenceIds":["e1","e2"]},"timing":[{"text":"Every year.","evidenceIds":["e1"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 2.7.1.2 only in its version from 1 August 2006, art. 2.7.1.1 in its version from 20 September 2013 and art. 5.2.4.1.6 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","EU law: art. 2.7.1.2 implements Council Decision 2003/33/EC (annex, point 2) and art. 2.7.1.1 implements art. 15 of Directive 1999/31/EC; neither EU text, nor any later amendment of them (such as by Directive (EU) 2018/850), is archived. Whether the EU reporting duty or its cadence has changed is therefore unknown; this record states only the Flemish rule as consolidated.","Art. 5.2.4.1.6 § 2 allows, in certain cases, limit values for specific parameters up to three times higher when the waste-specific permit of the receiving landfill provides for it and a risk assessment shows no additional environmental risk; this record does not restate those conditions. An internal duty of OVAM (the Flemish waste agency); it imposes nothing on a landfill operator or a construction company.","LR5 improvement 2026-12-25: split from lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03 by paragraph: the yearly report (first paragraph of art. 2.7.1.2) and its three-yearly forwarding to the European Commission (second paragraph) are separate steps with their own cadence; this record states the yearly report. The forwarding is lk-ed7cc86b-232b-4681-b7d5-4771d0411645. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","evidenceIds":["e1"],"note":"Atomic successor: art. 2.7.1.2, first paragraph (yearly report on art. 5.2.4.1.6 § 2 permits)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1","e2"],"note":"Later than strictly necessary. VLAREM II art. 2.7.1.2, which holds the duty, is archived in its version from 1 August 2006. The date is that of the archived version of art. 5.2.4.1.6, quoted for the permits that the report covers. An earlier wording of § 2 may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-636f7c24-ed0a-4219-bf08-3df708b81f4a

- inputSha256: `4de227cf1f949583863306b9be451d3e2cbf856575b29d0b34ea66b7ffec9bba`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (cited), ghent-lez-regulation-2026/p-19493dac4206f7a233a5b8ee (context), ghent-lez-regulation-2026/p-fd080e9fa467cbcbbe8da822 (context), ghent-lez-regulation-2026/p-af5d8bf570f91c4e82604648 (cited), ghent-lez-regulation-2026/p-61d6c64369202edd54fc51d4 (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-636f7c24-ed0a-4219-bf08-3df708b81f4a","kind":"exception","title":"Ghent LEZ regulation art. 4, § 3, c 3) and art. 7: a granted LEZ permit is transferable only (a) after theft or compulsory replacement of the number plate, to the new plate of the same vehicle with the same registration holder, on request to the issuer of the permit with proof of the compulsory replacement or the police certificate of the theft report, or (b) on the death of the registration holder, to a person living at the same domicile address as the deceased, for the same vehicle, with the necessary supporting documents; under art. 7 these transfer rules also apply to files submitted before they entered into force","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:\n(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor\nhetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde\ntoelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de"},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-6ac1284ad4d8438556e7d510","quote":"verlener van de toelating, mits staving van de verplichte vervanging van de\nnummerplaat of het attest van aangifte bij de politie van de diefstal.\n(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar\neen persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder\nmogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige\nstavingsstukken."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-af5d8bf570f91c4e82604648","quote":"De bepalingen omtrent de overdraagbaarheid van de LEZ-toelatingen voorzien in artikel 4, §3, c3\nvan dit reglement zijn reeds van toepassing op dossiers die werden ingediend voor de\ninwerkingtreding van deze bepaling."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 17 december 2025\nBekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)"}],"actor":{"text":"The registration holder of a vehicle with a granted LEZ permit or, after the holder's death, a person living at the same domicile address.","evidenceIds":["e1","e2"]},"action":{"text":"May have the paid permit transferred only in the two listed cases, with the required proof.","evidenceIds":["e1","e2"]},"conditions":[{"text":"(a) Theft or compulsory replacement of the number plate: transfer to the new plate, for the same vehicle and the same registration holder, on request to the issuer of the permit and with proof of the compulsory replacement or the police certificate of the theft report.","evidenceIds":["e1","e2"]},{"text":"(b) Death of the registration holder: transfer to a person living at the same domicile address as the deceased holder, for the same vehicle, with the necessary supporting documents.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 7 (transitional provisions): the transfer rules of art. 4, § 3, c3 already apply to files submitted before that provision entered into force.","evidenceIds":["e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-a9e81582-7d38-498e-83f4-49d23330be89 (art. 4, § 3, c); this record holds the transferability of a granted permit (c 3)) with the art. 7 transitional rule, now quoted. Definitive approval and validity are lk-57422733-5b05-41f9-b3ab-6fbe1c113c32; the change-reporting duty and refunds are lk-49b21dd1-0da1-4313-bd16-247d28ec5aa5. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The date on which the transfer rules of c 3) took effect is not stated in the quoted text.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9e81582-7d38-498e-83f4-49d23330be89","evidenceIds":["e1","e2"],"note":"Atomic successor: transferability of a granted LEZ permit (art. 4, § 3, c 3) and art. 7)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Latest amendment marked at the head of Art. 4, § 3 of the Ghent LEZ regulation, which contains c, 3) (council of 17 December 2025). The text does not show which part of § 3 changed then, so this rule may be older; the earlier markers there are 1 July 2022 and 27 April 2024. Art. 7, last marked 15 June 2020, already applies the transfer rules to files submitted before they entered into force. No earlier wording is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419

- inputSha256: `0522a7c994f26c3f9b96f0ab8b2dd16308ffe9e9ed3c793284d1ce5e4bbdb3d1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 5 (borings for cathodic protection of gas pipelines, version from 1 October 2019): the drilling sludge from the flush drilling is removed, in line with the legislation on its processing, to a recognised soil storage site","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"Whoever carries out a boring for the cathodic protection of gas pipelines by flush drilling. The point is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Removes the drilling sludge from the flush drilling to a recognised soil storage site, in line with the legislation on its processing.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e4","e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The legislation on the processing of the sludge and the recognition of soil storage sites (soil legislation such as VLAREBO) is not named in the annex and was not read; its requirements stay unknown here. The other sentences of point 5 (topsoil finish of the last metre, restoring the site, vent pipe in a post) are not stated. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e (point 6, drilling report); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states the drilling-sludge sentence of point 5 of chapter 5. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 5 (drilling sludge to a recognised soil storage site)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 5 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7b5ff43e-f091-440e-bd14-183269f11029

- inputSha256: `df3ac5984c3713c1696898ae46d8e6820ab4f6772e4db592ac2d4a59c1c2063e`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (cited), ghent-lez-regulation-2026/p-6ac1284ad4d8438556e7d510 (context), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b5ff43e-f091-440e-bd14-183269f11029","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 3, b 3)-4): the City of Ghent processes a LEZ permit application only from the moment the fee is received and, after receiving the payment, tells the applicant within 14 calendar days whether the permit was approved or refused; incomplete and wrong applications are refused and the fee already paid is refunded to the person who paid it within 30 calendar days after receipt of the relevant bank details","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het"},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal\nde Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de\nLEZ-toelating goedgekeurd dan wel afgekeurd werd."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-c09e05cc83d7de450a0261d7","quote":"4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding\nwordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens\nterugbetaald aan de persoon die de betaling verricht heeft."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 17 december 2025\nBekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)"}],"actor":{"text":"The City of Ghent, when processing LEZ permit applications.","evidenceIds":["e2"]},"action":{"text":"Takes the application into processing once the fee is received and tells the applicant whether the permit was approved or refused; refuses incomplete and wrong applications and refunds the fee already paid to the person who paid it.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Processing starts only from the moment the fee has been received.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Decision communicated within 14 calendar days after receipt of the payment; refund within 30 calendar days after receipt of the relevant bank details.","evidenceIds":["e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b (art. 4, § 3, b); this record holds the City of Ghent's processing, decision term and refusal with refund (b 3)-4)). The applicant's application window and requirements are lk-0226fd8c-ded8-43fc-ac0d-ff16faecda1c. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Fee amounts are in the LEZ retribution regulation (`ghent-lez-price-regulation-2025-12-17`), not read here. The consequence of a missed 14-day term is not stated in the quoted text.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e2de610-1e99-4e6b-9ce9-e69ca39ed22b","evidenceIds":["e2","e3"],"note":"Atomic successor: the City of Ghent's processing, decision and refund (art. 4, § 3, b 3)-4))."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e5"],"note":"Latest amendment marked at the head of Art. 4, § 3 of the Ghent LEZ regulation, which contains b, 3) and 4) (council of 17 December 2025). The text does not show which part of § 3 changed then, so this rule may be older; the earlier markers there are 1 July 2022 and 27 April 2024. No earlier wording is archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a

- inputSha256: `245d5eb02ca4d0d4f1e3e1e25331f4ff95629c3e9cebf06ec745886ec2b3880d`
- dependencyDigests: `{"lk-33691ffe-4944-446a-9ff3-45331b83ccfe": "1bd22ec3abc438603e6ea70bb8e81372e19a9218786c53314437b6d2d5193647"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (cited), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a","kind":"exception","title":"VLAREM II art. 5.53.6.1.4, second paragraph (dewatering for works or utilities, subrubric 53.2, version from 8 April 2025): by derogation from art. 5.53.3.1, a venting system of above-ground pumps is not treated as a tapping point, provided unused connection points of the venting system are closed leak-tight and any open parts are covered at least with an attached grid with openings of at most 50 x 50 mm or with an equivalent alternative","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"ART 5.53.6.1.4. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"8° indelingsrubriek 53.2 wordt vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025."}],"actor":{"text":"Operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or utilities).","evidenceIds":["e1","e5"]},"action":{"text":"May treat a venting system of above-ground pumps as not being a tapping point for art. 5.53.3.1 (which places the meter before the first tapping point), if the conditions are met.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Unused connection points of the venting system are closed leak-tight.","evidenceIds":["e3"]},{"text":"Any open parts of the system are covered at least with an attached grid with openings of at most 50 x 50 mm, or with an equivalent alternative.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"Grid openings of at most 50 x 50 mm.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1.1 and 5.53.6.1.4 only in their version from 8 April 2025 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1), that is dewatering technically necessary for carrying out works or laying utilities (VLAREM II annex 1, subrubric 53.2, archived version from 3 November 2026). Permit or notification conditions that may depart from these rules were not checked. What counts as an 'equivalent alternative' is not defined in the passage.","LR5 improvement 2026-12-25: split from lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10 by paragraph: the second paragraph of art. 5.53.6.1.4 derogates from art. 5.53.3.1 (what counts as a tapping point), not from the additional measurement of the first paragraph; this record states the second paragraph. The first paragraph is lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.4, second paragraph (venting system not a tapping point)."},{"type":"EXCEPTION_TO","target":"lk-33691ffe-4944-446a-9ff3-45331b83ccfe","evidenceIds":["e3","e4"],"note":"'In afwijking van artikel 5.53.3.1': for subrubric 53.2 dewatering, a venting system of above-ground pumps is not a tapping point under the art. 5.53.3.1 meter rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e6","e7","e2","e1","e3"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.4. The ministerial decree of 30 September 2024 set the same day for the new description of subrubric 53.2 (art. 55, 8°, of the Flemish government decree of 21 June 2024). The other quoted articles are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d47c3c61-802b-43e1-b15d-64c72a44be21

- inputSha256: `997d24aa42c09c94f17f073da271532ad3a1462cb35f87fe1a2a467f4f4c3fd6`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-f8beee6ec9ab61f9a8c635c7 (context), ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (cited), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (context), ghent-lez-regulation-2026/p-a9661e9ce4d5372a45f7a01f (context), ghent-lez-regulation-2026/p-09474fae78369be42f8722ff (cited), ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (cited), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (context), ghent-lez-regulation-2026/p-acc6e2d6a678bd922c3fa27b (context), ghent-lez-regulation-2026/p-5bb63064e637cce3d78a92bf (cited), ghent-lez-regulation-2026/p-bcac6beacbba1065754c7ee0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d47c3c61-802b-43e1-b15d-64c72a44be21","kind":"deadline","title":"Ghent LEZ regulation art. 4, § 2, a, b 1)-2) and d 1) (version from 27 April 2024): a motor vehicle of a category listed in art. 2 of the Flemish Government decree on low-emission zones of 26 February 2016 (LEZ-besluit) that must register under art. 4 of the LEZ-besluit is registered with the City of Ghent at the latest the calendar day after entering the zone, through the city website or physical counter, with proof that it falls under one of those categories and all relevant supporting documents, free of charge; the duty lapses when the correct technical vehicle data and/or personal data are available through open data, bilateral agreements and/or accords","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"LEZ-registratie:\n- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over\ndeze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;\n- de registratie bij de stad met het oog op het bekomen van een aanpassing van de\nemissienorm, de categorie of het brandstoftype van het voertuig in de LEZ-databank\novereenkomstig artikel 2, §5 van het LEZ-besluit."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden."},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht\nmoeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale\novereenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of\npersoonsgegevens beschikbaar zijn."},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone\nuitgevoerd zijn."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een\nmotorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende\nmotorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van"},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-3dfc1bb7ebb86b24626f77af","quote":"artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante\n(bewijs)stukken over."},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos."},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-09474fae78369be42f8722ff","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"},{"id":"e9","sourceId":"ghent-lez-regulation-2026","passageId":"p-3bbfd3e14c9f560ae45554c7","quote":"[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]"},{"id":"e10","sourceId":"ghent-lez-regulation-2026","passageId":"p-5bb63064e637cce3d78a92bf","quote":"Gewijzigd in de gemeenteraad van 19 december 2023\nBekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)"}],"actor":{"text":"The applicant for a vehicle of a category listed in art. 2 of the LEZ-besluit that must register under its art. 4.","evidenceIds":["e3"]},"action":{"text":"Registers the vehicle data with the City of Ghent through its website or physical counter, proving that the vehicle falls under one of the admitted categories and handing over all relevant supporting documents.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The registration duty lapses when the correct technical vehicle data and/or personal data are available through open data, bilateral agreements and/or accords.","evidenceIds":["e3"]}],"timing":[{"text":"At the latest the calendar day after the vehicle entered the zone; art. 4, § 2, b is marked as amended with effect from 27 April 2024.","evidenceIds":["e2","e4","e8"]}],"quantities":[{"text":"The registration of art. 4, § 2, b, 2) is free of charge.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561 (art. 4, § 2); this record holds the timely registration (art. 4, § 2, a, b 1)-2) and d 1)). Late registration within the defence period against a retribution (art. 4, § 2, b 3) and d 2)) is lk-428bbdb2-2450-442b-aa2f-c5e4789219d9. The second kind of 'LEZ-registratie' in art. 2 is now named in a limitation. Quotations re-checked against the archived text.","Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","The art. 2 definition of 'LEZ-registratie' has two indents: registration of the necessary vehicle data when the City of Ghent cannot obtain them automatically under art. 4, § 1 of the LEZ-besluit, and registration with the city to obtain an adjustment of the emission standard, category or fuel type of the vehicle in the LEZ database under art. 2, § 5 of the LEZ-besluit. This record states the registration duty of art. 4, § 2, a (vehicles that must register under art. 4 of the LEZ-besluit); the rules for the adjustment registration are not stated here.","Which vehicles must register (for example vehicles with a foreign number plate) follows from art. 4 of the LEZ-besluit, not from this regulation; not verified here. The validity of a registration (art. 4, § 2, c) is not covered here.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-59242c86-0f8a-45a3-943b-0dcd0b8ea561","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: timely LEZ registration (art. 4, § 2, a, b 1)-2) and d 1))."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e8","e9","e10"],"note":"Latest amendment marked at Art. 4, § 2, b, of the Ghent LEZ regulation; the definition in Art. 2 has the same latest marker and the paragraph on the fee (§ 2, d) an older one (1 July 2022). An earlier wording applied before and is not archived. Which vehicles must register follows from Arts. 2 and 4 of the LEZ-besluit, which have later versions (15 December 2025 and 16 May 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4

- inputSha256: `f8a0a660f8862740c81ff640e6b89ab54918b34c5c7153b096d4a15be8a76d58`
- dependencyDigests: `{"lk-33691ffe-4944-446a-9ff3-45331b83ccfe": "1bd22ec3abc438603e6ea70bb8e81372e19a9218786c53314437b6d2d5193647"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-3fafaac3c3276ca2d8722b8b (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (cited), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (context), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-0c16efa622a21cc35d4efaa5 (context), flemish-vlarem-ii-1995/p-e81a5ebb6b77c37ef6410193 (cited), flemish-vlarem-ii-1995/p-3d162f367b04abe444413af8 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (context), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4","kind":"obligation","title":"VLAREM II art. 5.53.6.1.4, first paragraph (dewatering for works or utilities, subrubric 53.2, version from 8 April 2025): in addition to the art. 5.53.3.1 meter, a measuring device is provided so that, per aquifer, the volume of dewatering water that cannot be returned to the aquifer and the volume put to useful use can be determined; unless the environmental permit provides otherwise, it is a meter of a type listed in art. 5.53.3.2","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"ART 5.53.6.1.4. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-de0cff12491d34fb83946353","versionStart":"2025-04-08","quote":"Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e81a5ebb6b77c37ef6410193","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"8° indelingsrubriek 53.2 wordt vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025."}],"actor":{"text":"Operator of a dewatering classified under subrubric 53.2 (dewatering technically necessary for works or utilities).","evidenceIds":["e1","e6"]},"action":{"text":"Provides a measuring device so that, per aquifer, the volume of dewatering water that cannot be returned to the aquifer and the volume put to useful use can be determined.","evidenceIds":["e3"]},"conditions":[{"text":"Applies without prejudice to art. 5.53.3.1, which requires a measuring device before the first tapping point that totalises the pumped volume per aquifer.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Unless the environmental permit provides otherwise, the measuring device is one listed in art. 5.53.3.2 (Woltman-type vane or screw meter, dynamic turbine meter, electromagnetic, ultrasonic or combined meter).","evidenceIds":["e4","e7"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows arts. 5.53.6.1.1 and 5.53.6.1.4 only in their version from 8 April 2025 and art. 5.53.3.1 in its version from 26 November 2022, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1), that is dewatering technically necessary for carrying out works or laying utilities (VLAREM II annex 1, subrubric 53.2, archived version from 3 November 2026). Permit or notification conditions that may depart from these rules were not checked.","LR5 improvement 2026-12-25: split from lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10 by paragraph: the first paragraph of art. 5.53.6.1.4 (additional measurement per aquifer and the meter type) and the second paragraph (venting systems not treated as a tapping point, a derogation from art. 5.53.3.1) have separate objects; this record states the first paragraph. The venting rule is lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1054aa7f-3fee-4a3a-9a35-68905d3d8f10","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1.4, first paragraph (additional measurement per aquifer and meter type)."},{"type":"DEPENDS_ON","target":"lk-33691ffe-4944-446a-9ff3-45331b83ccfe","evidenceIds":["e3","e5"],"note":"The measurement applies without prejudice to the art. 5.53.3.1 meter duty ('Met behoud van de toepassing van artikel 5.53.3.1')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e8","e9","e2","e1","e3"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.4. The ministerial decree of 30 September 2024 set the same day for the new description of subrubric 53.2 (art. 55, 8°, of the Flemish government decree of 21 June 2024). The other quoted articles are older. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-fed8c22b-f362-4d88-a6cc-41aec3abc573

- inputSha256: `d33ba43599fbcf18d97cf5854d910473439c9ebebed0e95ebccf45b5af9e0c02`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fed8c22b-f362-4d88-a6cc-41aec3abc573","kind":"deadline","title":"VLAREM II annex 5.53.1, chapter 4, point 6, second sentence and list (geotechnical borings for ground-stability investigation, version from 1 October 2019): after each boring campaign the contractor delivers a paper and a digital report in duplicate to the client within fifteen working days, with at least the listed contents, including the coordinates of the locations (Lambert 72 + TAW level)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:\n- het referentienummer van het rapport;\n- de datum waarop het rapport opgesteld werd;\n- de eventueel gewijzigde inplanting van de uitvoeringslocaties;\n- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);\n- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);\n- de bij de uitvoering aangemaakte terreinboorstaten;\n- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;\n- de opgemeten waterpeilen;\n- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:\n- het referentienummer van het onderzoekspunt;\n- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);\n- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)"}],"actor":{"text":"The contractor (opdrachtnemer) carrying out geotechnical borings for the investigation of ground stability.","evidenceIds":["e1","e3"]},"action":{"text":"After each boring campaign, delivers to the client within fifteen working days a paper and a digital report, in duplicate, containing at least: the report reference number; the date of the report; any changed layout of the locations; the coordinates of the locations (Lambert 72 + TAW level); a description of the execution (sampling method, set-up); the field boring logs; all other relevant findings, incidents and remarks for interpreting the borings; the measured water levels; and per location a technical sheet (reference number of the investigation point, specifications of the boring(s): date, depth, findings, type, borehole diameter, method of backfilling; a clear photo with reference points). The report also contains any data asked for in the contract documents.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to geotechnical borings for the investigation of ground stability (annex 5.53.1, chapter 4).","evidenceIds":["e1","e2"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Within fifteen working days after each boring campaign.","evidenceIds":["e3"]}],"quantities":[{"text":"In duplicate, one paper and one digital report; within fifteen working days.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 4 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","'In tweevoud een papieren en een digitaal rapport' is read as the report delivered in two forms, paper and digital; the text does not say more. Other requirements of points 5 and 6 of chapter 4 are in lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f (sketch, photo and technical sheet), lk-a120f31b-fff7-4e1e-87d4-d856975f6961 (field boring log), lk-98d52685-15c2-439f-ae59-63b42699ae2f (DOV data delivery).","LR5 improvement 2026-12-25: split from the compound record lk-5a5fff11-acd7-456a-a4a3-deae62d18378; this record states the campaign report of point 6 of chapter 4 with its minimum contents. Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 4, point 6, second sentence (campaign report)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Later than strictly necessary. The date is the start of the archived versions of arts. 5.55.1.2 and 6.9.1.1 of VLAREM II, which make annex 5.53.1 binding. Art. 568 of the Flemish government decree of 16 May 2014 added chapter 4 to the annex from 4 October 2014, with the same words on this point; the annex version from 1 October 2019, named in the title, did not change them. The rule therefore applied before 6 October 2024, but the earlier full texts of the two articles were not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e3d40c90cd82269f0c755a94 (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.3.1.2. (vanaf 2011-01-21)
De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen.
```

### flemish-vlarem-ii-1995 p-23094e71cba3420ea667b22b (cited by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.3.1bis/1. (vanaf 2011-01-21)
Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis.
De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming.
De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-a5b2d4253c9ab4500d4cfbaf (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.14.3.1. (vanaf 2011-01-23)
De minister stelt de meetprocedure en de meetstrategie voor elektromagnetische golven vast.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1aa54fe1b57e83edc3294d53 (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
2.2.3.1. (27/02/2017 - ...)
[Afdeling 2.2.4. Beleidstaken betreffende de evaluatie en de beheersing van omgevingslawaai
[Subafdeling 2.2.4.1. Doelstelling]
2.2.4.1.1.
2.2.4.1.1. (27/02/2017 - ...)
[Subafdeling 2.2.4.2. Uitvoering en verantwoordelijkheden]
2.2.4.2.1.
2.2.4.2.1. (11/04/2022 - ...)
2.2.4.2.2.
2.2.4.2.2. (11/04/2022 - ...)
[Subafdeling 2.2.4.3. Strategische geluidsbelastingkaarten]
2.2.4.3.1.
2.2.4.3.1. (11/04/2022 - ...)
[Subafdeling 2.2.4.4. Geluidsactieplannen (verv. BVR 16 december 2016, art. 8, I: 27 februari 2017]
2.2.4.4.1.
2.2.4.4.1. (11/04/2022 - ...)
[Subafdeling 2.2.4.5. Grensoverschrijdende samenwerking]
2.2.4.5.1.
2.2.4.5.1. (27/02/2017 - ...)
[Subafdeling 2.2.4.6. Indiening van informatie en verslagen]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-738c0b6bfb58582ed58ae2a8 (cited by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
2.2.4.6.1.
2.2.4.6. (11/04/2022 - ...)
HOOFDSTUK 2.3. MILIEUKWALITEITSNORMEN VOOR OPPERVLAKTEWATEREN EN BE-LEIDSTAKEN TER ZAKE
2.3.0.1.
2.3.0.1. (01/01/2019 - ...)
Afdeling 2.3.1. [Milieukwaliteitsnormen voor oppervlaktewateren en beleidstaken terzake (verv. BVR 21 mei 2010, art. 6)]
2.3.1.1.
2.3.1.1. (01/01/2019 - ...)
2.3.1.2.
2.3.1.2. (21/01/2011 - ...)
2.3.1.3.
2.3.1.3. (06/12/2026 - ...)
[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]
2.3.1bis/1.
2.3.1bis/1. (21/01/2011 - ...)
Afdeling 2.3.2. Milieukwaliteitsnormen voor oppervlaktewateren, bestemd voor drinkwaterproduktie
2.3.2.1.
2.3.2.1. (... - ...)
Afdeling 2.3.3. Milieukwaliteitsnormen voor oppervlaktewateren, met de bestemming zwemwater
2.3.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4382f18c7a06180f368ce9db (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
2.3.3.1. (15/05/2008 - ...)
Afdeling 2.3.4. [... (opgeh. BVR 16 oktober 2015, art. 6, I: 11 december 2015)]
2.3.4.1.
2.3.4.1. (11/12/2015 - ...)
2.3.4.2.
2.3.4.2. (11/12/2015 - ...)
Afdeling 2.3.5. Milieukwaliteitsnormen voor oppervlaktewateren, bestemd voor schelpdieren
2.3.5.1.
2.3.5.1. (... - ...)
Afdeling 2.3.6. Beleidstaken
2.3.6.1.
2.3.6.1. (01/01/2019 - ...)
2.3.6.2.
2.3.6.2. (01/01/2019 - ...)
2.3.6.3.
2.3.6.3. (01/01/2019 - ...)
2.3.6.4.
2.3.6.4. (01/08/2008 - ...)
2.3.6.5.
2.3.6.5. (13/02/2016 - ...)
```

### flemish-dabm-decree-1995 p-f78b3ee15b37d1454c124823 (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741)

```text
§ 3. Wanneer voor een bepaald gebied zowel basismilieukwaliteitsnormen als bijzondere milieukwaliteitsnormen van toepassing zijn, geldt de strengste milieukwaliteitsnorm.
```

### flemish-dabm-decree-1995 p-bae0fcdf3ef16f734e8ffc04 (cited by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
§ 4. De Vlaamse regering evalueert en herziet zo nodig op gezette tijden de milieukwaliteitsnormen evenals de gebieden waarvoor bijzondere milieukwaliteitsnormen zijn vastgesteld.
```

### flemish-dabm-decree-1995 p-81dafd99be0255975f368b79 (cited by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.2.4. (vanaf )
De in artikel 2.2.1 bedoelde milieukwaliteitsnormen kunnen worden vastgesteld in de vorm van grenswaarden en richtwaarden.
Grenswaarden mogen, behoudens in geval van overmacht, niet worden overschreden. Onverminderd de overige bepalingen van dit decreet, bepalen de verordeningen die ze vaststellen de maatregelen die door de daartoe aangewezen overheden moeten worden getroffen bij de overschrijding of dreigende overschrijding ervan, teneinde de erdoor beschermde belangen te beveiligen.
Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd.
Grenswaarden en richtwaarden kunnen afzonderlijk of in combinatie worden gehanteerd.
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-1eae5233-c357-4937-8091-eec7f4db8996, lk-58cb5d44-4bb7-4ade-bb1b-2645a3ea62a8)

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

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-0927fee846853838b956c29c (context by lk-1eae5233-c357-4937-8091-eec7f4db8996)

```text
ART 47. (vanaf 2025-09-26)
In artikel 6.2.2.1.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014, 27 november 2015 en 3 mei 2019, wordt paragraaf 5 vervangen door wat volgt:
“§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-c53f779b0b9e2a8d918c1732 (cited by lk-1eae5233-c357-4937-8091-eec7f4db8996)

```text
ART 48. (vanaf 2024-10-06)
In artikel 6.9.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 20 november 2009 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° de zinsnede “, met uitzondering van grondwaterwinningen voor handpompen,” wordt telkens opgeheven;
2° de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning en het uitvoeren en buiten dienst stellen van een boring” wordt vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring”;
3° er wordt een derde lid toegevoegd, dat luidt als volgt:
“De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-32b420f7b5b707b8080665b4 (context by lk-1eae5233-c357-4937-8091-eec7f4db8996)

```text
ART 49. (vanaf 2024-10-06)
In afdeling 6.9.1 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt een artikel 6.9.1.1quater ingevoegd, dat luidt als volgt:
“Art. 6.9.1.1quater §1. De grondwaterwinning wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater.
De meetinrichting wordt zo geïnstalleerd dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Als zich tussen de meetinrichting en de kop van de put een verwijderbaar stuk bevindt, kan dat verzegeld worden door de ambtenaren die met het toezicht belast zijn.
Deze paragraaf geldt niet voor winningen waaruit het water uitsluitend met een hand-, voet- of neuspomp wordt opgepompt, en voor draineringen.
```

### flemish-vlarem-ii-1995 p-d0738024aea3cd3244d4e5b0 (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
§ 3. Onderstaande stoffen mogen niet gebruikt worden :
1° kankerverwekkende azo-kleurstoffen en azo-kleurstoffen die onder reductieve omstandigheden kankerverwekkende aromatische amines afsplitsen.
2° pentachloorfenol (PCP) houdende kleurstoffen
3° Cr VI voor oxidatie van zwavel en kuipkleurstoffen.
4° arseen, pentachloorfenol en organotinverbindingen voor rotwerende, motwerende en antimijtbehandelingen.
5° ethyleendiaminetetraazijnzuur (EDTA) en diethyleentriaminepentaazijnzuur (DTPA) voor het ontharden van proceswater.
6° distearyldimethylammoniumchloride (DSDMAC), di(geharde talk)dimethylammoniumchloride (DHTDMAC) en bis (gehydrogeneerde talkalkyl) dimethylammoniumchloride (DTDMAC).
```

### flemish-vlarem-ii-1995 p-1f30ead0ad14996071444017 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd.
```

### flemish-vlarem-ii-1995 p-5a1087e678330f8392145bde (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
ART. 5bis.19.8.4.5.10. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f, lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f, lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f, lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.2.3. (vanaf )
[§ 1. Minstens om het jaar moet elke rei­nigingsmachine een grondige onderhouds- en con­tro­lebeurt ondergaan zodat de goede werking van de machines steeds is gegarandeerd.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-945987c178061e6f5023bffc (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3f4dac1c096c19567b1e9141 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1ee20e5ed501a245ef32253b (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
5.41.1.3.
5.41.1.3. (01/06/2015 - ...)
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
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-3ad3ae279e34634dac9acb3b (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
5.42.0.1.
5.42.0.1. (... - ...)
HOOFDSTUK 5.43. [STOOKINSTALLATIES (verv. BVR 7 juni 2013, art. 181, I: 20 september 2013)]
Afdeling 5.43.1. Algemene bepalingen]
5.43.1.1.
5.43.1.1. (20/09/2013 - ...)
5.43.1.2.
5.43.1.2. (03/11/2026 - ...)
5.43.1.3.
5.43.1.3. (04/10/2014 - ...)
5.43.1.4.
5.43.1.4. (21/12/2017 - ...)
Afdeling 5.43.2. [Kleine en middelgrote stookinstallaties (verv. BVR 27 oktober 2017, art. 14, I: 21 december 2017)]
5.43.2.1.
5.43.2.1. (21/12/2017 - ...)
5.43.2.2.
5.43.2.2. (21/12/2017 - ...)
5.43.2.3.
5.43.2.3. (21/12/2017 - ...)
5.43.2.4.
```

### flemish-vlarem-ii-1995 p-02d6e8b8c0f9bd5b919c4436 (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f, lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.32.6.2. (vanaf 2009-03-01)
Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f, lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f, lk-48bcf631-5399-4706-a791-82abc9e62d12)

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

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (cited by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995 p-ca022fc51bd765aac53b02b3 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.3.5. (vanaf 2009-03-01)
De houder moet afhellen onder een helling van minstens 1cm/m in de richting van het mangat of de vul- of peilopening. Van zodra de waterinhoud van de houder gelijk is aan of groter is dan 3.000 liter moet een mangat aanwezig zijn met een opening waarvan de ingeschreven cirkel een diameter van ten minste 0,50 m heeft.
BIJLAGE 4.8. (vanaf 2009-03-01)
...
BIJLAGE 5.16.4. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d947a77fef4f29dffe75fa28 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
6.3.0.4. (... - ...)
6.3.0.5.
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2017aed61506e6027dc736dd (cited by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1d30507da1cb9fc087cb820c (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
6.5.4.3. (05/09/2016 - ...)
6.5.4.4.
6.5.4.4. (01/01/2025 - ...)
Afdeling 6.5.5. Periodieke controles, onderhoud en buitengebruikstelling
6.5.5.1.
6.5.5.1. (01/01/2025 - ...)
6.5.5.2.
6.5.5.2. (01/01/2025 - ...)
6.5.5.3.
6.5.5.3. (01/01/2025 - ...)
6.5.5.4.
6.5.5.4. (01/01/2025 - ...)
6.5.5.5.
6.5.5.5. (01/01/2025 - ...)
Afdeling 6.5.6. Erkende technici [... (geschr. BVR 1 maart 2013, art. 20)]
6.5.6.1.
6.5.6.1. (01/01/2025 - ...)
6.5.6.2.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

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

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (cited by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (context by lk-2004d9b3-c754-40de-aca5-6af1a7c49b23)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-d552c45d03d3b6d875316c0a (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze.
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (cited by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-f1f4d7ddbbcae6c739923629 (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
ART. 5.16.1.3. (vanaf 2009-03-01)
De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-782ce479f1ad7ea19f0ab8f4 (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
5.9.5.2. (01/10/2019 - ...)
Verbods- en afstandsregels
5.9.5.3.
5.9.5.3. (16/10/2023 - ...)
Afdeling 5.9.6. Bijkomende voorwaarden met betrekking tot de ligging van stallen, andere dan varkens- en pluimveestallen
5.9.6.1.
5.9.6.1. (01/10/2019 - ...)
Afdeling 5.9.7. Voorwaarden met betrekking tot controle-inrichtingen
5.9.7.1.
5.9.7.1. (06/10/2024 - ...)
Afdeling 5.9.8. Voorwaarden met betrekking tot de beperking van de milieuhinder
Voorkoming van geurhinder bij verluchting van stallen
5.9.8.1.
5.9.8.1. (... - ...)
Voorkoming van stofhinder afkomstig van droogvoeder
5.9.8.2.
5.9.8.2. (... - ...)
Dierlijke mest
5.9.8.3.
5.9.8.3. (01/03/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e7fb8ed43c6d5f0885c7a6f8 (cited by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
Algemene milieuhygiënische maatregelen
5.9.8.4.
5.9.8.4. (01/10/2019 - ...)
Afvalwaters
5.9.8.5.
5.9.8.5. (23/02/2017 - ...)
Afdeling 5.9.9. Voorwaarden met betrekking tot het toezicht
5.9.9.1.
5.9.9.1. (... - ...)
5.9.9.2.
5.9.9.2. (04/10/2014 - ...)
5.9.9.3.
5.9.9.3. (... - ...)
5.9.9.4.
5.9.9.4. (20/09/2013 - ...)
Afdeling 5.9.10. Voorwaarden met betrekking tot bestaande stallen en mestopslagplaatsen
5.9.10.1.
5.9.10.1. (23/02/2017 - ...)
[Afdeling 5.9.11. Bijkomende voorwaarden met betrekking tot mestbewerking en/of mestverwerking bij stallen (ing. B.V.R. 19 september 2003, art. 19)]
5.9.11.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d87f0afa2dd79037ba300f82 (cited by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
5.9.11.1. (01/03/2009 - ...)
5.9.11.2.
5.9.11.2. (20/10/2003 - ...)
5.9.11.3.
5.9.11.3. (26/11/2022 - ...)
[Afdeling 5.9.12. Milieuvoorwaarden met betrekking tot inrichtingen waarin honden worden gehouden (ing. BVR 19 september 2008)]
5.9.12.1.
5.9.12.1. (04/10/2014 - ...)
5.9.12.2.
5.9.12.2. (23/02/2017 - ...)
[Afdeling 5.9.13. Milieuvoorwaarden voor publiek toegankelijke inrichtingen waar dieren worden gehouden (ing. BVR 3 mei 2019, art. 106, I: 1 oktober 2019)]
5.9.13.1.
5.9.13.1. (01/10/2019 - ...)
5.9.13.2.
5.9.13.2. (01/10/2019 - ...)
5.9.13.3.
5.9.13.3. (01/10/2019 - ...)
5.9.13.4.
5.9.13.4. (01/10/2019 - ...)
5.9.13.5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4962dfceb61566bdb09628e3 (context by lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d)

```text
5.9.13.5. (01/10/2019 - ...)
5.9.13.6.
5.9.13.6. (01/10/2019 - ...)
5.9.13.7.
5.9.13.7. (01/10/2019 - ...)
5.9.13.8.
5.9.13.8. (01/10/2019 - ...)
5.9.13.9.
5.9.13.9. (01/10/2019 - ...)
5.9.13.10.
5.9.13.10. (01/10/2019 - ...)
5.9.13.11.
5.9.13.11. (01/10/2019 - ...)
5.9.13.12.
5.9.13.12. (01/10/2019 - ...)
5.9.13.13.
5.9.13.13. (01/10/2019 - ...)
[Afdeling 5.9.14. Milieuvoorwaarden voor inrichtingen waarin amfibieën, reptielen of ongewervelden worden gehouden (ing. BVR 3 mei 2019, art. 106, I: 1 oktober 2019)]
5.9.14.1.
5.9.14.1. (01/10/2019 - ...)
```

### flemish-dabm-decree-1995 p-e68143a872cbf8ec79cb7720 (context by lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.2.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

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

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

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

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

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

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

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

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-28099993-16c9-42bd-9550-af6116ada8b0, lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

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

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (cited by lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (cited by lk-35492122-e6e7-4656-9d04-8586dd17b29d, lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-0526ab84272b6643dc045a96 (context by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
ART. 5.2.4.1.1. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-35ade0d11276f3da02893ce9 (context by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
ART. 5.2.1.1. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-577faf214a349a9bf2fde6ea (cited by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-d57f2bcad2753e59ab08f457 (context by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen en zijn uitvoeringsbesluiten.
```

### flemish-vlarem-ii-1995 p-70fa94df61a7cdb3035a659b (context by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
5.2.2.3.2.
5.2.2.3.2. (01/03/2009 - ...)
5.2.2.3.3.
5.2.2.3.3. (31/03/2012 - ...)
5.2.2.3.4.
5.2.2.3.4. (01/03/2009 - ...)
5.2.2.3.5.
5.2.2.3.5. (01/10/2019 - ...)
Inrichtingen voor het composteren van uitsluitend groenafval
5.2.2.3.6.
5.2.2.3.6. (01/03/2009 - ...)
Inrichtingen voor het composteren van groente-, fruit- en tuinafval (GFT-afval)
5.2.2.3.7.
5.2.2.3.7. (23/02/2017 - ...)
5.2.2.3.8.
5.2.2.3.8. (23/02/2017 - ...)
Inrichtingen voor het composteren van organisch-biologische bedrijfsafvalstoffen
5.2.2.3.9.
5.2.2.3.9. (23/02/2017 - ...)
[Subafdeling 5.2.2.3bis. (verv. BVR 19 september 2008)]
```

### flemish-vlarem-ii-1995 p-b2ab1df428daa155fede2989 (cited by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
5.2.2.3bis. 1.
5.2.2.3bis. 1. (01/03/2009 - ...)
5.2.2.3bis. 2.
5.2.2.3bis. 2. (01/03/2009 - ...)
5.2.2.3bis. 3.
5.2.2.3bis. 3. (01/03/2009 - ...)
5.2.2.3bis. 4.
5.2.2.3bis. 4. (25/07/2009 - ...)
5.2.2.3bis. 5.
5.2.2.3bis. 5. (01/03/2009 - ...)
5.2.2.3bis. 6.
5.2.2.3bis. 6. (01/03/2009 - ...)
[Subafdeling 5.2.2.3ter. Opslag en biologische behandeling van niet gevaarlijke afvalstoffen (ing. BVR 16 mei 2014, art. 98, I: 4 oktober 2014)]
5.2.2.3ter.1.
5.2.2.3ter.1. (04/10/2014 - ...)
5.2.2.3ter.2.
5.2.2.3ter.2. (04/10/2014 - ...)
5.2.2.3ter.3.
5.2.2.3ter.3. (04/10/2014 - ...)
Subafdeling 5.2.2.4. Inrichtingen voor het opslaan en behandelen van [... (geschr. BVR 3 mei 2019, art. 48, I: 1 oktober 2019)] ongevaarlijke vaste afvalstoffen
```

### flemish-vlarem-ii-1995 p-0ff0b4b248f93a418db81c97 (context by lk-35492122-e6e7-4656-9d04-8586dd17b29d)

```text
De aanvaarding van afvalstoffen
5.2.2.4.1.
5.2.2.4.1. (01/10/2019 - ...)
De uitbating
5.2.2.4.2.
5.2.2.4.2. (01/10/2019 - ...)
5.2.2.4.3.
5.2.2.4.3. (01/08/2006 - ...)
[Subafdeling 5.2.2.4bis. Inrichtingen voor het opslaan en behandelen van afvalstoffen, afkomstig van één specifiek bouw- en sloopwerf of wegenwerk, waarbij minstens 50 % van de stoffen na behandeling nuttig worden aangewend op de plaats van ontstaan, waarbij de inrichting niet langer dan één jaar in exploitatie zal zijn en waarbij de inrichting zich op maximaal 1 000 m van het wegenwerk bevindt of ter plaatse (op het perceel zelf of op een aangrenzend perceel) van de bouw- en sloopwerf (ing. BVR 23 december 2011, art. 58, I: 31 maart 2012)]
5.2.2.4bis.1.
5.2.2.4bis.1. (31/03/2012 - ...)
5.2.2.4bis.2.
5.2.2.4bis.2. (31/03/2012 - ...)
5.2.2.4bis.3.
5.2.2.4bis.3. (31/03/2012 - ...)
5.2.2.4bis.4.
5.2.2.4bis.4. (31/03/2012 - ...)
5.2.2.4bis.5.
5.2.2.4bis.5. (31/03/2012 - ...)
5.2.2.4bis.6.
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-38e4f0f7-36a8-4e65-b837-f57575ef2c0f, lk-fed8c22b-f362-4d88-a6cc-41aec3abc573)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-e7710e3981b3572eca59ec52 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508)

```text
ART 5.53.6.1/1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaat de meetinrichting uit een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-4026e9f42b4fc21cec648144 (cited by lk-440f909f-6cb9-4470-8f39-052bc6265508)

```text
ART 5.53.6.1/2.1. (vanaf 2024-10-06)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (context by lk-440f909f-6cb9-4470-8f39-052bc6265508)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (cited by lk-440f909f-6cb9-4470-8f39-052bc6265508)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c8eb700680193220d0870d35 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508)

```text
ART. 5.53.6.2.1. (vanaf 2025-04-08)
Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, en rubriek 53.6, 2°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§ 2....
```

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (cited by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-0c16efa622a21cc35d4efaa5 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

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

### flemish-vlarem-ii-1995 p-e81a5ebb6b77c37ef6410193 (cited by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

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

### flemish-vlarem-ii-1995 p-3d162f367b04abe444413af8 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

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

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (cited by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-dce52fb2da8241181835cde1 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn. In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m3 per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
| | 1° de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer a) met een netto opgepompt debiet van maximaal 30.000 m3 per jaar b) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar; | 3 2 | W
| | 2° de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) | minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) | minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| | 3° voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) | met een netto opgepompt debiet van meer dan 150 m3 per jaar tot maximaal 5000 m3 per jaar; | 3
| | b) | met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
13° indelingsrubriek 53.6 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
| 1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 3 2 | W | N
| 2° 3° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m3/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; met een opgepompt debiet van meer dan 100.000 m3/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 2 1 | W W | N N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
14° in indelingsrubriek 53.7 wordt de zinsnede "en 53.4" opgeheven;
15° in indelingsrubriek 53.8 wordt in de vierde kolom, onder "opmerkingen" voor de letter "W" telkens de zinsnede "T," ingevoegd;
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-440f909f-6cb9-4470-8f39-052bc6265508, lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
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

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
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

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-ca218ef03b41c02d4bdccda2 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 5.32.5bis.2. (vanaf 2014-02-22)
Het geluidzorgsysteem, vermeld in artikel 5.32.5bis.1., eerste lid, bestaat uit maatregelen die betrekking hebben op het onderhoud en de kalibratie van de zalen, en op instellingen van het digitale geluidsysteem. Dat geluidzorgsysteem bevat ook meet- en registratieverplichtingen, indicatieve geluidsniveaus en maatregelen die de bewustmaking van de bioscoopbezoeker beogen.
```

### flemish-vlarem-ii-1995 p-f3c31035d6bd16f1f0309ea1 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.1. (vanaf 2014-04-19)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het centraal gebied, het collectief geoptimaliseerde buitengebied en/of het collectief te optimaliseren buitengebied, beantwoorden aan de volgende algemene voorwaarden :
1° de pH van het geloosde bedrijfsafvalwater ligt tussen 6 en 9,5;
2° de temperatuur van het geloosde bedrijfsafvalwater bedraagt maximaal 45° C;
3° de afmetingen van de zwevende stoffen die in het geloosde bedrijfsafvalwater aanwezig zijn, zijn maximaal 1 cm. Die stoffen hinderen de goede werking van de pomp- en zuiveringsstations niet door hun structuur;
4° het geloosde bedrijfsafvalwater bevat geen opgeloste, ontvlambare of ontplofbare gassen, noch producten die de afscheiding van dergelijke gassen kunnen teweegbrengen. Het geloosde bedrijfsafvalwater veroorzaakt geen verspreiding van uitwasemingen waardoor het milieu wordt bedorven;
5° in het geloosde bedrijfsafvalwater worden de volgende gehaltes niet overschreden :
a) 1 g/l zwevende stoffen;
b) 0,5 g/l stoffen, extraheerbaar met petroleumether;
6° het geloosde bedrijfsafvalwater bevat zonder uitdrukkelijke vergunning geen stoffen die :
a) een gevaar betekenen voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
b) de leidingen kunnen beschadigen of verstoppen;
c) een beletsel vormen voor de goede werking van de pomp- en zuiveringsinstallaties;
d) een zware verontreiniging van het ontvangende oppervlaktewater kunnen veroorzaken of die het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, zwaar kunnen verontreinigen;
7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-babac1b7475ab9c097dcd10e (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 1.2.2bis.1. (vanaf 2014-10-02)
...
```

### flemish-vlarem-ii-1995 p-c2ca2bb2b687b1228c3b0499 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 2.3.6.4. (vanaf 2008-08-01)
De sanering van het collectief te optimaliseren buitengebied gebeurt door middel van een gescheiden stelsel en binnen de timing zoals die in het uitvoeringsplan is bepaald.
Bij aanleg en heraanleg van een openbare riolering, ongeacht het gebied, moet een gescheiden stelsel worden aangelegd, tenzij anders bepaald in het uitvoeringsplan.
```

### flemish-sewage-plant-discharge-decree-2014 p-200fc8e16e24fda813b5f2de (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
Het besluit van de Vlaamse Regering van 21 oktober 2005 houdende vaststelling van de regels inzake contractuele sanering van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, gewijzigd bij het besluit van de Vlaamse Regering van 29 mei 2009, en de omzendbrief LNW 2005/01 met betrekking tot verwerking van het bedrijfsafvalwater via de openbare zuiveringsinfrastructuur van 23 september 2005, worden opgeheven.
Behalve in geval van tegenstrijdige wettelijke bepalingen blijven de saneringscontracten die gesloten zijn ter uitvoering van het besluit, vermeld in het eerste lid, geldig.
```

### flemish-sewage-plant-discharge-decree-2014 p-15128e1911ae8518f0c7f65f (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:
"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.".
```

### flemish-sewage-plant-discharge-decree-2014 p-29361e8d12a648e6f96c6f0a (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarem-ii-1995 p-e8341ff4854a270e65b9cc72 (context by lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
ART. 7.3.0.4. (vanaf )
De Vlaamse minister is belast met de uit­voe­ring van dit be­sluit.
```

### flemish-vlarem-ii-1995 p-68d1a37a8f3433d58c2298ae (context by lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
§ 1. Dit punt B beschrijft de criteria voor het aanvaarden van afvalstoffen in elke stortplaatscategorie, met inbegrip van de criteria voor ondergrondse opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-16f0a978c65455df75aa2af3 (cited by lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
§ 2. In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden voor in dit punt vermelde specifieke parameters
(behalve opgeloste organische koolstof ( « Dissolved Organic Carbon « of « DOC « ) in artikel 5.2.4.1.7, § 4, 1°, artikel 5.2.4.1.8, § 5, artikel 5.2.4.1.9, § 3 en artikel 5.2.4.1.10, § 4, BTEX, PCB's en minerale olie in artikel 5.2.4.1.7, § 4, 2°, totaal organische koolstof ( « Total Organic Carbon « of « TOC « ) en pH in artikel 5.2.4.1.9, § 4 en gewichtsverlies bij gloeien ( « Loss on Ignition « « LOI « ) en/of TOC in artikel 5.2.4.1.10, § 5, en met beperking van de mogelijke verhoging van de grenswaarde voor TOC in artikel 5.2.4.1.7, § 4, 2° tot twee maal de grenswaarde) aanvaardbaar, indien :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving, en
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de in dit punt voor die specifieke parameters genoemde grenswaarden, op basis van een risicoanalyse geen extra risico voor het milieu zullen opleveren.
```

### flemish-vlarem-ii-1995 p-188d8e25c16e6961d869ba1a (context by lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e)

```text
ART. 5.2.4.1.11. (vanaf 2014-10-04)
Criteria voor ondergrondse opslagplaatsen
Voor het aanvaarden van afvalstoffen in ondergrondse opslagplaatsen dient een veiligheidsbeoordeling van elke specifieke opslagplaats plaats te vinden, zoals deze is gedefinieerd in bijlage 5.2.4.1 bij dit besluit. Aanvaarding van afvalstoffen is alleen toegestaan als ze in overeenstemming zijn met de specifieke veiligheidsbeoordeling.
Op ondergrondse opslagplaatsen voor inerte afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.7 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor niet gevaarlijke afvalstoffen is alleen aanvaarding toegestaan van afvalstoffen die aan de onder artikel 5.2.4.1.8 en artikel 5.2.4.1.9 vermelde criteria voldoen.
Op ondergrondse opslagplaatsen voor gevaarlijke afvalstoffen is aanvaarding van afvalstoffen alleen toegestaan als ze in overeenstemming zijn met de veiligheidsbeoordeling voor deze specifieke opslagplaatsen. In dit geval zijn de onder artikel 5.2.4.1.10 vermelde criteria niet van toepassing. Wel dienen de afvalstoffen te worden onderworpen aan de in punt A beschreven aanvaardingsprocedure.
```

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties
of voor reddingsoperaties; (iii) die bedoeld zijn voor ambulante handel en markten of foren.
(c) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 2 of II of Euronorm 1 of I of zonder gekende Euronorm (0), of met een
benzinemotor die voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0) én die
bedoeld zijn voor ambulante handel en markten of foren.
(d) de motorvoertuigen die vallen onder categorie M of N en die gebruikt worden voor
ceremonieel vervoer.
b. Procedure en voorwaarden
1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone
en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 6 van 10
2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op
geldige wijze een LEZ-toelating aan te vragen, moet:
(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt
onder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt
bij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.
(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’
betaald zijn bij aanvraag.
3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het
```

### ghent-lez-regulation-2026 p-c09e05cc83d7de450a0261d7 (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029)

```text
moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal
de Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de
LEZ-toelating goedgekeurd dan wel afgekeurd werd.
4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding
wordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens
terugbetaald aan de persoon die de betaling verricht heeft.
5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating
gebeurt op eigen risico.
c. Geldigheidsduur van de LEZ-toelating
1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan
door de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die
definitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer
zijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-
toelating zoals vermeld in artikel 4, §3 van dit reglement.
2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een
geldigheidsduur van een week, een maand, vier maanden of een jaar.
3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:
(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor
hetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde
toelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de
```

### ghent-lez-regulation-2026 p-6ac1284ad4d8438556e7d510 (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029)

```text
verlener van de toelating, mits staving van de verplichte vervanging van de
nummerplaat of het attest van aangifte bij de politie van de diefstal.
(b) Bij overlijden van de kentekenhouder is een overdracht van de betaalde toelating naar
een persoon woonachtig op hetzelfde domicilieadres van de overleden kentekenhouder
mogelijk, dit voor hetzelfde voertuig mits het voorleggen van de nodige
stavingsstukken.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 7 van 10
4) De verleende LEZ-toelating komt enkel in aanmerking voor terugbetaling in de gevallen
bepaald in het ‘Retributiereglement voor een lage-emissiezone in Gent’.
5) Elke mogelijke wijziging met betrekking tot het voertuig moet door de titularis van de
nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen of wijzigen van
de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via e-mail) worden
gemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is,
wordt de LEZ-toelating ingetrokken zonder terugbetaling.
d. Vergoeding LEZ-toelating
De retributietarieven worden door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en de
inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen naam en
voor eigen rekening innen.
Toegelaten motorvoertuigen mits LEZ-dagpas
```

### ghent-lez-regulation-2026 p-19493dac4206f7a233a5b8ee (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-dagpas
Alle motorvoertuigen komen in aanmerking voor 12 LEZ-dagpassen per kalenderjaar voor de
betrokken nummerplaat, zonder bijkomende voorwaarden.
b. Procedure en voorwaarden
1) Ongebruikte dagpassen kunnen niet naar het volgende kalenderjaar overgedragen worden.
2) Bij het aankopen van een LEZ-dagpas worden de nummerplaat, de datum van eerste
inschrijving en het land van inschrijving aan Stad Gent bezorgd.
3) De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en
uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
4) De aankoop kan gebeuren via de website van Stad Gent of via het fysiek loket.
c. Geldigheidsduur van de LEZ-dagpas
De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’ en geeft het motorvoertuig waarvoor de LEZ-dagpas
aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-
dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
d. Vergoeding LEZ-dagpas
1) Het retributietarief wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement
voor een lage-emissiezone in Gent’. De tenuitvoerlegging, met inbegrip van de oplegging en
de inning, gebeurt door Stad Gent. Deze zal de retributies voor de LEZ-toelatingen in eigen
```

### ghent-lez-regulation-2026 p-fd080e9fa467cbcbbe8da822 (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
Artikel 6. Sancties (en strafbepalingen)
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
Dit artikel is van toepassing op de niet-toegelaten motorvoertuigen zoals bedoeld in artikel
4 van dit reglement.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 9 van 10
Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke
inning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de
overtreder.
De administratieve geldboete bedraagt 185,00 euro per overtreding.
De Stad Gent kan overeenkomstig artikel 10, §9 van het LEZ-decreet en artikel 7 van het
LEZ-besluit toepassing maken van de onmiddellijk inning.
Indien er zich calamiteiten of bijzondere omstandigheden voordoen op de openbare weg
buiten de lage-emissiezone en er ten gevolge van deze calamiteiten of bijzondere
omstandigheden door de politie of door de stad Gent beslist wordt om het doorgaand
verkeer (verplicht) af te leiden via de lage-emissiezone, zullen de niet-toegelaten
motorvoertuigen - voor zover zij enkel de aangeduide weg volgen en zich niet verder in de
lage-emissiezone begeven - geen administratieve geldboete verschuldigd zijn. De
beboetingsambtenaar zal concreet beoordelen of gebeurtenissen op de openbare weg als
calamiteiten of bijzondere omstandigheden kunnen worden beschouwd in de zin van dit
artikel.
```

### ghent-lez-regulation-2026 p-af5d8bf570f91c4e82604648 (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
Artikel 7. Overgangsbepalingen
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
De bepalingen omtrent de overdraagbaarheid van de LEZ-toelatingen voorzien in artikel 4, §3, c3
van dit reglement zijn reeds van toepassing op dossiers die werden ingediend voor de
inwerkingtreding van deze bepaling.
```

### ghent-lez-regulation-2026 p-61d6c64369202edd54fc51d4 (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a)

```text
Artikel 8. Inwerkingtreding (en duurtijd)
Dit reglement treedt in werking op 1 januari 2020.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 10 van 10
```

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante
(bewijs)stukken over.
3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-
besluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de
kennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement
uitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een
retributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-
emissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of
het fysieke loket.
c. Geldigheidsduur van de LEZ-registratie
1) De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring
(schriftelijk) ervan door de Stad Gent.
2) De registratie is geldig tot de door Stad Gent toegekende einddatum en zolang het
geregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd,
voldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 en 4 van het LEZ-besluit.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 5 van 10
3) Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de
titularis van de nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen
of wijzigen van de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via
e-mail) worden gemeld.
```

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
d. Vergoeding registratie
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos.
2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit
reglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een
lage-emissiezone in Gent’.
Toegelaten motorvoertuigen mits LEZ-toelating
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die
niet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating.
2) Volgende motorvoertuigen komen in aanmerking voor een LEZ-toelating:
(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV;
(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties
van algemeen belang; (ii) die, door of in opdracht van het leger, de politiediensten, de
```

### ghent-lez-regulation-2026 p-acc6e2d6a678bd922c3fa27b (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Reglement voor een
lage-emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019
Bekendgemaakt op 25 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020
Bekendgemaakt op 28 mei 2020 (treedt in werking 15 juni 2020)
```

### ghent-lez-regulation-2026 p-5bb63064e637cce3d78a92bf (cited by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Artikel 4 § 3 a 2) (b) vernietigd door de Raad van State op 1 februari 2022
Gewijzigd in de gemeenteraad van 28 juni 2022
Bekendgemaakt op 29 juni 2022 (treedt in werking 1 juli 2022)
Gewijzigd in de gemeenteraad van 19 december 2023
Bekendgemaakt op 20 december 2023 (treedt in werking 27 april 2024)
Gewijzigd in de gemeenteraad van 26 mei 2025
Bekendgemaakt op 28 mei 2025 (treedt in werking bij ingebruikname van de Verapazbrug zoals
bekendgemaakt op de website van de Stad Gent)
Gewijzigd in de gemeenteraad van 17 december 2025
Bekendgemaakt op 18 december 2025 (treedt in werking op 1 januari 2026)
Inhoudstafel
```

### ghent-lez-regulation-2026 p-bcac6beacbba1065754c7ee0 (context by lk-636f7c24-ed0a-4219-bf08-3df708b81f4a, lk-7b5ff43e-f091-440e-bd14-183269f11029, lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Artikel 1. Doel ................................................................................................................................................................ 1
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-3fafaac3c3276ca2d8722b8b (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§5. Lozing op een openbare riolering is alleen toegestaan als het conform de beste beschikbare technieken niet mogelijk is om zich op een andere manier van dat water te ontdoen. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag bemalingswater niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
De lozing van het bemalingswater veroorzaakt geen wateroverlast voor derden.
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (cited by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (context by lk-bdd426a5-aed7-4e8d-bca6-57e3ae16156a, lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### ghent-lez-regulation-2026 p-f8beee6ec9ab61f9a8c635c7 (context by lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Artikel 1. Doel
De Stad Gent voert in toepassing van de toepasselijke regelgeving inzake lage-emissiezones, op 1
januari 2020 een lage-emissiezone in op haar grondgebied. De invoering van de lage-emissiezone, de
lokale toelatingsvoorwaarden, de overtredingen en sancties zijn vastgelegd in het gemeentelijk
reglement voor een lage-emissiezone in Gent.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 1 van 10
```

### ghent-lez-regulation-2026 p-3bbfd3e14c9f560ae45554c7 (cited by lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Artikel 2. Definities
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
In dit reglement hebben de onderstaande termen de ernaast vermelde betekenis.
Lage-emissiezone (LEZ): een lage-emissiezone (afgekort LEZ) is een zone waarin voor de leefbaarheid,
in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een
selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die
voertuigen veroorzaakte milieuhinder.
LEZ-decreet: het “Decreet betreffende lage-emissiezones" van 27 november 2015 en latere
wijzigingen van dit decreet.
LEZ-besluit: het “Besluit van de Vlaamse regering betreffende lage-emissiezones” van 26 februari
2016 en latere wijzigingen van dit besluit.
LEZ-registratie:
- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over
deze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;
- de registratie bij de stad met het oog op het bekomen van een aanpassing van de
emissienorm, de categorie of het brandstoftype van het voertuig in de LEZ-databank
overeenkomstig artikel 2, §5 van het LEZ-besluit.
Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden.
```

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (context by lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5
en artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het
betreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.
De laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,
b, 3) van dit reglement.
LEZ-toelating: een betalende tijdelijke toelating die een specifiek motorvoertuig toegang verschaft
tot de LEZ. De retributietarieven zijn opgenomen in het ‘Retributiereglement voor een lage-
emissiezone in Gent’.
LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-
emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en
met 6.00 uur van de kalenderdag nadien. De retributietarieven zijn opgenomen in het
‘Retributiereglement voor een lage-emissiezone in Gent’.
LEZ-databank: de in artikel 5 van het LEZ-decreet bedoelde databank waarin de gegevens
noodzakelijk voor het toezicht op de LEZ-reglementering worden verzameld.
LEZ-toezichthouder: de instantie of personeelsleden ervoor bevoegd om toezicht uit te oefenen op
de naleving van de LEZ-reglementering en om de overtredingen van die reglementering in een verslag
van vaststelling op te nemen. De Vlaamse Regering kan nadere regels betreffende de vorm en de
inhoud van het verslag van vaststelling bepalen.
Beboetingsambtenaar: De persoon die belast is met het opleggen van de administratieve geldboete
en die hiertoe aangesteld is door de gemeenteraad.
```

### ghent-lez-regulation-2026 p-a9661e9ce4d5372a45f7a01f (context by lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
Artikel 4. Regels
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
Toegelaten motorvoertuigen zonder bijkomende formaliteiten
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 4 van 10
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel
2 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde
dat zij niet onderworpen zijn aan de registratieplicht zoals bedoeld in artikel 4 van het LEZ-
besluit.
Toegelaten motorvoertuigen mits LEZ-registratie.
a. Motorvoertuigen die zich dienen te registreren
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in
```

### ghent-lez-regulation-2026 p-09474fae78369be42f8722ff (cited by lk-d47c3c61-802b-43e1-b15d-64c72a44be21)

```text
artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht
moeten registreren. Deze verplichting vervalt indien a.d.h.v. open data, bilaterale
overeenkomsten en/of akkoorden de correcte nodige technische voertuiggegevens en/of
persoonsgegevens beschikbaar zijn.
b. Procedure en voorwaarden
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
1) De registratie moet ten laatste de kalenderdag na het betreden van de lage-emissiezone
uitgevoerd zijn.
2) De registratie kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een
motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende
motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (context by lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7ee5286c659bd263c4a4e843 (cited by lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:
1° een vleugelradmeter of meter met schroef van het Woltman type;
2° een dynamische turbinemeter;
3° een elektromagnetische meter;
4° een ultrasone meter;
5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
```

### flemish-vlarem-ii-1995 p-f0d19b57d60b06f9c4398ba1 (context by lk-fbb90ab0-1e1b-48d1-8452-4bcf1d9ab7b4)

```text
§ 2. ...
```

