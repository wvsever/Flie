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

## lk-1b766a60-1bdd-49cf-b54f-7617c7038741

- inputSha256: `b631c83fb7fde36c777904ead77403ae0e5f264b072ce0fe080416279f3db0a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (context), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (cited), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1aa54fe1b57e83edc3294d53 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-738c0b6bfb58582ed58ae2a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4382f18c7a06180f368ce9db (context), flemish-dabm-decree-1995/p-f78b3ee15b37d1454c124823 (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (cited), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1b766a60-1bdd-49cf-b54f-7617c7038741","kind":"obligation","title":"VLAREM II art. 2.3.1bis/1, third paragraph (version from 21 January 2011; section 2.3.1bis, environmental quality standards for water sediments): the Flemish Government evaluates the environmental quality standards at regular intervals and at least when the river basin management plans are revised, and adjusts them where appropriate, as provided in art. 2.2.3, § 4, of the decree of 5 April 1995 (DABM)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"ART. 2.3.1bis/1. (vanaf 2011-01-21)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"2.3.1bis/1. (21/01/2011 - ...)"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-bae0fcdf3ef16f734e8ffc04","quote":"§ 4. De Vlaamse regering evalueert en herziet zo nodig op gezette tijden de milieukwaliteitsnormen evenals de gebieden waarvoor bijzondere milieukwaliteitsnormen zijn vastgesteld."}],"actor":{"text":"Flemish Government.","evidenceIds":["e1"]},"action":{"text":"Evaluates the environmental quality standards for water sediments and adjusts them where appropriate.","evidenceIds":["e1","e3","e5"]},"timing":[{"text":"At regular intervals and at least when the river basin management plans are revised.","evidenceIds":["e1"]},{"text":"Article version from 21 January 2011, listed with no end date in the Codex copy of 13 December 2026 (21/01/2011 - ...).","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists art. 2.3.1bis/1 from 21 January 2011 with no end date; force rests on that consolidation, and the Official Gazette texts were not read.","A task of the Flemish Government; it places no duty on a company or a person assessing water sediments. The dates of the river basin management plan revisions are not stated in this text and were not looked up.","The status of the guideline values (first and second paragraphs) is lk-2337827a-fa00-4e06-97ef-eff42185c73f.","LR5 improvement 2026-12-25: created from the third paragraph of art. 2.3.1bis/1; DABM art. 2.2.3, § 4, and the section heading were added as evidence.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23094e71-cba3-420e-b667-b22bb8d51c27","evidenceIds":["e1"],"note":"Successor for the third paragraph of art. 2.3.1bis/1, from the same archived text."}]}
```

## lk-1f30ead0-ad14-4960-b144-4017b8d51c1f

