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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 7e904f5385cfc887c01725618427c7e735e78742"
 }
]
```

## lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d

- inputSha256: `5145b58be2cb2ce63ac4d5f9d055ae9df39dbf2dac562dffebe9ae63c8ec5429`
- dependencyDigests: `{"lk-31b3de92-7fbe-44c4-9fdb-0d9155dd9983": "ae611d05c2182ab34d8ce32f115e4914d9abbca29ed43e7bc36a551cd378db51"}`
- passages: wellbeing-at-work-code-2017/p-feeb96f57e1fc807057b47d6 (context), wellbeing-at-work-code-2017/p-0cdaf297960b780ba2c8398b (cited), wellbeing-at-work-code-2017/p-46c0052a3dd4d3e67ad3d1b2 (context), wellbeing-at-work-code-2017/p-c6ff6a29780dc041bb94340f (context), wellbeing-at-work-code-2017/p-1c91bbd6631bd448a4cfb83a (cited), wellbeing-at-work-code-2017/p-de461527ff030cc0d5f9a92b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d","kind":"exception","title":"In derogation from the annex I.4-5 frequency, the occupational physician may, temporarily or not, set a higher frequency of periodic health assessments or complementary medical acts for specific situations that in his judgement have or may have a negative impact on the worker's health, motivated in a signed document kept for the medical social inspector (Code art. I.4-32, § 3)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"In afwijking van de frequentie bedoeld in bijlage I.4-5, kan de preventieadviseur-arbeidsarts, al dan niet tijdelijk, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties die volgens zijn oordeel een negatieve impact hebben of kunnen hebben op de gezondheid van de werknemer"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"omdat de werknemer behoort tot een specifieke risicogroep, of omwille van wijzigingen aan de werkpost of activiteit, of wegens incidenten of ongevallen die zich hebben voorgedaan, of omwille van een overschrijding van actiewaarden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"De preventieadviseur-arbeidsarts motiveert zijn beslissing in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"Onverminderd de specifieke of aanvullende verplichtingen die in andere bepalingen van deze codex worden opgelegd, is deze titel van algemene toepassing."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"de algemene directie TWW : de algemene directie Toezicht op het Welzijn op het Werk"}],"actor":{"text":"The occupational physician (preventieadviseur-arbeidsarts).","evidenceIds":["e4"]},"action":{"text":"Set, temporarily or not, a higher frequency of periodic health assessments and/or complementary medical acts than annex I.4-5.","evidenceIds":["e4"]},"conditions":[{"text":"Trigger: specific situations that in the physician's judgement have or may have a negative impact on the worker's health, for example because the worker belongs to a specific risk group, changes to the workstation or activity, incidents or accidents that occurred, or exceeded action values (examples, not an exhaustive list).","evidenceIds":["e4","e5"]},{"text":"The physician motivates the decision in a document he signs, kept available for the medical social inspector of the directorate-general Supervision of Well-being at Work (TWW).","evidenceIds":["e6","e12"]},{"text":"Scope: book I, title 4 (health surveillance) applies generally, without prejudice to specific or additional obligations in other provisions of the Code (art. I.4-1, § 1).","evidenceIds":["e8"]}],"timing":[{"text":"Art. I.4-32 as replaced by the royal decree of 14 May 2019, in force 21 June 2019; the archived consolidation shows no later amendment of the article and states no transitional rule for it.","evidenceIds":["e9"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Annex I.4-5 repeats this power in a notice ('BELANGRIJK'); the binding rule stated here is art. I.4-32, § 3.","For Flie: a higher frequency is the occupational physician's decision; the company can at most enter the resulting due date. Flie must not infer it.","LR5 improvement 2026-12-16: split from lk-14e15a24-80f2-46ad-8d37-bff91e133bfd, which joined the physician's derogations (art. I.4-32, §§ 2 and 3) and the medical social inspector's power (§ 4), with different actors and triggers; this record states § 3 (physician, specific situations) only, from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-14e15a24-80f2-46ad-8d37-bff91e133bfd","evidenceIds":["e4"],"note":"Atomic successor: art. I.4-32, § 3 (higher frequency by the physician for specific situations)."},{"type":"EXCEPTION_TO","target":"lk-31b3de92-7fbe-44c4-9fdb-0d9155dd9983","evidenceIds":["e4"],"note":"§ 3 derogates expressly from the annex I.4-5 frequency of § 1 ('In afwijking van de frequentie bedoeld in bijlage I.4-5')."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.4-32, Art. I.4-1, Art. I.1-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4f76d5c-8d22-40d6-be65-998fd13f8940

- inputSha256: `3cbbddeab7f8a85747682a5441df12db92d5101c6d919bd956c41e0978673e17`
- dependencyDigests: `{"lk-31b3de92-7fbe-44c4-9fdb-0d9155dd9983": "ae611d05c2182ab34d8ce32f115e4914d9abbca29ed43e7bc36a551cd378db51"}`
- passages: wellbeing-at-work-code-2017/p-feeb96f57e1fc807057b47d6 (context), wellbeing-at-work-code-2017/p-0cdaf297960b780ba2c8398b (cited), wellbeing-at-work-code-2017/p-46c0052a3dd4d3e67ad3d1b2 (context), wellbeing-at-work-code-2017/p-c6ff6a29780dc041bb94340f (context), wellbeing-at-work-code-2017/p-1c91bbd6631bd448a4cfb83a (cited), wellbeing-at-work-code-2017/p-de461527ff030cc0d5f9a92b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4f76d5c-8d22-40d6-be65-998fd13f8940","kind":"exception","title":"Where complementary medical acts between two periodic health assessments show an unusual result, the occupational physician contacts the worker and may raise the frequency of periodic assessments or complementary acts for that worker and possibly for workers exposed to the same risk, until he judges the risk under control, motivated in a signed document kept for the medical social inspector (Code art. I.4-32, § 2)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"Wanneer de aanvullende medische handelingen die in de periode tussen twee periodieke gezondheidsbeoordelingen plaatsvinden, een ongewoon resultaat vertonen, neemt de preventieadviseur-arbeidsarts contact op met de betrokken werknemer om na te gaan of een gezondheidsbeoordeling noodzakelijk is."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"hij verhoogt de frequentie van de periodieke gezondheidsbeoordelingen en/of van de aanvullende medische handelingen voor de betrokken werknemer, en eventueel ook voor alle of bepaalde werknemers die aan hetzelfde risico worden blootgesteld."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"De hogere frequentie wordt aangehouden totdat de preventieadviseur-arbeidsarts oordeelt dat het risico onder controle is."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"De preventieadviseur-arbeidsarts motiveert zijn beslissing in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c91bbd6631bd448a4cfb83a","quote":"Onverminderd de specifieke of aanvullende verplichtingen die in andere bepalingen van deze codex worden opgelegd, is deze titel van algemene toepassing."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cdaf297960b780ba2c8398b","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"de algemene directie TWW : de algemene directie Toezicht op het Welzijn op het Werk"}],"actor":{"text":"The occupational physician (preventieadviseur-arbeidsarts).","evidenceIds":["e1"]},"action":{"text":"Raise the frequency of the periodic health assessments and/or the complementary medical acts for the worker concerned, and possibly also for all or some workers exposed to the same risk, and keep the higher frequency until he judges the risk under control.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Trigger: complementary medical acts taking place between two periodic health assessments show an unusual result; the physician then contacts the worker concerned to see whether a health assessment is necessary.","evidenceIds":["e1"]},{"text":"The physician motivates the decision in a document he signs, kept available for the medical social inspector of the directorate-general Supervision of Well-being at Work (TWW).","evidenceIds":["e6","e12"]},{"text":"Scope: book I, title 4 (health surveillance) applies generally, without prejudice to specific or additional obligations in other provisions of the Code (art. I.4-1, § 1).","evidenceIds":["e8"]}],"timing":[{"text":"Art. I.4-32 as replaced by the royal decree of 14 May 2019, in force 21 June 2019; the archived consolidation shows no later amendment of the article and states no transitional rule for it.","evidenceIds":["e9"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","§ 2 lets the physician take one or more of three decisions; only the frequency increase (3°) is stated here. Subjecting the worker, or all or some workers exposed to the same risk, to a health assessment (1° and 2°) and the physician's power to consult the treating physician with the worker's consent are not stated in this record. Art. V.5-17 (ionising radiation) applies without prejudice to § 2, first paragraph, and is not stated here.","The text does not use 'in afwijking' for § 2; the EXCEPTION_TO edge reflects that a higher frequency displaces the annex I.4-5 frequency of § 1 for the workers concerned.","For Flie: a higher frequency is the occupational physician's decision; the company can at most enter the resulting due date. Flie must not infer it.","LR5 improvement 2026-12-16: split from lk-14e15a24-80f2-46ad-8d37-bff91e133bfd, which joined the physician's derogations (art. I.4-32, §§ 2 and 3) and the medical social inspector's power (§ 4), with different actors and triggers; this record states § 2 (physician, after an unusual interim result) only, from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-14e15a24-80f2-46ad-8d37-bff91e133bfd","evidenceIds":["e1","e2"],"note":"Atomic successor: art. I.4-32, § 2 (higher frequency by the physician after an unusual interim result)."},{"type":"EXCEPTION_TO","target":"lk-31b3de92-7fbe-44c4-9fdb-0d9155dd9983","evidenceIds":["e2"],"note":"The § 2 frequency increase sets a frequency higher than the annex I.4-5 frequency of § 1 for the workers concerned."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. I.4-32, Art. I.4-1, Art. I.1-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c540342e-c816-474f-8acf-6721fad9dec0

- inputSha256: `21a02fbe238af4c21854a813ced22a954c1de817836123088d1acf9b3a947ece`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ee18b609d0dc6794fa4f4603 (context), wellbeing-at-work-code-2017/p-2d82f22ddfead13acfa39e12 (cited), wellbeing-at-work-code-2017/p-c900bfec86466fd81b3f7f47 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c540342e-c816-474f-8acf-6721fad9dec0","kind":"obligation","title":"If, during maintenance, repair, removal or demolition works, possibly asbestos-containing material not listed in the inventory is found, the outside contractor's employer must notify the client at once, stop work in all zones where uninventoried asbestos may occur and all possibly contaminated zones, mark them off and deny access to unauthorised persons, and may not resume until the material is analysed, the inventory and management programme are updated, the work plan is adapted where needed and adequate protective measures are taken (Code art. VI.3-10 § 2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"De werkgever van een onderneming van buitenaf"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"Indien tijdens de uitvoering van de werkzaamheden bedoeld in"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"de aanwezigheid wordt vastgesteld van mogelijk asbesthoudend materiaal dat niet in de inventaris is vermeld"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"meldt de werkgever van de onderneming van buitenaf dit onmiddellijk aan de opdrachtgever."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"legt de werkzaamheden stil in alle zones waar, op basis van deze vaststelling, mogelijk niet ge"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"Deze zones worden duidelijk aangegeven en afgebakend"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"er worden gepaste maatregelen genomen om de toegang aan niet bevoegde personen te ontzeggen."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"Het is hem verboden de werkzaamheden te hervatten tot dit materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"het werkplan, zoals bedoeld in de artikelen VI.3-43 en VI.3-51, indien nodig, is aangepast"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"de ter bescherming van de betrokken werknemers adequate maatregelen zijn genomen"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in dit materiaal, past hij de bepalingen van deze titel toe."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d82f22ddfead13acfa39e12","quote":"<KB 2025-12-19/29, art. 9, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The employer of an outside company carrying out the works of art. VI.3-10 § 1.","evidenceIds":["e1","e2"]},"action":{"text":"Notify the client immediately; stop the works in all zones where, on the basis of the finding, uninventoried asbestos-containing material may occur and in all possibly contaminated zones; mark those zones clearly and delimit them under the safety-signage rules of book III title 6; take suitable measures to deny access to unauthorised persons; at the slightest doubt about asbestos in the material, apply book VI title 3.","evidenceIds":["e4","e5","e6","e7","e8","e12"]},"conditions":[{"text":"During the works of § 1, the presence is found of possibly asbestos-containing material that is not listed in the inventory.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Notification at once. Work may not resume until the material is analysed, the inventory and the management programme are updated, the work plan of arts. VI.3-43 and VI.3-51 is adapted where needed, and adequate measures to protect the workers concerned are taken (all four).","evidenceIds":["e4","e9","e10","e11"]}],"limitations":["Research package rq-67eb2654e74a93a6ed9f3f30d570ab28 (wellbeing-at-work-code-2017). Passage cited: p-2d82f22ddfead13acfa39e12 (art. VI.3-10, § 2).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Text as replaced by the royal decree of 12 February 2023 (in force 9 March 2023); art. 9 of the royal decree of 19 December 2025 (in force 22 December 2025; asbestos-codex-amendment-royal-decree-2025-12-19, passage p-ea9f9760049c845e6cf554a3) reworded the work-plan condition for resumption, which already existed, and added the condition of adequate protective measures. The pre-start duties (§ 1) are record lk-3ac4ddab-6cb0-4530-a293-6bb1638af75d.","Related: the employer-client in whose establishment the works are done hands over a copy of the relevant part of the inventory against receipt (art. VI.3-9, p-ee18b609d0dc6794fa4f4603, record lk-ca079678-5525-4483-8b07-d46ae1adc00c); before removal or demolition works the employer-client extends the inventory to hard-to-reach parts (art. VI.3-4 § 2, p-a46095c2e8cf0a7d7c82e7fc). The Code's inventory duty (art. VI.3-4) rests on employers, which is why the request applies only when the client is an employer; for a self-employed or private client no Code inventory is owed (regional asbestos-certificate rules are outside this record). Art. VI.3-1 (p-aef756fd49661ab3563aaa0f) extends book VI title 3 to approved removal firms and firms on the art. VI.4-23 list.","For Flie: a 'suspected asbestos found - work stopped' site event with office notification is a plausible company record; it must never block a worker's check-in or claim that a site is asbestos-free.","LR5 improvement 2026-12-12: split from the compound record lk-c00e6613-0b49-4f7c-a7c4-3843a08623cf (see that record); this record states § 2, whose duties the original held only as a condition and timing of the § 1 action. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c00e6613-0b49-4f7c-a7c4-3843a08623cf","evidenceIds":["e4"],"note":"Atomic successor: the discovery-during-works duties of art. VI.3-10 § 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8

- inputSha256: `da4dfdb4b961231ea544d8f022a4b7199e7c70c23a6c6258fe2bc656e5fa1b90`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8fc75fa7d5dc05c62a81cd76 (context), wellbeing-at-work-code-2017/p-685153e1a2e4d346c18054c9 (cited), wellbeing-at-work-code-2017/p-eb16a5aee552931c947e086b (context), wellbeing-at-work-code-2017/p-e752788d2b1b42b4c9b44620 (context), wellbeing-at-work-code-2017/p-9e4c19e5733ef047dccdbf49 (cited), wellbeing-at-work-code-2017/p-598c73bea55d29eda00e9247 (context), wellbeing-at-work-code-2017/p-15db2b915912afec182e4de0 (context), wellbeing-at-work-code-2017/p-a0dbedf713bfc60f880283a6 (cited), wellbeing-at-work-code-2017/p-85e8b506bc912ad98520a083 (context), wellbeing-at-work-code-2017/p-4159bcd85783cf64eb1cbfc6 (cited), wellbeing-at-work-code-2017/p-ce88b6173587764d8cba9e3f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8","kind":"obligation","title":"Maintenance of work equipment must be possible while it is shut down; where that is not possible, appropriate protective measures are taken or the maintenance can be done outside the danger zones (Codex annex IV.2-2, point 3.13, first and second paragraphs; arts. IV.2-2 and IV.2-12)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-685153e1a2e4d346c18054c9","quote":"moeten door de werkgever ten volle in aanmerking worden genomen bij de toepassing van de algemene minimumvoorschriften van bijlage IV.2-2"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e4c19e5733ef047dccdbf49","quote":"Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"voor zover van toepassing op arbeidsmiddelen die in gebruik zijn, vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Onderhoudswerkzaamheden moeten kunnen plaatsvinden wanneer het arbeidsmiddel uitgeschakeld is."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Indien dat niet mogelijk is, moeten er passende beveiligingsmaatregelen voor het verrichten van deze werkzaamheden worden genomen of moeten de werkzaamheden buiten de gevaarlijke zones kunnen plaatsvinden."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer making work equipment available to workers (art. IV.2-2 names the employer as applying the general minimum requirements of annex IV.2-2; art. IV.2-12 requires the equipment made available to meet them).","evidenceIds":["e1"]},"action":{"text":"Ensure maintenance can be carried out while the equipment is shut down; where that is not possible, take appropriate protective measures for the maintenance or ensure it can be done outside the danger zones.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Annex IV.2-2 applies to work equipment made available in the undertaking only to the extent that the rules implementing the EU directives applicable to that equipment (such as the machinery rules) do not apply or apply only in part (art. IV.2-12, second paragraph; annex IV.2-2, point 1).","evidenceIds":["e2","e3"]},{"text":"The requirement applies where the corresponding danger exists for the equipment concerned (annex IV.2-2, point 1).","evidenceIds":["e3"]},{"text":"For equipment already in use, the general minimum requirements do not necessarily require the same measures as the essential requirements for new equipment (annex IV.2-2, point 1, second paragraph; quote e4).","evidenceIds":["e4"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521 (wellbeing-at-work-code-2017). Passage: p-4159bcd85783cf64eb1cbfc6 (annex IV.2-2, points 3.12 and 3.13); scope: annex IV.2-2 point 1 (p-a0dbedf713bfc60f880283a6), arts. IV.2-2 (p-685153e1a2e4d346c18054c9) and IV.2-12 (p-9e4c19e5733ef047dccdbf49).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'Danger zone' is defined in annex IV.2-2, point 2.1 (any zone in or around the equipment where an exposed worker's presence endangers that worker's well-being). The word 'well-being' applies since 20 June 2024; before that date the definition named the worker's safety or health (royal decree of 12 May 2024, art. 104, wellbeing-codex-simplification-royal-decree-2024-05-12, passage p-b95da91d9684c196853ff9ec).","Related: record lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31 summarises other general minimum requirements of annex IV.2-2.","LR5 improvement 2026-12-12: split from the compound record lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68, which bundled independently triggered duties; this record states annex IV.2-2, point 3.13, first and second paragraphs (maintenance while shut down). The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68","evidenceIds":["e5","e6"],"note":"Atomic successor: annex IV.2-2, point 3.13, first and second paragraphs (maintenance while shut down)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IV.2-2, Art. IV.2-12, Art. NIV.2-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1

- inputSha256: `cc309f588f0d8248b9ec0a0268efda6781169f5e8108d09e6e566d97abae3e77`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-798c4ca1882e30c6326a06cf (context), wellbeing-at-work-code-2017/p-d07409b243a0555fe1fdcd3d (cited), wellbeing-at-work-code-2017/p-39c07527e0e725326566b1f3 (cited), wellbeing-at-work-code-2017/p-271fb3d6c1a8b0032fd68b96 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1","kind":"obligation","title":"Codex on well-being at work arts. V.5-18 and V.5-19: workers no longer exposed to ionising radiation may stay under continued health surveillance as long as the approved physician deems necessary, taken over at its cost by the Federal agency for occupational risks once they leave the company; the employer declares such workers without delay to that agency and to the TWW directorate using the FPS form","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"mogen de werknemers die niet meer beroepshalve aan ioniserende straling worden blootgesteld, aan voortgezet gezondheidstoezicht onderworpen blijven."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"moet hierin worden voorzien door het Federaal agentschap voor beroepsrisico's en op kosten van deze instelling."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"onverwijld aangifte van de werknemers voor wie in dit voortgezet gezondheidstoezicht moet worden voorzien."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"eveneens aangifte aan de algemene directie TWW"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"en aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"zolang deze laatsten het nodig oordelen om de gezondheid van de betrokkenen te vrijwaren"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"<KB 2024-05-12/20, art. 109, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"van de werknemers die zijn onderworpen aan het uitzonderlijk of voortgezet gezondheidstoezicht, voorgeschreven in de artikelen V.5-17 en V.5-18."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"De werkgever doet, onverwijld"}],"actor":{"text":"The employer of workers formerly exposed to ionising radiation.","evidenceIds":["e3"]},"action":{"text":"Declare to the Federal agency for occupational risks the workers for whom continued surveillance must be provided. Declare to the TWW directorate the workers who are under exceptional or continued surveillance (arts. V.5-17 and V.5-18). Use the FPS form for both declarations.","evidenceIds":["e3","e4","e5","e9"]},"conditions":[{"text":"Continued surveillance is at the request of the approved occupational physicians and lasts as long as they deem necessary; after the worker leaves, the agency provides it at its cost.","evidenceIds":["e1","e2","e6"]}],"timing":[{"text":"Both declarations are made without delay.","evidenceIds":["e3","e10"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Assigned passages p-39c07527e0e725326566b1f3, p-d07409b243a0555fe1fdcd3d.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Form reference as amended by the royal decree of 12 May 2024 (in force 20 June 2024). The form itself was not read.","Flie must not file these declarations.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.5-19, Art. V.5-18. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33499f3f-cf77-478a-965e-f6251b246055

- inputSha256: `38a24767d013afc1c2a8c5209a89bae421457737d8d0ec07a87e2c5a1f9589ed`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4cd7c04021223aecd74b5524 (context), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (cited), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (context), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (cited), employment-contracts-act-1978/p-08ecacc5661819c036aa87de (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33499f3f-cf77-478a-965e-f6251b246055","kind":"threshold","title":"Arbitration clause valid only for senior employees above an indexed annual wage threshold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e900bc22f5372b9d493768e1","quote":"De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"<KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e7","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e8","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het arbitragebeding van bedienden;"}],"actor":{"text":"Employer and white-collar employee.","evidenceIds":["e1"]},"action":{"text":"An arbitration clause, otherwise excluded by article 13, is valid only for an employee earning above the threshold who is in charge of day-to-day management or has comparable management responsibility for a division or business unit.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Annual wage above EUR 32,200 (base amount, indexed). According to the federal employment service (FOD WASO; official information, not law) the higher amount is EUR 88,895 from 1 January 2026, and the amounts decide, among other things, whether an arbitration clause for white-collar employees is lawful. The last amount in the archived text of the Act itself is EUR 66,441, from 1 January 2016.","evidenceIds":["e1","e2","e7","e8"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 69, with article 13. The amount for 2026 comes from a news page of the FOD WASO, which does not say which amount belongs to which article; that EUR 88,895 is the indexed amount of EUR 32,200 follows from the size of the amounts. The Belgian Official Gazette notice of 13 November 2025 was not checked.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The proposition is linked to REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) because it concerns arbitration clauses in employment contracts of senior white-collar employees."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e5","e6"],"note":"Start of the rule and of the base amount of EUR 32,200 in art. 69. The indexed amounts have their own yearly start dates (see quantities). Art. 13 is older: the Act has been in force since 1 September 1978."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d885f416-3b43-4c83-b5b8-b0ec1affc278

- inputSha256: `96cbf3246787dfebdcef40bdfe2648755a9ef8798cd3adefc9290784a4491af6`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-76ae5e191c08787c798f1f2a (context), flemish-vlarel-2010/p-2f1ab0b86c51f5c9cc91e005 (cited), flemish-vlarel-2010/p-4231c24754e7bbb6c900f1ef (context), flemish-vlarel-2010/p-eb67d00fbd14f563e246a333 (cited), flemish-vlarel-2010/p-3a147df33c14acbed9ef6e2b (context), flemish-vlarel-2010/p-cfe03cf9301d75f9a4ba137d (cited), flemish-vlarel-2010/p-57fe9d67e6164d2be1c509e9 (cited), flemish-vlarel-2010/p-bec3f23ff7c74fa209f2f831 (cited), flemish-vlarel-2010/p-5b1e53c1fb8f6c3a9f603c17 (cited), flemish-vlarel-2010/p-bff4906aba0bcfe29f3f59ac (cited), flemish-vlarel-2010/p-ac782eee8cc7e6de59027777 (context), flemish-vlarel-2010/p-f48d1adac3aa1ec725448dcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d885f416-3b43-4c83-b5b8-b0ec1affc278","kind":"deadline","title":"VLAREL arts. 2, 7 and 29 (general recognition procedure): VLAREL applies to the environmental recognitions listed in its art. 6; a recognition is granted when the applicant proves that it meets the general and special recognition conditions of chapter 4, taking into account equivalent conditions already met in another Belgian region or EEA state; the leading official decides within ninety days of the complete file, may, if necessary, extend this by at most thirty days (time limits of order), and grants the recognition for an indefinite term","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2f1ab0b86c51f5c9cc91e005","versionStart":"2011-01-01","quote":"De bepalingen van dit besluit zijn van toepassing op de erkenningen, vermeld in artikel 6"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-eb67d00fbd14f563e246a333","versionStart":"2011-01-01","quote":"Met behoud van de toepassing van de bepalingen inzake erkenning van rechtswege wordt de erkenning verleend als de aanvrager het bewijs levert dat hij voldoet aan de algemene en bijzondere erkenningsvoorwaarden die overeenkomstig hoofdstuk 4 van toepassing zijn op de aangevraagde erkenning."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-eb67d00fbd14f563e246a333","versionStart":"2011-01-01","quote":"Bij het onderzoek en de beslissing over de erkenningsaanvraag wordt rekening gehouden met de gelijkwaardige erkenningsvoorwaarden waaraan de aanvrager al in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte heeft voldaan."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-57fe9d67e6164d2be1c509e9","versionStart":"2019-10-01","quote":"neemt een beslissing tot het volledig of gedeeltelijk weigeren of verlenen van de erkenning binnen een termijn van negentig dagen, te rekenen vanaf de dag na de datum van de indiening van het volledige dossier door de aanvrager."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-bec3f23ff7c74fa209f2f831","versionStart":"2019-10-01","quote":"kan indien noodzakelijk de termijn, vermeld in paragraaf 1, met maximaal dertig dagen verlengen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-5b1e53c1fb8f6c3a9f603c17","versionStart":"2019-10-01","quote":"worden voor de toepassing van dit besluit geacht termijnen van orde te zijn."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-bff4906aba0bcfe29f3f59ac","versionStart":"2019-10-01","quote":"De erkenning wordt verleend voor onbepaalde termijn."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-57fe9d67e6164d2be1c509e9","versionStart":"2019-10-01","quote":"De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde,"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-cfe03cf9301d75f9a4ba137d","versionStart":"2019-10-01","quote":"ART. 29. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-2f1ab0b86c51f5c9cc91e005","versionStart":"2011-01-01","quote":"ART. 2. (vanaf 2011-01-01)"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-eb67d00fbd14f563e246a333","versionStart":"2011-01-01","quote":"ART. 7. (vanaf 2011-01-01)"}],"actor":{"text":"The leading official of the agency or department to which the competent division belongs (or a delegate), deciding on applications for the environmental recognitions listed in VLAREL art. 6.","evidenceIds":["e1","e8","e4"]},"action":{"text":"Grants the recognition wholly or partly when the applicant proves that it meets the applicable general and special recognition conditions of chapter 4, or refuses it.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Equivalent recognition conditions the applicant already met in another Belgian region or another EEA state are taken into account.","evidenceIds":["e3"]}],"timing":[{"text":"Decision within ninety days from the day after the complete file was filed; if necessary, the term can be extended by at most thirty days; both terms are deemed time limits of order.","evidenceIds":["e4","e5","e6"]},{"text":"The recognition is granted for an indefinite term.","evidenceIds":["e7"]}],"quantities":[{"text":"90 days, extendable by at most 30 days.","evidenceIds":["e4","e5"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Art. 28 (acknowledgement of receipt within thirty days, incomplete applications deemed definitively incomplete after ninety days, advice from other authorities deemed favourable after thirty days, hearing on request) and art. 30 (notification of the decision within fourteen days by registered letter or electronic message) were read but not restated. Art. 28 has a new version from 1 January 2027 (p-7eb596e2cbdd0bfca9f73135 onwards) whose only visible change is the removal of the environmental coordinator category (art. 6, 3°, a)) from § 6. Art. 26: this chapter does not apply to recognitions by law.","An indefinite term means a recognition has no fixed expiry date, but it can lapse or be suspended by law (art. 55, see lk-7d67a560-96d0-4bf9-847d-2d2765587650) or be suspended or withdrawn (art. 54, see lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe). A construction company that hires a laboratory or expert takes no part in this procedure.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9","e10","e11"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 29, Art. 2, Art. 7. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17591583-30b3-45b8-9824-bdbf0c74d172

- inputSha256: `bed31b87dafccfa266159b412cfef3538aaa727fa6dfcd60da9edf168205c8a2`
- dependencyDigests: `{}`
- passages: fps-employment-basic-safety-training-faq/p-223d637d5d15c786492c3bd4 (context), fps-employment-basic-safety-training-faq/p-e9d7c3fb6bc2bdf89ba641e1 (cited), fps-employment-basic-safety-training-faq/p-f4083470bc92a996ea21bec1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-17591583-30b3-45b8-9824-bdbf0c74d172","kind":"obligation","title":"Agency-work CAO of 4 December 2014, art. 3 (PC 124, binding): the user ensures the agency worker can show an attest of a safety training of at least 16 hours, unless the worker has an end-of-apprenticeship attest, 5 years' construction experience in the last 15 years, or proof of an earlier construction safety training","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur"},{"id":"e2","sourceId":"fps-employment-basic-safety-training-faq","passageId":"p-e9d7c3fb6bc2bdf89ba641e1","quote":"gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv."},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd"},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar"},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Belgisch Staatsblad\nInhoudstafel van 24 november 2015"}],"actor":{"text":"User undertaking in the construction sector (PC 124) that uses an agency worker.","evidenceIds":["e3","e4"]},"action":{"text":"The user sees to it that the agency worker can show an attest (veiligheidspas) of a safety training of at least 16 hours; the programme is set and the attest issued by Constructiv.","evidenceIds":["e4","e5","e1","e2"]},"conditions":[{"text":"The CAO applies to employers of the undertakings under joint committee 124 and the workers they employ.","evidenceIds":["e3"]}],"exceptions":[{"text":"The attest is not required for agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship.","evidenceIds":["e6"]},{"text":"The attest is not required for agency workers with at least 5 years' experience in the construction sector in the last 15 years.","evidenceIds":["e7"]},{"text":"The attest is not required for agency workers who can prove an earlier construction safety training (\"veiligheidsopleiding bouw\").","evidenceIds":["e8"]}],"timing":[{"text":"The CAO took effect on 1 October 2014 for an indefinite period and was made generally binding by the royal decree of 26 October 2015.","evidenceIds":["e10","e9"]}],"limitations":["Binding source: art. 3 of the CAO of 4 December 2014 (registered 125614/CO/124), annexed to the royal decree of 26 October 2015 (Gazette of 24 November 2015); the FAQ of 2 June 2026 (guidance) points to the same CAO. Whether later PC 124 agreements amended art. 3 was not checked. The royal decree makes the CAO generally binding from 24 November 2014 at the earliest: it reaches back at most one year before its publication (art. 32 of the Act of 5 December 1968).","Art. 6 of the PC 124 basic safety training CAO of 12 May 2022 also treats workers meeting the conditions of art. 3 of this agency-work CAO as having met the basic safety training obligation (see lk-9c22cd0e-38b7-4367-9da8-55d17be233e9); the interaction was not analysed here.","LR5 improvement 2026-12-10: split from lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41, which joined interns, job students and agency workers of two different kinds with different actors and sources. Research proposition, not validated; not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions. For Flie: the exemption is the company's own entry; Flie never blocks a worker on it."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d9a1ce9e-c46f-4c04-8790-ca62ef18ec41","evidenceIds":["e4","e6"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e11","e12","e13"],"note":"Start date that art. 17 of the CAO sets for itself. The royal decree of 26 October 2015 makes the CAO generally binding only from 24 November 2014 at the earliest: under art. 32 of the Act of 5 December 1968 it cannot reach back more than one year before its publication on 24 November 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b18f1288-1abf-4994-9411-b8616a268719

- inputSha256: `fcaa659aa3659a90a5d5ea75902b08ab539c130600d989a2221458077be87e6d`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-0f3516436078da9655d7fa8a (cited), fps-employment-posting-sheet-pc124-en/p-8f994aea36f0b3fb7f786498 (cited), fps-employment-posting-sheet-pc124-en/p-da3dbf7067a2ca7d7b5ae579 (cited), fps-employment-posting-sheet-pc124-en/p-9f688e26c6ad8890ce8c5ea4 (context), fps-employment-posting-sheet-pc124-en/p-b44440f33bf8ec0b7fe32e8f (cited), fps-employment-posting-sheet-pc124-en/p-719be04aa876464aca2df40d (cited), fps-employment-posting-sheet-pc124-en/p-aa030808effcd61b2fe65905 (context), fps-employment-posting-sheet-pc124-en/p-dac06528176c6ee3041c7ed8 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (cited), pc124-cao-2005-12-22-working-time/p-e6c928bee848122efab82903 (cited), pc124-cao-2005-12-22-working-time/p-f9067ba0ac580f4270931905 (context), fps-employment-posting-sheet-pc124-en/p-3f38561865cc3f8c9e2292f7 (context), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (cited), pc124-cao-2005-12-22-working-time/p-5c90e93e41e1fa77bf18743b (cited), pc124-cao-2005-12-22-working-time/p-e5d66ea11cd43200b45c0dd7 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b18f1288-1abf-4994-9411-b8616a268719","kind":"exception","title":"PC 124 sectoral flexible week (CLA 78810 arts. 14-20 and 36-50): after accession and approval, the employer may raise the 40-hour week by up to 5 hours to meet production needs, at most 1 extra hour a day Monday to Friday; the 40-hour average over 12 months is kept by full paid rest days (one per 8 extra hours, granted as art. 17 prescribes); extra hours are paid at the normal rate when the rest days are granted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"increase up to 5 hours."},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-8f994aea36f0b3fb7f786498","quote":"to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-da3dbf7067a2ca7d7b5ae579","quote":"Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-719be04aa876464aca2df40d","quote":"The wage for these additional hours will be paid at the moment the full rest days are granted."},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f3516436078da9655d7fa8a","quote":"Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"visées à l'article 1 e r , après que l'employeur ait"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"adhéré au régime sectoriel conformément aux"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"§ 4. L'employeur joint à son formulaire d'adhésion"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"dans un délai de six semaines à"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"semaine de travail flexible entraîne renonciation,"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"régime général visé à l'article 12."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail à durée indéterminée ou"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"d'un contrat de travail pour un travail nettement"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"s'engage à maintenir le niveau de l'emploi dans"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Article 47. § 1 e r . L'employeur joint les horaires de"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"§ 2. Les ouvriers sont préalablement informés, par"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"la voie d'affichage dans les locaux de l'entreprise"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"§ 2. La compensation s'opère à raison d'un jour de"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"repos par tranche de 8 heures complémentaires"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"mois visée à l'article 48 dès que survient:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une ou plusieurs journées d'intempéries qui, à"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"• une période de manque de travail pour causes"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"§ 3. Le repos ne peut être octroyé à d'autres"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"• la limite interne de 65 heures visée à l'article"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b699af3c3138ed6b484961c7","quote":"le solde d'heures complémentaires avant la fin"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e6c928bee848122efab82903","quote":"17 doit coïncider avec un jour durant lequel"},{"id":"e31","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12"},{"id":"e32","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-b44440f33bf8ec0b7fe32e8f","quote":"so, the period is determined from 1 April to 31 March of the following year."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"période est fixée du 1 e r avril au 31 mars de l'année"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5c90e93e41e1fa77bf18743b","quote":"être payée au plus tard au premier jour de paie qui"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"concurrence d'un nombre maximum de 5 heures."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"du lundi au vendredi à raison d'une heure par jour"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c32737637b3f1b2b4519b300","quote":"rémunérées au taux normal du salaire horaire de"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"semaine de travail flexible permet à l'employeur"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"l'article 8 aux besoins de la production, en"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"de jours complets de repos rémunérés."},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du\narbeidstijdorganisatie. temps de travail."},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer applying the sectoral flexible working week (alternative to Labour Act article 20bis).","evidenceIds":["e1","e7"]},"action":{"text":"May adapt the 40-hour week of art. 8 to the needs of production by raising it by up to 5 hours; the week credit is used Monday to Friday, at most 1 hour a day above the daily hours in the work rules. Compliance with the art. 8 weekly duration is achieved by granting full paid rest days.","evidenceIds":["e1","e2","e3","e4","e35","e36","e38","e39","e40"]},"conditions":[{"text":"The regime applies only after the employer has acceded to it under the procedures of chapter 6 (art. 20): act of accession or joint accession agreement, with a document listing the schedules that may be applied (art. 40 § 4), approved by the Restricted Committee, which decides within six weeks of the complete file (extendable by two); without a decision in time the accession is deemed approved, after a reasoned refusal it does not count as made under the CLA (arts. 45-46).","evidenceIds":["e8","e9","e10","e11","e12","e13"]},{"text":"Using the sectoral flexible week means waiving, during the application period, the general flexible-week regime of Labour Act art. 20bis (arts. 14-15).","evidenceIds":["e7","e14","e15"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for clearly defined work (art. 36), and the firm undertakes to maintain its level of employment during the application period (art. 38).","evidenceIds":["e16","e17","e18"]},{"text":"The schedules are added to the work rules, which amends them for the application period, and the workers are informed beforehand, by posting in the firm's premises or on the sites, of the weekly schedule resulting from the use of the credit (art. 47).","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"One rest day per 8 extra hours worked, granted during the uninterrupted 12-month period of art. 48 as soon as one or more bad-weather days, or a period of lack of work for economic reasons, occur that would otherwise have justified temporary unemployment of these workers (art. 17 § 2).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Rest may be granted at other moments only if the internal limit of 65 hours referred to in Labour Act art. 26bis is reached, or the days of § 2 are insufficient to clear the balance of extra hours before the end of the 12-month period (art. 17 § 3).","evidenceIds":["e27","e28","e29"]},{"text":"The rest day must fall on a day on which the worker would normally have worked (art. 18).","evidenceIds":["e30"]},{"text":"The 40-hour average is respected over an uninterrupted period of 12 months whose start and end the employer sets in the application deed; failing that, 1 April to 31 March of the following year (art. 48).","evidenceIds":["e31","e32","e33"]},{"text":"If the rest cannot be granted before the employment contract ends, the extra hours are paid at the latest on the first pay day after the contract ends (art. 50).","evidenceIds":["e34"]}],"quantities":[{"text":"Up to 5 extra hours a week, at most 1 extra hour a day, Monday to Friday.","evidenceIds":["e2","e3","e35","e36"]},{"text":"Extra week-credit hours are paid at the normal hourly rate when the rest days are granted (art. 49).","evidenceIds":["e5","e6","e37"]}],"limitations":["Research packages rq-5b9b1c7013e48234863d6b173d10278e, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-0f3516436078da9655d7fa8a.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Working-time organisation CLA of 22 December 2005 (78810), amended by CLAs of 8 October 2009 (96322) and 26 June 2023 (181723), as summarised on the sheet.","Application requires the procedures of the CLA (application deed, work rules), not detailed in these passages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","LR5 improvement 2026-12-11: the kind is now 'exception' (the regime permits a derogation from the art. 8 weekly duration; the schema has no permission kind); the employer's duties are the rest days and payment. The conditions and timing of arts. 15, 17 §§ 2-3, 18, 20, 36, 38, 40 § 4, 45-48 and 50 are added from the deposited CLA of 22 December 2005 (78810/CO/124, pc124-cao-2005-12-22-working-time), and art. 16 now reads 'needs of production' instead of 'increased production'. The note that the application procedures are not detailed is superseded. The art. 17 § 3 reference to an internal limit of 65 hours is quoted as written; whether the later changes to Labour Act art. 26bis and CLA 123050 (91/143 hours) change that limit for this regime was not settled here. The monthly statements, Fund control and the employer's specific advantage (arts. 21-28, 51-52) are not part of this record; related records: lk-dc71afc9-dcf8-4124-b83e-682be982db41, lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce, lk-f7267aaa-4d51-433a-84a9-945468ee851d, lk-e9907407-788a-417b-97f1-497f36eb6fc8, lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356, lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09. The royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) declares CLA 78810 generally binding, with effect from 1 January 2006 (art. 32 of the Act of 5 December 1968)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e41","e42","e43","e44"],"note":"Start date that the CLA of 22 December 2005 sets for itself. The royal decree of 24 September 2006 makes the CLA generally binding from the same date: it was published on 15 December 2006, less than one year after 1 January 2006 (art. 32 of the Act of 5 December 1968). The archived amending CLAs of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023 do not change the articles quoted here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2dc94770-8b07-43a6-ae27-e8f03239941e

- inputSha256: `1529c55e3648d7a0df2afd3ac96234c6cba3b81bcd9d0ef7e1af10a77840c5ba`
- dependencyDigests: `{"lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1": "f55f70d224965dfe5803b8b794edb6ae8b4343d7f59e5c448a522ba7fa104ac2"}`
- passages: wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (context), wellbeing-at-work-code-2017/p-ac97b1ac5ba49c1cc99468f5 (context), wellbeing-at-work-code-2017/p-775d59d5ebdc98a4f22612b5 (cited), wellbeing-at-work-code-2017/p-575b3a7fbd7b03203d831793 (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-df3773423a3946ad750775fd (context), asbestos-codex-amendment-royal-decree-2025-12-19/p-06773ebbd131cb37189739e6 (cited), asbestos-codex-amendment-royal-decree-2025-12-19/p-6e1ce46b0e0603f66f354f30 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2dc94770-8b07-43a6-ae27-e8f03239941e","kind":"prohibition","title":"Asbestos demolition and removal (Codex art. VI.3-50): demolition and removal of asbestos or asbestos-containing material may be carried out only by undertakings recognised under book VI title 4; since 22 December 2025 simple operations within art. VI.3-54 may also be carried out by undertakings on the list of art. VI.4-23 and by employers that do such work only in their own undertaking under art. VI.4-20, second paragraph (meeting the conditions, notifying the HUA directorate, never for third parties)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"onder de aldaar vermelde voorwaarden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-775d59d5ebdc98a4f22612b5","quote":"<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e11","sourceId":"asbestos-codex-amendment-royal-decree-2025-12-19","passageId":"p-06773ebbd131cb37189739e6","quote":"In artikel VI.3-50 van dezelfde codex wordt het tweede lid vervangen als volgt:"}],"actor":{"text":"Any undertaking that carries out demolition or removal of asbestos or asbestos-containing material, including a construction company that would remove asbestos itself.","evidenceIds":["e1"]},"action":{"text":"Does not carry out asbestos demolition or removal work unless it is recognised under book VI title 4 of the Codex.","evidenceIds":["e1"]},"exceptions":[{"text":"Simple operations (removal methods that may be used only in the cases of annex VI.3-2, A, art. VI.3-54) may also be carried out by undertakings on the list of art. VI.4-23, and by employers that carry out such work only in their own undertaking (art. VI.4-20, second paragraph), under the conditions stated there: they meet the conditions of section 2 and notify the HUA directorate, may not carry out such work for third parties and are not put on the list.","evidenceIds":["e2","e3","e5","e6","e7"]}],"timing":[{"text":"The current wording of the simple-operations derogation (second paragraph) replaced an earlier second paragraph (art. 26 of the royal decree of 19 December 2025), in force on 22 December 2025 according to the Justel amendment note (an annotation).","evidenceIds":["e4","e11"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Split in LR5 from lk-cb91a56d-c94c-49b7-8435-434980794716; passages: p-16f8037e5e50330c83281713 (art. VI.3-50), p-72e97cdb7fbaa679f6b0c058 (art. VI.4-20), p-775d59d5ebdc98a4f22612b5 (art. VI.3-54).","Annex VI.3-2 (the cases and measures for simple operations) was not read. The conditions of arts. VI.4-21 and VI.4-22 for listed companies are recorded in lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1. Record lk-4c98ce56-4b71-45d3-83a3-6f1f3952be09 states the same restriction from the amending royal decree and the Welfare Act art. 6bis (which speaks of works 'in which significant quantities of asbestos can be released'); it is a possible duplicate or companion and was not merged here (not assigned). The P1-059 FAQ propositions (guidance) describe a simple-handling regime from before this reform and may be outdated; not resolved here.","Not triggered: work that is not demolition or removal of asbestos (for example repair or maintenance under chapter IX of title 3, arts. VI.3-41 to VI.3-49). Flie must not present any staffing or work-order field as proof of recognition or listing.","LR5 improvement 2026-12-15: split from the compound record lk-cb91a56d-c94c-49b7-8435-434980794716, which joined the restriction on who may carry out asbestos demolition or removal (art. VI.3-50) and the employer's work-plan duty (art. VI.3-51), with different actors, triggers and amending decrees. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-cb91a56d-c94c-49b7-8435-434980794716","evidenceIds":["e1"],"note":"Atomic successor: the restriction of art. VI.3-50 on who may carry out asbestos demolition or removal, with its simple-operations derogation."},{"type":"DEPENDS_ON","target":"lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1","evidenceIds":["e2","e3","e5"],"note":"The derogation applies 'onder de aldaar vermelde voorwaarden' of art. VI.4-20 (and the conditions of art. VI.4-21), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e8","e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.3-50, Art. VI.4-20, Art. VI.3-54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42f4a2af-009f-456c-91d1-776784daf316

- inputSha256: `8e75e7186622e8e56adcc36f4e16669c5cdb4993f2097487fbfcbdc46cac0d5b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0db78344cd48d482675443d2 (cited), wellbeing-at-work-code-2017/p-c857e00fa159099fc8fd3f76 (cited), wellbeing-at-work-code-2017/p-761901da3a1c14aeaa894a12 (context), wellbeing-at-work-code-2017/p-61cad3bafa3d1ba8567073ef (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42f4a2af-009f-456c-91d1-776784daf316","kind":"obligation","title":"Where workers are exposed to a fall of more than 2 m, work and walkways are fitted with collective protection: guardrails with intermediate rail and toe board, solid or mesh panels or equivalent, interrupted only at ladder access; the top rail at 1 to 1.2 m, intermediate rail at 40 to 50 cm, toe boards at least 15 cm, panels at least 1 m (70 cm allowed for walls or sills meeting set sizes); dangerous inaccessible zones are signed and physically closed off; and when protection must be removed for special work, effective substitute measures are taken (Codex annex IX.1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Wanneer de werknemers blootgesteld zijn aan een val van meer dan 2 m, dan zijn de werk- en loopvlakken met volgende CBM uitgerust:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij leuningen met tussenleuning en kantlijst die aan de vloer aansluit;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Deze CBM mogen enkel worden onderbroken op de toegangsplaats tot een ladder."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De bovenlat van een leuning bevindt zich op 1 m tot 1,2 m hoogte boven de werk- of loopvlakken."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Tussen de bovenlat en de kantlijst is een tussenleuning aangebracht tussen 40 tot 50 cm boven het werk- of loopvlak gelegen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De kantlijsten zijn ten minste 15 cm hoog."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De volle of uit traliewerk bestaande panelen zijn ten minste 1 m hoog"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De hoogte van de beveiliging boven het werk- of loopvlak mag tot 70 cm worden verlaagd als ze bestaat:"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"uit een muur waarvan de som van de hoogte en de dikte gelijk is aan of groter is dan 1,3 m;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"worden doeltreffende vervangende veiligheidsmaatregelen getroffen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"worden deze plaatsen aangeduid door waarschuwingsborden voor gevaar"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"uit een bank van een vensteropening indien de breedte van de opening kleiner is dan of gelijk aan 2 m."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0db78344cd48d482675443d2","quote":"arbeidsmiddelen voor tijdelijke werkzaamheden op hoogte, inzonderheid artikel IV.5-2,"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij volle of uit traliewerk bestaande panelen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij elke andere inrichting die een gelijkwaardige beveiliging biedt."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"elementen behoorlijk afgebakend."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Indien deze elementen niet op een afstand van ten minste 1,5 m van de lege ruimte gelegen zijn, dan voldoen ze aan de vereisten gesteld voor de beveiligingselementen bedoeld in de punten 2 en 3."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Als het uitvoeren van een speciaal werk het tijdelijk wegnemen van een beveiligingselement tegen het vallen noodzakelijk maakt"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Behalve als het gaat om gelaste, geklonken of geschroefde metalen elementen, zijn de leuningen, tussenleuningen, de kantlijsten en de panelen aan de binnenkant van het steunelement vastgehecht."}],"actor":{"text":"Employer whose workers are exposed to a fall of more than 2 m (construction sites included).","evidenceIds":["e1"]},"action":{"text":"Equip work and walking surfaces with collective protective equipment: guardrails with intermediate rail and toe board, solid or mesh panels, or equivalent protection, interrupted only at ladder access; fix the guardrails, intermediate rails, toe boards and panels to the inner side of the supporting element, except for welded, riveted or screwed metal elements; mark inaccessible dangerous parts of the site with warning signs and close them off physically; when a protection must be removed temporarily for special work, take effective substitute measures.","evidenceIds":["e1","e2","e3","e10","e11","e13","e14","e15","e16","e18","e20"]},"quantities":[{"text":"Fall height trigger: more than 2 m. Top rail 1 to 1.2 m; intermediate rail 40 to 50 cm; toe board at least 15 cm; panels at least 1 m.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"Height may be reduced to 70 cm for a wall whose height plus thickness is at least 1.3 m, or a window sill where the opening is at most 2 m wide.","evidenceIds":["e8","e9","e12"]},{"text":"Where the physical elements closing off an inaccessible dangerous part of the site stand less than 1.5 m from the void, they must meet the requirements for guardrails and panels (points 2 and 3).","evidenceIds":["e17"]}],"limitations":["Research package rq-1e88a7abf6950588e39767938dad83ec. Passages cited: p-0db78344cd48d482675443d2, p-c857e00fa159099fc8fd3f76.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex IX.1-1 (p-0db78344cd48d482675443d2) only lists the Codex provisions whose risk analysis drives collective measures (electrical installations, temporary work at height, hyperbaric work, chemical, carcinogenic, asbestos and biological agents); it adds no separate rule and is cited for context. Book IV title 5 (art. IV.5-2) and the royal decree of 25 January 2001 annex IV were not compared with this annex here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. NIX.1-2, Art. NIX.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-954eea35-8731-4c13-9971-9549ea222c8f

- inputSha256: `d951f626db83d64a0ff7cd2528cd905de953c5c78f8d5a53ccfefbbf30af0e37`
- dependencyDigests: `{"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109": "358b6b2ba74932cb97e31b4fdaa75b6c48a56bbabac0566cbe09e56a75174f7f", "lk-6d54e53b-c7bf-4d7b-80a9-933101317647": "8588b694f4cd47de7a8f391ffd3fbd6ce93fccd54b9c9aaf6b15212c134a748b"}`
- passages: wellbeing-at-work-code-2017/p-aea4887fe9eb822efa3d7e31 (context), wellbeing-at-work-code-2017/p-d70f5c9d11185ed71d61ddcd (cited), wellbeing-at-work-code-2017/p-50f132e517411d13cc3f2d94 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-954eea35-8731-4c13-9971-9549ea222c8f","kind":"definition","title":"For tetanus vaccination at work, anti-tetanus vaccine is a vaccine of adsorbed tetanus anatoxin; basic vaccination is three successive intramuscular injections of 0.5 ml, the first two four to eight weeks apart and the third six to twelve months after the second; a booster is one intramuscular injection of 0.5 ml after the basic vaccination (Code art. VII.1-64)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"Voor de toepassing van deze onderafdeling dient te worden verstaan onder:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"waarvan de eerste twee worden uitgevoerd met een tussentijd van vier"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"acht weken en de derde, zes"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"twaalf maanden na de tweede inspuiting;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d70f5c9d11185ed71d61ddcd","quote":"rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Definitions used by the subsection on tetanus vaccination (arts. VII.1-64 to VII.1-68) for workers, vaccinating doctors and the occupational physician.","evidenceIds":["e1"]},"action":{"text":"'Anti-tetanus vaccine' is a vaccine of adsorbed tetanus anatoxin; 'basic vaccination' is a series of three successive intramuscular injections of 0.5 ml anti-tetanus vaccine; 'booster' is one intramuscular injection of 0.5 ml anti-tetanus vaccine following the basic vaccination.","evidenceIds":["e2","e3","e7"]},"conditions":[{"text":"Scope: title VII.1 applies to work in which workers are or may be exposed to biological agents (art. VII.1-1).","evidenceIds":["e8"]}],"quantities":[{"text":"Basic vaccination: three 0.5 ml injections, the second four to eight weeks after the first and the third six to twelve months after the second (the 'à' between the two numbers of each range is lost in the extraction).","evidenceIds":["e3","e4","e5","e6"]},{"text":"Booster: one 0.5 ml injection.","evidenceIds":["e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters.","Which workers need tetanus vaccination is set by art. VII.1-65 through annex VII.1-6, which is an image not extracted in the archived text, and by the risk analysis (chance of exposure to Clostridium tetani); which construction work is concerned was not verified.","Article without an amendment marker in the archived consolidation; the start date is the one that Justel shows for the Code as a whole (12 June 2017).","LR5 improvement 2026-12-16: split from lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac, which joined the art. VII.1-64 definitions, the workers' ten-year booster of art. VII.1-67 and the occupational physician's wound booster of art. VII.1-68; this record states art. VII.1-64 only from the archived text.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5c2742c9-023d-49e8-8a2d-9e0c0ff8f2ac","evidenceIds":["e3","e7"],"note":"Atomic successor: art. VII.1-64 definitions (basic vaccination, booster)."},{"type":"DEFINES","target":"lk-1ea3b821-078f-4b27-b2f3-d58f1c8b7109","evidenceIds":["e7"],"note":"Defines the booster ('rappelinenting') and basic vaccination used in art. VII.1-67."},{"type":"DEFINES","target":"lk-6d54e53b-c7bf-4d7b-80a9-933101317647","evidenceIds":["e7"],"note":"Defines the booster and basic vaccination used in art. VII.1-68."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VII.1-64, Art. VII.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9defba0b-5db0-40a4-b834-0633209690c4

- inputSha256: `f52dc85d3faef49efd631d1443d408ac901bdae68153de01cb104d02532b3fa9`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b57d005042e78362282c4565 (context), wellbeing-at-work-code-2017/p-bab7fd6afb7948387b197b1b (cited), wellbeing-at-work-code-2017/p-13d6e78420fd594f5ab08b8f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9defba0b-5db0-40a4-b834-0633209690c4","kind":"obligation","title":"Codex on well-being at work art. VI.1-28: containers and pipes of hazardous chemical agents not labelled under CLP are clearly marked with content, nature and hazards using CLP-conform labels; for fixed tanks over 500 litres a label at each tap point with name, pictogram, H and P statements suffices, and for laboratory glassware a marking giving immediate hazard information","jurisdiction":"BE","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"Voor laboratoriumglaswerk wordt hieraan voldaan"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bab7fd6afb7948387b197b1b","quote":"onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien"}],"actor":{"text":"Employers using hazardous chemical agents in containers or pipes.","evidenceIds":["e1"]},"action":{"text":"Label containers and pipes not labelled under CLP with content, nature and hazards using a CLP-conform marking.","evidenceIds":["e1"]},"conditions":[{"text":"Fixed tanks above 500 litres: a label at each draw-off point suffices; laboratory glassware: marking giving immediate information.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The duty applies without prejudice to the derogations provided in Regulation (EC) No 1272/2008 (CLP).","evidenceIds":["e5"]}],"quantities":[{"text":"500 litres for fixed tanks.","evidenceIds":["e2"]}],"limitations":["Research package rq-ae302a8c337df511aeab04d3ce98a31b (wellbeing-at-work-code-2017). Assigned passages p-bab7fd6afb7948387b197b1b.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","CLP Regulation (EC) 1272/2008 was not read here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. VI.1-28."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73626a06-3f24-4d56-9b2d-64072cb64384

- inputSha256: `33cb1c93769b3d99a97b86c8250175b6ab3c7c053ee916dba7fd0305ae18517a`
- dependencyDigests: `{"lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a": "9a90e01034c8acdeb40db22569be572db29893794996cd549c0e13491f689876"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-819b763c1ff82934c55f0c70 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-14e01bf6b56e7d02f3cf6193 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c5086fa5552281050bb9fa48 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ce6793b8698d91cad06208b5 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-391f553c98ca2eb8f841d157 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c761ede7bd4616f2e73087bc (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-2bd3b5b3b7105d93699c8208 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-37c8f90a224038a9194cf02e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1a6c1878665a1d1c69491ba2 (context), flemish-enforcement-framework-decree-2023-codex/p-0da898db09cdc81e9979bea8 (context), flemish-enforcement-framework-decree-2023-codex/p-651b21429096b56b45b8d572 (cited), flemish-enforcement-framework-decree-2023-codex/p-b7a13fbea9f4d273a499f72c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73626a06-3f24-4d56-9b2d-64072cb64384","kind":"deadline","title":"Omgevingshandhavingsbesluit art. 14 § 5: the Flemish minister for environment decides on the appeal against an administrative restoration decision within a time bar of ninety days after it is lodged, extendable once by sixty days if the appellant is notified of the extension by a notice sent within the initial ninety days; where the appeal concerns spatial-planning restoration measures the minister asks the non-binding advice of the Flemish Restoration Council and the ninety days are suspended from that request until the advice is given or its forty-five-day advice period expires; if the minister does not decide in time or the extension notice is late, the restoration decision lapses","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"§5. Binnen een vervaltermijn van negentig dagen na het instellen van het beroep conform paragraaf 1, tweede lid, neemt de Vlaamse minister, bevoegd voor omgeving, een beslissing over het beroep en in voorkomend geval een nieuwe bestuurlijke herstelbeslissing."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"Als het ingestelde beroep betrekking heeft op publieke herstelmaatregelen voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening worden beschermd, wint de Vlaamse minister, bevoegd voor omgeving, het advies in van de Vlaamse Herstelraad, vermeld in artikel 16."},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"Het advies is niet bindend. Indien het advies niet wordt verleend binnen vijfenveertig dagen na de betekening van de adviesaanvraag, kan aan de adviesvereiste worden voorbijgegaan."},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"De Vlaamse minister, bevoegd voor omgeving, kan de beslissingstermijn, vermeld in het eerste lid, eenmalig verlengen met zestig dagen, op voorwaarde dat de beroepsindiener van die termijnverlenging op de hoogte wordt gebracht met een kennisgeving die verzonden wordt binnen de initiële termijn van negentig dagen."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"De termijn van negentig dagen is geschorst vanaf de adviesaanvraag, vermeld in het derde lid, tot de dag dat het advies wordt verleend of tot de termijn voor het verlenen van advies is verstreken."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-14e01bf6b56e7d02f3cf6193","versionStart":"2026-04-01","quote":"Als de Vlaamse minister, bevoegd voor omgeving, niet tijdig beslist over het beroep of als de kennisgeving van een termijnverlenging niet tijdig wordt gedaan, vervalt de herstelbeslissing. Degene aan wie het bestuurlijk herstelbevel is opgelegd en de herstelinstantie die de bestreden bestuurlijke herstelbeslissing heeft genomen, worden schriftelijk op de hoogte gebracht van het verval."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e8","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-391f553c98ca2eb8f841d157","versionStart":"2026-04-01","quote":"ART 14. (vanaf 2026-04-01)"},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-37c8f90a224038a9194cf02e","versionStart":"2026-04-01","quote":"Zolang de Vlaamse herstelraad, vermeld in artikel 16 van dit besluit, niet is samengesteld conform artikel 16, §4, van dit besluit, worden zijn bevoegdheden waargenomen door de Hoge Raad voor de Handhavingsuitvoering, vermeld in artikel 6.3.7 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-651b21429096b56b45b8d572","versionId":"1483394","versionStart":"2023-09-08","quote":"worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren."},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e13","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;"}],"actor":{"text":"The Flemish minister for environment.","evidenceIds":["e1"]},"action":{"text":"Decides on the appeal and, where applicable, takes a new administrative restoration decision.","evidenceIds":["e1"]},"conditions":[{"text":"Where the appeal concerns public restoration measures for public damage to interests protected by the Flemish Spatial Planning Code, the minister obtains the non-binding advice of the Flemish Restoration Council (art. 16); the advice requirement can be passed over if no advice is given within forty-five days after service of the request. As long as that council has not been composed under art. 16, § 4, the Hoge Raad voor de Handhavingsuitvoering exercises its powers (art. 21).","evidenceIds":["e2","e3","e10"]},{"text":"The extension by sixty days is possible once and only if the appellant is notified of it by a notice sent within the initial ninety days.","evidenceIds":["e4"]}],"exceptions":[{"text":"The ninety-day term is suspended from the request for advice of the Flemish Restoration Council until the day the advice is given or the advice period expires.","evidenceIds":["e5"]},{"text":"Transition: procedures aimed at imposing administrative restoration measures, including enforcement requests, that were formally started before the Kaderdecreet Vlaamse Handhaving became applicable to the regulation concerned are completed under the procedural rules then in force, by the authorities then competent (Kaderdecreet art. 105, § 2). For such a procedure the decision term and the lapse of art. 14, § 5, may therefore not be the ones that apply. The chapters of the decree of 26 April 2024 that implement the Kaderdecreet, listed in art. 25, 1°, entered into force on 1 April 2026.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Decision within a time bar of ninety days after the appeal is lodged, extendable once by sixty days; suspended during the Restoration Council advice period in spatial-planning cases.","evidenceIds":["e1","e4","e5"]},{"text":"If the minister does not decide in time, or the extension notice is not sent in time, the restoration decision lapses; the person on whom the restoration order was imposed and the restoration authority are informed of the lapse in writing.","evidenceIds":["e6"]},{"text":"The decree applies from 1 April 2026 (art. 25, 3°).","evidenceIds":["e7"]}],"quantities":[{"text":"Ninety, sixty and forty-five days.","evidenceIds":["e1","e3","e4"]}],"limitations":["Successor of lk-c4234dd9-f4ea-4016-b0cd-da46ead3c490 (split in LR5 improvement 2026-12-17): covers only the ministerial decision term of art. 14, § 5, first and third to sixth paragraphs (decision, Restoration Council advice and suspension, extension, lapse). Notification of the decision within ten days (art. 14, § 6): lk-83889b1a-6610-4bd7-8272-b6e37465eeba. Lodging the appeal: lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a; admissibility notice: lk-18a27428-1674-4472-a493-4a54789a7b6d; departmental advice: lk-c7670b80-1ed4-49ec-bab2-edd64d8802a7.","Art. 14, § 5, second paragraph, separately lets the minister also decide on penalty payments (dwangsommen) already forfeited under the contested decision ('De Vlaamse minister, bevoegd voor omgeving, kan ook een beslissing nemen over de dwangsommen die eventueel op grond van de bestreden beslissing al verbeurd zijn'; quoted as evidence in lk-83889b1a-6610-4bd7-8272-b6e37465eeba). That is a discretionary power, not part of this decision term; the decree states no separate term for it, and whether the ninety-day time bar and the lapse apply to it is not stated (UNKNOWN).","The ninety days run 'na het instellen van het beroep conform paragraaf 1, tweede lid'; the second paragraph of § 1 concerns the suspensive effect and the filing rules are in its third paragraph, so the reference is read as the lodging of the appeal; the text gives no further indication. For the spatial-planning cases, the lapse date can only be computed once the dates of the advice request and of the advice (or the end of the advice period) are known.","Kaderdecreet art. 102/2 (appeal to the Handhavingscollege against the final administrative decision on administrative restoration within forty-five days) is outside this record; see lk-9f9d1348-0fc6-42ad-85f4-7b93dc691fd6.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). Art. 14 and art. 25 are archived in one version each, from 1 April 2026. The authentic Gazette text, corrections and amendments after the archive date were not verified.","Whether a given procedure counts as formally started before the Kaderdecreet became applicable to the regulation concerned must be checked case by case. The former procedural rules were not read, so their terms are unknown here. Transitional rule: lk-0b6f571f-84b7-4689-8682-5cecda7a8a4f. Whether the Flemish Restoration Council has already been composed was not checked.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c4234dd9-f4ea-4016-b0cd-da46ead3c490","evidenceIds":["e1","e4","e6"],"note":"Atomic successor: art. 14, § 5 ministerial decision term, suspension, extension and lapse."},{"type":"DEPENDS_ON","target":"lk-5dd835c7-3e5f-4fd6-a91f-efce9d8f9d7a","evidenceIds":["e1"],"note":"The term runs from the lodging of the appeal stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e8","e9"],"note":"Start of the version printed in the Codex Vlaanderen text: the latest start date shown for the quoted Art. 14, Art. 25. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869

- inputSha256: `29fd9c3a7d61ee2c6bcf36ab9000cddcce0f089667b8176162b9d46ced4d050e`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-5ee8901224f57ad2248b262d (cited), flemish-sewage-plant-discharge-decree-2014/p-2329699ea5fd59e361793797 (cited), flemish-sewage-plant-discharge-decree-2014/p-3c46348ad5024d74adaee818 (context), flemish-sewage-plant-discharge-decree-2014/p-130c1b5231a777af126f42c8 (context), flemish-sewage-plant-discharge-decree-2014/p-57e3f04b3bff6cb137fe0dcb (cited), flemish-sewage-plant-discharge-decree-2014/p-e6a07380db50180000467241 (context), flemish-sewage-plant-discharge-decree-2014/p-9be97cacc692c948a4775e23 (cited), flemish-sewage-plant-discharge-decree-2014/p-bf86df9e30137c79dad65803 (context), flemish-sewage-plant-discharge-decree-2014/p-8fcc48ad5361f301107abd27 (context), flemish-sewage-plant-discharge-decree-2014/p-79642991730e931e857f2d18 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869","kind":"deadline","title":"Flemish Government decree of 21 February 2014 on discharging industrial waste water onto a public sewage treatment plant, art. 25 (Codex version from 19 April 2014), read with arts. 23, 24, second and fourth paragraphs, 29, first paragraph, and 33, first and second paragraphs (version from 1 January 2019): the operator signs nv Aquafin's contract proposal and submits the signed sanitation contract to Aquafin by notification at the latest 28 days after receiving the proposal, on pain of nullity; if the operator appeals against the proposal within the art. 29 period, the unsigned proposal counts as the sanitation contract until the appeal is decided, and the operator then signs the proposal confirmed on appeal, or adjusted after the decision and signed by Aquafin, on pain of nullity and sends it to Aquafin within 28 days of receiving it","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-2329699ea5fd59e361793797","versionId":"1237963","versionStart":"2014-04-19","quote":"Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid."},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-2329699ea5fd59e361793797","versionId":"1237963","versionStart":"2014-04-19","quote":"Als de exploitant binnen de termijn, vermeld in artikel 29, eerste lid, beroep instelt tegen het contractvoorstel van de nv Aquafin, geldt het door de exploitant niet-ondertekende contractvoorstel als saneringscontract tot de datum waarop over het beroep uitspraak wordt gedaan."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-2329699ea5fd59e361793797","versionId":"1237963","versionStart":"2014-04-19","quote":"In afwijking van het eerste lid, ondertekent de exploitant in voorkomend geval het in beroep bevestigde of het na de uitspraak in beroep aangepaste en door de nv Aquafin ondertekende contractvoorstel op straffe van nietigheid en stuurt het naar de nv Aquafin binnen achtentwintig dagen."},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-57e3f04b3bff6cb137fe0dcb","versionId":"1237961","versionStart":"2014-04-19","quote":"Voor de aanvragen, vermeld in artikel 22, vierde lid, legt de nv Aquafin, uiterlijk achtentwintig dagen na de aanvraagdatum, een door haar ondertekend contractvoorstel via een kennisgeving voor aan de exploitant."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-9be97cacc692c948a4775e23","versionId":"1237967","versionStart":"2014-04-19","quote":"Op straffe van onontvankelijkheid wordt het beroep binnen achtentwintig dagen die volgen op de ontvangst van het contractvoorstel van de nv Aquafin, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, samen met het gemotiveerde contractvoorstel via een kennisgeving ingediend bij de VMM."},{"id":"e6","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-57e3f04b3bff6cb137fe0dcb","versionId":"1237961","versionStart":"2014-04-19","quote":"Voor de aanvragen, vermeld in artikel 22, tweede en derde lid, legt de nv Aquafin, uiterlijk eenentwintigdagen na de aanvraagdatum, een gemotiveerd contractvoorstel ter advisering voor aan de VMM."},{"id":"e7","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-5ee8901224f57ad2248b262d","versionId":"1237962","versionStart":"2014-04-19","quote":"Als het advies van de VMM gunstig is, deelt de nv Aquafin, uiterlijk veertiendagen na de ontvangst van het advies van de VMM, het door haar ondertekende contractvoorstel via een kennisgeving mee aan de exploitant."},{"id":"e8","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-5ee8901224f57ad2248b262d","versionId":"1237962","versionStart":"2014-04-19","quote":"De nv Aquafin deelt het door haar ondertekende en aangepaste contractvoorstel, binnen veertien dagen na de ontvangst van de beslissing van de minister of na het verstrijken van de gestelde termijn, via een kennisgeving mee aan de exploitant."},{"id":"e9","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-5ee8901224f57ad2248b262d","versionId":"1237962","versionStart":"2014-04-19","quote":"Bij gebrek aan een advies binnen de gestelde termijn wordt de VMM geacht een gunstig advies te hebben uitgebracht."},{"id":"e10","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-79642991730e931e857f2d18","versionId":"1380034","versionStart":"2019-01-01","quote":"Binnen achtentwintig dagen na de ontvangst van de beslissing van de minister, vermeld in artikel 32, ondertekent de nv Aquafin het gemotiveerde contractvoorstel, dat in overeenstemming is met de beslissing van de minister, en legt het voor aan de exploitant."},{"id":"e11","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-79642991730e931e857f2d18","versionId":"1380034","versionStart":"2019-01-01","quote":"Uiterlijk achtentwintig dagen na de ontvangst van het contractvoorstel, vermeld in het eerste lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid."}],"actor":{"text":"The operator ('exploitant') who receives a sanitation contract proposal from nv Aquafin under art. 23, second paragraph (dewatering), or art. 24, second or fourth paragraph (permanent, temporary or emergency discharge).","evidenceIds":["e1"]},"action":{"text":"Signs the contract proposal and submits the signed sanitation contract to Aquafin by notification within 28 days of receiving it, on pain of nullity.","evidenceIds":["e1"]},"conditions":[{"text":"Dewatering route: for a dewatering application (art. 22, fourth paragraph) Aquafin sends the operator, by notification, a contract proposal it has signed, at the latest 28 days after the application date (art. 23, second paragraph).","evidenceIds":["e4"]},{"text":"Route after VMM advice: for an application for a permanent or temporary discharge or an emergency discharge (art. 22, second and third paragraphs) Aquafin first submits a reasoned proposal to the VMM for advice (art. 23, first paragraph); it then sends the operator, by notification, the proposal it has signed within 14 days after receipt of a favourable VMM advice, an advice not given within the VMM's 21-day period counting as favourable (art. 24, first and second paragraphs), or, after an unfavourable advice, the proposal it has signed and adjusted within 14 days after the minister's decision or the expiry of the minister's period (art. 24, fourth paragraph). The 28-day signature period also runs from receipt of that proposal.","evidenceIds":["e1","e6","e7","e8","e9"]}],"exceptions":[{"text":"If the operator appeals against Aquafin's contract proposal within the period of art. 29, first paragraph (28 days after receiving the proposal, lodged with the VMM by notification together with the reasoned proposal, on pain of inadmissibility), the unsigned proposal counts as the sanitation contract until the appeal is decided; by derogation from the 28-day rule the operator then signs the proposal confirmed on appeal, or adjusted after the decision and signed by Aquafin, on pain of nullity and sends it to Aquafin within 28 days.","evidenceIds":["e2","e3","e5"]}],"timing":[{"text":"At the latest 28 days after receipt of the contract proposal, on pain of nullity.","evidenceIds":["e1"]},{"text":"After an appeal (art. 33): Aquafin signs the reasoned proposal that accords with the minister's decision and submits it to the operator within 28 days after receiving that decision; the operator signs it and submits the signed sanitation contract to Aquafin by notification at the latest 28 days after receiving that proposal, on pain of nullity.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"28 days to sign; in the appeal case, 28 days to sign and return the confirmed or adjusted proposal.","evidenceIds":["e1","e3"]}],"limitations":["Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, the Flemish Government decree of 21 February 2014), archived from Codex on 9 December 2026; Codex shows arts. 6, 10, 23, 25 and 29 in versions from 19 April 2014 and arts. 1, 9, 22 and 33 in versions from 1 January 2019, all without an end date. A consolidation is not the Official Gazette: the Gazette texts were not read.","Days are calendar days (art. 1, 2°, not quoted). Art. 25, second paragraph, does not itself say from when the 28 days for signing the confirmed or adjusted proposal run; the starting point comes from art. 33, which is archived only in its version from 1 January 2019. Whether the same starting point applied before that date was not established. The appeal procedure beyond art. 29, first paragraph, and art. 33, first paragraph and second paragraph, first sentence, was not assessed.","The other rules of the original record lk-4d4b032b-5974-42d5-acf8-3308a46ce843 are held in its successors lk-24398a0f-d212-4645-adcd-7583cb2141a2, lk-61bd4112-aed0-4a5e-af71-b7db78fadd6b, lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c, lk-db736c56-3905-4760-ae71-413eda225edd, lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869 (contract scope, application, timetable and 48-hour report, nullity, 28-day signature); lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c is itself split into lk-bcdef1f4-9507-45c8-9cf6-cedfb3dea4a6 (timetable content and its drawing up before the discharge) and lk-5eeea191-519c-437c-8d76-832016aeb6f5 (48-hour report of the actual dates for dewatering). The VLAREM II art. 5.53.6.1.3, § 5, consent rule for more than 10 m³ per hour and the sub-rubric 53.2 classification are recorded in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd and lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d (see also lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac) and are not repeated here.","Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages; which dewatering discharges need a sanitation contract is for the company to confirm with Aquafin.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d4b032b-5974-42d5-acf8-3308a46ce843","evidenceIds":["e1"],"note":"Atomic successor (art. 25 signature deadline) of the compound original, from the same archived text; the appeal derogation is added from the same passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-19","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen versions of arts. 23, 24, 25 and 29, which contain the 28-day signature rule. The starting point of the period after an appeal comes from art. 33, which is archived only in its version from 1 January 2019. Earlier versions may have applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bade3536-61e5-46c2-adce-1a0866dab9c0

- inputSha256: `01df5afebe3c186e592fb84a30370b444c8361e9e9a09bc65614d3e17091661a`
- dependencyDigests: `{"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9": "eb2ec077a3e3a863b9e53f8e0d30d9627255fc563201d93f387a502f4dc9294f"}`
- passages: flemish-soil-decree-2006/p-13e51997d1c93dcd4f24d7c6 (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (cited), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-aeb9447882a808f53b660a05 (context), flemish-vlarebo-2007/p-2af85cd190e3f6b0c045a78d (context), flemish-vlarebo-2007/p-09747c0604f598c2358fe659 (cited), flemish-vlarebo-2007/p-415691e1b0145691d7336cde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bade3536-61e5-46c2-adce-1a0866dab9c0","kind":"deadline","title":"Soil Decree art. 122, § 6 (version from 17 July 2017), with arts. 153, 154, § 1, and 155, § 1 (current versions; future versions with unknown commencement show § 6 and arts. 153 to 155 only as dots): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decisions under art. 122, §§ 4 and 5 (closure of a risk installation), by registered letter or delivery against receipt within thirty days after notification and with a copy of the decision, on pain of inadmissibility; for a decision on exemption from the remediation duty the appeal is a full appeal, except for parts in which OVAM ruled as soil remediation expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-fee08f0fb91634344777a0e5","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-09747c0604f598c2358fe659","versionId":"1553785","versionStart":"2026-12-06","quote":"Het beroep, vermeld in artikel 146 en 153 van het Bodemdecreet, wordt met een ter post aangetekende zending betekend of tegen ontvangstbewijs afgegeven aan de Vlaamse Regering, per adres van de juridische dienst."},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-09747c0604f598c2358fe659","versionId":"1553785","versionStart":"2026-12-06","quote":"Bij het beroep, vermeld in artikel 153 van het Bodemdecreet, wordt, op straffe van niet-ontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."}],"actor":{"text":"Any interested party (alle belanghebbenden), for example the operator of the closed risk installation who received OVAM's summons or OVAM's decision on its reasoned position for exemption.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decisions under art. 122, § 4 (summons to carry out a descriptive soil investigation or to proceed to remediation) and § 5 (exemption from the remediation duty), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, with a copy of the contested decision, each on pain of inadmissibility; other documents the Flemish Government prescribes must also be attached on pain of inadmissibility (art. 154, § 1, version from 20 August 2026); VLAREBO art. 211 (version from 6 December 2026) adds that the appeal goes to the Flemish Government at the address of its legal service, and repeats that a copy of the contested decision must be attached on pain of inadmissibility. Whether other documents are prescribed was not checked and is unknown.","evidenceIds":["e3","e4","e10","e11"]},{"text":"The appeal is non-suspensive (art. 153): lodging it does not by itself suspend OVAM's decision.","evidenceIds":["e2"]},{"text":"Scope of review (art. 155, § 1, version from 20 August 2026): for a decision on exemption from the remediation duty, such as a decision under art. 122, § 5, the appeal is a full appeal, except for the parts in which OVAM ruled as soil remediation expert; in other cases the Flemish Government only reviews whether the decision or the relevant part is manifestly unreasonable. Whether a summons under § 4 counts as a designation of the person liable for remediation (full appeal) or as another case (marginal review) is not stated and stays unknown.","evidenceIds":["e5","e6","e9"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start and end of the term follow art. 4, § 1, of the Soil Decree (version from 1 April 2019), unless a provision says otherwise: the start day depends on the mode of notification (registered letter with acknowledgment of receipt, registered or ordinary letter, or delivery against receipt); the term expires at midnight of its last day and, if that day is a Saturday, Sunday or legal holiday, on the next working day.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"30 days.","evidenceIds":["e3"]}],"limitations":["Scope: art. 122 sits in Title III (soil remediation), chapter X (closure of a risk installation) of the Soil Decree; arts. 153 to 155 form Title III, chapter XV (administrative appeal), section II (other appeals). The decree's definitions (art. 2) define risk land and risk installations; no scope exclusion for these articles beyond the art. 153 carve-out for arts. 146 to 152 was found; that does not prove none exists.","Versions: art. 122 read in version 1319827 (from 17 July 2017), art. 153 in version 1124492 (from 14 February 2009), arts. 154 and 155 in versions 1548629 and 1548630 (from 20 August 2026) and art. 4 in version 1329939 (from 1 April 2019); the publisher end 31 December 2999 only marks open-ended replacement by a future version. Earlier versions of arts. 154 and 155 are not archived: the quoted words of art. 154, § 1, already stood in the Codex on 1 January 2015 and those of art. 155, § 1, on 22 June 2024 (read in the Codex open data on 24 December 2026; not archived), so the form, term and scope of review for a decision notified before 20 August 2026 still need an archived text. The Flemish government decree of 16 October 2026 does not amend these articles.","Future versions (Codex ToekomstigeArtikelVersies, placeholder start 3000-01-01, commencement to be set by the Flemish Government): in art. 122 (version 1429130) § 6 reads only '....' while § 5 is unchanged, and arts. 153 to 155 (versions 1429133 to 1429135) read only '...'. Their commencement is unknown; they are not in force and not stated as law here. Reading the dots as a repeal is an inference because the amending act was not read; what appeal route, if any, would replace this one is unknown.","Art. 154, § 2, and art. 155, §§ 2 and 3 (admissibility notice within fourteen days, decision within ninety days, further rules) are not recorded here. Art. 4, § 2 (digital notifications and procedures under rules of the Flemish Government) was not checked for a digital appeal route; unknown.","OVAM's 60-day decision period on the operator's reasoned position is held in lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9; the operator's 90-day reasoned-position deadline in lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7.","Split from lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3. This record holds only the appeal of art. 122, § 6, with the procedure of arts. 153 to 155 in their current versions; quotations re-checked against the archived Codex texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3","evidenceIds":["e1"],"note":"Atomic successor: appeal of all interested parties under Soil Decree art. 122, § 6, with arts. 153 to 155."},{"type":"DEPENDS_ON","target":"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9","evidenceIds":["e1"],"note":"The appeal lies against OVAM's decisions under art. 122, § 5, including the decision on the operator's reasoned position held in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen versions of arts. 154 and 155. The rule probably applied earlier: the quoted words of art. 154, § 1, stood in the Codex on 1 January 2015 and those of art. 155, § 1, on 22 June 2024 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived versions of arts. 122, 153, 154 and 155 show only the publisher's placeholder end 31 December 2999. Future versions, from a date still to be set by the Flemish Government, leave art. 122, § 6, and arts. 153 to 155 empty. That date is unknown. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-feeb96f57e1fc807057b47d6 (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.4-31.Op initiatief van de [2 preventieadviseur-arbeidsarts]2 kan het soort [1 aanvullende medische handelingen bedoeld in bijlage I.4-5]1, vervangen worden door andere type handelingen waarvan het resultaat dezelfde waarborgen inzake validiteit en betrouwbaarheid biedt.
In dat geval kiest de [2 preventieadviseur-arbeidsarts]2 voor handelingen die de lichamelijke integriteit van de werknemer het meest respecteren en zijn veiligheid waarborgen.
[1 De preventieadviseur-arbeidsarts motiveert zijn keuze in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW.]1
De preventieadviseur-arbeidsgeneesheer licht het Comit� vervolgens in over het type uitgevoerde handelingen.
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-0cdaf297960b780ba2c8398b (cited by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.4-32.[1 � 1. De frequentie van de periodieke gezondheidsbeoordeling en van de aanvullende medische handelingen is vastgelegd in bijlage I.4-5 in functie van de aard, de mate en de duur van de blootstelling aan het risico.
Wanneer een werknemer is blootgesteld aan meerdere risico's waarvoor een verschillende frequentie van periodieke gezondheidsbeoordeling geldt, wordt de hoogste frequentie gevolgd.
� 2. Wanneer de aanvullende medische handelingen die in de periode tussen twee periodieke gezondheidsbeoordelingen plaatsvinden, een ongewoon resultaat vertonen, neemt de preventieadviseur-arbeidsarts contact op met de betrokken werknemer om na te gaan of een gezondheidsbeoordeling noodzakelijk is. Hiertoe kan de preventieadviseur-arbeidsarts, telkens hij het nuttig acht en met de toestemming van de werknemer, zich informeren bij zijn behandelend arts.
In dat geval kan de preventieadviseur-arbeidsarts, afhankelijk van de concrete omstandigheden, ��n of meerdere van de volgende beslissingen nemen:
1� hij onderwerpt de betrokken werknemer aan een gezondheidsbeoordeling;
2� hij onderwerpt alle of bepaalde werknemers die worden blootgesteld aan hetzelfde risico, eveneens aan een gezondheidsbeoordeling;
3� hij verhoogt de frequentie van de periodieke gezondheidsbeoordelingen en/of van de aanvullende medische handelingen voor de betrokken werknemer, en eventueel ook voor alle of bepaalde werknemers die aan hetzelfde risico worden blootgesteld. De hogere frequentie wordt aangehouden totdat de preventieadviseur-arbeidsarts oordeelt dat het risico onder controle is.
De preventieadviseur-arbeidsarts motiveert zijn beslissing in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW.
� 3. In afwijking van de frequentie bedoeld in bijlage I.4-5, kan de preventieadviseur-arbeidsarts, al dan niet tijdelijk, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties die volgens zijn oordeel een negatieve impact hebben of kunnen hebben op de gezondheid van de werknemer, bijvoorbeeld omdat de werknemer behoort tot een specifieke risicogroep, of omwille van wijzigingen aan de werkpost of activiteit, of wegens incidenten of ongevallen die zich hebben voorgedaan, of omwille van een overschrijding van actiewaarden.
De preventieadviseur-arbeidsarts motiveert zijn beslissing in een document dat door hem wordt ondertekend en dat ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW.
� 4. De arts sociaal inspecteur van de algemene directie TWW kan, zo hij het nodig acht, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of van de aanvullende medische handelingen opleggen, of de inhoud en het tijdstip van de aanvullende medische handelingen aanpassen.
� 5. De werknemer die getroffen is door een beroepsgebonden aandoening waarvan de diagnose aan de hand van de in artikel I.4-27 bepaalde handelingen niet voldoende kan worden gesteld, wordt onderworpen aan elk bijkomend onderzoek dat de preventieadviseur-arbeidsarts of de arts sociaal inspecteur van de algemene directie TWW nodig acht.
� 6. De preventieadviseur-arbeidsarts verstrekt regelmatig, en minstens ��n keer per jaar, aan de werkgever en aan het comit� een globale rapportering over de resultaten van het periodiek gezondheidstoezicht met het oog op het eventueel voorstellen of aanpassen van preventiemaatregelen.]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-46c0052a3dd4d3e67ad3d1b2 (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.4-33.� 1. Op grond van de resultaten van de periodieke gezondheidsbeoordeling, en wanneer de gezondheidstoestand van de werknemer dit vereist, stelt de [1 preventieadviseur-arbeidsarts]1 aan de werkgever alle gepaste individuele en collectieve preventie- of beschermingsmaatregelen voor.
� 2. Die maatregelen kunnen er in bestaan :
1� de duur, intensiteit of frequentie van de blootstelling aan dergelijke agentia of belasting te verminderen;
2� een herinrichting of aanpassing van de werkpost of activiteit en/of de werkmethodes en/of de arbeidsomstandigheden voor te stellen;
3� vorming of informatie te verstrekken over de algemene preventie- en beschermingsmaatregelen die moeten worden toegepast;
4� de gezondheid te beoordelen van alle werknemers die een analoge blootstelling hebben ondergaan of die werden tewerkgesteld aan gelijkaardige activiteiten;
5� de risicoanalyse opnieuw uit te voeren met betrekking tot de specifieke risico's van de werkpost of activiteit, inzonderheid bij toepassing van een nieuwe techniek, het gebruik van een nieuw product of de verhoging van het werkritme;
6� de betrokken werknemer niet meer bloot te stellen aan een agens of belasting bedoeld in artikel I.4-1, � 2, 3� of de werknemer tijdelijk over te plaatsen van zijn werkpost of de uitgeoefende activiteit.
De maatregelen betreffende elke individuele werknemer worden genomen overeenkomstig de bepalingen van hoofdstuk V van deze titel die de beslissingen van de [1 preventieadviseur-arbeidsarts]1 regelen.
De collectieve maatregelen die genomen zijn worden ter kennis gebracht van het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Onderzoek bij werkhervatting [1 ...]1
----------
(1)<KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-c6ff6a29780dc041bb94340f (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.3-66. De algemene directie HUA wordt aangeduid om de beslissingen van de rechtsmachten betreffende hoofdstuk Vbis van de wet, zoals voorzien in artikel 32octiesdecies van de wet, in ontvangst te nemen.
TITEL 4. - MAATREGELEN IN VERBAND MET HET GEZONDHEIDSTOEZICHT OP DE WERKNEMERS
HOOFDSTUK I. - Toepassingsgebied, definities en doelstellingen
```

### wellbeing-at-work-code-2017 p-1c91bbd6631bd448a4cfb83a (cited by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.4-1.� 1. Onverminderd de specifieke of aanvullende verplichtingen die in andere bepalingen van deze codex worden opgelegd, is deze titel van algemene toepassing.
� 2. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder :
1� veiligheidsfunctie : elke werkpost waar gebruik wordt gemaakt van arbeidsmiddelen, waar motorvoertuigen, kranen, rolbruggen, hijstoestellen van welke aard ook, of machines die gevaarlijke installaties of toestellen in werking zetten, bestuurd worden of nog waar dienstwapens worden gedragen, voor zover het gebruik van die arbeidsmiddelen, het besturen van die werktuigen en installaties of het dragen van die wapens [2 het welzijn]2 van andere werknemers van de onderneming of van ondernemingen van buitenaf, in gevaar kan brengen;
2� functie met verhoogde waakzaamheid : elke werkpost die bestaat uit het permanent toezicht op de werking van een installatie en waar een gebrek aan waakzaamheid tijdens de uitvoering van het toezicht, [2 het welzijn]2 van andere werknemers van de onderneming of van ondernemingen van buitenaf in gevaar kan brengen;
3� activiteit met welbepaald risico : elke activiteit of werkpost waarvoor uit de resultaten van de risicoanalyse het bestaan blijkt van :
a) een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de blootstelling aan een fysisch agens, een biologisch agens of een chemisch agens;
b) een verband tussen de blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempogebonden werk en een identificeerbaar risico op een fysieke of mentale werkbelasting voor de werknemer;
c) een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk;
4� de adviserend [1 arts]1 : elke [1 arts]1 die tussenkomt bij de beoordeling van de medische geschiktheid van de werknemer overeenkomstig de desbetreffende sociale zekerheidsreglementering.
[3 5� Arbeidspotentieel: het veronderstelde vermogen van een arbeidsongeschikte werknemer om aangepast of ander werk te verrichten, beoordeeld op basis van informatie over de gezondheidstoestand en de mogelijkheden van de werknemer, met het oog op het eventueel opstarten van een re-integratietraject door de werkgever.]3
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 15, 029; Inwerkingtreding : 20-06-2024>
(3)<KB 2025-12-17/05, art. 1, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-de461527ff030cc0d5f9a92b (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.4-2.Het gezondheidstoezicht op de werknemers heeft tot doel de gezondheid van de werknemers te bevorderen en te behouden door risico's te voorkomen. Dit gebeurt door het stellen van preventieve handelingen, waardoor de [1 preventieadviseur-arbeidsarts]1 in staat is om :
a) de tewerkstellingskansen te bevorderen voor iedereen, inzonderheid door het voorstellen aan de werkgever van aangepaste werkmethodes, van aanpassingen van de werkpost en door het zoeken naar aangepast werk, ook voor werknemers met een beperkte arbeidsgeschiktheid;
b) zo vroeg mogelijk beroepsziekten en arbeidsgebonden aandoeningen op te sporen;
c) de werknemers te informeren en te adviseren over de aandoeningen en gebreken waardoor zij eventueel zijn getroffen;
d) mee te werken aan het opsporen en het onderzoeken van de risicofactoren voor beroepsziekten en arbeidsgebonden aandoeningen;
e) te vermijden dat werknemers worden tewerkgesteld aan taken waarvan zij, wegens hun gezondheidstoestand, normaal de risico's niet kunnen dragen;
f) te vermijden dat personen tot het werk worden toegelaten die getroffen zijn door ernstige besmettelijke aandoeningen of die een gevaar betekenen voor de veiligheid van de andere werknemers;
g) de beslissing inzake de arbeidsgeschiktheid van een werknemer op het ogenblik van het medisch onderzoek te staven, door rekening te houden met :
1� de veiligheidsfunctie of functie met verhoogde waakzaamheid die hij daadwerkelijk uitoefent of zal uitoefenen, en die de gezondheid en veiligheid van andere werknemers in gevaar kan brengen;
2� de activiteit met welbepaald risico die zijn gezondheid aantast of kan aantasten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK II. - Verplichtingen van de werkgever in verband met de toepassing en de uitvoering van het gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940, lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-9defba0b-5db0-40a4-b834-0633209690c4)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940, lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940, lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-954eea35-8731-4c13-9971-9549ea222c8f, lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-5ff3104d6d2f6932944fab0c (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.1-2. Onverminderd de bijzondere bepalingen van de codex die een specifiek toepassingsgebied vaststellen, is de codex over het welzijn op het werk van toepassing op de werkgevers en de werknemers en op de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
HOOFDSTUK III. - Definities
```

### wellbeing-at-work-code-2017 p-0701321eb9b851f63a8831d9 (cited by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
Art. I.1-3.Voor de toepassing van de bepalingen van de codex worden de volgende begrippen verkort geciteerd :
1� de wet : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
2� de codex : de codex over het welzijn op het werk;
3� de Minister : de Minister tot wiens bevoegdheid het welzijn van de werknemers bij de uitvoering van hun werk behoort;
4� de algemene directie HUA : de algemene directie Humanisering van de Arbeid van de [1 FOD Werkgelegenheid]1;
5� de leidend ambtenaar HUA : de ambtenaar belast met de leiding van de algemene directie HUA of zijn afgevaardigde;
6� de algemene directie TWW : de algemene directie Toezicht op het Welzijn op het Werk van de [1 FOD Werkgelegenheid]1;
7� de plaatselijke directie TWW : de voor de plaats waar het werk wordt uitgevoerd bevoegde directie van de afdeling van het regionaal toezicht van de algemene directie TWW;
8� de leidend ambtenaar TWW : de ambtenaar belast met de leiding van de algemene directie TWW of zijn afgevaardigde;
9� de met het toezicht belaste ambtenaar : de ambtenaar die in toepassing van artikel 17 van het Sociaal Strafwetboek werd aangewezen om toezicht te houden op de naleving van de wet en de uitvoeringsbesluiten ervan;
10� de interne dienst : de interne dienst voor preventie en bescherming op het werk;
11� de externe dienst : de externe dienst voor preventie en bescherming op het werk;
12� EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, � 2, van de wet;
13� het erkend laboratorium : het laboratorium of de dienst erkend voor het uitvoeren van bepaalde metingen in verband met biologische, chemische en fysische agentia;
14� het Comit� : het Comit� voor Preventie en Bescherming op het Werk, bij ontstentenis van een comit�, de vakbondsafvaardiging, en bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet;
15� de Hoge Raad : de Hoge Raad voor Preventie en Bescherming op het Werk;
16� de Vaste Operationele Commissie : de vaste operationele commissie opgericht bij de Hoge Raad in toepassing van artikel 47bis van de wet;
17� ARAB : het Algemeen Reglement voor de Arbeidsbescherming, goedgekeurd bij de besluiten van de Regent van 11 februari 1946 en 27 september 1947;
18� Verordening (EG) nr. 1272/2008 : Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG, en tot wijziging van Verordening (EG) nr. 1907/2006;
19� Verordening (EG) nr. 1907/2006 : Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
```

### wellbeing-at-work-code-2017 p-51455303ad40b1e13002c864 (context by lk-714ff63e-61b5-4d85-b3f1-59f8f896d18d, lk-a4f76d5c-8d22-40d6-be65-998fd13f8940)

```text
20� [2 AREI: het Algemeen Reglement op de elektrische installaties, goedgekeurd bij het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie;]2
21� het algemeen reglement ioniserende stralingen : het koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen;
[2 22� de FOD Werkgelegenheid: de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2024-05-12/20, art. 2, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-ee18b609d0dc6794fa4f4603 (context by lk-c540342e-c816-474f-8acf-6721fad9dec0)

```text
Art. VI.3-9. De werkgever in wiens inrichting werkzaamheden worden uitgevoerd door werknemers van een onderneming van buitenaf die kunnen worden blootgesteld aan risico's te wijten aan asbest, overhandigt een kopie van het relevante deel van de inventaris tegen ontvangstbewijs aan de werkgever van die werknemers.
```

### wellbeing-at-work-code-2017 p-2d82f22ddfead13acfa39e12 (cited by lk-c540342e-c816-474f-8acf-6721fad9dec0)

```text
Art. VI.3-10.[1 � 1. De werkgever van een onderneming van buitenaf die bij een werkgever, een zelfstandige of een particulier onderhoudswerken of herstellingswerken, verwijderingswerken van materialen of sloopwerken komt uitvoeren treft, vooraleer de werken aan te vatten, alle nodige maatregelen om de materialen te identificeren waarvan vermoed wordt dat ze asbest bevatten.
Wanneer hij deze werken voor een werkgever uitvoert vraagt hij aan deze werkgever de delen van de inventaris, bedoeld in artikel VI.3-4, die relevant zijn voor het vermijden van de blootstelling aan asbest van de personen die de werken uitvoeren, en van andere personen die zich in de nabijheid van deze werkzaamheden bevinden.
Het is hem verboden de werkzaamheden aan te vatten, zolang de relevante delen van de inventaris hem niet ter beschikking zijn gesteld.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in een materiaal of constructie, past hij de bepalingen van deze titel toe.
� 2. Indien tijdens de uitvoering van de werkzaamheden bedoeld in � 1, de aanwezigheid wordt vastgesteld van mogelijk asbesthoudend materiaal dat niet in de inventaris is vermeld, meldt de werkgever van de onderneming van buitenaf dit onmiddellijk aan de opdrachtgever.
De werkgever van de onderneming van buitenaf legt de werkzaamheden stil in alle zones waar, op basis van deze vaststelling, mogelijk niet ge�nventariseerd asbesthoudend materiaal kan voorkomen, en in alle mogelijk gecontamineerde zones. Deze zones worden duidelijk aangegeven en afgebakend overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering van titel 6 van boek III, en er worden gepaste maatregelen genomen om de toegang aan niet bevoegde personen te ontzeggen.
Het is hem verboden de werkzaamheden te hervatten tot dit materiaal is geanalyseerd, de inventaris en het beheersprogramma zijn bijgewerkt [2 , het werkplan, zoals bedoeld in de artikelen VI.3-43 en VI.3-51, indien nodig, is aangepast, en de ter bescherming van de betrokken werknemers adequate maatregelen zijn genomen]2.
Indien er ook maar de geringste twijfel bestaat over de aanwezigheid van asbest in dit materiaal, past hij de bepalingen van deze titel toe.]1
----------
(1)<KB 2023-02-12/02, art. 5, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 9, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK III. - Beheersprogramma
```

### wellbeing-at-work-code-2017 p-c900bfec86466fd81b3f7f47 (context by lk-c540342e-c816-474f-8acf-6721fad9dec0)

```text
Art. VI.3-11.� 1. De werkgever die uit de inventaris opmaakt dat er asbest aanwezig is in zijn onderneming, stelt een beheersprogramma op.
Dit programma heeft tot doel de blootstelling aan asbest van de werknemers, die al dan niet behoren tot het personeel van de onderneming, zo laag mogelijk te houden.
Dit programma wordt regelmatig bijgewerkt.
� 2. Het beheersprogramma omvat :
1� een regelmatige beoordeling, minstens eenmaal per jaar, door middel van visuele inspectie van de toestand van het asbest en het asbesthoudend materiaal;
2� de toe te passen preventiemaatregelen;
3� de maatregelen die genomen worden met een overeenkomstige werkplanning wanneer blijkt dat het asbest en het asbesthoudend materiaal in slechte staat verkeert of zich bevindt op plaatsen waar het beroerd of beschadigd kan worden.
[1 Prioriteit wordt toegekend aan de verwijdering van asbesthoudend materiaal. Andere maatregelen, die kunnen inhouden dat het asbesthoudend materiaal wordt gefixeerd, ingekapseld, onderhouden of hersteld, zijn tijdelijk toegelaten indien de risicoanalyse bedoeld in artikel VI.3-15 aantoont dat deze een betere bescherming bieden in afwachting van verwijdering, en indien de verwijdering achteraf niet wordt bemoeilijkt door de toepassing van deze maatregelen.]1
----------
(1)<KB 2025-12-19/29, art. 10, 033; Inwerkingtreding : 22-12-2025>
Art.VI.3-12 .Na advies van de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1 wordt het beheersprogramma aangepast aan de evolutie van de toestand en wordt het voor advies voorgelegd aan het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-8fc75fa7d5dc05c62a81cd76 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-1.De werkgever neemt de nodige maatregelen om ervoor te zorgen dat de arbeidsmiddelen die in de onderneming of in de inrichting ter beschikking van de werknemers worden gesteld, geschikt zijn voor het uit te voeren werk of daartoe behoorlijk zijn aangepast, zodat [1 het welzijn]1 van de werknemers tijdens het gebruik van deze arbeidsmiddelen kunnen worden gewaarborgd.
Bij de keuze van de arbeidsmiddelen die hij overweegt te gebruiken, houdt de werkgever rekening met de arbeidsomstandigheden en de specifieke kenmerken van de arbeid en met de in de onderneming of inrichting, met name op de werkpost, bestaande risico's voor [1 het welzijn]1 van de werknemers en, in voorkomend geval, de risico's die daaraan zouden kunnen worden toegevoegd door het gebruik van de desbetreffende arbeidsmiddelen.
Wanneer het niet mogelijk is [1 het welzijn]1 van de werknemers aldus volledig te waarborgen bij het gebruik van arbeidsmiddelen, treft de werkgever passende maatregelen om de risico's tot een minimum te beperken.
----------
(1)<KB 2024-05-12/20, art. 103, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-685153e1a2e4d346c18054c9 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-2. De werkpost en de houding van de werknemers bij het gebruik van arbeidsmiddelen, alsmede de ergonomische beginselen, moeten door de werkgever ten volle in aanmerking worden genomen bij de toepassing van de algemene minimumvoorschriften van bijlage IV.2-2 en de specifieke minimumvoorschriften van titel 3, hoofdstuk I en titel 4, hoofdstuk I van dit boek.
```

### wellbeing-at-work-code-2017 p-eb16a5aee552931c947e086b (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-3.De werkgever treft de nodige maatregelen opdat de arbeidsmiddelen worden opgesteld, gebruikt en, in voorkomend geval, gemonteerd en gedemonteerd, in overeenstemming met de bepalingen van bijlage IV.2-1.
Wanneer het gebruik van een arbeidsmiddel een specifiek gevaar voor [1 het welzijn]1 van de werknemers kan opleveren, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat :
1� het gebruik van het arbeidsmiddel voorbehouden blijft aan de werknemers die met het gebruik belast zijn;
2� de betrokken werknemers in geval van herstelling, het ombouwen, het in goede staat houden of het onderhoud daartoe een specifieke bekwaamheid bezitten.
----------
(1)<KB 2024-05-12/20, art. 103, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e752788d2b1b42b4c9b44620 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-11. De documenten en attesten bedoeld in de artikelen IV.2-6, IV.2-7, IV.2-8, IV.2-9 en IV.2-10 worden ter beschikking gehouden van de met het toezicht belaste ambtenaren en medegedeeld aan het Comit�.
```

### wellbeing-at-work-code-2017 p-9e4c19e5733ef047dccdbf49 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-12. Onverminderd de bepalingen van artikel IV.2-1, moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting, voldoen aan de bepalingen van de besluiten genomen in uitvoering van de communautaire richtlijnen die op deze arbeidsmiddelen van toepassing zijn.
Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2, aan de bepalingen van het ARAB die er op van toepassing zijn en aan de specifieke minimumvoorschriften die er op van toepassing zijn bedoeld in titel 3, hoofdstuk I en titel 4, hoofdstuk I van dit boek.
```

### wellbeing-at-work-code-2017 p-598c73bea55d29eda00e9247 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-13. De werkgever neemt de nodige maatregelen om ervoor te zorgen dat de arbeidsmiddelen door een adequaat onderhoud in zodanige staat worden gehouden dat zij tijdens de gehele gebruiksduur voldoen aan de toepasselijke bepalingen.
```

### wellbeing-at-work-code-2017 p-15db2b915912afec182e4de0 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. NIV.2-1. BIJLAGE IV.2-1
Bepalingen betreffende het gebruik van arbeidsmiddelen conform artikel IV.2-3, eerste lid
0. Voorafgaande opmerking
De bepalingen van deze bijlage en de bepalingen betreffende het gebruik van arbeidsmiddelen bedoeld in boek IV, titels 3, 4 en 5 zijn van toepassing met inachtneming van het bepaalde in boek IV, titel 2 en wanneer het overeenkomstige risico voor het betrokken arbeidsmiddel bestaat.
1. Arbeidsmiddelen moeten zodanig ge�nstalleerd, opgesteld en gebruikt worden dat de gevaren voor de gebruikers van het arbeidsmiddel en de andere blootgestelde werknemers beperkt worden, bijvoorbeeld door ervoor te zorgen dat er voldoende vrije ruimte is tussen de bewegende delen van de arbeidsmiddelen en de vaste of de bewegende delen van hun omgeving en dat alle gebruikte of geproduceerde energie�n of stoffen op veilige wijze kunnen worden aan en/of afgevoerd.
2. De montage en de demontage van arbeidsmiddelen moeten op veilige wijze plaatsvinden, met name onder naleving van de eventuele aanwijzingen van de fabrikant.
3. Arbeidsmiddelen die bij gebruik door bliksem kunnen worden getroffen, moeten door passende inrichtingen of maatregelen tegen blikseminslag worden beschermd.
```

### wellbeing-at-work-code-2017 p-a0dbedf713bfc60f880283a6 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. NIV.2-2. BIJLAGE IV.2-2
Algemene minimumvoorschriften bedoeld in de artikelen IV.2-2 en IV.2-12
1. Voorafgaande opmerking
De in deze bijlage genoemde algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat.
De onderstaande algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I, voor zover van toepassing op arbeidsmiddelen die in gebruik zijn, vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti�le eisen die van toepassing zijn op nieuwe arbeidsmiddelen.
2. Voor deze bijlage verstaat men onder:
2.1. gevaarlijke zone: elke zone in of rondom een arbeidsmiddel waar de aanwezigheid van een blootgestelde werknemer een gevaar voor [1 diens welzijn]1 oplevert;
2.2. bij het gebruik van een arbeidsmiddel blootgestelde werknemer: elke werknemer die zich geheel of gedeeltelijk in een gevaarlijke zone bevindt;
2.3. bediener: de werknemer(s) die tot taak heeft (hebben) een arbeidsmiddel te gebruiken.
3. Algemene minimumvoorschriften voor de arbeidsmiddelen
3.1. De bedieningssystemen van een arbeidsmiddel die van invloed zijn op de veiligheid, moeten duidelijk zichtbaar en herkenbaar zijn en, waar nodig, op passende wijze zijn gemerkt.
De bedieningssystemen dienen zich buiten de gevaarlijke zones te bevinden, behalve zo nodig in bepaalde gevallen, en zodanig te zijn geplaatst dat de bediening geen extra gevaren met zich brengt. Zij mogen bij onopzettelijke handelingen geen gevaar opleveren.
Zo nodig moet de bedienaar vanaf de hoofdbedieningspost kunnen vaststellen of zich personen in de gevaarlijke zones bevinden.
Indien dit onmogelijk is, moet elke inschakeling automatisch worden voorafgegaan door een veilig systeem zoals een waarschuwend geluids- of lichtsignaal.
De blootgestelde werknemer moet de tijd of de middelen hebben om het gevaar dat ontstaat door het starten of stoppen van het arbeidsmiddel snel te ontlopen.
De bedieningssystemen moeten veilig zijn en bij de keuze moet rekening worden gehouden met defecten, storingen en belastingen die bij het gebruik kunnen worden verwacht.
3.2. Het in werking stellen van een arbeidsmiddel mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningssysteem.
Dit geldt ook:
- voor het opnieuw in werking stellen na stilstand, ongeacht de oorzaak daarvan;
- voor het bewerkstelligen van een belangrijke wijziging in de werking (bijvoorbeeld snelheid, druk, enz. ),
```

### wellbeing-at-work-code-2017 p-85e8b506bc912ad98520a083 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
behalve indien dit opnieuw inwerking stellen of deze wijziging geen risico voor de blootgestelde werknemers inhoudt.
Het opnieuw in werking stellen of wijzigen van de werking in het kader van het normale programma van een automatische cyclus valt niet onder dit voorschrift.
3.3. Elk arbeidsmiddel moet voorzien zijn van een bedieningssysteem waarmee het op veilige wijze binnen de kortst mogelijke tijd volledig kan worden stopgezet.
De bediening van deze systemen moet geplaatst zijn binnen handbereik van de bediener.
Elke werkpost moet voorzien zijn van een bedieningssysteem waarmee, naargelang van het risico, hetzij het gehele arbeidsmiddel, hetzij een deel daarvan kan worden stilgelegd, zodat het arbeidsmiddel in veilige toestand is.
De stopopdracht aan het arbeidsmiddel moet voorrang hebben op startopdrachten.
Wanneer het arbeidsmiddel of gevaarlijke onderdelen ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijfmechanismen onderbroken zijn.
3.4. Indien dit nodig is met het oog op de gevaren van het arbeidsmiddel en de normale uitschakeltijd, moet een arbeidsmiddel voorzien zijn van een noodstopinrichting.
3.5. Een arbeidsmiddel dat gevaar van vallende of wegschietende voorwerpen oplevert, moet voorzien zijn van geschikte veiligheidsinrichtingen die op dat gevaar zijn afgestemd.
Een arbeidsmiddel dat gevaar van gas-, damp- of stofontwikkeling dan wel het vrijkomen van vloeistoffen oplevert, moet voorzien zijn van geschikte opvang- of afvoerinrichtingen nabij de bron van die gevaren.
3.6. Arbeidsmiddelen en hun onderdelen moeten, door bevestiging of met andere middelen, gestabiliseerd zijn, indien zulks noodzakelijk is voor [1 het welzijn]1 van de werknemers.
3.7. Indien het risico bestaat dat delen van het arbeidsmiddel uiteenspringen of breken, waardoor re�le gevaren voor [1 het welzijn]1 van de werknemers zouden kunnen ontstaan, moeten passende beveiligingsmiddelen worden genomen.
De gereedschappen van werktuigmachines die aan de invloed van de middelpuntvliedende kracht onderworpen zijn moeten zodanig bevestigd zijn dat zij niet uitgeslingerd kunnen worden.
3.8. Wanneer bij bewegende delen van een arbeidsmiddel het risico bestaat van mechanisch contact waardoor zich ongelukken zouden kunnen voordoen, moeten zij uitgerust zijn met schermen of inrichtingen waarmee de toegang tot de gevaarlijke zones wordt verhinderd of de bewegingen van gevaarlijke delen worden stilgezet voordat de gevaarlijke zones worden bereikt.
De schermen en beveiligingsinrichtingen:
- moeten stevig zijn uitgevoerd;
- mogen geen bijkomende gevaren met zich brengen;
- mogen niet op eenvoudige wijze omzeild of buiten werking kunnen worden gesteld;
- moeten voldoende ver van de gevaarlijke zone verwijderd zijn;
- moeten het zicht op het verloop van het werk zo min mogelijk belemmeren;
```

### wellbeing-at-work-code-2017 p-4159bcd85783cf64eb1cbfc6 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
- moeten de noodzakelijke handelingen voor het aanbrengen of de vervanging van de delen alsmede voor de verzorgingswerkzaamheden mogelijk maken, waarbij de toegang wordt beperkt tot de sector waar het werk moet worden verricht en, zo mogelijk, demontage van het scherm of de beveiligingsinrichting niet nodig is.
3.9. De werk- en onderhoudspunten van een arbeidsmiddel moeten voor de te verrichten werkzaamheden voldoende zijn verlicht.
3.10. Delen van een arbeidsmiddel met een hoge of zeer lage temperatuur moeten zo nodig tegen gevaar van aanraking of nabijheid van werknemers zijn beveiligd.
3.11. De waarschuwings- en alarmsignalen van een arbeidsmiddel moeten overeenstemmen met de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van titel 6 van boek III; inzonderheid moeten zij gemakkelijk en zonder onduidelijkheid waarneembaar en te begrijpen zijn.
3.12. Een arbeidsmiddel mag niet worden gebruikt voor bewerkingen en onder omstandigheden waarvoor het niet geschikt is.
3.13. Onderhoudswerkzaamheden moeten kunnen plaatsvinden wanneer het arbeidsmiddel uitgeschakeld is.
Indien dat niet mogelijk is, moeten er passende beveiligingsmaatregelen voor het verrichten van deze werkzaamheden worden genomen of moeten de werkzaamheden buiten de gevaarlijke zones kunnen plaatsvinden.
Terwijl de werktuigen of toestellen in beweging zijn, is het verboden:
- ze te reinigen of te herstellen;
- de wiggen, bouten of andere dergelijke stukken vast te draaien, wanneer deze verrichtingen ongevallen kunnen veroorzaken of indien zij op of nabij gevaarlijke, in beweging zijnde werktuigdelen moeten geschieden.
Het is insgelijks verboden de in werking zijnde gevaarlijke delen van drijfwerken, drijf- of andere machines te smeren, tenzij de daarvoor aangenomen proc�d�s al de wenselijke veiligheidswaarborgen bieden.
Bij arbeidsmiddelen horende onderhoudsboekjes dienen consequent te worden bijgehouden.
3.14. Elk arbeidsmiddel moet voorzien zijn van duidelijk identificeerbare inrichtingen waarmee het van elk van zijn krachtbronnen kan worden losgekoppeld.
De herverbinding mag geen gevaar voor de betrokken werknemers opleveren.
3.15. Arbeidsmiddelen moeten voorzien zijn van de waarschuwingen en signaliseringen die noodzakelijk zijn voor de veiligheid van de werknemers.
3.16. Voor het verrichten van productie-, afstel- en onderhoudswerkzaamheden met of aan de arbeidsmiddelen moeten de werknemers onder voortdurend veilige omstandigheden alle nodige punten kunnen bereiken.
3.17. Elk arbeidsmiddel moet de werknemers op passende wijze beschermen tegen de gevaren van brand of verhitting van de arbeidsmiddelen, gas-, stof- of dampontwikkeling dan wel het vrijkomen van vloeistoffen of andere stoffen die in het arbeidsmiddel worden gebruikt of opgeslagen of tegen schadelijke stralingen.
3.18. Elk arbeidsmiddel moet op passende wijze voorkomen dat er risico's van ontploffing van het arbeidsmiddel of van in het arbeidsmiddel vrijkomende, gebruikte of opgeslagen stoffen bestaat.
3.19. Elk arbeidsmiddel moet de blootgestelde werknemers op passende wijze beschermen tegen het gevaar van rechtstreeks of indirect contact met elektriciteit.
----------
```

### wellbeing-at-work-code-2017 p-ce88b6173587764d8cba9e3f (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
(1)<KB 2024-05-12/20, art. 104, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-798c4ca1882e30c6326a06cf (context by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-17.Onverminderd de toepassing van artikel I.4-32, � 2, eerste lid, onderwerpen de erkende [1 arbeidsartsen]1 de eigen werknemers en externe werkers die een blootstelling hebben ondergaan die de limieten vastgesteld bij het algemeen reglement ioniserende stralingen overschrijdt, aan een uitzonderlijk gezondheidstoezicht.
In dat geval worden de geneeskundige onderzoeken voorgeschreven in artikel V.5-5 aangevuld met alle onderzoeken, ontsmettingsmaatregelen en dringende behandelingen die de erkende [1 arbeidsarts]1 noodzakelijk acht.
Deze [1 arts]1 doet een uitspraak over het behoud van de werknemer op zijn post of zijn verwijdering, waarbij hij een oordeel geeft inzake geschiktheid, geschiktheid onder bepaalde voorwaarden of ongeschiktheid. De overlegprocedure en de beroepsprocedure geschieden overeenkomstig de bepalingen van de [2 afdelingen 4 en 5]2 van boek I, titel 4, hoofdstuk V.
De toepassing van de bepalingen van de artikelen I.4-55 en I.4-68, behoort tot de verantwoordelijkheid van de werkgever van de externe onderneming.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2020-04-28/11, art. 10, 012; Inwerkingtreding : 01-12-2020>
```

### wellbeing-at-work-code-2017 p-d07409b243a0555fe1fdcd3d (cited by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-18.� 1. Op verzoek van de erkende [1 arbeidsartsen]1 en zolang deze laatsten het nodig oordelen om de gezondheid van de betrokkenen te vrijwaren, mogen de werknemers die niet meer beroepshalve aan ioniserende straling worden blootgesteld, aan voortgezet gezondheidstoezicht onderworpen blijven.
Dit voortgezet gezondheidstoezicht omvat al de onderzoeken die noodzakelijk zijn gelet op de gezondheidstoestand van de betrokken werknemer en de omstandigheden waarin deze is blootgesteld of besmet.
Wanneer de betrokken werknemer geen deel meer uitmaakt van het personeel van de onderneming waarvan de erkende [1 arbeidsarts]1 het nodig heeft geoordeeld hem aan het voortgezet gezondheidstoezicht te onderwerpen, moet hierin worden voorzien door het Federaal agentschap voor beroepsrisico's en op kosten van deze instelling. In dat geval moet een door dit agentschap aangewezen [1 arts]1 voor dit gezondheidstoezicht zorgen en over de duur ervan beslissen.
� 2. Wanneer de erkende [1 arbeidsarts]1 het nodig acht de externe werkers aan het voortgezet gezondheidstoezicht te onderwerpen, deelt hij dit mede aan de werkgever van de externe onderneming. Als de externe werker niet langer wordt blootgesteld, zendt die werkgever hem naar het Federaal agentschap voor beroepsrisico's. Dit agentschap voorziet in het voortgezet gezondheidstoezicht op zijn kosten en treedt op onder dezelfde voorwaarden als die bepaald in � 1, derde lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-39c07527e0e725326566b1f3 (cited by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-19.De werkgever doet, aan bovengenoemd agentschap [1 en aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]1, onverwijld aangifte van de werknemers voor wie in dit voortgezet gezondheidstoezicht moet worden voorzien.
De werkgever doet, onverwijld [1 en aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]1, eveneens aangifte aan de algemene directie TWW, van de werknemers die zijn onderworpen aan het uitzonderlijk of voortgezet gezondheidstoezicht, voorgeschreven in de artikelen V.5-17 en V.5-18.
----------
(1)<KB 2024-05-12/20, art. 109, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2. - Andere inrichtingen dan die bedoeld in afdeling 1
```

### wellbeing-at-work-code-2017 p-271fb3d6c1a8b0032fd68b96 (context by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-20. De werkgever ziet erop toe dat, voor de werknemers die beroepshalve aan het risico van ioniserende straling worden of kunnen worden blootgesteld, de voorschriften van de artikelen V.5-21 en V.5-22 worden nageleefd.
```

### employment-contracts-act-1978 p-4cd7c04021223aecd74b5524 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 68. (opgeheven) <W 1985-01-22/30, art. 63, 009>
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-08ecacc5661819c036aa87de (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 14.De nietigheid van de overeenkomst kan niet worden ingeroepen ten aanzien van de rechten van de werknemer die voortvloeien uit de toepassing van deze wet wanneer arbeid wordt verricht :
1� ingevolge een overeenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2� in de speelzalen;
[1 3� door een werknemer die zich prostitueert.]1
----------
(1)<W 2022-02-21/06, art. 7, 101; Inwerkingtreding : 31-03-2022>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### flemish-vlarel-2010 p-76ae5e191c08787c798f1f2a (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
Gelet op het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
Gelet op het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie;
Gelet op het besluit van de Vlaamse Regering van 8 juli 2005 tot instelling van een bedrijfstoeslagregeling en tot vaststelling van bepaalde steunregelingen voor landbouwers en tot toepassing van de randvoorwaarden, artikel 9;
Gelet op het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
Gelet op het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 22 september 2010;
Gelet op advies 48.780/3 van de Raad van State, gegeven op 26 oktober 2010, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Leefmilieu, Natuur en Cultuur;
Na beraadslaging,
Besluit :
```

### flemish-vlarel-2010 p-2f1ab0b86c51f5c9cc91e005 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 2. (vanaf 2011-01-01)
De bepalingen van dit besluit zijn van toepassing op de erkenningen, vermeld in artikel 6, die bij wet, decreet en de uitvoeringsbesluiten ervan, worden ingesteld voor het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses door rechtspersonen of natuurlijke personen.
```

### flemish-vlarel-2010 p-4231c24754e7bbb6c900f1ef (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 3. (vanaf 2011-01-01)
De minister kan de bijlagen bij dit besluit wijzigen, met uitzondering van bijlage 11.
```

### flemish-vlarel-2010 p-eb67d00fbd14f563e246a333 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 7. (vanaf 2011-01-01)
Met behoud van de toepassing van de bepalingen inzake erkenning van rechtswege wordt de erkenning verleend als de aanvrager het bewijs levert dat hij voldoet aan de algemene en bijzondere erkenningsvoorwaarden die overeenkomstig hoofdstuk 4 van toepassing zijn op de aangevraagde erkenning.
Bij het onderzoek en de beslissing over de erkenningsaanvraag wordt rekening gehouden met de gelijkwaardige erkenningsvoorwaarden waaraan de aanvrager al in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte heeft voldaan.
```

### flemish-vlarel-2010 p-3a147df33c14acbed9ef6e2b (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 10. (vanaf 2011-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 6, 1°, b) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van bachelor uit een afstudeerrichting of opleiding, vermeld in bijlage 5, die bij dit besluit is gevoegd, of een daarmee gelijkgeschakelde graad hebben behaald, en minstens één jaar praktische ervaring in de discipline bodemcorrosie hebben verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de opleiding secundaire of secundaire technische leergangen hebben genoten of een gelijkwaardig getuigschrift of certificaat hebben behaald, en minstens vijf jaar praktische ervaring in de discipline bodemcorrosie, hebben verworven binnen tien jaar voorafgaand aan de erkenningsaanvraag.
```

### flemish-vlarel-2010 p-cfe03cf9301d75f9a4ba137d (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 29. (vanaf 2019-10-01)
```

### flemish-vlarel-2010 p-57fe9d67e6164d2be1c509e9 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 1. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, neemt een beslissing tot het volledig of gedeeltelijk weigeren of verlenen van de erkenning binnen een termijn van negentig dagen, te rekenen vanaf de dag na de datum van de indiening van het volledige dossier door de aanvrager.
```

### flemish-vlarel-2010 p-bec3f23ff7c74fa209f2f831 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 2. De leidinggevende ambtenaar van het agentschap of departement waartoe de bevoegde afdeling behoort of zijn afgevaardigde, kan indien noodzakelijk de termijn, vermeld in paragraaf 1, met maximaal dertig dagen verlengen. De bevoegde afdeling, als de aanvraag elektronisch werd ingediend het één-loket, brengt de aanvrager op de hoogte van de beslissing tot termijnverlenging voor de normale beslissingstermijn is verstreken.
```

### flemish-vlarel-2010 p-5b1e53c1fb8f6c3a9f603c17 (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 3. De beslissingstermijnen, vermeld in paragraaf 1 en 2, worden voor de toepassing van dit besluit geacht termijnen van orde te zijn.
```

### flemish-vlarel-2010 p-bff4906aba0bcfe29f3f59ac (cited by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
§ 4. De erkenning wordt verleend voor onbepaalde termijn.
```

### flemish-vlarel-2010 p-ac782eee8cc7e6de59027777 (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART. 31. (vanaf 2019-10-01)
```

### flemish-vlarel-2010 p-f48d1adac3aa1ec725448dcc (context by lk-d885f416-3b43-4c83-b5b8-b0ec1affc278)

```text
ART 24/6. (vanaf 2019-10-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 6, 4°, k) :
1° beschikken over degelijke procedures om het examen, vermeld in artikel 43/9, § 1, te organiseren;
2° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de voorzitter van de examenjury is master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen of een persoon met minstens drie jaar aantoonbare ervaring in het afnemen van examens met betrekking tot de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen;
b) minstens twee leden van de examenjury zijn specialisten in de materie over het terugwinnen van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit apparatuur.
```

### fps-employment-basic-safety-training-faq p-223d637d5d15c786492c3bd4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Stagiairs e.d. worden inderdaad gelijkgesteld met werknemers en de verplichting tot het volgen van
de basisveiligheidsopleiding is van tel, behalve als de stagiair tijdens zijn opleiding op school bv. reeds
een VCA opleiding heeft gevolgd, welke geleid heeft tot een VCA attest. Dit is iets dat vele technische
scholen aanbieden aan hun leerlingen. Zij kunnen ook vrijgesteld worden van de opleiding indien zij
in toepassing van het leerplan van de school een opleiding hebben genoten die aantoonbaar voldoet
aan de doelstellingen van de basisveiligheidsopleiding uit het KB TMB. Wanneer het gaat om zgn.
“kijkstages” waarbij de stagiair een bezoek brengt aan een bouwplaats, verrichten deze stagiairs
geen bouwactiviteiten en is de basisveiligheidsopleiding vanuit strikt juridisch oogpunt niet vereist.
Desalniettemin is het absoluut aan te raden dat deze stagiairs toch deze opleiding gevolgd hebben
omdat zij jong zijn en onervaren. In elk geval moeten zij wel op de hoogte gebracht worden van de
risico’s en preventiemaatregelen van toepassing op een tijdelijke of mobiele bouwplaats.
Moeten jobstudenten de basisveiligheidsopleiding gevolgd hebben?
Jobstudenten zijn werknemers, aangezien zij tewerkgesteld worden met een arbeidsovereenkomst.
Zij moeten dus de basisveiligheidsopleiding volgen. Indien de jobstudent arbeid uitvoert die in de lijn
ligt van zijn professionele opleiding kan er een vrijstelling zijn van de basisveiligheidsopleiding, indien
deze jobstudent tijdens zijn opleiding op school bv. reeds met succes een VCA-opleiding heeft
gevolgd. Daarnaast moet ook rekening gehouden worden met de specifieke regels die van toepassing
zijn op de tewerkstelling van jongeren.
Moeten uitzendkrachten de basisveiligheidsopleiding gevolgd hebben?
Uitzendkrachten zijn werknemers, aangezien zij tewerkgesteld worden met een
```

### fps-employment-basic-safety-training-faq p-e9d7c3fb6bc2bdf89ba641e1 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
arbeidsovereenkomst voor uitzendarbeid.
Wanneer een aannemer die niet valt onder het ressort van het paritair comité voor het bouwbedrijf
een beroep doet op een uitzendkracht, zorgt deze gebruiker ervoor dat de uitzendkracht de
basisveiligheidsopleiding beschreven in de regelgeving over tijdelijke of mobiele bouwplaatsen heeft
gevolgd.
Pagina 4 van 10
Versie 2/6/2026
Wanneer een aannemer die valt onder het ressort van het paritair comité voor het bouwbedrijf een
beroep doet op een uitzendkracht, dient deze uitzendkracht de veiligheidsopleiding van 16 uur
gevolgd te hebben, zoals dit is bepaald in de collectieve arbeidsovereenkomst van 4 december 2014
tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het Bouwbedrijf,
algemeen verbindend verklaard bij koninklijk besluit van 26 oktober 2015 (B.S. 24 november 2015).
INHOUD, VORM, ORGANISATIE EN OGENBLIK VAN DE OPLEIDING
Wanneer moet de opleiding gevolgd worden? En hoe kan men deze termijn respecteren voor
stagiairs en personen met contracten van korte duur, zoals jobstudenten?
De opleiding moet in principe gevolgd worden voor de aanvang van de tewerkstelling op de bouwplaats
en uiterlijk binnen een maand na het begin van die tewerkstelling. Indien de leerling-stagiair of
jobstudent tijdens zijn schoolse opleiding een opleiding genoten heeft die aantoonbaar voldoet aan
de doelstellingen van de basisveiligheidsopleiding uit het KB TMB, dan is deze leerling-stagiair of
jobstudent vrijgesteld van het volgen van de basisveiligheidsopleiding. Uiteraard moet hij wel nog
```

### fps-employment-basic-safety-training-faq p-f4083470bc92a996ea21bec1 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
steeds de informatie ontvangen over de specifieke risico’s en preventiemaatregelen eigen aan de
bouwplaats waar hij wordt tewerkgesteld.
Kan de opleiding online gegeven worden en is zelfstudie mogelijk?
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-17591583-30b3-45b8-9824-bdbf0c74d172, lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-17591583-30b3-45b8-9824-bdbf0c74d172)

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
Belgisch Staatsblad
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### fps-employment-posting-sheet-pc124-en p-0f3516436078da9655d7fa8a (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 14. The sectorial regulation of flexible working week is an alternative to the scheme organized by
Art.20bis of the labour Act of 16 March 1971.
4.4.4.2.2 Subsection 2. Additional hours
```

### fps-employment-posting-sheet-pc124-en p-8f994aea36f0b3fb7f786498 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 16. By applying the sectorial regulation of the flexible working week, the employer may adjust the
working week as referred to in Article 8, to the needs of the increasing production by a weekly duration
increase up to 5 hours.
JC 124 28
Latest modification: 13/10/2026
The week credit of additional hours referred to in paragraph 1 shall be used in the course of Monday
to Friday, extending the working hours up to 1 hour per day as compared to the daily working hours
provided for in the work rules.
```

### fps-employment-posting-sheet-pc124-en p-da3dbf7067a2ca7d7b5ae579 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 17. § 1. Compliance with the weekly duration referred to in Article 8 shall be done by granting full
paid rest days.
4.4.5 10 hours a day
4.4.5.1 Principles
```

### fps-employment-posting-sheet-pc124-en p-9f688e26c6ad8890ce8c5ea4 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 29. By applying the sectorial regulation of 10 hours per day, the employer may adjust the working
week referred to in Article 8 to the needs of production by increasing or reducing the maximum weekly
working time by 10 hours.
4.4.5.2 The additional hours.
```

### fps-employment-posting-sheet-pc124-en p-b44440f33bf8ec0b7fe32e8f (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 48. The average working week of 40 hours shall be observed over a continuous period of 12
months.
The employer determines the beginning and end of this period in his application deed, if he fails to do
so, the period is determined from 1 April to 31 March of the following year.
```

### fps-employment-posting-sheet-pc124-en p-719be04aa876464aca2df40d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 49. The additional hours of the week credit referred to in Art.16 or Art.30 shall be paid at the
normal rate of the hourly wage of the worker concerned.
The wage for these additional hours will be paid at the moment the full rest days are granted.
4.4.7 Other work regimes
```

### fps-employment-posting-sheet-pc124-en p-aa030808effcd61b2fe65905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 53. The weekly working hours specified in Article 8 should be spread over the 6 days of the week
according to an agreement between the employer and the Trade Union delegation in the following
cases:
• Work undergoing the influence of the tides;
• Work which, because of its special nature, is subject to interruptions of varying duration;
JC 124 29
Latest modification: 13/10/2026
• Work carried out by specialized teams for the maintenance and repair of company equipment.
In the absence of a Trade Union delegation, the spreading referred to in paragraph 1 shall be done
according to an agreement between the employer and the blue collar worker.
```

### fps-employment-posting-sheet-pc124-en p-dac06528176c6ee3041c7ed8 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 12. This Agreement does not change the free choice of the companies to apply the general regime
of the flexible working week, as organized by the provisions of art.20bis of the Labour Act of 16 March
1971.
4.4.4.2 Sectorial regulation
4.4.4.2.1 Subsection 1. Principle
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc124-cao-2005-12-22-working-time p-e6c928bee848122efab82903 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 18. De bij artikel 17 bedoelde inhaalrust Article 18. Le repos compensatoire visé à l'article
moet samenvallen met een dag waarop de 17 doit coïncider avec un jour durant lequel
arbeider normaal zou hebben gewerkt indien deze l'ouvrier aurait normalement travaillé si cet ouvrier
arbeider geen inhaalrust overeenkomstig de n'avait pas bénéficié du repos compensatoire
bepalingen van dit artikel 17 had genoten. conformément aux dispositions de cet article 17.
```

### pc124-cao-2005-12-22-working-time p-f9067ba0ac580f4270931905 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 19. De bepaling van artikel 17, § 3 doet Article 19. La disposition de l'article 17, § 3 ne
geen afbreuk aan de toepassing van de regel van porte pas préjudice à l'application de la limite
de interne grens van 130 uren, vastgesteld bij interne des 130 heures déterminée par l'article 3
```

### fps-employment-posting-sheet-pc124-en p-3f38561865cc3f8c9e2292f7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 36. The blue collar workers involved in the application of labour legislation referred to in Chapter
IV, Section 2, or Chapter V, shall be employed with a permanent employment contract or an
employment contract for a specific project.
4.4.6.2 Compliance with the average working hours
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-5c90e93e41e1fa77bf18743b (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 50. Indien de inhaalrust niet kan worden Article 50. Lorsque le repos compensatoire ne
toegekend vôôr het einde van de arbeids- peut être octroyé avant la fin du contrat de travail,
overeenkomst moet het loon voor de bijkomende la rémunération des heures complémentaires doit
uren worden betaald, uiterlijk op de eerste être payée au plus tard au premier jour de paie qui
betaaldag die volgt op de datum waarop de suit la date à laquelle le contrat de travail a pris fin.
arbeidsovereenkomst eindigt.
Afdeling 4. Loondocumenten Section 4. Documents de paie
```

### pc124-cao-2005-12-22-working-time p-e5d66ea11cd43200b45c0dd7 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 51. Bij elke definitieve betaling van het Article 51. Lors de chaque règlement définitif de la
maandloon: rémunération du mois, l'employeur:
• vermeldt de werkgever in de afrekening voor • mentionne dans le décompte remis à l'ouvrier
de arbeider het aantal bijkomende uren waar- le nombre d'heures complémentaires pour
voor de betaling is uitgesteld overeenkomstig lequel la rémunération est différée
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (context by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-b18f1288-1abf-4994-9411-b8616a268719)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.4-20. [1 Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1� door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2� door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.4-21. [1 Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1� een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3� zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7� indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8� geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9� indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10� de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11� beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-ac97b1ac5ba49c1cc99468f5 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-53.Al naargelang de toestand waarin het asbest of het asbesthoudend materiaal zich bevindt, past de werkgever ��n van de volgende technieken toe :
1� eenvoudige handelingen;
2� de couveusezak-methode;
3� de hermetisch afgesloten zone.
De werkgever die de sloop- of asbestverwijderingswerken zal uitvoeren, vraagt aan zijn [1 preventieadviseur-arbeidsarts]1 en aan zijn preventieadviseur arbeidsveiligheid een advies over de keuze van de te gebruiken technieken.
Hij informeert zijn Comit� en de werkgever bij wie de werkzaamheden worden verricht over de gekozen techniek.
Deze laatste werkgever informeert op zijn beurt zijn [1 preventieadviseur-arbeidsarts]1 en zijn preventieadviseur arbeidsveiligheid, en zijn Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Eenvoudige handelingen
```

### wellbeing-at-work-code-2017 p-775d59d5ebdc98a4f22612b5 (cited by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-54.[1 De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A.]1
Hierbij worden steeds de preventiemaatregelen, zoals bedoeld in bijlage VI.3-2, B, in acht genomen.
----------
(1)<KB 2025-12-19/29, art. 27, 033; Inwerkingtreding : 22-12-2025>
Afdeling 4. - De Couveusezak-methode
```

### wellbeing-at-work-code-2017 p-575b3a7fbd7b03203d831793 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. VI.3-55.� 1. Het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, mag uitgevoerd worden door middel van de couveusezak-methode indien het werken in open lucht betreft en voor zover de volgende voorwaarden vervuld zijn :
1� de totale diameter van de leiding, inclusief de isolatie, is ten hoogste 60 cm;
2� het gaat om een enkelvoudige leiding die gemakkelijk bereikbaar is;
3� de temperatuur van de leiding bedraagt zowel intern als extern maximum 30 � C;
4� de isolatie is nauwelijks of niet noemenswaardig beschadigd of er zijn weinig vezels zichtbaar en kleine beschadigingen moeten van die aard zijn dat ze door kleefband kunnen worden gedicht;
5� de isolatie is niet omgeven door een harde mantel;
6� de isolatie bevat geen structuren die onverenigbaar zijn met het vlotte gebruik van de couveusezak;
7� de couveusezak moet zonder problemen rond de leiding kunnen aangebracht worden;
8� de concentratie aan asbestvezels in de omgevingslucht is niet hoger dan [1 ��n tiende van de grenswaarde]1.
� 2. In afwijking van het bepaalde in � 1, mag de couveusezak-methode voor het verwijderen van de isolatie rond leidingen die losgebonden asbest bevat, eveneens worden toegepast in gesloten ruimten indien aan volgende bijkomende voorwaarden is voldaan :
1� uit de in de artikelen VI.3-15 en VI.3-16 bedoelde risicoanalyse blijkt dat de toepassing van deze methode betere garanties biedt voor het welzijn van de werknemers dan de toepassing van enige andere methode;
2� de afwijking wordt vermeld en omstandig gemotiveerd in de melding, bedoeld in artikel VI.3-27 [1 , alsook de voorziene maatregelen in geval zich een incident zou voordoen]1.
----------
(1)<KB 2025-12-19/29, art. 28, 033; Inwerkingtreding : 22-12-2025>
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-df3773423a3946ad750775fd (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. 25. Artikel VI.3-47 van dezelfde codex wordt vervangen als volgt:
"Art. VI.3-47.- De werkgever stelt passende ademhalingstoestellen en andere PBM, waarvan het dragen verplicht is, ter beschikking van de werknemers in overeenstemming met boek IX, titel 2, en waakt erover dat deze PBM op de juiste wijze worden gebruikt.
De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn, en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks vóór elk gebruik.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-06773ebbd131cb37189739e6 (cited by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. 26. In artikel VI.3-50 van dezelfde codex wordt het tweede lid vervangen als volgt:
"In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.".
```

### asbestos-codex-amendment-royal-decree-2025-12-19 p-6e1ce46b0e0603f66f354f30 (context by lk-2dc94770-8b07-43a6-ae27-e8f03239941e)

```text
Art. 27. In artikel VI.3-54 van dezelfde codex worden het eerste en het tweede lid vervangen als volgt:
"De techniek van de eenvoudige handelingen zijn methodes van verwijdering van asbest of asbesthoudend materiaal die uitsluitend mogen worden toegepast voor de gevallen bedoeld in bijlage VI.3-2, A."
```

### wellbeing-at-work-code-2017 p-0db78344cd48d482675443d2 (cited by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.1-1. BIJLAGE IX.1-1
Bepalingen betreffende de collectieve maatregelen bedoeld in artikel IX.1-6
De risicoanalyse, opgelegd door artikel IX.1-4, moet de werkgever toelaten de maatregelen te treffen die voortvloeien uit de toepassing van de volgende bepalingen:
Boek III,. titel 2 elektrische installaties;
Boek IV,. titel 5 arbeidsmiddelen voor tijdelijke werkzaamheden op hoogte, inzonderheid artikel IV.5-2, � 4 en � 5;
Boek V,. titel 4 werkzaamheden in een hyperbare omgeving, inzonderheid artikel V.4-17;
Boek VI,. titel 1 chemische agentia, inzonderheid artikel VI.1-16, derde lid, 2� ;
Boek VI,. titel 2 kankerverwekkende en mutagene agentia op het werk, inzonderheid artikel VI.2-5, 7� ;
Boek VI,. titel 3 asbest, inzonderheid artikel VI.3-44;
Boek VII,. titel 1 biologische agentia op het werk, inzonderheid artikel VII.1-16, 3�.
```

### wellbeing-at-work-code-2017 p-c857e00fa159099fc8fd3f76 (cited by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.1-2. BIJLAGE IX.1-2
Lijst van activiteiten en arbeidsomstandigheden, bedoeld in artikel IX.1-9, waarvoor het ter beschikking stellen van CBM noodzakelijk is
Voorkoming van het vallen van werknemers
In toepassing van de bepalingen van Boek IV, titel 5 en inzonderheid artikel IV.5-2, � 4 en � 5, treft de werkgever de volgende maatregelen:
1. Wanneer de werknemers blootgesteld zijn aan een val van meer dan 2 m, dan zijn de werk- en loopvlakken met volgende CBM uitgerust:
a. hetzij leuningen met tussenleuning en kantlijst die aan de vloer aansluit;
b. hetzij volle of uit traliewerk bestaande panelen;
c. hetzij elke andere inrichting die een gelijkwaardige beveiliging biedt.
Deze CBM mogen enkel worden onderbroken op de toegangsplaats tot een ladder.
2. De bovenlat van een leuning bevindt zich op 1 m tot 1,2 m hoogte boven de werk- of loopvlakken.
Tussen de bovenlat en de kantlijst is een tussenleuning aangebracht tussen 40 tot 50 cm boven het werk- of loopvlak gelegen.
De kantlijsten zijn ten minste 15 cm hoog.
3. De volle of uit traliewerk bestaande panelen zijn ten minste 1 m hoog en bieden een gelijkwaardige veiligheid als die van de beveiligingsinrichting beschreven in punt 2.
4. De hoogte van de beveiliging boven het werk- of loopvlak mag tot 70 cm worden verlaagd als ze bestaat:
a. uit een muur waarvan de som van de hoogte en de dikte gelijk is aan of groter is dan 1,3 m;
b. uit een bank van een vensteropening indien de breedte van de opening kleiner is dan of gelijk aan 2 m.
5. Behalve als het gaat om gelaste, geklonken of geschroefde metalen elementen, zijn de leuningen, tussenleuningen, de kantlijsten en de panelen aan de binnenkant van het steunelement vastgehecht.
6. Als sommige gedeelten van de bouwplaats niet voor de arbeid toegankelijk zijn en de toegang ertoe gevaar oplevert voor de werknemers, worden deze plaatsen aangeduid door waarschuwingsborden voor gevaar, overeenkomstig de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van boek III, titel 6, en worden ze door materi�le elementen behoorlijk afgebakend. Deze materi�le elementen beletten de onvrijwillige toegang tot deze gedeelten van de bouwplaats.
7. Indien deze elementen niet op een afstand van ten minste 1,5 m van de lege ruimte gelegen zijn, dan voldoen ze aan de vereisten gesteld voor de beveiligingselementen bedoeld in de punten 2 en 3.
8. Als het uitvoeren van een speciaal werk het tijdelijk wegnemen van een beveiligingselement tegen het vallen noodzakelijk maakt, worden doeltreffende vervangende veiligheidsmaatregelen getroffen, zoals automatisch werkende leuningen of panelen, beweegbare leuningen of panelen, handvatten, veiligheidsgordels of elk ander middel om het vallen van werknemers, materieel of materialen te voorkomen.
```

### wellbeing-at-work-code-2017 p-761901da3a1c14aeaa894a12 (context by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.2-1.[1 BIJLAGE IX.2-1]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 04-11-2021, p. 111070)
----------
(1)<KB 2021-10-17/05, art. 5, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-61cad3bafa3d1ba8567073ef (context by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
De tot de werkpost(en) behorende apparatuur mag geen voor de werknemers hinderlijke warmte veroorzaken.
f) Straling:
Alle straling, met uitzondering van het zichtbare deel van het elektromagnetisch spectrum, moet worden verminderd tot uit het oogpunt van de bescherming van [1 het welzijn]1 van de werknemers verwaarloosbare niveaus.
g) Vochtigheid :
Er moet een toereikende vochtigheidsgraad worden gecre�erd en gehandhaafd.
3� Interface computer/mens :
Bij de uitwerking, de keuze, de aankoop en de wijziging van programmatuur alsmede bij de definitie van de taken die het gebruik van beeldschermen meebrengen, moet de werkgever met de volgende factoren rekening houden :
a) de programmatuur moet zijn aangepast aan de te verrichten taak;
b) de programmatuur moet gemakkelijk kunnen worden gebruikt en moet in voorkomend geval kunnen worden aangepast aan het kennis- en ervaringsniveau van de gebruiker; er mag zonder medeweten van de werknemers geen gebruik worden gemaakt van een kwantitatief of kwalitatief controlemechanisme;
c) de systemen moeten de werknemers gegevens verschaffen over de werking ervan;
d) de systemen moeten de informatie visualiseren in een vorm en een tempo die zijn aangepast aan de operateurs;
e) in het bijzonder bij de verwerking van informatie door de mens moeten de beginselen van de ergonomie worden toegepast.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-aea4887fe9eb822efa3d7e31 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-63.De [1 preventieadviseur-arbeidsarts]1 bezorgt de werkgever [2 een door hem opgestelde en ondertekende]2 "Inentings- of tuberculinetestkaart" waaruit blijkt dat de werknemer voldaan heeft aan de verplichtingen voorgeschreven inzake de verplichte inentingen.
Deze kaart moet overeenstemmen met [2 het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]2.
De werkgever houdt voor elke betrokken werknemer de laatste drie inentingskaarten bij.
Die kaarten worden gevoegd bij de formulieren voor de gezondheidsbeoordeling bedoeld in boek I, titel 4, hoofdstuk V, afdeling 2.
Zij moeten te allen tijde ter beschikking van de [1 arts]1 sociaal inspecteur van de algemene directie TWW worden gehouden.
Wanneer de werknemer de onderneming verlaat, overhandigt de werkgever hem die kaarten opdat hij ze zou kunnen overleggen aan de arts die hem eventueel later opnieuw zal moeten inenten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 123, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2.-. Verplichte inentingen
Onderafdeling 1.-. Inenting tegen tetanus
```

### wellbeing-at-work-code-2017 p-d70f5c9d11185ed71d61ddcd (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-64-. Voor de toepassing van deze onderafdeling dient te worden verstaan onder:
1� antitetanusvaccin: een entstof bestaande uit geadsorbeerd tetanusanatoxine;
2� basisinenting: een reeks van drie opeenvolgende intramusculaire inspuitingen van 0,5 ml antitetanusvaccin, waarvan de eerste twee worden uitgevoerd met een tussentijd van vier � acht weken en de derde, zes � twaalf maanden na de tweede inspuiting;
3� rappelinenting: een intramusculaire inspuiting van 0,5 ml antitetanusvaccin volgend op de basisinenting.
```

### wellbeing-at-work-code-2017 p-50f132e517411d13cc3f2d94 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-65. In de ondernemingen die zijn vermeld in bijlage VII.1-6, mogen de in de tweede kolom van de lijst bedoelde werknemers het in diezelfde kolom genoemde werk enkel verrichten of blijven verrichten, als zij:
1� ofwel aan de hand van een geneeskundige verklaring kunnen aantonen dat zij over voldoende immuniteit tegen tetanus beschikken;
2� ofwel, indien zij dit bewijs niet kunnen leveren, een inenting tegen tetanus ondergaan.
De bepalingen van het eerste lid zijn ook van toepassing in de ondernemingen waar de resultaten van de risicoanalyse wijzen op een kans op blootstelling aan Clostridium tetani voor de tewerkgestelde werknemers.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-954eea35-8731-4c13-9971-9549ea222c8f)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-b57d005042e78362282c4565 (context by lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Art. VI.1-27.De werkgever draagt er zorg voor dat het Comit� en de betrokken werknemers worden voorzien van :
1� de overeenkomstig artikel VI.1-6 tot VI.1-10 verkregen gegevens, en dat ze opnieuw op de hoogte worden gebracht telkens wanneer een verandering op de arbeidsplaats een wijziging van die gegevens ten gevolge heeft;
2� informatie over gevaarlijke chemische agentia op de arbeidsplaats, zoals hun identiteit en de plaats waar ze zich bevinden, de risico's voor [2 het welzijn]2, desbetreffende grenswaarden voor beroepsmatige blootstelling en andere wettelijke bepalingen;
3� opleiding en informatie over passende voorzorgsmaatregelen en over maatregelen om zichzelf en de andere werknemers op de arbeidsplaats te beschermen;
4� toegang tot elk veiligheidsinformatieblad bedoeld in artikel 31 van Verordening (EG) nr. 1907/2006, in het koninklijk besluit van 7 september 2012 tot vaststelling van de taal op het etiket en op het veiligheidsinformatieblad van stoffen en mengsels, en tot aanwijzing van het Nationaal Centrum ter voorkoming en behandeling van intoxicaties als orgaan bedoeld in artikel 45 van Verordening (EG) nr. 1272/2008, en tot de informatie bedoeld in artikel 7 van de wet van 21 december 1998 betreffende de productnormen ter bevordering van duurzame productie- en consumptiepatronen en ter bescherming van het leefmilieu, de volksgezondheid en de werknemers, en verkregen van de leverancier. Op eenvoudig verzoek van de werknemersvertegenwoordigers in het Comit� wordt hen hiervan een afschrift bezorgd;
5� het verslag van de metingen bedoeld in artikel VI.1-57.
Deze voorlichting :
1� wordt verstrekt op een wijze die past bij de uitslag van de in de artikelen VI.1-6 tot VI.1-10 bedoelde risicoanalyse : van mondelinge communicatie tot individueel onderricht en opleiding, ondersteund met schriftelijke informatie, afhankelijk van de aard en de omvang van het risico dat is gebleken bij de in voornoemde bepalingen voorgeschreven risicoanalyse;
2� wordt steeds aangepast aan gewijzigde omstandigheden.
[1 Voor diisocyanaten moet de opleiding eveneens voldoen aan de eisen, opgenomen in bijlage XVII bij Verordening (EG) nr. 1907/2006.]1
----------
(1)<KB 2023-11-16/13, art. 5, 026; Inwerkingtreding : 14-12-2023>
(2)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bab7fd6afb7948387b197b1b (cited by lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Art. VI.1-28.Wanneer recipi�nten en leidingen voor op de arbeidsplaats gebruikte gevaarlijke chemische agentia niet zijn voorzien van veiligheidsaanduidingen overeenkomstig Verordening (EG) nr. 1272/2008, dan zorgt de werkgever ervoor dat onverminderd de afwijkingen die in bovengenoemde wetgeving zijn voorzien, de inhoud van deze recipi�nten en leidingen, samen met de aard van die inhoud en daarmee verband houdende gevaren, duidelijk aangeduid worden door middel van een eensluidende veiligheidsaanduiding als deze voorzien in de voornoemde verordening.
Voor vaste tanks met een inhoud van meer dan 500 liter wordt hieraan voldaan wanneer aan iedere aftapinrichting een etiket aangebracht is met de naam van de stof of het mengsel, het gevarenpictogram, de gevarenaanduidingen (H-zinnen) en de veiligheidsaanbevelingen (P-zinnen).
Voor laboratoriumglaswerk wordt hieraan voldaan wanneer het gemarkeerd wordt op een zodanige manier dat informatie over de inhoud en de eventuele gevaren ervan onmiddellijk beschikbaar is voor de werknemers.
HOOFDSTUK VII. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-13d6e78420fd594f5ab08b8f (context by lk-9defba0b-5db0-40a4-b834-0633209690c4)

```text
Art. VI.1-29. Om te voorkomen dat werknemers door bepaalde chemische agentia of bepaalde werkzaamheden waarbij chemische agentia worden gebruikt, worden blootgesteld aan risico's voor hun gezondheid, zijn het produceren, vervaardigen of gebruiken op het werk van de in bijlage VI.1-3 vermelde chemische agentia, alsmede de aldaar vermelde werkzaamheden, verboden voor zover aangegeven in genoemde bijlage.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-819b763c1ff82934c55f0c70 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§4. Bij een ontvankelijk beroep als vermeld in paragraaf 2, 2°, geeft het departement binnen vijfenveertig dagen vanaf de datum van de kennisgeving van de ontvankelijkheid, vermeld in paragraaf 2, 2°, een advies over het beroep, dat onmiddellijk aan de Vlaamse minister, bevoegd voor omgeving, bezorgd wordt.
In het geval, vermeld in paragraaf 3, tweede lid, begint de termijn, vermeld in het eerste lid, pas te lopen de dag nadat het departement het integrale dossier van de herstelinstantie heeft ontvangen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-14e01bf6b56e7d02f3cf6193 (cited by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§5. Binnen een vervaltermijn van negentig dagen na het instellen van het beroep conform paragraaf 1, tweede lid, neemt de Vlaamse minister, bevoegd voor omgeving, een beslissing over het beroep en in voorkomend geval een nieuwe bestuurlijke herstelbeslissing.
De Vlaamse minister, bevoegd voor omgeving, kan ook een beslissing nemen over de dwangsommen die eventueel op grond van de bestreden beslissing al verbeurd zijn.
Als het ingestelde beroep betrekking heeft op publieke herstelmaatregelen voor publieke schade aan belangen die door de Vlaamse Codex Ruimtelijke Ordening worden beschermd, wint de Vlaamse minister, bevoegd voor omgeving, het advies in van de Vlaamse Herstelraad, vermeld in artikel 16. Het advies onderzoekt of de publieke herstelmaatregelen overeenstemmen met de vereisten, vermeld in artikel 48 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, en de algemene beleidslijnen van herstel, vermeld in artikel 76 van het voormelde decreet. Het advies is niet bindend. Indien het advies niet wordt verleend binnen vijfenveertig dagen na de betekening van de adviesaanvraag, kan aan de adviesvereiste worden voorbijgegaan.
De Vlaamse minister, bevoegd voor omgeving, kan de beslissingstermijn, vermeld in het eerste lid, eenmalig verlengen met zestig dagen, op voorwaarde dat de beroepsindiener van die termijnverlenging op de hoogte wordt gebracht met een kennisgeving die verzonden wordt binnen de initiële termijn van negentig dagen.
De termijn van negentig dagen is geschorst vanaf de adviesaanvraag, vermeld in het derde lid, tot de dag dat het advies wordt verleend of tot de termijn voor het verlenen van advies is verstreken.
Als de Vlaamse minister, bevoegd voor omgeving, niet tijdig beslist over het beroep of als de kennisgeving van een termijnverlenging niet tijdig wordt gedaan, vervalt de herstelbeslissing. Degene aan wie het bestuurlijk herstelbevel is opgelegd en de herstelinstantie die de bestreden bestuurlijke herstelbeslissing heeft genomen, worden schriftelijk op de hoogte gebracht van het verval.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c5086fa5552281050bb9fa48 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§6. De beroepsindiener en de herstelinstantie die de bestuurlijke herstelbeslissing heeft genomen, worden binnen tien dagen na de datum van de beslissing, vermeld in paragraaf 5, eerste, tweede en vierde lid, met een beveiligde zending op de hoogte gebracht van die beslissing.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ce6793b8698d91cad06208b5 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§3. De behandelende overheid, vermeld in paragraaf 1, brengt de verzoeker zo snel mogelijk en in elk geval binnen zestig dagen na de kennisgeving van een handhavingsverzoek met een beveiligde zending op de hoogte van haar beslissing.
Zolang niet definitief is beslist over een eerder handhavingsverzoek voor dezelfde schade, kan de verzoeker geen nieuw handhavingsverzoek voor dezelfde schade indienen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-391f553c98ca2eb8f841d157 (cited by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
ART 14. (vanaf 2026-04-01)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c761ede7bd4616f2e73087bc (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de Vlaamse minister, bevoegd voor omgeving, conform artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
Het beroep schorst de bestuurlijke herstelbeslissingen met uitzondering van de daarin opgelegde inperkende maatregelen en met uitzondering van de beslissingen van bestuursdwang buiten de context van een bestuurlijk herstelbevel zoals vermeld in artikel 52, tweede lid van het KVH.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de Vlaamse minister, bevoegd voor omgeving, op het adres van het departement. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het derde lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
De beroepsindiener kan met een beveiligde zending gevraagd worden om het beroepschrift dat niet voldoet aan de voorwaarden uit het derde lid, te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-2bd3b5b3b7105d93699c8208 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
ART 19. (vanaf 2026-04-01)
Algemene beleidslijnen, vermeld in artikel 76, eerste lid Kaderdecreet Vlaamse Handhaving van 14 juli 2023, die van toepassing zijn voor de handhaving van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en de regelgeving, vermeld in artikel 16.1.1, §1, van het decreet van 5 april 1995, of onderdelen daarvan, worden vastgesteld door de Vlaamse Regering op voorstel van de Vlaamse minister, bevoegd voor omgeving, en de Vlaamse minister, bevoegd voor justitie en handhaving, elk voor wat hen betreft.
Met behoud van de toepassing van het eerste lid, zijn de beleidslijnen, opgenomen in bijlage 5 die bij dit besluit is gevoegd, algemene beleidslijnen als vermeld in artikel 76, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
De algemene beleidslijnen, vermeld in het eerste en tweede lid, kunnen worden aangevuld en geconcretiseerd in een omgevingshandhavingsprogramma.
Het omgevingshandhavingsprogramma, vermeld in het derde lid, komt tot stand op voorstel van het departement aan de minister, bevoegd voor omgeving, en wordt bij uitvoeringsbesluit vastgesteld door de Vlaamse Regering. Het goedgekeurde omgevingshandhavingsprogramma wordt bekendgemaakt op de website van het departement. De Vlaamse minister, bevoegd voor omgeving, kan het omgevingshandhavingsprogramma verder aanvullen of verfijnen.
Over de ontwerpen van algemene beleidslijnen, vermeld in het eerste lid, en het omgevingshandhavingsprogramma, vermeld in het tweede en derde lid, wordt voor de definitieve goedkeuring advies gevraagd aan de bevoegde strategische adviesraden.
De Vlaamse minister, bevoegd voor omgeving, rapporteert periodiek, en minstens in het tweede en vijfde jaar van de regeerperiode, over de uitvoering van de beleidslijnen en het omgevingshandhavingsprogramma, vermeld in het eerste tot en met het vierde lid, in een omgevingshandhavingsrapport.
Het departement organiseert een omgevingshandhavingsforum voor de handhavingspartners die betrokken zijn bij de omgevingshandhaving om informatie uit te wisselen over hun taken en opdrachten en om de onderlinge kennisdeling te faciliteren om de stroomlijning van de handhaving te stimuleren.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-37c8f90a224038a9194cf02e (cited by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
ART 21. (vanaf 2026-04-01)
Zolang de Vlaamse herstelraad, vermeld in artikel 16 van dit besluit, niet is samengesteld conform artikel 16, §4, van dit besluit, worden zijn bevoegdheden waargenomen door de Hoge Raad voor de Handhavingsuitvoering, vermeld in artikel 6.3.7 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026. Het mandaat van de leden van de Hoge Raad voor de Handhavingsuitvoering wordt van rechtswege verlengd tot aan de samenstelling van de Vlaamse herstelraad op grond van artikel 16, §4, van dit besluit tot maximaal 1 april 2027, behalve als die leden daar uitdrukkelijk van afzien. In dat laatste geval wordt voor het openstaande mandaat een specifieke oproep tot kandidaten georganiseerd. De leden die worden aangewezen op grond van een specifieke oproep tot kandidaten, worden aangewezen tot maximaal 1 april 2027.
De leden van de Hoge Raad voor de Handhavingsuitvoering, vermeld in het eerste lid, worden ondersteund en vergoed conform de regeling, vermeld in artikel 6.3.9 §5 en 6.3.16 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026.
Zolang het procedure- en werkingsreglement, vermeld in artikel 16, §3, vierde lid, van dit besluit niet is vastgesteld, geldt het procedure- en werkingsreglement, vermeld in artikel 6.3.14 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, zoals van kracht op 31 maart 2026.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1a6c1878665a1d1c69491ba2 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
ART 22. (vanaf 2026-04-01)
Het omgevingshandhavingsprogramma dat is vastgesteld bij besluit van de Vlaamse Regering van 16 december 2022 tot vaststelling van het omgevingshandhavingsprogramma, vermeld in artikel 16.2.2 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en artikel 6.1.3 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt gelijkgesteld met een handhavingsprogramma als vermeld in artikel 76 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
Het omgevingshandhavingsprogramma van 16 december 2022, vermeld in het eerste lid, blijft tot aan zijn vervanging van toepassing in de mate waarin het niet strijdig is met Vlaamse regelgeving of de algemene beleidslijnen, vermeld in artikel 19 van dit besluit.
```

### flemish-enforcement-framework-decree-2023-codex p-0da898db09cdc81e9979bea8 (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
```

### flemish-enforcement-framework-decree-2023-codex p-651b21429096b56b45b8d572 (cited by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
```

### flemish-enforcement-framework-decree-2023-codex p-b7a13fbea9f4d273a499f72c (context by lk-73626a06-3f24-4d56-9b2d-64072cb64384)

```text
§3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
```

### flemish-sewage-plant-discharge-decree-2014 p-5ee8901224f57ad2248b262d (cited by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
De VMM deelt, uiterlijk eenentwintigdagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, vermeld in artikel 23, eerste lid, haar advies over het contractvoorstel mee aan de nv Aquafin. Bij gebrek aan een advies binnen de gestelde termijn wordt de VMM geacht een gunstig advies te hebben uitgebracht.
Als het advies van de VMM gunstig is, deelt de nv Aquafin, uiterlijk veertiendagen na de ontvangst van het advies van de VMM, het door haar ondertekende contractvoorstel via een kennisgeving mee aan de exploitant.
Als het advies van de VMM niet gunstig is, legt de VMM, uiterlijk eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel van de nv Aquafin, haar advies samen met het gemotiveerde contractvoorstel via een kennisgeving voor aan de minister.
De minister neemt, binnen eenentwintig dagen na de ontvangst van het gemotiveerde contractvoorstel en het advies van de VMM, een beslissing over het contractvoorstel en deelt die beslissing mee aan de nv Aquafin en aan de VMM. De nv Aquafin past het contractvoorstel overeenkomstig de beslissing van de minister aan. Als de minister geen beslissing neemt binnen de gestelde termijn, wordt het contractvoorstel door de nv Aquafin overeenkomstig het advies van de VMM aangepast. De nv Aquafin deelt het door haar ondertekende en aangepaste contractvoorstel, binnen veertien dagen na de ontvangst van de beslissing van de minister of na het verstrijken van de gestelde termijn, via een kennisgeving mee aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-2329699ea5fd59e361793797 (cited by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Uiterlijk achtentwintigdagen na de ontvangst van het contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid.
Als de exploitant binnen de termijn, vermeld in artikel 29, eerste lid, beroep instelt tegen het contractvoorstel van de nv Aquafin, geldt het door de exploitant niet-ondertekende contractvoorstel als saneringscontract tot de datum waarop over het beroep uitspraak wordt gedaan. In afwijking van het eerste lid, ondertekent de exploitant in voorkomend geval het in beroep bevestigde of het na de uitspraak in beroep aangepaste en door de nv Aquafin ondertekende contractvoorstel op straffe van nietigheid en stuurt het naar de nv Aquafin binnen achtentwintig dagen.
```

### flemish-sewage-plant-discharge-decree-2014 p-3c46348ad5024d74adaee818 (context by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Uiterlijk veertien dagen na de ontvangst van het door beide partijen ondertekende saneringscontract legt de nv Aquafin een afschrift van het ondertekende saneringscontract voor aan de VMM.
```

### flemish-sewage-plant-discharge-decree-2014 p-130c1b5231a777af126f42c8 (context by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Het saneringscontract vermeldt dat de nv Aquafin beperkingen inzake de noodlozing kan opleggen aan de exploitant bij het gebruik van de noodaansluiting.
```

### flemish-sewage-plant-discharge-decree-2014 p-57e3f04b3bff6cb137fe0dcb (cited by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Voor de aanvragen, vermeld in artikel 22, tweede en derde lid, legt de nv Aquafin, uiterlijk eenentwintigdagen na de aanvraagdatum, een gemotiveerd contractvoorstel ter advisering voor aan de VMM.
Voor de aanvragen, vermeld in artikel 22, vierde lid, legt de nv Aquafin, uiterlijk achtentwintig dagen na de aanvraagdatum, een door haar ondertekend contractvoorstel via een kennisgeving voor aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-e6a07380db50180000467241 (context by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Tegen het contractvoorstel van de nv Aquafin, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, kan de exploitant beroep instellen bij de minister.
```

### flemish-sewage-plant-discharge-decree-2014 p-9be97cacc692c948a4775e23 (cited by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Op straffe van onontvankelijkheid wordt het beroep binnen achtentwintig dagen die volgen op de ontvangst van het contractvoorstel van de nv Aquafin, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, samen met het gemotiveerde contractvoorstel via een kennisgeving ingediend bij de VMM.
De VMM onderzoekt na de ontvangst van het beroep de ontvankelijkheid ervan.
De beslissing over de ontvankelijkheid van het beroep wordt, binnen eenentwintig dagen na de ontvangst van het beroep, door de VMM via een kennisgeving meegedeeld aan de exploitant.
De VMM deelt het beroep samen met de beslissing over de ontvankelijkheid van het beroep, binnen eenentwintigdagen na de ontvangst van het beroep, mee aan de nv Aquafin.
```

### flemish-sewage-plant-discharge-decree-2014 p-bf86df9e30137c79dad65803 (context by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Binnen tweeënveertig dagen na de ontvangst van de mededeling, vermeld in artikel 29, vierde lid, waarbij het beroep ontvankelijk is bevonden, deelt de nv Aquafin haar schriftelijke opmerkingen over het ingediende beroep mee aan de VMM.
```

### flemish-sewage-plant-discharge-decree-2014 p-8fcc48ad5361f301107abd27 (context by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Saneringscontracten die niet voldoen aan de bepalingen van dit besluit, zijn geen saneringscontracten als vermeld in artikel 2.6.2.1 en 2.6.2.2 van het decreet van 18 juli 2003. De specifieke investeringsmaatregelen en de specifieke exploitatiemaatregelen die daardoor niet vergoed worden door de exploitant, zijn ten laste van de nv Aquafin en kunnen niet beschouwd worden als redelijke kosten als vermeld in de overeenkomst, vermeld in artikel 2.6.1.1, § 2, van het voormelde decreet.
```

### flemish-sewage-plant-discharge-decree-2014 p-79642991730e931e857f2d18 (cited by lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869)

```text
Binnen achtentwintig dagen na de ontvangst van de beslissing van de minister, vermeld in artikel 32, ondertekent de nv Aquafin het gemotiveerde contractvoorstel, dat in overeenstemming is met de beslissing van de minister, en legt het voor aan de exploitant.
Uiterlijk achtentwintig dagen na de ontvangst van het contractvoorstel, vermeld in het eerste lid, ondertekent de exploitant het contractvoorstel en legt het ondertekende saneringscontract voor aan de nv Aquafin via een kennisgeving, op straffe van nietigheid. Uiterlijk veertien dagen na de ontvangst van het door beide partijen ondertekende saneringscontract legt de nv Aquafin een afschrift van het ondertekende saneringscontract voor aan de VMM.
Als de nv Aquafin niet voldoet aan het eerste lid, vergoedt de nv Aquafin een van de volgende meerkosten aan de exploitant:
1° in geval van een permanente of tijdelijke lozing: het verschil tussen het bedrag van de heffing, vermeld in artikel 4.2.2.1.10, van het decreet van 18 juli 2003, en het bedrag van de heffing, vermeld in artikel 4.2.2.1.1, van het voormelde decreet;
2° in geval van een noodlozing: het verschil tussen het bedrag van de heffing, vermeld in artikel 4.2.2.1.10, van het decreet van 18 juli 2003, en het bedrag van de contractuele kosten.
De meerkosten worden verworpen als redelijke kosten als vermeld in de overeenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003. De meerkosten worden bewezen door de exploitant.
Als de nv Aquafin voldoet aan het eerste lid, worden de kosten, voorgesteld door de nv Aquafin in het gemotiveerde contractvoorstel, vermeld in artikel 23, tweede lid, en in artikel 24, tweede en vierde lid, die niet opgenomen zijn in het gemotiveerde contractvoorstel, vermeld in het eerste lid, aanvaard als redelijke kosten als vermeld in de overeenkomst, vermeld in artikel 2.6.1.1.1, § 2, van het decreet van 18 juli 2003.
```

### flemish-soil-decree-2006 p-13e51997d1c93dcd4f24d7c6 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 5. De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen. Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had.
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag van de vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering en de eventuele nazorg uit te voeren. De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

### flemish-vlarebo-2007 p-2af85cd190e3f6b0c045a78d (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
De OVAM stelt de verdeelsleutel voor de (pre)financiering van de kosten van de bodemsanering van de waterbodem en van de gronden die verontreinigd zijn door de verspreiding van de verontreiniging van de waterbodem of het oppervlaktewater naar alle redelijkheid vast op basis van de beschikbare gegevens in de beslissing, vermeld in artikel 126 van het Bodemdecreet.
Na de conformverklaring van het bodemsaneringsproject kan de OVAM op basis van nieuwe gegevens uit het bodemsaneringsproject naar alle redelijkheid een nieuwe verdeelsleutel vaststellen voor de kosten van de bodemsaneringswerken en het eindevaluatieonderzoek.
Na de eindverklaring over de bodemsaneringswerken kan de OVAM op basis van nieuwe gegevens uit de bodemsaneringswerken of het eindevaluatieonderzoek naar alle redelijkheid een nieuwe verdeelsleutel vaststellen voor de kosten van de bodemsaneringswerken en het eindevaluatieonderzoek.
```

### flemish-vlarebo-2007 p-09747c0604f598c2358fe659 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Het beroep, vermeld in artikel 146 en 153 van het Bodemdecreet, wordt met een ter post aangetekende zending betekend of tegen ontvangstbewijs afgegeven aan de Vlaamse Regering, per adres van de juridische dienst.
Bij het beroep, vermeld in artikel 153 van het Bodemdecreet, wordt, op straffe van niet-ontvankelijkheid, een afschrift van de bestreden beslissing gevoegd.
```

### flemish-vlarebo-2007 p-415691e1b0145691d7336cde (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
De juridische dienst onderzoekt de ontvankelijkheid van het beroep.
Als de juridische dienst van oordeel is dat het beroep onontvankelijk is, deelt het hoofd van de juridische dienst die beslissing mee aan de indiener van het beroep en de OVAM.
Als de juridische dienst van oordeel is dat het beroep ontvankelijk is, deelt ze die beslissing mee aan de indiener van het beroep, de OVAM en de volgende personen :
1° als het gaat om een beroep als vermeld in artikel 146 van het Bodemdecreet, dat schorsend is : de personen, vermeld in artikel 88, § 2, van dit besluit;
2° in de andere gevallen :
a) de plichtige, vermeld in artikel 11 of 22 van het Bodemdecreet;
b) de opdrachtgever van het beschrijvend bodemonderzoek, het oriënterende en beschrijvend bodemonderzoek, het bodemsaneringsproject, het beperkt bodemsaneringsproject of het waterbodemonderzoek waarop het beroep betrekking heeft.
```