- inputSha256: `49c42171a33d2dc0888ffa26e5bed2056620f4b3bb29a65f321dc59966439440`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0738024aea3cd3244d4e5b0 (context), flemish-vlarem-ii-1995/p-1f30ead0ad14996071444017 (cited), flemish-vlarem-ii-1995/p-5a1087e678330f8392145bde (context), flemish-vlarem-ii-1995/p-e0aef514b6026299a0c0026b (context), flemish-vlarem-ii-1995/p-5af6cfb3d03e79ae17c7e034 (cited), flemish-vlarem-ii-1995/p-303e22ebaae68b0d9f36b0b8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-945987c178061e6f5023bffc (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-3f4dac1c096c19567b1e9141 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1ee20e5ed501a245ef32253b (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-3ad3ae279e34634dac9acb3b (context), flemish-vlarem-ii-1995/p-02d6e8b8c0f9bd5b919c4436 (context), flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (cited), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f30ead0-ad14-4960-b144-4017b8d51c1f","kind":"prohibition","title":"VLAREM II art. 5.41.1.5, § 4 (chapter 5.41 textile, installations in rubric 41 of the classification list): process baths containing brominated flame retardants or antimony may not be discharged","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f30ead0ad14996071444017","versionStart":"2009-03-01","quote":"§ 4. Procesbaden met broomhoudende vlamvertragers of antimoon mogen niet worden geloosd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5af6cfb3d03e79ae17c7e034","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-3f4dac1c096c19567b1e9141","quote":"HOOFDSTUK 5.41. TEXTIEL"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-1ee20e5ed501a245ef32253b","quote":"5.41.1.5. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d2a5e9be407513beec617d45","versionStart":"2009-03-01","quote":"ART. 5.41.1.5. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation in rubric 41 of the classification list (chapter 5.41, textile; art. 5.41.1.1); the paragraph itself names no addressee.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Does not discharge process baths that contain brominated flame retardants or antimony.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under rubric 41 of the classification list, to which chapter 5.41 applies (art. 5.41.1.1).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 5.41.1.5 in the version from 1 March 2009; the Codex copy of 13 December 2026 lists that version with no end date (01/03/2009 - ...).","evidenceIds":["e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording; force rests on that consolidation, and the Official Gazette texts were not read. Art. 5.41.1.1 carries no start date in either copy.","The classification list (rubric 41) was not read, so which textile activities fall under rubric 41 is not stated here. The environmental permit may set other or additional conditions.","Art. 5.41.1.5, §§ 1 to 3 (limiting environmentally hazardous substances, the substitution list and the banned substances) are separate records: lk-48bcf631-5399-4706-a791-82abc9e62d12, lk-df5211b6-97bf-4147-a795-cc1bc9e62d13 and lk-d0738024-aea3-4d32-a4d4-e5b0c9e62d14.","LR5 improvement 2026-12-25: the scope article 5.41.1.1 (rubric 41), the chapter heading and the current-version entry of the Codex copy were added; actor, title and condition are limited to installations in rubric 41.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2004d9b3-c754-40de-aca5-6af1a7c49b23

- inputSha256: `607dfbb4889d242b115914b2c2c4a5921670471160fe5d4a80a7dac7508d76bd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (context), flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (cited), flemish-vlarem-ii-1995/p-ca022fc51bd765aac53b02b3 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2017aed61506e6027dc736dd (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1d30507da1cb9fc087cb820c (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (context), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (cited), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2004d9b3-c754-40de-aca5-6af1a7c49b23","kind":"obligation","title":"VLAREM II art. 6.5.3.4 (chapter 6.5, private heating-oil storage installations whose tank holds less than 5,000 kg; section 6.5.3, installations with underground tanks): where there is a risk that immersion in (ground)water lifts the tank, the tank is fixed firmly and rigidly to a foundation or ballast heavier than the greatest possible upward force","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2004d9b3c754b0decca56af1","versionStart":"2009-03-01","quote":"Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"6.5.3.4. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2004d9b3c754b0decca56af1","versionStart":"2009-03-01","quote":"ART. 6.5.3.4. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c947bf759a4d40ece351b1a","versionStart":"2025-01-01","quote":"Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."}],"actor":{"text":"Whoever places a private heating-oil storage installation with an underground tank under chapter 6.5 (art. 6.5.1.1); the article names no addressee, and the installation is placed under the supervision of a recognised technician or an environmental expert in the discipline of containers for gases or dangerous substances (art. 6.5.4.1).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Fixes the tank firmly and rigidly to a foundation or ballast whose weight exceeds the greatest upward force that can occur.","evidenceIds":["e1"]},"conditions":[{"text":"Private storage installation whose heating-oil tank holds less than 5,000 kg, serving the heating of an immovable property used mainly as a dwelling (art. 6.5.1.1), with an underground tank (section 6.5.3).","evidenceIds":["e2","e3"]},{"text":"There is a risk that the tank is lifted by immersion in (ground)water.","evidenceIds":["e1"]}],"exceptions":[{"text":"For existing tanks, meaning tanks first filled before 1 August 1995, the provisions of chapter 6.5 on ban and/or distance rules and on construction and installation methods do not apply; a tank that replaces an existing tank must meet the chapter except for the ban and/or distance rules (art. 6.5.7.1). Whether the anchorage rule is such an installation-method provision is a reading of the text.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 6.5.3.4 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); arts. 6.5.1.1, 6.5.4.1 and 6.5.7.1 in the version from 1 January 2025.","evidenceIds":["e4","e5","e2","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists the section heading quoted; force rests on that consolidation, and the Official Gazette texts were not read.","Heating-oil tanks outside chapter 6.5 (for example classified storage of rubric 6.4 or 17) fall under other provisions that are not covered here. Art. 6.5.3.1 (permitted tank types buried directly in the ground or placed in a pit) and art. 6.5.3.3 (distances) were read and are not claimed here; annex 5.17.2 and the codes of good practice were not read.","LR5 improvement 2026-12-25: the scope article 6.5.1.1 (private heating-oil tanks under 5,000 kg for mainly residential heating), the section heading on underground tanks, the supervised placement (art. 6.5.4.1) and the existing-tank exception (art. 6.5.7.1) were added; the title and actor no longer state a rule for any tank.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d

- inputSha256: `79c4ee2b50bec8f810b496fbaab3a3926cac68bdaee4898bc4a9dfce8d7d64df`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d552c45d03d3b6d875316c0a (context), flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (cited), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-782ce479f1ad7ea19f0ab8f4 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-e7fb8ed43c6d5f0885c7a6f8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d87f0afa2dd79037ba300f82 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4962dfceb61566bdb09628e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2120cfb3-6ecb-476a-ba64-ad80b8d51c1d","kind":"obligation","title":"VLAREM II art. 5.9.11.1 (chapter 5.9 animals, section 5.9.11 additional conditions on manure treatment and/or processing at stables): the operator keeps a register of the manure treatment and/or processing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2120cfb36ecbd76aaa64ad80","versionStart":"2009-03-01","quote":"De exploitant houdt een register bij van de mestbewerking en/of mestverwerking."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-e7fb8ed43c6d5f0885c7a6f8","quote":"[Afdeling 5.9.11. Bijkomende voorwaarden met betrekking tot mestbewerking en/of mestverwerking bij stallen (ing. B.V.R. 19 september 2003, art. 19)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-d87f0afa2dd79037ba300f82","quote":"5.9.11.1. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2120cfb36ecbd76aaa64ad80","versionStart":"2009-03-01","quote":"ART. 5.9.11.1. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation to which chapter 5.9 applies (subrubrics 9.1 to 9.9 of the classification list and the animal-manure stores of subrubric 28.2 attached to them; art. 5.9.1.1) where manure is treated and/or processed at the stables (section 5.9.11).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keeps a register of the manure treatment and/or processing.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under chapter 5.9 (art. 5.9.1.1).","evidenceIds":["e2"]},{"text":"Manure is treated and/or processed at the stables (section 5.9.11).","evidenceIds":["e3"]}],"timing":[{"text":"Art. 5.9.11.1 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); scope article 5.9.1.1 in the version from 26 November 2022.","evidenceIds":["e4","e5","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists the section heading quoted; force rests on that consolidation, and the Official Gazette texts were not read.","The article does not state the content, form or retention period of the register. Manure treatment or processing outside chapter 5.9 (for example a stand-alone installation under another rubric) is not covered here; chapter 5.28 was not read for this record. Art. 5.9.11.2 refers manure processing and treatment installations to arts. 5.28.3.4.2 and 5.28.3.5.1 to 5.28.3.5.3; those were not read.","LR5 improvement 2026-12-25: the scope article 5.9.1.1 and the heading of section 5.9.11 were added; the actor is limited to installations under chapter 5.9 that treat or process manure at the stables.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02

- inputSha256: `6f19bc84719b2f419915b87271ef5958812e1fad9fadb74aa31b01993bb03e01`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-53fc571570c220c1f8f84a0f (cited), flemish-vlarem-ii-1995/p-220ba3edd12c3a323fa017a2 (cited), flemish-vlarem-ii-1995/p-31a049f4069572aeab43f106 (context), flemish-vlarem-ii-1995/p-77af8bae1566e4b42304d689 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d5ef29c001d02b8e978882a9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-0957185b5815d68252349708 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-f3f1a437051261009d9bab88 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-91bb5c46ea90bfa2e54bfab1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02","kind":"prohibition","title":"VLAREM II art. 5.32.6.3 (section 5.32.6 model aircraft, installations in subrubric 32.6 of the classification list): all activities with model aircraft are prohibited in the nature and forest areas meant in the royal decree of 28 December 1972 on regional plans, the forest decree of 13 July 1990 and the act of 12 July 1973 on nature conservation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-220ba3edd12c3a323fa017a2","quote":"Alle activiteiten met modelvlieg­tuigen zijn ­verboden in na­tuur- en bosgebieden zoals be­doeld in het ko­ninklijk besluit van 28 december 1972 betreffen­de de inrichting en de toepas­sing van de ontwerp-ge­west­plannen en gewestplannen, in het bosdecreet van 13 juli 1990 en in de wet van 12 juli 1973 op het na­tuur­behoud."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53fc571570c220c1f8f84a0f","quote":"De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-0957185b5815d68252349708","quote":"Afdeling 5.32.6. Modelvliegtuigen"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f3f1a437051261009d9bab88","quote":"5.32.6.3. (... - ...)"}],"actor":{"text":"Operator of an installation in subrubric 32.6 of the classification list (section 5.32.6, model aircraft; art. 5.32.6.1); the article names no addressee.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Carries out no activity with model aircraft of the installation in the nature and forest areas meant in the royal decree of 28 December 1972, the forest decree of 13 July 1990 and the act of 12 July 1973 on nature conservation.","evidenceIds":["e1"]},"conditions":[{"text":"The installation falls under subrubric 32.6 of the classification list (art. 5.32.6.1).","evidenceIds":["e2","e3"]}],"timing":[{"text":"No start date: the archived consolidation shows art. 5.32.6.3 without a version date, and the Codex copy of 13 December 2026 lists it as '(... - ...)', with no end date.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording; force rests on that consolidation, and the Official Gazette texts were not read. The start date of arts. 5.32.6.1 and 5.32.6.3 is unknown.","The royal decree of 28 December 1972, the forest decree of 13 July 1990 and the act of 12 July 1973 on nature conservation are not archived, so which areas are covered today is unknown. The classification list (subrubric 32.6) was not read. Model aircraft or drones flown outside a classified installation, and aviation rules, are not covered here.","Art. 5.32.6.2 (class 2 model-aircraft activities banned from 19:00 to 07:00) is a separate record, lk-02d6e8b8-c0f9-4d5b-a19c-4436a7c49b1e.","LR5 improvement 2026-12-25: the scope article 5.32.6.1 (subrubric 32.6) and the section heading were added; actor, title and condition are limited to such installations, and the unread area instruments are recorded as unknown.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-23094e71-cba3-420e-b667-b22bb8d51c27

- inputSha256: `4a213f0d7a18d548a41d94209d3e4dc4248b20ecbd9728584b7b13bcf79920de`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (context), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (cited), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23094e71-cba3-420e-b667-b22bb8d51c27","kind":"definition","title":"Water sediment guideline values and remediation distinction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."}],"actor":{"text":"Party assessing water sediment quality","evidenceIds":["e1","e2","e3"]},"action":{"text":"Treat referenced guideline values as environmental quality objectives to achieve or maintain as far as possible, not as soil remediation criteria or objectives; Flemish Government evaluates and where appropriate adjusts standards.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Review at least when river basin management plans are revised.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","LR5 improvement 2026-12-25: split by paragraph into lk-2337827a-fa00-4e06-97ef-eff42185c73f (first and second paragraphs: the guideline values in annex 2.3.1bis are the basic environmental quality standards for water sediments and are not soil-remediation criteria or objectives) and lk-1b766a60-1bdd-49cf-b54f-7617c7038741 (third paragraph: the Flemish Government evaluates and where appropriate adjusts the standards); the paragraphs have different addressees and only the third has a timing. The original text is kept for history."],"lifecycle":{"state":"SPLIT","reason":"Split by paragraph: paragraphs 1 and 2 of art. 2.3.1bis/1 fix the status of the water-sediment guideline values, paragraph 3 is an evaluation task of the Flemish Government with its own timing.","successorIds":["lk-2337827a-fa00-4e06-97ef-eff42185c73f","lk-1b766a60-1bdd-49cf-b54f-7617c7038741"]}}
```

## lk-2337827a-fa00-4e06-97ef-eff42185c73f

- inputSha256: `b99f684e7eaf34882cc308d1139c3cab3da5df5351e9ddf51603e879d4ece415`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3d40c90cd82269f0c755a94 (context), flemish-vlarem-ii-1995/p-23094e71cba3420ea667b22b (cited), flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-1aa54fe1b57e83edc3294d53 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-738c0b6bfb58582ed58ae2a8 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-4382f18c7a06180f368ce9db (context), flemish-dabm-decree-1995/p-bae0fcdf3ef16f734e8ffc04 (context), flemish-dabm-decree-1995/p-81dafd99be0255975f368b79 (cited), flemish-dabm-decree-1995/p-e68143a872cbf8ec79cb7720 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2337827a-fa00-4e06-97ef-eff42185c73f","kind":"definition","title":"VLAREM II art. 2.3.1bis/1, first and second paragraphs (version from 21 January 2011; section 2.3.1bis, environmental quality standards for water sediments): the guideline values meant in art. 2.2.4 of the decree of 5 April 1995 (DABM) and set out in annex 2.3.1bis are the basic environmental quality standards for water sediments; they set the environmental quality level to be reached or maintained as far as possible and are neither a remediation criterion nor a remediation objective under the soil decree of 27 October 2006","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-23094e71cba3420ea667b22b","versionStart":"2011-01-21","quote":"ART. 2.3.1bis/1. (vanaf 2011-01-21)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"[Afdeling 2.3.1bis Milieukwaliteitsnormen voor waterbodems (ing. BVR 21 mei 2010, art. 7)]"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-738c0b6bfb58582ed58ae2a8","quote":"2.3.1bis/1. (21/01/2011 - ...)"},{"id":"e6","sourceId":"flemish-dabm-decree-1995","passageId":"p-81dafd99be0255975f368b79","quote":"Richtwaarden bepalen het milieukwaliteitsniveau dat zoveel mogelijk moet worden bereikt of gehandhaafd."}],"actor":{"text":"No addressee: the paragraphs fix the status of the guideline values for water sediments (Title II, chapter 2.3, environmental quality standards).","evidenceIds":["e1","e4"]},"action":{"text":"The guideline values in annex 2.3.1bis apply as the basic environmental quality standards for water sediments; they set the environmental quality level to be reached or maintained as far as possible and do not apply as a remediation criterion or remediation objective under the soil decree of 27 October 2006.","evidenceIds":["e1","e2","e6"]},"timing":[{"text":"Article version from 21 January 2011, listed with no end date in the Codex copy of 13 December 2026 (21/01/2011 - ...).","evidenceIds":["e3","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which holds the same wording and lists art. 2.3.1bis/1 from 21 January 2011 with no end date; force rests on that consolidation, and the Official Gazette texts were not read.","The values of annex 2.3.1bis were not read (the Codex copy lists annex 2.3.1bis/1 in a version from 22 May 2023). Which remediation criteria or objectives apply to water sediments under the soil decree of 27 October 2006 is not covered here; that decree was not read for this record.","The evaluation task of the Flemish Government in the third paragraph is lk-1b766a60-1bdd-49cf-b54f-7617c7038741.","LR5 improvement 2026-12-25: created from the first and second paragraphs of art. 2.3.1bis/1; DABM art. 2.2.4 (meaning of guideline values) and the section heading were added as evidence.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-23094e71-cba3-420e-b667-b22bb8d51c27","evidenceIds":["e1","e2"],"note":"Successor for the first and second paragraphs of art. 2.3.1bis/1, from the same archived text."}]}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b08

- inputSha256: `76c8b4dc026974fdea15082eab3c8c334838c87e6767af7cd7dee6b40c6442da`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (cited), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-356339e7db841da8fc21be10 (cited), flemish-vlarem-ii-1995/p-56c3bdc57df0cc3b765c7968 (cited), flemish-vlarem-ii-1995/p-da9b07ef7dad6dc62b77e76b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-436ca262862464e6038104ac (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e1ff4e96fbc29c823ef3fc2 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-00c3228a071f744d1f7de522 (context), flemish-vlarem-ii-1995/p-97435bf480afdf89f06e5804 (context), flemish-vlarem-ii-1995/p-054c2c42b0d559d89f1089df (cited), flemish-vlarem-ii-1995/p-fefde44a994123bf9ab28f43 (context), flemish-vlarem-ii-1995/p-1f98becfea94d2a5dd5b7a33 (context), flemish-vlarem-ii-1995/p-381c7dbe6281b0b164472406 (cited), flemish-vlarem-ii-1995/p-feebab69179e9f13fd57a3ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b08","kind":"threshold","title":"VLAREM II annex 4.4.5, part B, II (counted-fibre method for asbestos emissions to air), point 6.1: airtightness tests are carried out over the whole sampling line, with the sampling head carefully sealed and the sampling pump running; the leakage may not exceed 1% of the normal sampling flow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-304fc4986021f55039ae74ac","quote":"II. Telbare-vezelmethode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-356339e7db841da8fc21be10","quote":"B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-56c3bdc57df0cc3b765c7968","quote":"BIJLAGE 4.4.5. (vanaf )"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9e1ff4e96fbc29c823ef3fc2","quote":"BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-054c2c42b0d559d89f1089df","versionStart":"2019-10-01","quote":"Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-381c7dbe6281b0b164472406","versionStart":"2019-10-01","quote":"§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld."}],"actor":{"text":"Laboratory recognised for air measurements, or the operator, carrying out an asbestos emission measurement by the counted-fibre method (art. 4.4.4.2, §§ 2 and 4; annex 4.4.5, B, II).","evidenceIds":["e6","e7","e2"]},"action":{"text":"Carries out airtightness tests over the whole sampling line so that leaks cause no measurement errors, sealing the sampling head carefully and putting the sampling pump into operation.","evidenceIds":["e1"]},"conditions":[{"text":"The counted-fibre method of annex 4.4.5, part B, II, is used for the measurement of asbestos emissions; art. 4.4.4.2, § 2, requires either the gravimetric or the counted-fibre method of annex 4.4.5.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"An air sample is taken from a duct through which asbestos dust is emitted and passed through a filter, and the asbestos fibres retained on the filter are counted.","evidenceIds":["e8"]}],"quantities":[{"text":"Leak loss must not exceed 1% of the normal sampling flow.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which titles annex 4.4.5 'Lucht: monstername en analysemethode asbest' and holds the same wording; the annex carries no start date in either copy ('vanaf ' blank; '(... - ...)'). Force rests on that consolidation, and the Official Gazette texts were not read.","The passage ID is a generated text range of annex 4.4.5, part B, II, points 6 to 9; the article label 'Art. 2.3.7.9.1' in the generated passage index is an extraction artefact and not the provision. The annex refers to 'de richtlijn' and to Directive 83/477/EEC, which were not read. Art. 4.4.1.1 (scope of chapter 4.4) appears only as '...' in the archived copies.","The annex concerns asbestos emissions to air from a duct; workplace exposure or ambient measurements are not covered here.","The gravimetric method has the same leak test with the same limit (annex 4.4.5, part B, I, point 7.1); it is not proposed separately.","LR5 improvement 2026-12-25: the annex, its part B, II (counted-fibre method) and art. 4.4.4.2, § 2 (choice of method) and § 4 (who measures) were added as evidence; the title, actor and conditions now name the annex and the method.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-26697241-2698-43d3-ade2-bc06a7c49b09

- inputSha256: `b48a23b2b27dacd45e48480a7c48a3f688d0d246bc93c312e5c04cfd0c8d5aa2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-304fc4986021f55039ae74ac (cited), flemish-vlarem-ii-1995/p-26697241269883d3ade2bc06 (cited), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-356339e7db841da8fc21be10 (cited), flemish-vlarem-ii-1995/p-56c3bdc57df0cc3b765c7968 (cited), flemish-vlarem-ii-1995/p-da9b07ef7dad6dc62b77e76b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-436ca262862464e6038104ac (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-9e1ff4e96fbc29c823ef3fc2 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-00c3228a071f744d1f7de522 (context), flemish-vlarem-ii-1995/p-97435bf480afdf89f06e5804 (context), flemish-vlarem-ii-1995/p-054c2c42b0d559d89f1089df (cited), flemish-vlarem-ii-1995/p-fefde44a994123bf9ab28f43 (context), flemish-vlarem-ii-1995/p-1f98becfea94d2a5dd5b7a33 (context), flemish-vlarem-ii-1995/p-381c7dbe6281b0b164472406 (cited), flemish-vlarem-ii-1995/p-feebab69179e9f13fd57a3ba (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26697241-2698-43d3-ade2-bc06a7c49b09","kind":"threshold","title":"VLAREM II annex 4.4.5, part B, II (counted-fibre method for asbestos emissions to air), point 6.3: the sampling duration depends on the process type and the size of the sampling nozzle, must be long enough for the filter to collect 100 to 600 countable asbestos fibres per mm² and must be representative of the whole process monitored","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-304fc4986021f55039ae74ac","quote":"II. Telbare-vezelmethode"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-356339e7db841da8fc21be10","quote":"B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-56c3bdc57df0cc3b765c7968","quote":"BIJLAGE 4.4.5. (vanaf )"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-9e1ff4e96fbc29c823ef3fc2","quote":"BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-054c2c42b0d559d89f1089df","versionStart":"2019-10-01","quote":"Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-381c7dbe6281b0b164472406","versionStart":"2019-10-01","quote":"§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26697241269883d3ade2bc06","quote":"Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld."}],"actor":{"text":"Laboratory recognised for air measurements, or the operator, carrying out an asbestos emission measurement by the counted-fibre method (art. 4.4.4.2, §§ 2 and 4; annex 4.4.5, B, II).","evidenceIds":["e6","e7","e2"]},"action":{"text":"Chooses a sampling period long enough for the sampling filter to collect 100 to 600 countable asbestos fibres per mm² and representative of the whole process monitored.","evidenceIds":["e1"]},"conditions":[{"text":"The counted-fibre method of annex 4.4.5, part B, II, is used for the measurement of asbestos emissions; art. 4.4.4.2, § 2, requires either the gravimetric or the counted-fibre method of annex 4.4.5.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"An air sample is taken from a duct through which asbestos dust is emitted and passed through a filter, and the asbestos fibres retained on the filter are counted.","evidenceIds":["e8"]},{"text":"The duration depends on the type of process monitored and the size of the sampling nozzle.","evidenceIds":["e1"]}],"quantities":[{"text":"100–600 countable asbestos fibres per square millimetre.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which titles annex 4.4.5 'Lucht: monstername en analysemethode asbest' and holds the same wording; the annex carries no start date in either copy ('vanaf ' blank; '(... - ...)'). Force rests on that consolidation, and the Official Gazette texts were not read.","The passage ID is a generated text range of annex 4.4.5, part B, II, points 6 to 9; the article label 'Art. 2.3.7.9.1' in the generated passage index is an extraction artefact and not the provision. The annex refers to 'de richtlijn' and to Directive 83/477/EEC, which were not read. Art. 4.4.1.1 (scope of chapter 4.4) appears only as '...' in the archived copies.","The annex concerns asbestos emissions to air from a duct; workplace exposure or ambient measurements are not covered here.","Under the gravimetric method the duration rule differs: the period must collect enough material for weighing (annex 4.4.5, part B, I, point 7.3).","LR5 improvement 2026-12-25: the annex, its part B, II (counted-fibre method) and art. 4.4.4.2, § 2 (choice of method) and § 4 (who measures) were added as evidence; the title, actor and conditions now name the annex and the method.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-e3d40c90cd82269f0c755a94 (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-23094e71-cba3-420e-b667-b22bb8d51c27, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.3.1.2. (vanaf 2011-01-21)
De basismilieukwaliteitsnormen, vermeld in artikel 2.3.1.1, gelden ook voor de oppervlaktewateren vermeld in afdeling 2.3.2, 2.3.3, 2.3.4 en 2.3.5, als ze de voor die wateren geldende, bijzondere milieukwaliteitsnormen aanvullen of verstrengen.
```

### flemish-vlarem-ii-1995 p-23094e71cba3420ea667b22b (cited by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-23094e71-cba3-420e-b667-b22bb8d51c27, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.3.1bis/1. (vanaf 2011-01-21)
Als basismilieukwaliteitsnormen voor waterbodems gelden de richtwaarden, vermeld in artikel 2.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, opgenomen in bijlage 2.3.1bis.
De richtwaarden bepalen het milieukwaliteitsniveau dat zo veel mogelijk moet worden bereikt of gehandhaafd. Ze gelden niet als saneringscriterium, noch als saneringsdoel als vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming.
De Vlaamse Regering zal op gezette tijden en minstens bij de herziening van de stroomgebiedbeheerplannen de milieukwaliteitsnormen evalueren en in voorkomend geval aanpassen, zoals bepaald in artikel 2.2.3, § 4, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarem-ii-1995 p-a5b2d4253c9ab4500d4cfbaf (context by lk-1b766a60-1bdd-49cf-b54f-7617c7038741, lk-23094e71-cba3-420e-b667-b22bb8d51c27, lk-2337827a-fa00-4e06-97ef-eff42185c73f)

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

### flemish-vlarem-ii-1995 p-e0aef514b6026299a0c0026b (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
ART. 5.39.0.2. (vanaf )
Onverminderd de voorschriften van het Koninklijk Besluit van 18 oktober 1991 betreffende de stoomtoestellen met betrekking tot de arbeidsveiligheid dienen de stoomtoestellen te beantwoorden aan de volgende voorschriften:
1° de toestellen en hun toebehoren zijn gebouwd volgens een code van goede praktijk, en weerstaan aan de mechani-sche, thermische of chemische invloeden die zij bij het gebruik kunnen ondergaan; dit wordt bevestigd door een attest afgeleverd door een milieudeskundige erkend in de discipline toestellen en installaties onder druk, een bevoegd persoon of door de constructeur; in deze attesten wordt ondubbelzinnig verklaard dat de toestellen veilig kunnen gebruikt worden binnen de door de exploitant vooropgestelde bedrijfsomstandigheden;
2° de stoomtoestellen dienen derwijze opgesteld dat het gevaar voor de buurt tot een minimum wordt beperkt;
3° het gebruik van de toestellen en hun toebehoren gebeurt op een wijze dat geen gevaar of overdreven hinder door uitwasemingen, stof, reuk, geluid of trillingen ontstaat.
```

### flemish-vlarem-ii-1995 p-5af6cfb3d03e79ae17c7e034 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
ART. 5.41.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 41 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-303e22ebaae68b0d9f36b0b8 (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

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

### flemish-vlarem-ii-1995 p-02d6e8b8c0f9bd5b919c4436 (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
ART. 5.32.6.2. (vanaf 2009-03-01)
Onverminderd de bepalingen van hoofdstuk 4.5 zijn alle in de tweede klasse ingedeelde activiteiten met modelvliegtuigen verboden vanaf 19 uur tot 7 uur.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (cited by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (context by lk-1f30ead0-ad14-4960-b144-4017b8d51c1f)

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

### flemish-vlarem-ii-1995 p-53fc571570c220c1f8f84a0f (cited by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.32.6.1. (vanaf )
De bepalingen van deze afdeling zijn van toepas­sing op de inrich­tin­gen bedoeld in subru­briek 32.6 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-220ba3edd12c3a323fa017a2 (cited by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.32.6.3. (vanaf )
Alle activiteiten met modelvlieg­tuigen zijn ­verboden in na­tuur- en bosgebieden zoals be­doeld in het ko­ninklijk besluit van 28 december 1972 betreffen­de de inrichting en de toepas­sing van de ontwerp-ge­west­plannen en gewestplannen, in het bosdecreet van 13 juli 1990 en in de wet van 12 juli 1973 op het na­tuur­behoud.
```

### flemish-vlarem-ii-1995 p-31a049f4069572aeab43f106 (context by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.33.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 33 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-77af8bae1566e4b42304d689 (context by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
ART. 5.32.3.9. (vanaf )
Maatregelen tegen lawaai
Onvermin­derd de bepalingen van hoofdstuk 4.5. dienen de nodige maatre­gelen getroffen om te belet­ten dat het gerucht dat uit de zaal voortkomt de buren kan hin­deren.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d5ef29c001d02b8e978882a9 (context by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
5.32.3.10.
5.32.3.10. (01/10/2019 - ...)
Afdeling 5.32.4 Bijzondere voorschriften ten aan¬zien van schouwburgen, variététheaters en feestzalen, met een speelruimte langs boven of langs onder uitgerust met mechanische toestellen
5.32.4.1.
5.32.4.1. (04/10/2014 - ...)
5.32.4.2.
5.32.4.2. (04/10/2014 - ...)
Afdeling 5.32.5. Bijzondere voorschriften ten aanzien van bioscopen waar ontvlambare films afgedraaid worden
5.32.5.1.
5.32.5.1. (04/10/2014 - ...)
5.32.5.2.
5.32.5.2. (04/10/2014 - ...)
5.32.5.3.
5.32.5.3. (04/10/2014 - ...)
5.32.5.4.
5.32.5.4. (04/10/2014 - ...)
5.32.5.5.
5.32.5.5. (04/10/2014 - ...)
5.32.5.6.
5.32.5.6. (04/10/2014 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0957185b5815d68252349708 (cited by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
5.32.5.7.
5.32.5.7. (04/10/2014 - ...)
5.32.5.8.
5.32.5.8. (04/10/2014 - ...)
5.32.5.9.
5.32.5.9. (04/10/2014 - ...)
5.32.5.10.
5.32.5.10. (04/10/2014 - ...)
5.32.5.11.
5.32.5.11. (04/10/2014 - ...)
5.32.5.12.
5.32.5.12. (04/10/2014 - ...)
[Afdeling 5.32.5bis. Digitale bioscopen (ing. BVR 17 januari 2014, art. 2, I: 22 februari 2014)]
5.32.5bis.0.
5.32.5bis.0. (04/10/2014 - ...)
5.32.5bis.1.
5.32.5bis.1. (22/02/2014 - ...)
5.32.5bis.2.
5.32.5bis.2. (22/02/2014 - ...)
Afdeling 5.32.6. Modelvliegtuigen
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f3f1a437051261009d9bab88 (cited by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
5.32.6.1.
5.32.6.1. (... - ...)
5.32.6.2.
5.32.6.2. (01/03/2009 - ...)
5.32.6.3.
5.32.6.3. (... - ...)
[Afdeling 5.32.7. Schietstanden in een lokaal (verv. BVR 3 mei 2019, art. 164, I: 1 oktober 2019)]
[Subafdeling 5.32.7.1. Algemene bepalingen (verv. BVR 3 mei 2019, art. 164, I: 1 oktober 2019)]
5.32.7.1.1.
5.32.7.1.1. (26/11/2022 - ...)
5.32.7.1.2.
5.32.7.1.2. (01/10/2019 - ...)
5.32.7.1.3.
5.32.7.1.3. (01/10/2019 - ...)
5.32.7.1.4.
5.32.7.1.4. (01/10/2019 - ...)
5.32.7.1.5.
5.32.7.1.5. (01/10/2019 - ...)
5.32.7.1.6.
5.32.7.1.6. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-91bb5c46ea90bfa2e54bfab1 (context by lk-220ba3ed-d12c-4a32-bfa0-17a2b8d51c02)

```text
5.32.7.1.7.
5.32.7.1.7. (01/10/2019 - ...)
5.32.7.1.8.
5.32.7.1.8. (01/10/2019 - ...)
5.32.7.1.9.
5.32.7.1.9. (01/10/2019 - ...)
5.32.7.1.10.
5.32.7.1.10. (01/10/2019 - ...)
5.32.7.1.11.
5.32.7.1.11. (01/10/2019 - ...)
5.32.7.1.12.
5.32.7.1.12. (01/10/2019 - ...)
5.32.7.1.13.
5.32.7.1.13. (01/10/2019 - ...)
[Subafdeling 5.32.7.2. Schietstanden van categorie A1 (verv. BVR 3 mei 2019, art. 164, I: 1 oktober 2019)]
5.32.7.2.1.
5.32.7.2.1. (01/10/2019 - ...)
5.32.7.2.2.
5.32.7.2.2. (01/10/2019 - ...)
5.32.7.2.3.
```

### flemish-dabm-decree-1995 p-e68143a872cbf8ec79cb7720 (context by lk-2337827a-fa00-4e06-97ef-eff42185c73f)

```text
ART. 2.2.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-304fc4986021f55039ae74ac (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
7.4. Indien het bemonsteringsfilter zich niet in de onmiddellijke omgeving van de bemonsteringskop bevindt, moeten de stoffen die in de bemonsteringssonde zijn neergeslagen worden verzameld.
7.5. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden worden bepaald overeenkomstig de gekozen nationale norm.
8. Aard van het bemonsteringsfilter
8.1. Er moet een filter worden gekozen dat past bij de gebruikte analysetechniek. Voor de gravimetrische methode genieten glasvezelfilters de voorkeur.
8.2. Het filtreren dient te geschieden met een doeltreffendheid van ten minste 99%, bepaald met behulp van de DOP-test waarbij gebruik wordt gemaakt van een aërosol [met deeltjes van 0,3 ?m doorsnede. (verv. BVR 19 januari 1999, art. 285, I: 1 mei 1999)]
9. Weging
9.1. Er moet een geschikte precisiebalans worden gebruikt.
9.2. Ten einde de voor de weging vereiste nauwkeurigheid te bereiken moeten de fi1ters voor en na de monsterneming zorgvuldig worden behandeld.
10. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
II. Telbare-vezelmethode
Wanneer vezeltellingsmethoden worden gebruikt om na te gaan of de grenswaarde van artikel 4 van de richtlijn in acht wordt genomen, mag, met inachtneming van de bepalingen van artikel 6, lid 3, van de richtlijn een omrekeningsfactor van 2 vezels/ml gelijk aan 0,1 mg/m3 asbeststof worden gehanteerd.
Als vezel wordt beschouwd een voorwerp met een lengte groter dan 5 ?m, een breedte van minder dan 3 ?m en een lengte/breedteverhouding van meer dan 3: 1, dat kan worden geteld door middel van optische fasecontrastmicroscopie met gebruikmaking van de in bijlage I bij Richtlijn 83/477/EEG beschreven Europese referentiemethode.
Een vezeltellingsmethode moet beantwoorden aan de volgende specificaties:
1. De methode moet geschikt zijn voor het meten van de concentratie van telbare vezels in de geëmitteerde gassen.
De controlerende autoriteiten nemen een besluit over de frequentie van deze metingen, naar gelang van de kenmerken en de produktie van de installatie, doch de metingen dienen tenminste om de 6 maanden plaats te vinden. Indien geen periodieke metingen worden verricht, is de in artikel 4 genoemde grenswaarde van toepassing op de totale stofemissie. De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
3. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
```

### flemish-vlarem-ii-1995 p-26697241269883d3ade2bc06 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
4. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt de nodige openingen en platforms te worden aangebracht.
5. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder ongebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
6. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moeten de asbestvezels in het filter achtergebleven stof worden geteld.
6.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1% van het normale bemonsteringsdebiet.
6.2. De bemonstering vindt binnen de emissieleiding onder isokinetische omstandigheden plaats.
6.3. De duur van de bemonstering hangt af van het te controleren procestype en de grootte van het bemonsteringsmondstuk. De bemonsteringsperiode moet lang genoeg zijn om te waarborgen dat het bemonsteringsfilter 100 à 600 telbare asbestvezels per mm2 opvangt. Zij dient representatief te zijn voor het gehele gecontroleerde proces.
6.4. De bemonsteringskop en het aantal punten waar de monsterneming moet plaatsvinden, worden bepaald overeenkomstig de gekozen nationale norm.
7 Aard van het bemonsteringsfilter
7.1. Er moet een filter worden gekozen dat past bij de gebruikte meettechniek. Voor de telbare vezelmethode dienen membraanfilters (gemengde esters van cellulose of cellulosenitraat) met een nominale poriegrootte van 5?m, met gedrukte rechthoeken en een diameter van 25 mm te worden gebruikt.
7.2. Het bemonsteringsfilter moet een filterefficiëntie van ten minste 99% van de telbare asbestvezels hebben.
8. Vezeltelling
De vezeltellingsmethode dient in overeenstemming te zijn met de Europese referentiemethode die in bijlage I van Richtlijn 83/477/EEG beschreven is.
9. Weergave van de resultaten
Behalve de meetgegevens moeten de resultaten ook de gegevens van de temperatuur, druk en debiet bevatten, alsmede alle relevante informatie, zoals een eenvoudig schema waaruit de ligging van de bemonsteringspunten blijkt, alsmede de afmetingen van de leidingen, de bemonsterde volumina en de rekenmethode die voor de bepaling van de resultaten is gebruikt. Deze resultaten worden herleid tot normale temperatuur (273 K) en druk (101,3 kPa).
(1) Zie bijlage III van Richtlijn (PB. L. 378 van 31 december 1982, blz. 1).
(2) De definities van deze termen staan in artikel 2 van Richtlijn 79/869/EEG (PB. L. 271 van 29 oktober 1979, blz. 44), gewijzigd bij Richtlijn 81/885/EEG (PB. L. 319 van 7 november 1981, blz. 16).
BIJLAGE 4.5.5. (vanaf )
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-356339e7db841da8fc21be10 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Deze bepaling dient te geschieden met een precisie (2) van ± 5% en een nauwkeurigheid (2) van ± 10%.
B. In acht te nemen specificatie bij de keuze van een meetmethode voor emissies in de lucht
I. Gravimetrische methode
1. Gekozen wordt voor een gravimetrische methode met behulp waarvan de totale hoeveelheden stof die door het lozingskanaal worden geloosd kunnen worden gemeten.
Er wordt rekening gehouden met de concentratie van asbest in stof. Wanneer er concentraties dienen te worden gemeten, wordt de concentratie van asbest in stof gemeten of geschat. De controlerende autoriteit stelt de periodiciteit van deze meting vast in overeenstemming met de kenmerken en de produktie van de installatie: deze meting dient echter aanvankelijk ten minste om de 6 maanden te geschieden. Indien een Lid-Staat heeft geconstateerd dat de concentratie geen noemenswaardige variaties vertoont, kan de meetfrequentie worden verlaagd. Indien er geen periodieke metingen worden uitgevoerd, geldt de in artikel 4 van de richtlijn vastgestelde grenswaarde voor de totale stofemissies.
De monsterneming moet worden uitgevoerd voordat er enige verdunning van de te meten stroom plaatsvindt.
2. De monsterneming moet geschieden met een precisie van ± 40% en een nauwkeurigheid van ± 20% bij de grenswaarde. De detectiegrens moet 20% bedragen. Er dienen ten minste twee metingen onder dezelfde omstandigheden te worden verricht om na te gaan of de grenswaarde in acht is genomen.
3. Bedrijfsomstandigheden van de installatie
De metingen gelden slechts indien de monsterneming plaatsvindt terwijl de installatie onder normale bedrijfsomstandigheden werkt.
4. Monsternemingspunt
De monsterneming dient te geschieden op een punt waar de lucht ongehinderd afvloeit. Turbulenties in de afvloeiing en obstakels in de afvloeiingsstroom waardoor het afvloeiingsprofiel ongunstig wordt beïnvloed, dienen zoveel mogelijk te worden vermeden.
5. Voor de monsterneming aan te brengen wijzigingen
Op de leidingen dienen op de plaats waar de monsterneming plaatsvindt, de nodige openingen en platforms te worden aangebracht.
6. Vooraf uit te voeren metingen
Voordat de monsterneming begint, moeten de temperatuur en de druk van de lucht en de snelheid van de luchtstroom in de leiding worden gemeten. Temperatuur en druk worden ook onder normale debietomstandigheden geregistreerd in de bemonsteringslijn. Onder gebruikelijke omstandigheden dient voorts de waterdampconcentratie te worden gemeten, zodat de resultaten naar behoren kunnen worden gecorrigeerd.
7. Algemene voorschriften met betrekking tot de werkwijze bij de monsterneming
Bij de te volgen werkwijze moet een luchtmonster uit een leiding waardoor de emissie van asbeststof plaatsvindt, door een filter worden gevoerd en moet het asbestgehalte van het in het filter achtergebleven stof worden gemeten.
7.1. Over de hele bemonsteringslijn moeten luchtdichtheidstests worden uitgevoerd zodat er geen meetfouten ontstaan ten gevolge van eventuele lekken. De bemonsteringskop wordt zorgvuldig afgedicht en de bemonsteringspomp in bedrijf gesteld. Het lekverlies mag niet meer bedragen dan 1 % van het normale bemonsteringsdebiet.
7.2. De bemonstering vindt in de regel onder isokinetische omstandigheden plaats.
7.3. De duur van de bemonstering hangt af van het te controleren procestype en van de gebruikte bemonsteringslijn; de bemonsteringsperiode dient voorts lang genoeg te zijn om te waarborgen dat er een voldoende hoeveelheid materiaal voor het wegen wordt verzameld. De bemonstering dient representatief te zijn voor het gehele proces dat wordt gecontroleerd.
```

### flemish-vlarem-ii-1995 p-56c3bdc57df0cc3b765c7968 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
(9) t = basisfrequentie
indien de meetwaarde ? emissiegrenswaarde «GW» is dan dient de volgende controlemeting te worden uitgevoerd met frequentie gelijk aan de basisfrequentie;
(10) controlemeting binnen de 2 weken
indien de meetwaarde de emissiegrenswaarde «GW» overtreft dient:
- nagegaan te worden of de werkvoorwaarden normaal zijn; zo nodig dienen correctieve maatregelen genomen te worden;
- nagegaan te worden of de meetmethodiek in orde is; zo nodig dienen correctieve maatregelen genomen te worden;
- een tweede controlemeting uitgevoerd te worden binnen de 2 weken;
(11) meetwaarde ? emissiegrenswaarde «GW»
indien het resultaat van deze controlemeting de emissiegrenswaarde respecteert komt men terug in het controlemeetprogramma;
(12) meetwaarde > emissiegrenswaarde «GW»
indien het resultaat van de controlemeting de vorige meting bevestigt, dan dienen alle nodige maatregelen genomen te worden opdat de opgelegde emisiegrenswaarde zo snel mogelijk kan worden gerespecteerd;
(13) maatregelen nemen om de emissie te verminderen
indien na de beoordeling blijkt dat de emissiegrenswaarde niet gerespecteerd wordt dienen maatregelen genomen te worden; deze kunnen zowel van technische als van organisatorische aard zijn, zoals bijvoorbeeld, het aanbrengen van verbeteringen zodat de emissiewaarde daalt tot beneden de grenswaarde;
(14) werkvoorwaarden vastleggen
indien voldaan is aan de drempelwaarde dienen de werkingsvoorwaarden en -omstandigheden van de produktie vastgelegd te worden; indien de werkingsvoorwaarden of -omstandigheden wijzigen, wordt de emissietoestand opnieuw geanalyseerd.
BIJLAGE 4.4.5. (vanaf )
Methoden van monsterneming en analyse
A. Lozing van afvalwater
De referentie-analysemethode voor de bepaling van de totale hoeveelheid gesuspendeerde materie (filtreerbare materie uit het niet-neergeslagen monster), uitgedrukt in mg/l, is de filtratie over een filtreermembraan van 0,45 ?m, met droging bij 105° C en weging (1).
De monsters moeten op zodanige wijze worden genomen dat ze representatief zijn voor de lozingen tijdens een periode van 24 uur.
```

### flemish-vlarem-ii-1995 p-da9b07ef7dad6dc62b77e76b (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§ 3. De betekenis van het in § 1 weergegeven schema is de volgende:
1° In dit schema wordt voor de richtingsaanduiding van de verbindingslijnen de volgende conventie aangenomen:
- voor de richtingen van boven naar beneden en deze van links naar rechts wordt geen pijl geplaatst;
- voor de richtingen van beneden naar boven en deze van rechts naar links wordt wel een pijl geplaatst.
2°. Procedurestappen:
(1) bepaling meetwaarde «MW»:
het programma start (aangegeven door «start» bovenaan rechts) met de bepaling van de meetwaarde «MW»; deze bepaling is de eerste die na het eerste jaar voortgaande op de meetfrequentie van het eerste jaar wordt gepland;
(2) meetwaarde «MW» ? drempelwaarde?
indien de meetwaarde «MW» kleiner of gelijk is aan de drempelwaarde gaat men verder naar stap (3), anders naar stap (6);
(3) voldaan aan de drempelwaarde?
indien de meetwaarde «MW» kleiner of gelijk is aan de drempelwaarde en indien reeds minstens 10 metingen zijn uitgevoerd, wordt het geometrisch gemiddelde bepaald van de resultaten van de laatste 10 metingen; indien dit geometrisch gemiddelde kleiner of gelijk is aan de drempelwaarde en slechts 1 individuele waarde groter is dan de drempelwaarde dan is «voldaan aan» drempelwaarde en wordt overgegaan naar stap (5), zo niet naar stap (4);
(4) t = basisfrequentie/4
indien aan de voorwaarde van (3) niet voldaan wordt, dient de volgende controlemeting overeenkomstig de basisfrequentie/4 uitgevoerd te worden;
(5) indien aan de drempelwaarde wordt voldaan, kan de parameter worden verwijderd uit het controlemeetprogramma mits het inachtnemen van de vastgestelde werkvoorwaarde (14);
(6) meetwaarde ? 1/2 van de emissiegrenswaarde «GW»?
er wordt nagezien of de meetwaarde lager is dan de helft van de emissiegrenswaarde; in dit geval gaat men door naar (7) anders naar (8);
(7) t = basisfrequentie/2
indien de meetwaarde ? 1/2 van de emissiegrenswaarde «GW» dan dient de volgende controlemeting te worden uitgevoerd overeenkomstig de basisfrequentie/2;
(8) meetwaarde ? emissiegrenswaarde «GW»?
indien de meetwaarde hoger is dan de helft van de emissiegrenswaarde «GW», wordt nagezien of de meetwaarde zich lager dan de emissiegrenswaarde situeert;
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-436ca262862464e6038104ac (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
BIJLAGE 4.2.5.2. Controle en beoordeling van de meetresultaten op lozingen van bedrijfsafvalwater [en koelwater (ing. BVR 16 mei 2014, art. 535, I: 4 oktober 2014)]
Bijlage 4.2.5.2.(deel1)
4.2.5.2.(deel1) (05/12/2025 - ...)
Bijlage 4.2.5.2.(deel 2)
4.2.5.2.(deel 2) (05/03/2010 - ...)
Bijlage 4.2.5.2.(deel 3)
4.2.5.2.(deel 3) (31/03/2012 - ...)
Bijlage 4.2.5.2.(deel 4)
4.2.5.2.(deel 4) (01/10/2019 - ...)
BIJLAGE 4.2.5.4. Controle en beoordeling van de meetresultaten op lozingen van afvalwater van afvalwaterzuiveringsinstallaties waarin stedelijk afvalwater wordt behandeld
Bijlage 4.2.5.4.
4.2.5.4. (01/10/2019 - ...)
BIJLAGE 4.4.1. Verspreidingsberekening ter bepaling van de schoorsteenhoogte
Bijlage 4.4.1.
4.4.1. (04/10/2014 - ...)
BIJLAGE 4.4.2. Algemene emissiegrenswaarden voor lucht
Bijlage 4.4.2.
4.4.2. (05/12/2025 - ...)
BIJLAGE 4.4.3. Lucht: meetfrequentie
Bijlage 4.4.3.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-9e1ff4e96fbc29c823ef3fc2 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
4.4.3. (05/09/2016 - ...)
BIJLAGE 4.4.4. Lucht: controlemeetprogramma
Bijlage 4.4.4.
4.4.4. (... - ...)
BIJLAGE 4.4.5. Lucht: monstername en analysemethode asbest
Bijlage 4.4.5.
4.4.5. (... - ...)
BIJLAGE 4.4.6. Meet- en beheersprogramma voor fugitieve Vos-emissies
Bijlage 4.4.6.
4.4.6. (12/12/2026 - ...)
[BIJLAGE 4.4.7.1. Indeling stuifgevoelige stoffen in stuifgevoeligheidscategorieën als vermeld in artikel 4.4.7.2.1 (ing. BVR 18 januari 2013, art. 21)]
Bijlage 4.4.7.1.
4.4.7.1. (01/10/2019 - ...)
[BIJLAGE 4.4.7.2. In overweging te nemen elementen bij het opstellen van procedures voor overslag van stuivende stoffen als vermeld in artikel 4.4.7.2.6 (ing. BVR 18 januari 2013, art. 22)]
Bijlage 4.4.7.2.
4.4.7.2. (19/04/2013 - ...)
BIJLAGE 4.5.1. Meetmethode en meetomstandigheden voor het omgevingsgeluid
Bijlage 4.5.1.
4.5.1. (04/10/2014 - ...)
BIJLAGE 4.5.2. Volledig akoestisch onderzoek
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-00c3228a071f744d1f7de522 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
Bijlage 4.5.2.
4.5.2. (23/02/2017 - ...)
BIJLAGE 4.5.3. Saneringsplan
Bijlage 4.5.3.
4.5.3. (23/02/2017 - ...)
BIJLAGE 4.5.4. Richtwaarden voor het specifieke geluid in open lucht van als hinderlijk ingedeelde inrichtingen
Bijlage 4.5.4.
4.5.4. (04/10/2014 - ...)
BIJLAGE 4.5.5. Richtwaarden voor fluctuerend, incidenteel, impulsachtig en intermitterend geluid in open lucht van als hinderlijk ingedeelde inrichtingen
Bijlage 4.5.5.
4.5.5. (... - ...)
BIJLAGE 4.5.6. Beslissingsschema's
Bijlage 4.5.6.
4.5.6. (04/10/2014 - ...)
[BIJLAGE 4.5.7.1. Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 173, I: 5 september 2016)]
Bijlage 4.5.7.1.
(05/09/2016 - ...)
[BIJLAGE 4.5.7.2. Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen (ing. BVR 18 maart 2016, art. 174, I: 5 september 2016)]
Bijlage 4.5.7.2.
(05/09/2016 - ...)
```

### flemish-vlarem-ii-1995 p-97435bf480afdf89f06e5804 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§1. De meetmethode omvat de monsterneming, de analyse en de berekening van het resultaat.
```

### flemish-vlarem-ii-1995 p-054c2c42b0d559d89f1089df (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§2. De bemonstering en analyse van de verontreinigende stoffen in kwestie en de metingen van procesparameters, alsook de referentiemeetmethoden om de geautomatiseerde systemen te ijken, worden uitgevoerd volgens de meetmethoden, vermeld in bijlage 4.4.2. Als er geen meetmethoden zijn opgenomen in deze bijlagen, worden de volgende methoden toegepast:
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, §1, 36°, van het VLAREL, en de afdeling Milieu, bevoegd voor de omgevingsvergunning, geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, kan de methoden, vermeld in het eerste lid, 3° en 4°, nader bepalen.
In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kan worden toegestaan dat de meetmethoden, vermeld in het eerste lid, vervangen worden door andere controles die de emissiewaarden met een gelijkwaardige nauwkeurigheid kunnen bepalen, met goedkeuring door een erkend MER-deskundige in de discipline lucht als vermeld in artikel 6, 1°, d), van het VLAREL. Als de voormelde andere controles komen in aanmerking:
1° de continue vaststelling van de doeltreffendheid van de installaties tot emissievermindering;
2° de continue vaststelling van de samenstelling van de brandstoffen of van de verwerkte stoffen of van de procesomstandigheden;
3° enige andere gelijkwaardige controle;
4° het opmaken van massabalansen.
Voor de meting van asbestemissies, wordt hetzij de gravimetrische methode, hetzij de telbare-vezelmethode, vermeld in bijlage 4.4.5, aangewend.
```

### flemish-vlarem-ii-1995 p-fefde44a994123bf9ab28f43 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§ 2bis. Emissiemetingen van batchprocessen worden uitgevoerd en gerapporteerd conform een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-1f98becfea94d2a5dd5b7a33 (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§3. De bepalingsdrempel, de gevoeligheid, de precisie en de betrouwbaarheid van de methode zijn aangepast aan de emissiegrenswaarde die voor de te meten stof voorgeschreven is. Het meetbereik bestrijkt ten minste het gebied dat gelegen is tussen 0,1 maal de emissiegrenswaarde en drie maal de emissiegrenswaarde.
In afwijking van het eerste lid is in geval van geautomatiseerde meetsystemen de vereiste van een meetbereik tot drie maal de emissiegrenswaarde ondergeschikt aan de vereiste voor aangepaste gevoeligheid, precisie en betrouwbaarheid, voor zover piekconcentraties steeds gemeten kunnen worden.
```

### flemish-vlarem-ii-1995 p-381c7dbe6281b0b164472406 (cited by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§4. De periodieke metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op kosten van de exploitant door een voor deze metingen erkend laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, of door de exploitant zelf.
Als de metingen uitgevoerd worden door de exploitant, worden de apparatuur en de meetmethode goedgekeurd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende meting. De goedkeuring wordt uitgevoerd conform een code van goede praktijk. Die goedkeuring is geldig voor maximaal drie jaar.
In afwijking van de methode, vermeld in paragraaf 2, eerste lid, kan een inrichtingsspecifieke methode gebruikt worden nadat de goedkeuring, vermeld in het tweede lid, is verkregen van het referentielaboratorium van het Vlaamse Gewest, vermeld in artikel 4, § 1, 36°, van het VLAREL.
De continue metingen die overeenkomstig dit besluit of door de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn voorgeschreven, worden uitgevoerd op initiatief en op kosten van de exploitant door middel van geautomatiseerde meetsystemen die zijn goedgekeurd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende continue meting.
De geautomatiseerde meetsystemen worden ten minste jaarlijks met behulp van parallelmetingen met de referentiemeetmethoden gecontroleerd en worden ten minste om de drie jaar gekeurd of gekalibreerd door een laboratorium in de discipline lucht als vermeld in artikel 6, 5°, b), van het VLAREL, dat erkend is voor de desbetreffende continue meting. De kwaliteitsborging van de geautomatiseerde meetsystemen wordt tot 30 juni 2017 uitgevoerd conform een code van goede praktijk. Vanaf 1 juli 2017 wordt de kwaliteitsborging uitgevoerd volgens de CEN-normen en de bijkomende bepalingen uit de code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-feebab69179e9f13fd57a3ba (context by lk-26697241-2698-43d3-ade2-bc06a7c49b08, lk-26697241-2698-43d3-ade2-bc06a7c49b09)

```text
§5. Bij de beoordeling van de eerbiediging van de emissiegrenswaarden mag de som van alle systematische en toevallige fouten van de monsterneming en de analyse samen niet meer bedragen dan 30% van het resultaat van de meting, met uitzondering van de meting van asbestemissies. De meting van asbestemissies moet voldoen aan de bepalingen, vermeld in bijlage 4.4.5.
```

