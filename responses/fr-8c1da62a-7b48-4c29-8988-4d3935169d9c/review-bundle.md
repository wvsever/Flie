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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-6f23d02e-2a4d-448a-bce9-d528cb7a2e94

- inputSha256: `2f7dd3b641b670fe456649440cbb0d27a68d8494dfda00f48e5fe39b4c51a404`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-1487e00f930c828a510e931a (context), social-penal-code-2010/p-437b3e0f7913457086cc1ae5 (cited), social-penal-code-2010/p-7936e679dff35418fe262e82 (cited), social-penal-code-2010/p-04b5ec71af2530b743ffa728 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6f23d02e-2a4d-448a-bce9-d528cb7a2e94","kind":"prohibition","title":"Social Penal Code, article 122/2 § 1: no psychosocial prevention adviser designated (level 3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-437b3e0f7913457086cc1ae5","quote":"§ 1. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-437b3e0f7913457086cc1ae5","quote":"1° binnen de interne dienst voor preventie en bescherming op het werk geen preventieadviseur psychosociale"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-437b3e0f7913457086cc1ae5","quote":"2° niet de opdrachten van de preventieadviseur psychosociale aspecten toevertrouwt aan een externe dienst"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-437b3e0f7913457086cc1ae5","quote":"het werk geen preventieadviseur psychosociale aspecten heeft aangewezen of als hij minder dan 50 werknemers"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7936e679dff35418fe262e82","quote":"<Ingevoegd bij W 2016-02-29/09, art. 12, 017; Inwerkingtreding : 01-05-2016>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 3 sanction for not designating a psychosocial prevention adviser within the internal service, or not entrusting that adviser's tasks to an external service where the internal service has none or the employer has fewer than 50 workers (as qualified in the article).","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-437b3e0f7913457086cc1ae5).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: low; a company may store the contact of its psychosocial adviser for workers if it chooses.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 122/2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee

- inputSha256: `6c3a17423314145ba43acc4fec5fa165306816083d6572547b1c5368993b5c73`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-ed72061fbcc65727813b1bfc (context), social-penal-code-2010/p-261793f92fcfcaaad56e05d5 (cited), social-penal-code-2010/p-504af23e2da9eb452140c1c3 (cited), social-penal-code-2010/p-f78dbccc4bfc8a2d10b8998f (cited), social-penal-code-2010/p-e45de72be3bf8ec231f2d219 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee","kind":"prohibition","title":"Social Penal Code, article 126 § 1: maternity protection failures (level 3, level 4 with harm)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-261793f92fcfcaaad56e05d5","quote":"§ 1. Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-261793f92fcfcaaad56e05d5","quote":"1° niet, voor alle werkzaamheden waarbij zich een specifiek risico van blootstelling kan voordoen, de aard, de"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-261793f92fcfcaaad56e05d5","quote":"2° geen maatregelen heeft getroffen die, rekening houdend met het resultaat van de evaluatie bedoeld bij 1°,"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-261793f92fcfcaaad56e05d5","quote":"4° de werkneemster die bevallen is of die borstvoeding geeft en voor wie maatregelen zijn genomen voor de"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-504af23e2da9eb452140c1c3","quote":"kind, niet heeft onderworpen aan een medisch onderzoek uiterlijk tien werkdagen na de werkhervatting;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-504af23e2da9eb452140c1c3","quote":"5° de toestand van de werkneemster niet onmiddellijk en zodra hij er kennis van had, heeft meegedeeld aan de"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-504af23e2da9eb452140c1c3","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-f78dbccc4bfc8a2d10b8998f","quote":"<W 2016-02-29/09, art. 16, 017; Inwerkingtreding : 01-05-2016>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 3 sanction for, among other things, not assessing the nature, degree and duration of specific exposure risks for pregnant or breastfeeding workers, not taking measures following that assessment, not having a worker who gave birth or breastfeeds examined medically within ten working days after resuming work where measures were taken, or not immediately informing the occupational physician of her condition.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The infringements are level 4 when they caused damage to health or an accident at work (wording partly quoted).","evidenceIds":["e7"]}],"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-261793f92fcfcaaad56e05d5). Context passages outside the package: p-504af23e2da9eb452140c1c3.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: Flie must not record pregnancy; any related scheduling restriction stays with the company and its prevention service.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-01","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 126. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489

- inputSha256: `f0f09562c93e4baf3c56a1cf3c0843599e54494a17d28c0bbee5914af66e0fec`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-d8fab7e6a3a2eb27b5c68cf8 (context), social-penal-code-2010/p-7743446fb593545aa5cde4f6 (cited), social-penal-code-2010/p-85f262073730eb160a05bb39 (cited), social-penal-code-2010/p-1da6acf911b23c95178a728b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489","kind":"prohibition","title":"Social Penal Code, article 133: protecting workers against tobacco smoke (level 3, level 4 with harm)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"1° geen werkruimten en sociale voorzieningen, vrij van tabaksrook, ter beschikking stelt van zijn werknemers;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"2° het roken niet verbiedt in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"3° niet de nodige maatregelen neemt teneinde erover te waken dat derden die zich in de onderneming"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"5° voorziet in een rookkamer binnen de onderneming, zonder voorafgaand advies van het comité voor"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-7743446fb593545aa5cde4f6","quote":"bevinden, geïnformeerd worden over de maatregelen die hij toepast overeenkomstig voormelde wet van 22"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"(1)<W 2016-02-29/09, art. 26, 017; Inwerkingtreding : 01-05-2016>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-85f262073730eb160a05bb39","quote":"<W 2024-05-15/19, art. 62, 068; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 3 sanction for, among the eight listed items, not providing workers with smoke-free work rooms and welfare facilities, not prohibiting smoking there and in transport it provides for collective commuting, not taking the measures needed so that third parties present in the undertaking are informed of the measures it applies, or providing a smoking room without the prior advice of the prevention committee.","evidenceIds":["e1","e2","e3","e4","e5","e7","e6"]},"conditions":[{"text":"The infringements are level 4 when they caused damage to health or an accident at work for a worker; the court may also impose the penalties of articles 106 and 107.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Article 133 in this wording was introduced by the Act of 29 February 2016, in force 1 May 2016.","evidenceIds":["e10"]}],"limitations":["Research package rq-028dcef24a3f53846f5953bb70773305 (p-7743446fb593545aa5cde4f6). Context passages outside the package: p-85f262073730eb160a05bb39 (items 7° and 8°, level 4 and footnote). Items 4° and 6° to 8° (elements inciting to smoke, smoking-room conditions and access rules) are not reproduced.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: company vans used for collective transport to sites fall under the smoking ban; background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 133. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e

- inputSha256: `af59f3f05e0ea459628afb5842feb18d4f555000edfb08c6aa03905036d14d6e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a275e69a2b92dfc8e4d1f87b (context), social-penal-code-2010/p-69093ae2b07ed73d4e653e98 (cited), social-penal-code-2010/p-d34627dbdb791fd15c9d5829 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e","kind":"prohibition","title":"Social Penal Code, article 137: prohibited work for young workers (level 4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-69093ae2b07ed73d4e653e98","quote":"Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-69093ae2b07ed73d4e653e98","quote":"1° een jeugdige werknemer ondergrondse arbeid in mijnen, groeven en graverijen of andere door de Koning"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-69093ae2b07ed73d4e653e98","quote":"2° een jeugdige werknemer arbeid heeft doen of laten verrichten die zijn krachten te boven gaat, zijn"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-69093ae2b07ed73d4e653e98","quote":"Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-69093ae2b07ed73d4e653e98","quote":"de arbeidswet van 16 maart 1971 :"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-69093ae2b07ed73d4e653e98","quote":"jeugdige werknemers."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The employer, its appointee or agent.","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 4 sanction for having or letting a young worker, contrary to the Labour Act of 16 March 1971, perform underground work in mines, quarries and excavations or other work prohibited by the King, or work that exceeds their strength, threatens their health or endangers their morality.","evidenceIds":["e1","e5","e2","e3"]},"quantities":[{"text":"The fine is multiplied by the number of young workers concerned.","evidenceIds":["e4","e6"]}],"limitations":["Research package rq-2c6827f28e5e656fd4c1c2e4a220cdd0 (p-69093ae2b07ed73d4e653e98).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: apprentices and young workers may be assigned to sites; Flie does not assess task suitability.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 137."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62

- inputSha256: `3dd9c829408868c3d50c74d28fa15bac651a656bf875de160101fabfa2740ce8`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a3c57aa7cc11adeb7149a361 (context), social-penal-code-2010/p-56d4684e9b80107588b3edbe (cited), social-penal-code-2010/p-b5e32ad8fd1000a7c83ec5fe (cited), social-penal-code-2010/p-34bb03a41042148bd8f2a319 (cited), social-penal-code-2010/p-1e9ca38f4b798307614935dd (context), social-penal-code-2010/p-cdd77eef9af527aba5c141b7 (context), social-penal-code-2010/p-365617c06ac0d160c3b9768a (cited), social-penal-code-2010/p-cbc16ff3db665d5fdd886329 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62","kind":"prohibition","title":"Social Penal Code, article 191 §§ 1 to 3: obstructing the works council, prevention committee or union delegation (level 2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-56d4684e9b80107588b3edbe","quote":"§ 1. Met een sanctie van niveau 2 wordt bestraft :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-56d4684e9b80107588b3edbe","quote":"a) de werking van de ondernemingsraad verhindert;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-56d4684e9b80107588b3edbe","quote":"c) de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging niet de"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-56d4684e9b80107588b3edbe","quote":"maatregelen ten gunste van de tewerkstelling niet schriftelijk heeft overgezonden aan de ondernemingsraad of"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-b5e32ad8fd1000a7c83ec5fe","quote":"1° de werking van het comité voor preventie en bescherming op het werk verhindert;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-b5e32ad8fd1000a7c83ec5fe","quote":"4° niet overgaat tot de verplichte raadplegingen van voormeld comité volgens de gestelde regels;"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-34bb03a41042148bd8f2a319","quote":"1° de werking van de vakbondsafvaardiging verhindert;"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-34bb03a41042148bd8f2a319","quote":"4° niet tot de verplichte raadplegingen van de vakbondsafvaardiging overgaat."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-365617c06ac0d160c3b9768a","quote":"<W 2016-02-29/09, art. 37, 017; Inwerkingtreding : 01-05-2016>"}],"actor":{"text":"The employer, its appointee or agent (as identified in each paragraph).","evidenceIds":["e1"]},"action":{"text":"Is punished with a level 2 sanction for obstructing the functioning of the works council, the committee for prevention and protection at work or the union delegation, or for failing to inform or consult them as required (for example on employment measures).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"limitations":["Research package rq-5f2b923cf8b5cbb4fcfd3d0d97cebc80 (p-34bb03a41042148bd8f2a319, p-56d4684e9b80107588b3edbe, p-b5e32ad8fd1000a7c83ec5fe).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Paragraphs 4 to 7 (European works councils, SE, SCE, cross-border mergers) were skipped. Flie relevance: introducing Flie's time or site registration may require prior information or consultation of these bodies; this proposition does not decide when.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-05-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 191. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d25856ea-aafe-4793-b74a-045c15555e4f

- inputSha256: `f1f4d071e53d96353c00bc98064c6fdc15f559234c811b8bb07547f9893c328e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-56f34c380db94de0900b76be (context), social-penal-code-2010/p-35681305c467e604f8daf11a (cited), social-penal-code-2010/p-fa2ff485519b63ef78f00539 (cited), social-penal-code-2010/p-3779ff0b0847d8ce87adb444 (cited), social-penal-code-2010/p-1d1a832ef249da3df31e7731 (cited), social-penal-code-2010/p-8f0ba0a56afcc8555a90cec9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d25856ea-aafe-4793-b74a-045c15555e4f","kind":"obligation","title":"Social Penal Code, article 28 (current version): inspectors may require production of information carriers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"§ 1. De sociaal inspecteurs mogen zich alle informatiedragers doen overleggen die zich bevinden op de"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"1° hetzij sociale gegevens, bedoeld in artikel 16, 5°, bevatten;"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"2° hetzij gelijk welke andere gegevens bevatten die ingevolge de wetgeving dienen te worden opgemaakt,"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"De sociaal inspecteurs mogen zich eveneens de toegang doen verschaffen tot de in het eerste lid bedoelde"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-35681305c467e604f8daf11a","quote":"informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via elk ander"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fa2ff485519b63ef78f00539","quote":"§ 2. Wanneer de werkgever, zijn aangestelde of zijn lasthebber afwezig is op het ogenblik van de controle"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-3779ff0b0847d8ce87adb444","quote":"Wanneer de werkgever, zijn aangestelde of zijn lasthebber zich verzet tegen deze opsporing of dit onderzoek"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-1d1a832ef249da3df31e7731","quote":"§ 4. [1 De Koning kan, ten informatieve titel, een lijst opstellen met de in § 1, eerste lid, 2°, bedoelde gegevens"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-1d1a832ef249da3df31e7731","quote":"(1)<W 2012-02-15/14, art. 3, 004; Inwerkingtreding : 18-03-2012>"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-1d1a832ef249da3df31e7731","quote":"<W 2012-02-15/14, art. 3, 004; Inwerkingtreding : 18-03-2012>"}],"actor":{"text":"Social inspectors, towards the employer and others holding information carriers at the places subject to their supervision.","evidenceIds":["e1"]},"action":{"text":"May require the production of all information carriers found at those places that contain social data (article 16, 5°) or other data that must be drawn up, kept or retained under the law, and may obtain access to such carriers that are accessible from those places through a computer system or other electronic device.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Paragraphs 2 and 3 regulate the case where the employer or its representative is absent or objects to the search.","evidenceIds":["e6","e7"]},{"text":"The King may draw up, for information, a list of the data referred to in § 1, first paragraph, 2° (paragraph added with effect from 18 March 2012).","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-1d1a832ef249da3df31e7731, p-35681305c467e604f8daf11a). Context passages outside the package: p-3779ff0b0847d8ce87adb444, p-fa2ff485519b63ef78f00539.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Paragraphs 2 and 3 are only cited as context. Flie relevance: Flie data that a company must keep (for example registration data) are reachable from the company's premises through Flie's web interface; the company must be able to give an inspector access. A future § 1/1 is a separate proposition.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-18","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 28. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0499b346-2525-4783-ae2a-4d04875c6385

- inputSha256: `2f24f4f1d97b0193a0d002647981acf5c8501fa78e6496d5c46771aaca0f3521`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-5ec848d7ab797b6a719cd3fc (context), social-penal-code-2010/p-3e3e325e04964bd41b4c885f (cited), social-penal-code-2010/p-0c62e0e260c501edf0148dd4 (cited), social-penal-code-2010/p-5a545146ec549bf21584f589 (cited), social-penal-code-2010/p-3c4f6adfe5819ce0e4f2fa7d (context), social-penal-code-2010/p-e70205fe247a97fd48f6f5ce (cited), social-penal-code-2010/p-ffee88d255a6d55f8f7113ac (context), social-penal-code-2010/p-8ee2ab23a2726cfe9afaa036 (cited), social-penal-code-2010/p-ce786cd48f2f790a090c1543 (context), social-penal-code-2010/p-3aa6f72235f2b6fa595c84bb (context), social-penal-code-2010/p-505b2baa3a161f6dea333327 (cited), social-penal-code-2010/p-ede9cd6a4fbd3862c7893911 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0499b346-2525-4783-ae2a-4d04875c6385","kind":"obligation","title":"Social Penal Code, article 31: electronic access, copying and use of data, including data stored abroad or in systems not managed by the employer","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"§ 1. Wanneer de gegevens bedoeld in artikel 28 toegankelijk zijn via een informaticasysteem of via elk ander"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"inspecteurs is onderworpen, moeten de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"aan de sociaal inspecteurs een recht van toegang langs elektronische weg tot het informaticasysteem of tot elk"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"van de kast van het informaticasysteem of van elk ander elektronisch apparaat, evenals een recht tot"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-3e3e325e04964bd41b4c885f","quote":"downloading en tot gebruik langs elektronische weg van deze gegevens."},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-0c62e0e260c501edf0148dd4","quote":"§ 2. De in § 1 bedoelde rechten gelden eveneens wanneer de plaats van bewaring van deze gegevens zich in"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-0c62e0e260c501edf0148dd4","quote":"een ander land bevindt en deze gegevens in België langs elektronische weg toegankelijk zijn vanuit de"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-e70205fe247a97fd48f6f5ce","quote":"Wanneer dit nodig is voor het toezicht kunnen de sociaal inspecteurs een vertaling eisen in één van de nationale"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"§ 3. De in § 1 bedoelde rechten gelden eveneens wanneer deze gegevens zich bevinden in een"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"informaticasysteem of in elk ander elektronisch apparaat, in België of in het buitenland, dat niet beheerd wordt"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"door de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1, en deze gegevens langs"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-5a545146ec549bf21584f589","quote":"elektronische weg toegankelijk zijn in België vanuit de arbeidsplaats of vanuit een andere plaats die aan het"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-8ee2ab23a2726cfe9afaa036","quote":"(1)<W 2024-05-15/19, art. 18, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-505b2baa3a161f6dea333327","quote":"informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-8ee2ab23a2726cfe9afaa036","quote":"<W 2024-05-15/19, art. 18, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"The employer, its appointees, agents or the self-employed person.","evidenceIds":["e2"]},"action":{"text":"Where article 28 data are accessible through a computer system or other electronic device from a supervised place, must give social inspectors electronic access to the system, a right of physical access to the hardware, and a right to download and use the data electronically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Extension of scope (§ 2): these rights also apply when the data are stored in another country but accessible electronically in Belgium from the workplace or another supervised place.","evidenceIds":["e6","e7"]},{"text":"Extension of scope (§ 3): these rights also apply when the data are in a computer system or other electronic device, in Belgium or abroad, that is not managed by the employer, its appointees, agents or the self-employed person, where the data are electronically accessible in Belgium from the workplace or another supervised place.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Related inspector power, not a prerequisite of the access duty: under art. 36, where necessary for supervision, inspectors may require a translation into one of the national languages of art. 28 data drawn up in another language.","evidenceIds":["e8"]}],"exceptions":[{"text":"Under art. 24 § 4, during a visitation of inhabited rooms the inspectors have the powers of Book 1, Title 2, Chapter 2, sections 1 to 3 except, among others, the powers of articles 30, 31, 32, 33 and 34, second paragraph; art. 31 access therefore does not apply in that setting (see lk-aa113577-43b4-4cc9-a6e4-66375cd1fa71 for when inhabited rooms may be entered).","evidenceIds":["e14","e15"]}],"timing":[{"text":"The words 'zijn lasthebbers of de zelfstandige' in §§ 1 and 3 were inserted by the Act of 15 May 2024 (art. 18), in force 1 July 2024 according to the Justel footnote; before that date the duty named the employer and its appointees only.","evidenceIds":["e2","e11","e13"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-3e3e325e04964bd41b4c885f). Context passages outside the package: p-0c62e0e260c501edf0148dd4, p-5a545146ec549bf21584f589, p-8ee2ab23a2726cfe9afaa036, p-e70205fe247a97fd48f6f5ce, p-505b2baa3a161f6dea333327 (art. 24 § 4).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: Flie is hosted in a company's own cloud account, possibly outside Belgium and managed by a cloud provider rather than the employer; under §§ 2 and 3 data reachable electronically in Belgium from the company's premises or another supervised place remain subject to inspector access. Flie may need a read-only export or account for inspections; that is a design option, not a stated requirement.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Art. 31 § 4 (passage p-8ee2ab23a2726cfe9afaa036) requires the inspectors themselves to ensure the integrity of the data collected and of the equipment they access; it is context, not a duty of the employer.","LR5 improvement 2026-12-12: after two blind reviews (run-lr5-opus-w3-075e-a and -b), added the § 3 extension to systems not managed by the employer (in Belgium or abroad), the art. 24 § 4 exclusion during visitation of inhabited rooms and the 1 July 2024 date of the actor wording; labelled the art. 36 translation power as a related power rather than a prerequisite and added § 4 as context; title and Flie note adjusted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31, Art. 36, Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a

- inputSha256: `4c2670d05f80e75b43545ad965c0ee5fd4376bf8920ed1b87f11205a21012d6b`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-e70205fe247a97fd48f6f5ce (context), social-penal-code-2010/p-ffee88d255a6d55f8f7113ac (cited), social-penal-code-2010/p-0dba3c65c099444a37c266fa (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a","kind":"obligation","title":"Social Penal Code, article 37: taking samples of goods, products and substances","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-ffee88d255a6d55f8f7113ac","quote":"De sociaal inspecteurs mogen van alle bewerkte of afgewerkte goederen, van producten en stoffen die"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-ffee88d255a6d55f8f7113ac","quote":"bewaard, gebruikt of behandeld worden, stalen nemen en meenemen voor ontleding of voor het leveren van het"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-ffee88d255a6d55f8f7113ac","quote":"bewijs van de inbreuk, mits de houders van deze goederen, producten en stoffen, de werkgever, zijn"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-ffee88d255a6d55f8f7113ac","quote":"aangestelden of lasthebbers, daarvan op de hoogte te brengen. In voorkomend geval moeten de houders van"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-ffee88d255a6d55f8f7113ac","quote":"deze goederen, producten en stoffen, de werkgever, zijn aangestelden of lasthebbers de verpakkingen leveren"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-ffee88d255a6d55f8f7113ac","quote":"die nodig zijn voor het vervoer en het behoud van die stalen. De Koning bepaalt de voorwaarden en de nadere"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors, and the holders of goods, the employer, its appointees or agents.","evidenceIds":["e1","e3"]},"action":{"text":"Inspectors may take samples of goods, products and substances for analysis or as evidence of an infringement, after informing the holders or the employer; the holders must where applicable provide the packaging needed to transport and keep them.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The King sets the conditions and detailed rules.","evidenceIds":["e6"]}],"limitations":["Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-ffee88d255a6d55f8f7113ac).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: low; relevant to hazardous-substance handling on sites only as background.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d22705b-9ff7-4a9b-8035-08d743604ea1

- inputSha256: `31deba71dc10bff9dcd2e1c1bf1215b3cc8f214f15551fb3dbd403c0373a541e`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-f24cde1eda1a3358304d6644 (context), social-penal-code-2010/p-65c7a678c089bffb5ac49ced (cited), social-penal-code-2010/p-3e25f626e47d32f15ff6309f (context), social-penal-code-2010/p-a00b55500cef7f4a45f94d4e (context), social-penal-code-2010/p-257163f2b5ba0346376192f7 (cited), social-penal-code-2010/p-425efd26b5f8dd48f501d49c (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d22705b-9ff7-4a9b-8035-08d743604ea1","kind":"prohibition","title":"Social Penal Code, articles 44 and 46: prohibitions and stop-work orders for health and safety","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-65c7a678c089bffb5ac49ced","quote":"De sociaal inspecteurs mogen, wanneer de gezondheid of de veiligheid van de werknemers zulks vereist, tijdelijk"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-65c7a678c089bffb5ac49ced","quote":"of definitief verbod opleggen om :"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-65c7a678c089bffb5ac49ced","quote":"1° aanwezig te zijn op een arbeidsplaats of op een andere plaats die aan hun toezicht onderworpen is, dan wel"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-65c7a678c089bffb5ac49ced","quote":"2° gebruik te maken van enigerlei uitrustingen, installaties, machines of materieel of die in gebruik te houden;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-65c7a678c089bffb5ac49ced","quote":"3° bepaalde gevaarlijke stoffen of preparaten, de bronnen van risico's voor infectie, aan te wenden;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"1° de stopzetting bevelen van iedere arbeid in een arbeidsplaats of op een andere plaats die aan hun toezicht"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"onderworpen is, wanneer de gezondheid of de veiligheid van de werknemers zulks vereist;"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"2° de stopzetting bevelen van iedere arbeid waarvoor, overeenkomstig de toepasselijke wetgeving waarop zij"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"Deze stopzetting wordt bevolen in afwachting dat de personen die hiertoe verplicht zijn, de bedoelde"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"maatregelen hebben genomen."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"toezicht uitoefenen, organisatorische maatregelen moeten worden getroffen, wanneer deze maatregelen niet"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-257163f2b5ba0346376192f7","quote":"werden getroffen en hierdoor de veiligheid of de gezondheid van de werknemers onmiddellijk of op termijn in"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Where workers' health or safety requires it, may temporarily or definitively prohibit presence at a workplace, the use of equipment, installations, machines or material, or the use of certain hazardous substances; and may order work at a workplace to stop.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"May also order the stopping of any work for which organisational measures must be taken under the legislation they supervise, where those measures were not taken and the safety or health of workers may thereby be endangered immediately or in time. The stop is ordered pending the measures by the persons obliged to take them.","evidenceIds":["e8","e11","e12","e9","e10"]}],"limitations":["Research package rq-07ab37bb0fb51b0572cbd165c6758d12 (p-257163f2b5ba0346376192f7, p-65c7a678c089bffb5ac49ced).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: a site under a stop-work order is a real event an office user may want to record on a site or work order; Flie must not suggest it can lift such an order.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 44, Art. 46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4

- inputSha256: `ba55345b224a1638ed063c36a220a8d074de1fc78489e8866209d9b0e7da1b72`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-fb065cb3a6f50879a877b606 (context), social-penal-code-2010/p-89167555e318ddef9da461a3 (cited), social-penal-code-2010/p-a00b55500cef7f4a45f94d4e (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4","kind":"obligation","title":"Social Penal Code, article 45 § 2: social inspectors may order measures recommended to the employer by prevention advisers, or alternative measures of at least equivalent result, where the employer has not or only partly taken them and thereby infringes the welfare-at-work regulations","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"§ 2. De sociaal inspecteurs mogen bevelen om maatregelen te treffen, organisatorische maatregelen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"inbegrepen, die door preventieadviseurs van interne of externe diensten voor preventie en bescherming op het"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"werk aan de werkgevers zijn aanbevolen om de veiligheid of de gezondheid van de werknemers te waarborgen,"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"wanneer zij vaststellen dat deze werkgevers de aanbevolen maatregelen niet of slechts gedeeltelijk treffen en"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"indien zij ingevolge deze onthouding, de reglementering inzake het welzijn van de werknemers bij de uitvoering"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"Zij mogen eveneens bevelen om alternatieve maatregelen te treffen die tot een resultaat leiden dat ten minste"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"evenwaardig is wat de veiligheid en de gezondheid van de werknemers betreft."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-89167555e318ddef9da461a3","quote":"Zij mogen de termijn bepalen waarbinnen de organisatorische maatregelen moeten worden getroffen."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors (power); the order is addressed to the employer.","evidenceIds":["e1"]},"action":{"text":"May order measures, organisational measures included, that prevention advisers of internal or external prevention and protection services recommended to the employer to safeguard workers' safety or health; may instead also order alternative measures leading to a result at least equivalent for workers' safety and health.","evidenceIds":["e1","e2","e3","e6","e7"]},"conditions":[{"text":"The inspectors find that the employer does not or only partly take the recommended measures and, through that omission, infringes the regulations on workers' well-being at work (both are required).","evidenceIds":["e4","e5"]}],"timing":[{"text":"The inspectors may set the term within which the organisational measures must be taken. The text names only organisational measures in this sentence; whether the term also covers other ordered measures is a reading not settled by the text.","evidenceIds":["e8"]}],"limitations":["Research package rq-07ab37bb0fb51b0572cbd165c6758d12 (p-89167555e318ddef9da461a3); context passages p-fb065cb3a6f50879a877b606 (§ 1) and p-a00b55500cef7f4a45f94d4e (§§ 3-4).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Art. 45 §§ 3 (orders where no internal service was set up or no external service engaged although required, with a prior order to set one up or engage one) and 4 (orders to implement the concrete prevention measures of an insurer or prevention institute action plan under the royal decree of 23 December 2008 on disproportionately aggravated risks, inserted by the Act of 15 May 2024, in force 1 July 2024) are separate powers in passage p-a00b55500cef7f4a45f94d4e and are not covered by this record.","Kind obligation is used because the schema has no power kind: the text grants social inspectors a discretionary power ('mogen bevelen'); a duty for the employer arises only once an order is given, and the consequences of not complying are outside this record.","Flie relevance: low; background for safety follow-up.","LR5 improvement 2026-12-12: split from the compound record lk-3e8f3086-0e98-48e7-98ab-28688888a67b, which two blind reviews (run-lr5-opus-w3-075e-a and -b) found recorded this independent § 2 power as a condition of the § 1 power; this record states § 2 only; § 1 is lk-5f184a42-834c-4094-8cb8-daa01eb30c70. The original keeps its text and history.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3e8f3086-0e98-48e7-98ab-28688888a67b","evidenceIds":["e1"],"note":"Atomic successor: art. 45 § 2 (measures recommended by prevention advisers or equivalent alternatives)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5f184a42-834c-4094-8cb8-daa01eb30c70

- inputSha256: `4c52b8b0f3a1381abc4423c3dede964f939744fef8ab5517e11adaff181849e7`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-3e25f626e47d32f15ff6309f (context), social-penal-code-2010/p-fb065cb3a6f50879a877b606 (cited), social-penal-code-2010/p-89167555e318ddef9da461a3 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f184a42-834c-4094-8cb8-daa01eb30c70","kind":"obligation","title":"Social Penal Code, article 45 § 1: social inspectors may order organisational measures regarding the internal prevention and protection service where required organisational measures were not or only partly taken and this may endanger workers' safety or health, and may set the term","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"§ 1. De sociaal inspecteurs mogen bevelen om organisatorische maatregelen te treffen met betrekking tot de"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"interne diensten voor preventie en bescherming op het werk, die opgericht moeten worden met toepassing van"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"de reglementering inzake het welzijn van de werknemers bij de uitvoering van hun werk, wanneer zij vaststellen"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"dat de organisatorische maatregelen die moeten getroffen worden in het kader van deze reglementering niet of"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"slechts gedeeltelijk zijn getroffen en hierdoor de veiligheid of de gezondheid van de werknemers onmiddellijk of"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"op termijn in gevaar kan worden gebracht."},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-fb065cb3a6f50879a877b606","quote":"Zij mogen de termijn bepalen waarbinnen de organisatorische maatregelen moeten worden getroffen."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"}],"actor":{"text":"Social inspectors (power); the order is addressed to the employer.","evidenceIds":["e1"]},"action":{"text":"May order organisational measures regarding the internal prevention and protection services that must be set up under the welfare-at-work regulations.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The inspectors find that the organisational measures required under those regulations were not or only partly taken and that, as a result, the workers' safety or health may be endangered immediately or in time.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"The inspectors may set the term within which the organisational measures must be taken.","evidenceIds":["e7"]}],"limitations":["Research package rq-07ab37bb0fb51b0572cbd165c6758d12 (p-fb065cb3a6f50879a877b606); context passages p-89167555e318ddef9da461a3 (§ 2) and p-a00b55500cef7f4a45f94d4e (§§ 3-4).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Art. 45 §§ 3 (orders where no internal service was set up or no external service engaged although required, with a prior order to set one up or engage one) and 4 (orders to implement the concrete prevention measures of an insurer or prevention institute action plan under the royal decree of 23 December 2008 on disproportionately aggravated risks, inserted by the Act of 15 May 2024, in force 1 July 2024) are separate powers in passage p-a00b55500cef7f4a45f94d4e and are not covered by this record.","Kind obligation is used because the schema has no power kind: the text grants social inspectors a discretionary power ('mogen bevelen'); a duty for the employer arises only once an order is given, and the consequences of not complying are outside this record.","Flie relevance: low; background for safety follow-up.","LR5 improvement 2026-12-12: split from the compound record lk-3e8f3086-0e98-48e7-98ab-28688888a67b, which two blind reviews (run-lr5-opus-w3-075e-a and -b) found recorded the independent § 2 power as a condition of the § 1 power; this record states § 1 only; § 2 is lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4. The original keeps its text and history.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3e8f3086-0e98-48e7-98ab-28688888a67b","evidenceIds":["e1"],"note":"Atomic successor: art. 45 § 1 (organisational measures regarding the internal prevention service)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-741c8093-7f73-4583-96d9-440b2a1ad2eb

- inputSha256: `631d80c4c77488c299268f9a926c07fc1b659d10d160446f70132fe16f05b9cd`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-3cc320766686ef26fcd6733a (context), social-penal-code-2010/p-fbf4c265174a5b973d1e0741 (cited), social-penal-code-2010/p-cc5364bbf258085d57dea5a0 (cited), social-penal-code-2010/p-073c66597db8ee58018adff7 (cited), social-penal-code-2010/p-0e5457fd1139901563bf8e1d (cited), social-penal-code-2010/p-6b693dd615870fd06f8cec99 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-741c8093-7f73-4583-96d9-440b2a1ad2eb","kind":"obligation","title":"Social Penal Code, article 53: written record of seizures, sealing and other measures","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-fbf4c265174a5b973d1e0741","quote":"§ 1. De inbeslagnemingen en de verzegelingen verricht op basis van de artikelen 35 en 38 en de maatregelen"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-fbf4c265174a5b973d1e0741","quote":"genomen door de sociaal inspecteurs ter uitvoering van de artikelen 31, 37, en 43 tot 49 moeten het voorwerp"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-fbf4c265174a5b973d1e0741","quote":"uitmaken van een schriftelijke vaststelling."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-fbf4c265174a5b973d1e0741","quote":"De in artikel 28, § 3, bedoelde opsporingsmaatregelen en, in voorkomend geval, de onderzoeksmaatregelen die"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-073c66597db8ee58018adff7","quote":"1° de datum en het uur waarop de maatregelen zijn genomen;"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-073c66597db8ee58018adff7","quote":"3° de lijst van de informatiedragers bedoeld in artikel 28, § 1, die werden opgespoord en, in voorkomend geval,"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-073c66597db8ee58018adff7","quote":"5° de rechtsmiddelen tegen de maatregelen, het bevoegde gerechtelijk arrondissement en de weergave van de"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-073c66597db8ee58018adff7","quote":"6° de overheidsinstelling die in geval van beroep moet worden gedagvaard."},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-cc5364bbf258085d57dea5a0","quote":"§ 2. De schriftelijke vaststelling wordt persoonlijk overhandigd aan de werkgever, zijn aangestelde [1 , zijn"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-cc5364bbf258085d57dea5a0","quote":"lasthebber of de zelfstandige]1, die tekent voor ontvangst."},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-cc5364bbf258085d57dea5a0","quote":"schriftelijke vaststelling onmiddellijk achtergelaten. Binnen een termijn van veertien dagen wordt tevens bij een"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-cc5364bbf258085d57dea5a0","quote":"ontvangstbewijs, een kopie verstuurd naar de werkgever, zijn aangestelde, zijn lasthebber of de zelfstandige.]2"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-0e5457fd1139901563bf8e1d","quote":"(2)<W 2023-05-13/17, art. 4, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-0e5457fd1139901563bf8e1d","quote":"<W 2023-05-13/17, art. 4, 060; Inwerkingtreding : 22-06-2023>"}],"actor":{"text":"Social inspectors.","evidenceIds":["e1"]},"action":{"text":"Must record in writing seizures and sealing under articles 35 and 38 and measures under articles 31, 37 and 43 to 49, as well as searches under article 28 § 3.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The record states at least, among other things, the date and time of the measures, the remedies, the competent judicial district and the public body to be summoned on appeal; for search measures under article 28 § 3 the description also includes the list of information carriers searched.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"The written record is handed personally to the employer, its appointee, its agent or the self-employed person, who signs for receipt (§ 2).","evidenceIds":["e9","e10"]},{"text":"If none of them is present, the record is left on the spot at once and a copy is also sent within fourteen days, by registered post or another means that guarantees the sending date, with acknowledgement of receipt; this paragraph dates from the Act of 13 May 2023, in force 22 June 2023 according to the Justel footnote.","evidenceIds":["e11","e12","e13"]}],"limitations":["Research package rq-07ab37bb0fb51b0572cbd165c6758d12 (p-073c66597db8ee58018adff7, p-fbf4c265174a5b973d1e0741). Context passages outside the package: p-cc5364bbf258085d57dea5a0 (§ 2), p-0e5457fd1139901563bf8e1d (footnotes).","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Flie relevance: a company could attach such a written record to a site record; background only.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-22","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 53. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e

- inputSha256: `6d7826ca8174982058406b4f0ddc60a33bba91799c06c206e64cd7e283e9138d`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7ee3568c53e11b5c64dd2c56 (context), social-penal-code-2010/p-17f35938ecebe107843c15ef (cited), social-penal-code-2010/p-7355ea3a7d252ebbf1cf24f1 (context), social-penal-code-2010/p-b3e9cdea626cd7df9782fc0d (context), social-penal-code-2010/p-878427c0cb3e0c5b7ddd817a (cited), social-penal-code-2010/p-40acf03ab9839651a690b70d (context), social-penal-code-2010/p-237e27c865fc289a681f52ea (cited), social-penal-code-2010/p-f6b10499e59adf77fc21eb16 (cited), social-penal-code-2010/p-baeeb7941d6d06627ff1d915 (cited), social-penal-code-2010/p-3c52dd8a0faa9b9666002781 (cited), social-penal-code-2010/p-41a74704fb02bffa1b27eb64 (cited), social-penal-code-2010/p-894d6619d09c2ad4c2e06227 (cited), social-penal-code-2010/p-9358b6436a38c172a315a291 (context), social-penal-code-2010/p-9afdba25834011e11cc637dc (context), social-penal-code-2010/p-22c6a05a9838db8b9555367c (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e","kind":"reference","title":"Social Penal Code art. 91/4 (with art. 91/5): on an IMI request of another EU Member State that cannot recover itself, the competent Belgian administration refers a final administrative penalty or fine for breach of that state's posting rules, imposed on a Belgium-established service provider, to the FPS Finance non-tax recovery service, which notifies the provider within one month and recovers it; it may refuse below 350 euro or on the other listed grounds; the procedure is suspended while the provider contests it in the requesting state","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-17f35938ecebe107843c15ef","quote":"administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter wegens het"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-17f35938ecebe107843c15ef","quote":"niet-naleven van de in de betreffende lidstaat geldende regels inzake detachering van werknemers."},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-878427c0cb3e0c5b7ddd817a","quote":"bevoegde instantie van een andere EU-lidstaat tot invordering van een administratieve financiële sanctie en/of"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-878427c0cb3e0c5b7ddd817a","quote":"2. waartegen geen beroep meer kan worden ingesteld;"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-878427c0cb3e0c5b7ddd817a","quote":"3. door de verzoekende instantie van een andere EU-lidstaat niet kan worden ingevorderd van de in België"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-237e27c865fc289a681f52ea","quote":"4. de in te vorderen administratieve financiële sanctie en/of boete minstens 350 euro bedraagt of het"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-237e27c865fc289a681f52ea","quote":"equivalent van dat bedrag;"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-f6b10499e59adf77fc21eb16","quote":"In bevestigend geval, maakt zij het verzoek tot invordering overeenkomstig artikel 89, eerste lid, aanhangig"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-f6b10499e59adf77fc21eb16","quote":"bij de administratie van de FOD Financiën belast met de inning en de invordering van niet-fiscale"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-baeeb7941d6d06627ff1d915","quote":"sanctie en/of boete, alsmede van de desbetreffende documenten, aan de in België gevestigde dienstverrichter"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-3c52dd8a0faa9b9666002781","quote":"schuldvorderingen kan weigeren om gevolg te geven aan het invorderingsverzoek indien :"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-3c52dd8a0faa9b9666002781","quote":"4. de in te vorderen administratieve financiële sanctie en/of boete minder bedraagt dan 350 euro of het"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-3c52dd8a0faa9b9666002781","quote":"5. uit onderzoek duidelijk blijkt dat de verwachte kosten of middelen van de invordering van de boete niet in"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-3c52dd8a0faa9b9666002781","quote":"6. de in de Belgische Grondwet opgenomen grondrechten en vrijheden van verweerders en de"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-41a74704fb02bffa1b27eb64","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 32, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-baeeb7941d6d06627ff1d915","quote":"binnen de maand na ontvangst van het verzoek daartoe van een bevoegde instantie van de andere EU-lidstaat."},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"de onderliggende vordering aanvecht of er beroep tegen instelt, wordt deze procedure geschorst in afwachting"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"Het aanvechten of het instellen van beroep dient te geschieden bij de bevoegde instantie of autoriteit in de"},{"id":"e19","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 33, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-22c6a05a9838db8b9555367c","quote":"<Ingevoegd bij W 2016-12-11/03, art. 31, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e21","sourceId":"social-penal-code-2010","passageId":"p-41a74704fb02bffa1b27eb64","quote":"<Ingevoegd bij W 2016-12-11/03, art. 32, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e22","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"<Ingevoegd bij W 2016-12-11/03, art. 33, 021; Inwerkingtreding : 30-12-2016>"}],"actor":{"text":"The competent Belgian administration, which receives the request, and the FPS Finance administration for the collection and recovery of non-tax claims, which recovers; the debtor is a service provider established in Belgium.","evidenceIds":["e1","e3","e8","e9"]},"action":{"text":"The competent administration takes note of the IMI request and, if the checks are met, refers it to the FPS Finance non-tax recovery administration, which notifies the request and the related documents to the Belgium-established provider and recovers the amount of the penalty or fine.","evidenceIds":["e1","e2","e3","e8","e9","e10"]},"conditions":[{"text":"The penalty or fine was imposed under the requesting state's law by a competent body, or confirmed by an administrative or judicial body, can no longer be appealed, and cannot be recovered by the requesting body under its own national rules and practice (art. 91/4 § 1).","evidenceIds":["e3","e4","e5"]},{"text":"The competent administration checks, among other things, the documents, the scope of Directive 2014/67/EU, the completeness of the request and that the amount is at least 350 euro or the equivalent (art. 91/4 § 2).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"FPS Finance may refuse to act on the request where the data are missing, the request is incomplete or manifestly inconsistent with the decision, the amount is below 350 euro or the equivalent, the expected costs or resources are disproportionate to the amount or would cause major difficulties, or the defendants' constitutional rights and freedoms and the legal principles applicable to them were not respected (art. 91/4 § 5); refusal on these grounds is discretionary ('kan weigeren').","evidenceIds":["e11","e12","e13","e14"]},{"text":"If the provider or an interested party contests the penalty, fine or underlying claim, or appeals, during the procedure, the recovery procedure is suspended pending the decision of the competent body in the requesting state; the challenge must be brought there (art. 91/5).","evidenceIds":["e17","e18"]}],"timing":[{"text":"FPS Finance notifies the provider within one month after receipt of the request.","evidenceIds":["e10","e16"]},{"text":"Arts. 91/4 and 91/5 inserted by the Act of 11 December 2016, in force 30 December 2016.","evidenceIds":["e15","e19"]}],"quantities":[{"text":"350 euro or the equivalent: the amount the administration checks and below which FPS Finance may refuse recovery.","evidenceIds":["e6","e12"]}],"limitations":["Research package rq-7c827df15fe1b4099ccea845d9fdb2d9 (p-237e27c865fc289a681f52ea, p-878427c0cb3e0c5b7ddd817a, p-894d6619d09c2ad4c2e06227); further art. 91/4 passages p-f6b10499e59adf77fc21eb16, p-baeeb7941d6d06627ff1d915, p-3c52dd8a0faa9b9666002781, p-41a74704fb02bffa1b27eb64.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","Recovery follows art. 89, first paragraph, of the Code, the uniform instrument received through IMI and arts. 3 et seq. of the domanial Act of 22 December 1949 (not read); recovered amounts go to the Belgian Treasury and are converted to euro (art. 91/6, not recorded here). Flie relevance: limited to companies working abroad.","LR5 improvement 2026-12-16: split from lk-b0e2051f-15bd-4db2-b6f0-27bf867cafb2 after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it joined notification, recovery and suspension with different authorities; the actors, the 'cannot recover itself' condition, the discretionary 350 euro refusal ground and the other refusal grounds were added from the archived art. 91/4.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b0e2051f-15bd-4db2-b6f0-27bf867cafb2","evidenceIds":["e1","e2","e3","e4","e6"],"note":"Atomic successor holding the art. 91/4 recovery procedure, with the art. 91/5 suspension."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-12-30","evidenceIds":["e20","e21","e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 91/3, Art. 91/4, Art. 91/5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca

- inputSha256: `e19b59d77cf016b3ef2f14c8c6be533d5f2f301da2a84752405db05528a83a29`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-7ee3568c53e11b5c64dd2c56 (context), social-penal-code-2010/p-17f35938ecebe107843c15ef (cited), social-penal-code-2010/p-7355ea3a7d252ebbf1cf24f1 (cited), social-penal-code-2010/p-b20fb83470030238ecbe0e58 (cited), social-penal-code-2010/p-878427c0cb3e0c5b7ddd817a (context), social-penal-code-2010/p-40acf03ab9839651a690b70d (cited), social-penal-code-2010/p-237e27c865fc289a681f52ea (context), social-penal-code-2010/p-9afdba25834011e11cc637dc (cited), social-penal-code-2010/p-22c6a05a9838db8b9555367c (cited), social-penal-code-2010/p-b3e9cdea626cd7df9782fc0d (context), social-penal-code-2010/p-41a74704fb02bffa1b27eb64 (cited), social-penal-code-2010/p-894d6619d09c2ad4c2e06227 (cited), social-penal-code-2010/p-9358b6436a38c172a315a291 (context), social-penal-code-2010/p-3c52dd8a0faa9b9666002781 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca","kind":"reference","title":"Social Penal Code art. 91/3 (with art. 91/5): on an IMI request of another EU Member State that cannot notify itself, the competent Belgian administration notifies a Belgium-established service provider, by registered mail within one month, of a decision imposing an administrative penalty or fine for breaching that state's posting rules; the notified decision has enforceable force; the procedure is suspended while the provider contests it in the requesting state","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-17f35938ecebe107843c15ef","quote":"bevoegde instantie van een andere EU-lidstaat tot kennisgeving van een beslissing tot oplegging van een"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-17f35938ecebe107843c15ef","quote":"administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter wegens het"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-17f35938ecebe107843c15ef","quote":"niet-naleven van de in de betreffende lidstaat geldende regels inzake detachering van werknemers."},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-17f35938ecebe107843c15ef","quote":"2. door de verzoekende instantie van een andere EU-lidstaat niet ter kennis kan worden gebracht aan de in"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-7355ea3a7d252ebbf1cf24f1","quote":"1. het via het IMI-systeem ontvangen verzoek vergezeld is van de relevante documenten, desgevallend met"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-40acf03ab9839651a690b70d","quote":"§ 2. De bevoegde administratie gaat na of :"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-b20fb83470030238ecbe0e58","quote":"In bevestigend geval, gaat zij over tot de kennisgeving van de beslissing bij een aangetekende zending of"},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-b20fb83470030238ecbe0e58","quote":"dienstverrichter binnen de maand na ontvangst van het verzoek daartoe van een bevoegde instantie van de"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-b20fb83470030238ecbe0e58","quote":"dienstverrichter, heeft uitvoerbare kracht. Zij wordt geacht hetzelfde effect te sorteren als wanneer de"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-9afdba25834011e11cc637dc","quote":"De bevoegde administratie kan weigeren om gevolg te geven aan het verzoek tot kennisgeving wanneer :"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-22c6a05a9838db8b9555367c","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 31, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-22c6a05a9838db8b9555367c","quote":"(2)<W 2023-05-13/17, art. 7, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e13","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"de onderliggende vordering aanvecht of er beroep tegen instelt, wordt deze procedure geschorst in afwachting"},{"id":"e14","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"Het aanvechten of het instellen van beroep dient te geschieden bij de bevoegde instantie of autoriteit in de"},{"id":"e15","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"(1)<Ingevoegd bij W 2016-12-11/03, art. 33, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e16","sourceId":"social-penal-code-2010","passageId":"p-22c6a05a9838db8b9555367c","quote":"<W 2023-05-13/17, art. 7, 060; Inwerkingtreding : 22-06-2023>"},{"id":"e17","sourceId":"social-penal-code-2010","passageId":"p-41a74704fb02bffa1b27eb64","quote":"<Ingevoegd bij W 2016-12-11/03, art. 32, 021; Inwerkingtreding : 30-12-2016>"},{"id":"e18","sourceId":"social-penal-code-2010","passageId":"p-894d6619d09c2ad4c2e06227","quote":"<Ingevoegd bij W 2016-12-11/03, art. 33, 021; Inwerkingtreding : 30-12-2016>"}],"actor":{"text":"The competent Belgian administration, acting on a request from a competent body of another EU Member State; the addressee is a service provider established in Belgium (for example a construction company that posted workers to that state).","evidenceIds":["e1","e2"]},"action":{"text":"Takes note of the request received through the IMI system and, if the checks are met, notifies the Belgium-established service provider of the decision imposing an administrative financial penalty and/or fine for breach of the requesting state's posting rules, with the related documents, by registered mail or any other means that guarantees the date of sending. The decision so notified has enforceable force and has the same effect as if the requesting state had notified it.","evidenceIds":["e1","e2","e3","e7","e9"]},"conditions":[{"text":"The penalty or fine was imposed under the requesting state's law by a competent body, or confirmed by an administrative or judicial body, and the requesting body cannot itself notify the provider under its own national rules and practice (art. 91/3 § 1).","evidenceIds":["e4"]},{"text":"The administration checks that the IMI request comes with the relevant documents, falls within Directive 2014/67/EU and is complete and consistent with the underlying decision, with the data of art. 16(1) and (2) of the Directive (art. 91/3 § 2); it may refuse where the data are missing, the request is incomplete or manifestly inconsistent with the decision (§ 4).","evidenceIds":["e5","e6","e10"]}],"exceptions":[{"text":"If the provider or an interested party contests the penalty, fine or underlying claim, or appeals, during the procedure, the notification procedure is suspended pending the decision of the competent body in the requesting state; the challenge must be brought there (art. 91/5).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Notification within one month after receipt of the request.","evidenceIds":["e8"]},{"text":"Art. 91/3 inserted by the Act of 11 December 2016 (in force 30 December 2016); § 3, first paragraph (registered mail) replaced by the Act of 13 May 2023 (in force 22 June 2023); art. 91/5 inserted by the same 2016 Act, in force 30 December 2016.","evidenceIds":["e11","e12","e15"]}],"limitations":["Research package rq-7c827df15fe1b4099ccea845d9fdb2d9 (p-17f35938ecebe107843c15ef, p-7355ea3a7d252ebbf1cf24f1, p-894d6619d09c2ad4c2e06227); further art. 91/3 passages p-40acf03ab9839651a690b70d, p-b20fb83470030238ecbe0e58, p-9afdba25834011e11cc637dc, p-22c6a05a9838db8b9555367c.","Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.","Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.","The administration must also inform the requesting body as soon as possible of the measures taken, the notification date or the grounds for refusal (§ 5); not recorded as a claim. Flie relevance: limited to companies working abroad; a notified foreign posting fine is enforceable in Belgium.","LR5 improvement 2026-12-16: split from lk-b0e2051f-15bd-4db2-b6f0-27bf867cafb2 after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it joined notification, recovery and suspension with different authorities; the actor (the administration, not the provider), the one-month term, the registered mail and the enforceable force were added from the archived art. 91/3 (both reviews).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b0e2051f-15bd-4db2-b6f0-27bf867cafb2","evidenceIds":["e1","e2","e3","e5"],"note":"Atomic successor holding the art. 91/3 notification procedure, with the art. 91/5 suspension."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-06-22","evidenceIds":["e16","e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 91/3, Art. 91/4, Art. 91/5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a32a8fda-4974-4bc0-a3c7-c1f4ef01d91d

- inputSha256: `23b44224d7be409c2250d5f7ce605927fcc0be0871424b4f24b7cd13943b1399`
- dependencyDigests: `{"lk-1d21b017-2a31-4da8-ab1b-e2b30f4eb7c0": "ee9c9e508e02176a76eb025c098f68a096e614a3a52f23a465bfed0b61c17c5f"}`
- passages: temporary-work-act-1987/p-acc7202f65e79283de2c099b (context), temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (cited), temporary-work-act-1987/p-598b965f8dfca25343727884 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a32a8fda-4974-4bc0-a3c7-c1f4ef01d91d","kind":"obligation","title":"Temporary Work Act art. 31 § 1, fourth paragraph: a third party that concludes a written agreement setting out the instructions it may give to another employer's workers must inform its works council (failing that, the prevention committee, failing that, the union delegation) without delay and give members who ask a copy of the instructions part; refusing the copy makes the agreement deemed non-existent for art. 31","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"brengt de derde onverwijld zijn ondernemingsraad op de hoogte van het bestaan van deze overeenkomst."},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"(1)<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"De derde bezorgt vervolgens aan de leden van zijn ondernemingsraad die hierom verzoeken een afschrift van het gedeelte van de voormelde overeenkomst waarin de instructies zijn bepaald die door de derde aan de werknemers van de werkgever kunnen worden gegeven."},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"wordt een geschreven overeenkomst voor de toepassing van dit artikel geacht niet te bestaan."},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"Bij ontstentenis van ondernemingsraad wordt de in dit lid bedoelde informatie verstrekt aan het comit"},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"en, bij ontstentenis hiervan, aan de leden van de vakbondsafvaardiging."},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"de procedure volgens dewelke de in dit lid bepaalde informatieverplichtingen worden nageleefd."},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"tussen een derde en een werkgever een overeenkomst wordt afgesloten waarin wordt bepaald welke instructies in uitvoering van die overeenkomst door de derde kunnen worden gegeven aan de werknemers van de werkgever"},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-8f81190847ad6cfd750ffd4d","quote":"<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>"}],"actor":{"text":"The third party (for example a main contractor or client) that has concluded with an employer a written agreement under art. 31 § 1, third paragraph, setting out which instructions it may give to that employer's workers.","evidenceIds":["e8"]},"action":{"text":"Inform its works council of the existence of the agreement without delay, and then give the works council members who ask for it a copy of the part of the agreement that sets out the instructions it may give to the employer's workers. If it refuses the copy after receiving a request, the written agreement is deemed not to exist for art. 31.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Without a works council, the information goes to the committee for prevention and protection at work and, without one, to the members of the union delegation.","evidenceIds":["e5","e6"]},{"text":"The King, by a decree deliberated in the Council of Ministers, sets the procedure for complying with these information duties; that decree was not found in the archive (see limitations).","evidenceIds":["e7"]}],"timing":[{"text":"Without delay after the agreement is concluded; the copy follows on request. Inserted with effect from 10 January 2013 (Act of 27 December 2012, art. 21).","evidenceIds":["e1","e3","e2"]}],"limitations":["Research package rq-005719b7e473404a6e94f2dfaf32a7f4 (p-8f81190847ad6cfd750ffd4d).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Consequence (for reference): if the third party refuses the requested copy, the written agreement is deemed not to exist for art. 31, so the instructions count as employer authority under the prohibition recorded in lk-1d21b017-2a31-4da8-ab1b-e2b30f4eb7c0. The royal decree the King must adopt on the procedure for these information duties was not found in the archive; the procedure is unknown. No specific criminal sanction for this information duty was checked.","For Flie: a company acting as main contractor that issues instructions under such an agreement may want to record when the works council was informed; no feature is derived.","LR5 improvement 2026-12-16: split from lk-45ef0346-b226-421a-89c4-8ce468b4e970, whose timing claim mixed in this separate duty of the third party (run-lr5-opus-w13-fe9d-b, finding f1). Verified against the archived art. 31 § 1, fourth paragraph.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-45ef0346-b226-421a-89c4-8ce468b4e970","evidenceIds":["e1","e2"],"note":"Atomic successor holding the third party's information duty, which the original recorded in its timing claim."},{"type":"DEPENDS_ON","target":"lk-1d21b017-2a31-4da8-ab1b-e2b30f4eb7c0","evidenceIds":["e8","e4"],"note":"The duty arises only for an agreement under the third paragraph of art. 31 § 1 (the written-instructions carve-out); refusing the copy removes that carve-out."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-10","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 31. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-097d0a00-9550-4a7a-9981-9e426e99d3d6

- inputSha256: `30088be8401024e9740a0d97ad8a82011b319cef32a149b19cfa64012fc5af67`
- dependencyDigests: `{"lk-5976040d-b174-4945-9125-c4cc4f8054ba": "c60cbc615066bc36a4641b43348e18e7ec7535edec42196925bb11915e2a6471"}`
- passages: temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"id":"lk-097d0a00-9550-4a7a-9981-9e426e99d3d6","kind":"obligation","title":"Temporary Work Act art. 32 § 4, second sentence (from 1 March 1998): during a making-available under art. 32 § 1 the duties of art. 19, first and second paragraphs, apply, so the user is responsible for applying the legislation on the regulation and protection of labour that applies at the workplace","evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden tijdens de periode van het in"},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"(De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing"},{"id":"e8","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"<W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>"},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e9","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>"},{"id":"e10","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>"},{"id":"e11","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk."},{"id":"e12","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>"},{"id":"e13","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"<W 2000-08-12/62, art. 182, 1�, 009; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"The user to which a worker is made available under art. 32 § 1, for the period in which the worker works with it.","evidenceIds":["e4","e7"]},"action":{"text":"The user is responsible for applying the provisions of the legislation on the regulation and protection of labour that apply at the workplace; under art. 19, second paragraph, these include among others the rules on anti-discrimination, equal treatment of men and women, working time, public holidays, Sunday rest, protection of maternity, young workers, night work, work rules, monitoring of part-time and flexi-job work, health and safety of workers and hygiene of work and workplaces.","evidenceIds":["e4","e7","e11"]},"conditions":[{"text":"A worker is made available to the user under art. 32 § 1.","evidenceIds":["e1","e4"]}],"timing":[{"text":"From 1 March 1998: the sentence of art. 32 § 4 applying art. 19 was inserted by art. 72 of the Act of 13 February 1998. The list in the second paragraph of art. 19 was replaced with effect from 5 August 2012 (Act of 9 July 2012, art. 4) and extended with effect from 1 July 2024 (Act of 15 May 2024, art. 133); each item applies only from its own date.","evidenceIds":["e4","e8","e9","e10"]}],"limitations":["Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","Scope: art. 32 § 4 applies only during a making-available under art. 32 § 1 (by way of derogation from the prohibition of art. 31, with prior authorisation or under the exemptions of § 1, second paragraph); that scope is held in lk-5976040d-b174-4945-9125-c4cc4f8054ba and lk-2b364c61-9285-422e-811b-1236fd9081ea. Art. 48 lets the King set other procedures than those of art. 32 for public services outside the Act of 5 December 1968; such decrees were not researched. The criminal sanctions linked to art. 32 (Social Penal Code art. 177 cites it) were not read for this record and are unknown here.","Art. 32 § 4 refers only to the first and second paragraphs of art. 19; the third paragraph (the King may amend the list and divide the duties between user and temporary agency) is not referred to, and whether a decree under it reaches art. 32 was not researched. The full list of art. 19, second paragraph, is in passage p-fc06f506f0299ed63b7d6473; the action summarises it.","Art. 39bis punishes a user that infringes the provisions referred to in art. 19 with the sanctions of the laws that lay them down, without prejudice to Social Penal Code art. 176/1; whether it reaches a user under art. 32 was not researched and is unknown here.","LR5 improvement 2026-12-16: split from lk-07e9b1a5-0dfa-4e3f-81df-40d8fb63cd20 after two blind Opus final reviews (run-lr5-opus-w13-fe9d-fa and -fb, package lp-f5c7c43a06a394c0fa818199) found it compound; this record holds only the user's responsibility for the art. 19 workplace rules (art. 32 § 4, second sentence).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-07e9b1a5-0dfa-4e3f-81df-40d8fb63cd20","evidenceIds":["e4","e8"],"note":"Atomic successor holding art. 32 § 4, second sentence (art. 19 duties of the user)."},{"type":"DEPENDS_ON","target":"lk-5976040d-b174-4945-9125-c4cc4f8054ba","evidenceIds":["e1"],"note":"Art. 32 § 4 applies during 'het in § 1 bedoelde ter beschikking stellen'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 19, Art. 32. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b364c61-9285-422e-811b-1236fd9081ea

- inputSha256: `e43123eb811045d297253af830bcd492c5c92ab139ca4830e045d271a28c1730`
- dependencyDigests: `{"lk-5976040d-b174-4945-9125-c4cc4f8054ba": "c60cbc615066bc36a4641b43348e18e7ec7535edec42196925bb11915e2a6471"}`
- passages: temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b364c61-9285-422e-811b-1236fd9081ea","kind":"exception","title":"Temporary Work Act art. 32 § 1, second and third paragraphs: no prior authorisation is needed when a permanent worker who stays bound by the original employment contract is exceptionally made available within one economic and financial entity or for the short-term performance of specialised tasks requiring particular professional skills; the user then notifies the designated official at least 24 hours in advance","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist wanneer een vaste werknemer die met zijn werkgever verbonden blijkt krachtens zijn oorspronkelijke arbeidsovereenkomst, uitzonderlijk ter beschikking wordt gesteld van een gebruiker"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"in het kader van de samenwerking tussen de ondernemingen van eenzelfde economische en"},{"id":"e3","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen;"},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"In die gevallen verwittigt de gebruiker minstens 24 uren vooraf de door de Koning aangewezen ambtenaar."},{"id":"e5","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"(een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan de begrippen kortstondige uitvoering en gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen, preciseren)."},{"id":"e6","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"<W 2000-08-12/62, art. 182, 2"},{"id":"e7","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"<W 2000-08-12/62, art. 182, 2�, 009; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"An employer that exceptionally makes a permanent worker, who remains bound to it by the original employment contract, available to a user; and that user, which gives the notice.","evidenceIds":["e1","e4"]},"action":{"text":"The employer needs no prior authorisation of the designated official; the user notifies the official designated by the King at least 24 hours in advance.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Only where the making-available is exceptional and takes place either (a) within the cooperation between undertakings of the same economic and financial entity, or (b) for the short-term performance of specialised tasks requiring particular professional skills.","evidenceIds":["e1","e2","e3"]},{"text":"A National Labour Council agreement may specify 'short-term performance' and 'specialised tasks requiring particular professional skills'; none was found in the archive for art. 32 (see limitations).","evidenceIds":["e5"]}],"timing":[{"text":"The user's notice at least 24 hours before the making-available. Wording of the specialised-tasks case from 10 September 2000 (Act of 12 August 2000, art. 182).","evidenceIds":["e4","e6"]}],"limitations":["Research package rq-005719b7e473404a6e94f2dfaf32a7f4 (p-598b965f8dfca25343727884).","Consolidated Dutch text of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users (Justel, text updated to 1 June 2026) as archived; implementing royal decrees, the National Labour Council and Joint Committee 322 collective agreements the Act refers to, and case law were not read unless stated. Legislation. The archived extraction replaces characters such as §, ° and accented letters with U+FFFD; quotes keep the text exactly as extracted.","9 December 2026, archived texts: National Labour Council agreement no. 108, coordinated with no. 108/2 (source nar-cao-108-temporary-work-coordinated), was read. By its art. 1 it covers temporary work and agency work (chapters II and III of the Act) only; it holds no definition of 'limited time', 'short-term' or 'specialised tasks' for the making-available of art. 32 and no rule on the art. 32 notice. Its art. 6 § 1, 5° uses the same words ('kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen') for exceptional temporary work, with a three-month limit and a 24-hour notice; that is another regime and is not carried over here. No other text defining these terms for art. 32 was found in the archive. For Flie, lending crew to another company (for example a group company) should record the notice or authorisation and the signed writing.","The other rules of art. 32 still apply in these cases: the tripartite writing (lk-306decd4-8f1a-4c7a-ab60-de96a42862e9) and the user's joint liability and pay floor (lk-07e9b1a5-0dfa-4e3f-81df-40d8fb63cd20); the limited time of the first paragraph is not expressly repeated for these cases, and how 'exceptionally' is measured is not defined in the archived texts. The royal decree designating the official and the form of the notice was not read.","LR5 improvement 2026-12-16: split from lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d after a blind Opus review (run-lr5-opus-w13-fe9d-b) found it compound; this record holds the exemption from authorisation and the user's 24-hour notice.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-380fd0bf-7b24-4aa1-a9a0-a3197031a05d","evidenceIds":["e1","e4"],"note":"Atomic successor holding the art. 32 § 1, second and third paragraphs."},{"type":"EXCEPTION_TO","target":"lk-5976040d-b174-4945-9125-c4cc4f8054ba","evidenceIds":["e1"],"note":"Art. 32 § 1, second paragraph: 'De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist'."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2000-09-10","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 32. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-penal-code-2010 p-1487e00f930c828a510e931a (context by lk-6f23d02e-2a4d-448a-bce9-d528cb7a2e94)

```text
Art. 122/2.[1 De preventieadviseur psychosociale aspecten
```

### social-penal-code-2010 p-437b3e0f7913457086cc1ae5 (cited by lk-6f23d02e-2a4d-448a-bce9-d528cb7a2e94)

```text
§ 1. Met een sanctie van niveau 3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en
de uitvoeringsbesluiten ervan :
1° binnen de interne dienst voor preventie en bescherming op het werk geen preventieadviseur psychosociale
aspecten aanwijst die voldoet aan de door de Koning bepaalde voorwaarden;
2° niet de opdrachten van de preventieadviseur psychosociale aspecten toevertrouwt aan een externe dienst
voor preventie en bescherming op het werk, als hij binnen de interne dienst voor preventie en bescherming op
het werk geen preventieadviseur psychosociale aspecten heeft aangewezen of als hij minder dan 50 werknemers
tewerkstelt;
```

### social-penal-code-2010 p-7936e679dff35418fe262e82 (cited by lk-6f23d02e-2a4d-448a-bce9-d528cb7a2e94)

```text
§ 2. Met een sanctie [2 van niveau 3]2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in
strijd met de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
en de uitvoeringsbesluiten ervan :
1° binnen de interne dienst voor preventie en bescherming op het werk een preventieadviseur psychosociale
aspecten aanwijst zonder het voorafgaand akkoord van alle leden-vertegenwoordigers van de personeelsleden
binnen het comité voor preventie en bescherming op het werk te hebben bekomen;
Pagina 68 van 130 Copyright Belgisch S taatsblad 10-09-2026
2° een preventieadviseur psychosociale aspecten aanwijst die deel uitmaakt van het leidinggevend personeel;
3° een preventieadviseur psychosociale aspecten aanwijst die de functie van preventieadviseur bevoegd voor
de arbeidsgeneeskunde uitoefent.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 12, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2024-05-15/19, art. 59, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-04b5ec71af2530b743ffa728 (context by lk-6f23d02e-2a4d-448a-bce9-d528cb7a2e94)

```text
Art. 122/3.[1 De vertrouwenspersoon
Met een sanctie [3 van niveau 3]3 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en
de uitvoeringsbesluiten ervan :
1° een vertrouwenspersoon aanwijst, zonder voorafgaand akkoord van alle leden-vertegenwoordigers van de
personeelsleden binnen het comité voor preventie en bescherming op het werk;
[2 1°/1 niet minstens één vertrouwenspersoon die behoort tot het personeel van de werkgever aanduidt
overeenkomstig de voorwaarden en de procedure bedoeld in de voormelde wet van 4 augustus 1996, wanneer
de werkgever vijftig of meer werknemers tewerkstelt;]2
2° geen vertrouwenspersoon aanwijst overeenkomstig de voorwaarden en de procedure bedoeld in de
voormelde wet van 4 augustus 1996 wanneer [2 alle leden van de vakbondsafvaardiging, of bij ontstentenis van
een vakbondsafvaardiging, alle werknemers, hierom verzoeken]2;
3° een vertrouwenspersoon uit zijn functie verwijdert, zonder voorafgaand akkoord van alle leden-
vertegenwoordigers van de personeelsleden binnen het comité voor preventie en bescherming op het werk;
4° niet het advies van de met het toezicht belaste ambtenaar vraagt, als er geen akkoord wordt bereikt tussen
alle leden-vertegenwoordigers van de personeelsleden binnen het comité voor preventie en bescherming op het
werk en de werkgever over de verwijdering van de vertrouwenspersoon uit zijn functie;
5° een vertrouwenspersoon aanwijst die de functie van preventieadviseur bevoegd voor de
arbeidsgeneeskunde uitoefent;
6° een vertrouwenspersoon aanwijst die deel uitmaakt van het personeel van de onderneming waar hij zijn
```

### social-penal-code-2010 p-ed72061fbcc65727813b1bfc (context by lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee)

```text
Art. 126.[1 De zwangere werkneemster of de werkneemster die borstvoeding geeft
```

### social-penal-code-2010 p-261793f92fcfcaaad56e05d5 (cited by lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee)

```text
§ 1. Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd
met de arbeidswet van 16 maart 1971 :
1° niet, voor alle werkzaamheden waarbij zich een specifiek risico van blootstelling kan voordoen, de aard, de
mate en de duur van de blootstelling aan agentia, procedés of arbeidsomstandigheden heeft geëvalueerd
teneinde de risico's voor de veiligheid of de gezondheid, evenals de gevolgen voor de zwangerschap of
borstvoeding van de werkneemster of de gezondheid van het kind te beoordelen en teneinde vast te stellen
welke algemene maatregelen dienen te worden getroffen, en dit volgens de voorwaarden en de nadere regels die
door de Koning zijn bepaald;
2° geen maatregelen heeft getroffen die, rekening houdend met het resultaat van de evaluatie bedoeld bij 1°,
aangepast zijn aan het geval van de zwangere werkneemster of de werkneemster die borstvoeding geeft,
volgens de voorwaarden en de nadere regels die door de Koning zijn bepaald, teneinde de blootstelling van de
werkneemster aan het vastgestelde risico te vermijden of voor risico's waaraan elke blootstelling moet worden
verboden;
3° geen maatregelen heeft getroffen die, rekening houdend met het resultaat van de evaluatie bedoeld in 1°,
aangepast zijn aan het geval van de zwangere werkneemster of de werkneemster die borstvoeding geeft,
volgens de voorwaarden en de nadere regels die door de Koning zijn bepaald, wanneer de werkneemster een
gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te
wijten zijn, op voorwaarde dat de preventieadviseur-arbeidsgeneesheer tot wie zij zich richt, een risico vaststelt;
4° de werkneemster die bevallen is of die borstvoeding geeft en voor wie maatregelen zijn genomen voor de
aanpassing van haar arbeidsvoorwaarden ingevolge risico's voor haar veiligheid of gezondheid of die van haar
```

### social-penal-code-2010 p-504af23e2da9eb452140c1c3 (cited by lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee)

```text
kind, niet heeft onderworpen aan een medisch onderzoek uiterlijk tien werkdagen na de werkhervatting;
5° de toestand van de werkneemster niet onmiddellijk en zodra hij er kennis van had, heeft meegedeeld aan de
preventieadviseur-arbeidsgeneesheer;
[2 6° de werkneemsters niet heeft ingelicht over de resultaten van de evaluatie en over de te treffen algemene
maatregelen, bedoeld in de bepaling onder 1, 1°.]2
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werkneemster.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.
```

### social-penal-code-2010 p-f78dbccc4bfc8a2d10b8998f (cited by lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee)

```text
§ 2. Met een sanctie van niveau 1 wordt bestraft de werkgever die in strijd met de arbeidswet van 16 maart
1971 :
1° de resultaten van de evaluatie en de te treffen algemene maatregelen, bedoeld in paragraaf 1, 1°, niet heeft
opgenomen in een schriftelijk document dat wordt voorgelegd aan het advies van het comité voor preventie en
bescherming op het werk, of, bij ontstentenis ervan, de vakbondsafvaardiging;
2° [2 ...]2]1
Pagina 71 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2016-02-29/09, art. 16, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2024-05-15/19, art. 61, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-e45de72be3bf8ec231f2d219 (context by lk-e8c41596-e1a3-43f1-85d7-db4dd23a41ee)

```text
Art. 126/1. [1 De zeevissers
Met een sanctie van niveau 3 wordt bestraft, de reder, zijn aangestelde of zijn lasthebber, de schipper die, in
strijd met de wet van 3 mei 2003 tot regeling van de arbeidsovereenkomst wegens scheepsdienst voor de
zeevisserij en tot verbetering van het sociaal statuut van de zeevisser, niet de nodige maatregelen heeft
genomen om de preventieve aanbevelingen van de bevoegde instantie ter bevordering van een preventief beleid
inzake veiligheid en gezondheid of gelijkwaardige preventiemaatregelen aan boord van vissersschepen ten
uitvoer te leggen.
De inbreuk wordt bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een arbeidsongeval
tot gevolg heeft gehad voor een zeevisser.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<Ingevoegd bij W 2020-06-12/03, art. 90, 044; Inwerkingtreding : 26-06-2020>
Afdeling 3/1. [1 - Andere inbreuken betreffende het welzijn van de werknemers]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 17, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-d8fab7e6a3a2eb27b5c68cf8 (context by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

```text
Art. 132/1 TOEKOMSTIG RECHT.
[1 Registratieplicht op tijdelijke of mobiele bouwplaatsen
Met een sanctie van niveau 1 wordt bestraft elke persoon die zich, in strijd met artikel 31sexies, § 1, van
voormelde wet van 4 augustus 1996, aanbiedt op een tijdelijke of mobiele bouwplaats en zijn aanwezigheid niet
onmiddellijk [2 op de bouwplaats registreert bij elke aankomst en elk vertrek]2.]1
----------
(1)<Ingevoegd bij W 2016-02-29/09, art. 24, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2026-05-30/01, art. 130, 075; Inwerkingtreding : 01-01-2027>
```

### social-penal-code-2010 p-7743446fb593545aa5cde4f6 (cited by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

```text
Art. 133.[1 Roken op de werkplaats
Met een sanctie van niveau 3 wordt bestraft de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de bepalingen van hoofdstuk 4 van de wet van 22 december 2009 betreffende een algemene regeling voor
rookvrije gesloten plaatsen toegankelijk voor het publiek en ter bescherming van werknemers tegen tabaksrook
en op de uitvoeringsbesluiten van deze bepalingen :
1° geen werkruimten en sociale voorzieningen, vrij van tabaksrook, ter beschikking stelt van zijn werknemers;
2° het roken niet verbiedt in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij
voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;
3° niet de nodige maatregelen neemt teneinde erover te waken dat derden die zich in de onderneming
bevinden, geïnformeerd worden over de maatregelen die hij toepast overeenkomstig voormelde wet van 22
Pagina 74 van 130 Copyright Belgisch S taatsblad 10-09-2026
december 2009;
4° niet de nodige maatregelen neemt om elk element dat tot roken kan aanzetten of dat laat geloven dat roken
toegestaan is, te verbieden in de werkruimten, de sociale voorzieningen, evenals in de vervoermiddelen die hij
voor gemeenschappelijk vervoer van en naar het werk ter beschikking stelt van het personeel;
5° voorziet in een rookkamer binnen de onderneming, zonder voorafgaand advies van het comité voor
preventie en bescherming op het werk;
6° wanneer een rookkamer is toegelaten binnen de onderneming, een rookkamer voorziet die niet afdoende
verlucht wordt of niet voorzien wordt van een rookafzuigsysteem dat de rook afdoende verwijdert, of niet de
bijkomende door de Koning bepaalde voorwaarden naleeft waaraan de rookkamer dient te beantwoorden;
```

### social-penal-code-2010 p-85f262073730eb160a05bb39 (cited by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

```text
7° wanneer een rookkamer is toegelaten binnen de onderneming, een regeling van toegang tot deze
rookkamer tijdens de werkuren voorziet, zonder voorafgaand advies van het comité voor preventie en
bescherming op het werk;
8° wanneer een rookkamer is toegelaten binnen de onderneming, een regeling van toegang tot deze
rookkamer tijdens de werkuren voorziet die een ongelijke behandeling van de werknemers veroorzaakt.
De inbreuken worden bestraft met een sanctie van niveau 4 wanneer ze gezondheidsschade of een
arbeidsongeval tot gevolg hebben gehad voor een werknemer.
De rechter kan bovendien de straffen bepaald in de artikelen 106 en 107 uitspreken.]1
----------
(1)<W 2016-02-29/09, art. 26, 017; Inwerkingtreding : 01-05-2016>
Afdeling 3/2. [1 De melders]1
----------
(1)<W 2024-05-15/19, art. 62, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-1da6acf911b23c95178a728b (context by lk-5a888c57-c1b0-497c-b1ed-f3fb8d02e489)

```text
Art. 133/1.[2 De melders]2
[1 Onder voorbehoud van artikel 33, § 1, tweede lid, van de wet van 28 november 2022 betreffende de
bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit
in de private sector, wordt met een sanctie van niveau 4 bestraft:
1° de werkgever, zijn aangestelde of zijn lasthebber, die een inbreuk heeft gepleegd op hoofdstuk 3 van de
voormelde wet;
2° de werkgever, zijn aangestelde of zijn lasthebber, de bevoegde autoriteit of de federale coördinator die een
inbreuk heeft gepleegd op artikel 22 van de voormelde wet.]1
----------
(1)<Ingevoegd bij W 2022-11-28/02, art. 54, 059; Inwerkingtreding : 15-02-2023>
(2)<W 2024-05-15/19, art. 62, 068; Inwerkingtreding : 01-07-2024>
Afdeling 4. - Voor de toegang tot de arbeid vereiste leeftijd
```

### social-penal-code-2010 p-a275e69a2b92dfc8e4d1f87b (context by lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e)

```text
Art. 136/3. [1 Lichte arbeid door minderjarigen van 15 jaar die nog onderworpen zijn aan de voltijdse leerplicht
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die, buiten de
voorwaarden van de arbeidswet van 16 maart 1971 en zijn uitvoeringsbesluiten, lichte arbeid heeft doen of laten
verrichten door een minderjarige van 15 jaar die nog onderworpen is aan de voltijdse leerplicht.
De geldboete wordt vermenigvuldigd met het aantal betrokken minderjarigen.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 124, 070; Inwerkingtreding : 09-01-2026>
```

### social-penal-code-2010 p-69093ae2b07ed73d4e653e98 (cited by lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e)

```text
Art. 137. Verboden arbeid
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de arbeidswet van 16 maart 1971 :
Pagina 76 van 130 Copyright Belgisch S taatsblad 10-09-2026
1° een jeugdige werknemer ondergrondse arbeid in mijnen, groeven en graverijen of andere door de Koning
verboden arbeid heeft doen of laten verrichten;
2° een jeugdige werknemer arbeid heeft doen of laten verrichten die zijn krachten te boven gaat, zijn
gezondheid bedreigt of zijn zedelijkheid in gevaar brengt.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
jeugdige werknemers.
Afdeling 5. [1 - Registratieplicht op de arbeidsplaatsen]1
----------
(1)<Ingevoegd bij W 2015-08-10/03, art. 13, 015; Inwerkingtreding : 01-07-2015>
```

### social-penal-code-2010 p-d34627dbdb791fd15c9d5829 (context by lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e)

```text
Art. 137/1. [1 Registratie op de arbeidsplaatsen
Met een sanctie van niveau 3 wordt bestraft :
1° de opdrachtgever of de gelijkgestelde, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e, lk-0499b346-2525-4783-ae2a-4d04875c6385, lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a, lk-9d22705b-9ff7-4a9b-8035-08d743604ea1, lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4, lk-5f184a42-834c-4094-8cb8-daa01eb30c70)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-9357915e-3c47-4b5c-9ea8-e5f901c5412e, lk-0499b346-2525-4783-ae2a-4d04875c6385, lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a, lk-9d22705b-9ff7-4a9b-8035-08d743604ea1, lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4, lk-5f184a42-834c-4094-8cb8-daa01eb30c70)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### social-penal-code-2010 p-a3c57aa7cc11adeb7149a361 (context by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
Art. 191.Belemmering van de werking van de ondernemingsorganen
```

### social-penal-code-2010 p-56d4684e9b80107588b3edbe (cited by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
§ 1. Met een sanctie van niveau 2 wordt bestraft :
Pagina 111 van 130 Copyright Belgisch S taatsblad 10-09-2026
1° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 20 september 1948 houdende
organisatie van het bedrijfsleven, met de uitvoeringsbesluiten ervan of met de collectieve arbeidsovereenkomsten
die zijn aangenomen door de Nationale Arbeidsraad en die door de Koning algemeen verbindend zijn verklaard :
a) de werking van de ondernemingsraad verhindert;
b) de uitoefening van het mandaat van de vertegenwoordigers van de werknemers in de ondernemingsraad
belemmert;
c) de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, de vakbondsafvaardiging niet de
inlichtingen verstrekt die hij daaraan moet verstrekken;
d) niet tot de verplichte raadplegingen van de ondernemingsraad overgaat;
2° de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de wet van 27 december 2006 (I)
houdende diverse bepalingen en de uitvoeringsbesluiten ervan, de inlichtingen over de voordelen betreffende de
maatregelen ten gunste van de tewerkstelling niet schriftelijk heeft overgezonden aan de ondernemingsraad of
bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging, of deze niet heeft overgezonden
binnen de voorgeschreven termijn.
```

### social-penal-code-2010 p-b5e32ad8fd1000a7c83ec5fe (cited by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
§ 2. [1 Met dezelfde sanctie wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de
wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, met de
uitvoeringsbesluiten ervan en met de collectieve arbeidsovereenkomsten die door de Koning algemeen
verbindend zijn verklaard :
1° de werking van het comité voor preventie en bescherming op het werk verhindert;
2° de uitoefening van de opdrachten van voormeld comité belemmert;
3° voormeld comité niet de inlichtingen verstrekt die hij daaraan moet verstrekken, of deze inlichtingen niet
volgens de gestelde regels verstrekt;
4° niet overgaat tot de verplichte raadplegingen van voormeld comité volgens de gestelde regels;
5° de uitoefening van het mandaat van de personeelsafgevaardigden in voormeld comité belemmert;
6° de uitoefening van het mandaat van de vakbondsafvaardiging belast met de opdrachten van voormeld
comité belemmert.]1
```

### social-penal-code-2010 p-34bb03a41042148bd8f2a319 (cited by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
§ 3. Met dezelfde sanctie wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met de
overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire
comités door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst van de Nationale
Arbeidsraad of van het paritair comité waaronder hij ressorteert, en op grond waarvan een
vakbondsafvaardiging wordt ingesteld :
1° de werking van de vakbondsafvaardiging verhindert;
2° de uitoefening van het mandaat van de vakbondsafgevaardigden belemmert;
3° de vakbondsafvaardiging niet de inlichtingen verstrekt die hij daaraan moet verstrekken;
4° niet tot de verplichte raadplegingen van de vakbondsafvaardiging overgaat.
```

### social-penal-code-2010 p-1e9ca38f4b798307614935dd (context by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
§ 4. [1 Met dezelfde sanctie wordt bestraft, het hoofdbestuur van de onderneming of het concern met een
communautaire dimensie, zijn aangestelde of zijn lasthebber die, in strijd met de collectieve arbeidsovereenkomst
nr. 62 van 6 februari 1996, gesloten in de Nationale Arbeidsraad, betreffende de instelling van een Europese
ondernemingsraad of van een procedure in ondernemingen of concerns met een communautaire dimensie ter
informatie en raadpleging van de werknemers en de collectieve arbeidsovereenkomst nr. 101 van 21 december
2010, gesloten in de Nationale Arbeidsraad, betreffende de informatie en raadpleging van de werknemers in
ondernemingen of concerns met een communautaire dimensie :
1° de werking verhindert van de bijzondere onderhandelingsgroep, van de Europese ondernemingsraad of van
de procedure tot informatie en raadpleging die deze vervangt;
2° de uitoefening belemmert van het mandaat van de werknemersvertegenwoordigers in deze bijzondere
onderhandelingsgroep, deze Europese ondernemingsraad of in deze procedure tot informatie en raadpleging;
3° niet de inlichtingen verstrekt die hij moet verstrekken aan de werknemersvertegenwoordigers in deze
bijzondere onderhandelingsgroep, deze Europese ondernemingsraad of in deze procedure tot informatie en
raadpleging;
4° niet overgaat tot de verplichte raadplegingen van de werknemersvertegenwoordigers in deze Europese
ondernemingsraad of in deze procedure tot informatie en raadpleging.]1
```

### social-penal-code-2010 p-cdd77eef9af527aba5c141b7 (context by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
3° niet de inlichtingen verstrekken die zij gehouden zijn te verstrekken aan de werknemersvertegenwoordigers
in deze bijzondere onderhandelingsgroep of in dit vertegenwoordigingsorgaan van de werknemers;
4° niet overgaan tot de raadpleging van dit vertegenwoordigingsorgaan van de werknemers.
```

### social-penal-code-2010 p-365617c06ac0d160c3b9768a (cited by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
§ 7. Met dezelfde sanctie worden bestraft, de bevoegde leidinggevende of bestuursorganen, hun aangestelden
of hun lasthebbers die, in strijd [2 met de collectieve arbeidsovereenkomsten, gesloten in de Nationale
Arbeidsraad, betreffende het medezeggenschap van de werknemers in de vennootschappen ontstaan uit een
grensoverschrijdende fusie, of splitsing of omzetting]2 :
1° de werking verhinderen van de bijzondere onderhandelingsgroep of van het vertegenwoordigingsorgaan
van de werknemers;
2° de uitoefening belemmeren van het mandaat van de werknemersvertegenwoordigers in deze bijzondere
onderhandelingsgroep of in dit vertegenwoordigingsorgaan van de werknemers;
3° niet de inlichtingen verstrekken die zij gehouden zijn te verstrekken aan de werknemersvertegenwoordigers
in deze bijzondere onderhandelingsgroep of in dit vertegenwoordigingsorgaan van de werknemers;
4° niet overgaan tot de raadpleging van dit vertegenwoordigingsorgaan van de werknemers.]1
----------
(1)<W 2016-02-29/09, art. 37, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2023-12-18/07, art. 16, 066; Inwerkingtreding : 08-01-2024>
```

### social-penal-code-2010 p-cbc16ff3db665d5fdd886329 (context by lk-9eacbf37-6c75-425a-9e8a-568c3e0c7c62)

```text
Art. 191/1. [1 De afwezigheid van een analyserapport met betrekking tot de bezoldigingsstructuur van de
werknemers.
Wordt gestraft met een sanctie van niveau 2, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
```

### social-penal-code-2010 p-56f34c380db94de0900b76be (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 28.Informatiedragers met hetzij sociale gegevens, hetzij andere door de wet voorgeschreven gegevens
```

### social-penal-code-2010 p-35681305c467e604f8daf11a (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 1. De sociaal inspecteurs mogen zich alle informatiedragers doen overleggen die zich bevinden op de
Pagina 21 van 130 Copyright Belgisch S taatsblad 10-09-2026
arbeidsplaatsen of op de andere plaatsen die aan hun toezicht zijn onderworpen, op voorwaarde dat deze
informatiedragers :
1° hetzij sociale gegevens, bedoeld in artikel 16, 5°, bevatten;
2° hetzij gelijk welke andere gegevens bevatten die ingevolge de wetgeving dienen te worden opgemaakt,
bijgehouden of bewaard, zelfs wanneer de sociaal inspecteurs niet zijn belast met het toezicht op deze
wetgeving, [1 ...]1.
De sociaal inspecteurs mogen zich eveneens de toegang doen verschaffen tot de in het eerste lid bedoelde
informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via elk ander
elektronisch apparaat.
```

### social-penal-code-2010 p-fa2ff485519b63ef78f00539 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 2. Wanneer de werkgever, zijn aangestelde of zijn lasthebber afwezig is op het ogenblik van de controle
nemen de sociaal inspecteurs de nodige maatregelen om de werkgever, zijn aangestelde of zijn lasthebber te
contacteren om voormelde informatiedragers te doen voorleggen of om zich toegang te doen verschaffen tot de
in § 1, eerste lid, bedoelde informatiedragers die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem
of via elk ander elektronisch apparaat.
```

### social-penal-code-2010 p-3779ff0b0847d8ce87adb444 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 3. De sociaal inspecteurs kunnen overgaan tot het opsporen en onderzoeken van de in § 1 bedoelde
informatiedragers in de volgende gevallen :
1° wanneer de werkgever, zijn aangestelde of zijn lasthebber voormelde informatiedragers niet vrijwillig
voorlegt, zonder zich evenwel te verzetten tegen deze opsporing of dit onderzoek;
2° wanneer de werkgever, zijn aangestelde of lasthebber op het ogenblik van de controle niet bereikbaar is.
De sociaal inspecteurs kunnen slechts overgaan tot de opsporing of het onderzoek van deze informatiedragers
op voorwaarde dat de aard van de opsporing of het onderzoek dit vereist wanneer het gevaar bestaat dat deze
informatiedragers of de gegevens die zij bevatten naar aanleiding van de controle verdwijnen of worden gewijzigd
of wanneer de gezondheid of de veiligheid van de werknemers dit vereist.
Wanneer de werkgever, zijn aangestelde of zijn lasthebber zich verzet tegen deze opsporing of dit onderzoek
wordt een proces-verbaal opgesteld wegens [2 belemmering]2 van toezicht.
```

### social-penal-code-2010 p-1d1a832ef249da3df31e7731 (cited by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
§ 4. [1 De Koning kan, ten informatieve titel, een lijst opstellen met de in § 1, eerste lid, 2°, bedoelde gegevens
die ingevolge de wetgeving dienen te worden opgemaakt, bijgehouden of bewaard, en die zich op
informatiedragers bevinden op de arbeidsplaatsen of op de andere plaatsen die onderworpen zijn aan het
toezicht van de sociaal inspecteurs of die vanuit deze plaatsen toegankelijk zijn via een informaticasysteem of via
elk ander elektronisch apparaat en waartoe de sociaal inspecteurs toegang hebben.]1
----------
(1)<W 2012-02-15/14, art. 3, 004; Inwerkingtreding : 18-03-2012>
(2)<W 2016-02-29/09, art. 55, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-8f0ba0a56afcc8555a90cec9 (context by lk-d25856ea-aafe-4793-b74a-045c15555e4f)

```text
Art. 28 TOEKOMSTIG RECHT.
Informatiedragers met hetzij sociale gegevens, hetzij andere door de wet voorgeschreven gegevens
```

### social-penal-code-2010 p-5ec848d7ab797b6a719cd3fc (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 31.Recht van toegang
```

### social-penal-code-2010 p-3e3e325e04964bd41b4c885f (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 1. Wanneer de gegevens bedoeld in artikel 28 toegankelijk zijn via een informaticasysteem of via elk ander
elektronisch apparaat vanuit de arbeidsplaats of vanuit een andere plaats die aan het toezicht van de sociaal
inspecteurs is onderworpen, moeten de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1
aan de sociaal inspecteurs een recht van toegang langs elektronische weg tot het informaticasysteem of tot elk
ander elektronisch apparaat en tot deze gegevens waarborgen, een recht van fysieke toegang tot de binnenkant
van de kast van het informaticasysteem of van elk ander elektronisch apparaat, evenals een recht tot
downloading en tot gebruik langs elektronische weg van deze gegevens.
```

### social-penal-code-2010 p-0c62e0e260c501edf0148dd4 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 2. De in § 1 bedoelde rechten gelden eveneens wanneer de plaats van bewaring van deze gegevens zich in
een ander land bevindt en deze gegevens in België langs elektronische weg toegankelijk zijn vanuit de
arbeidsplaats of vanuit een andere plaats die aan het toezicht van de sociaal inspecteurs is onderworpen.
```

### social-penal-code-2010 p-5a545146ec549bf21584f589 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 3. De in § 1 bedoelde rechten gelden eveneens wanneer deze gegevens zich bevinden in een
informaticasysteem of in elk ander elektronisch apparaat, in België of in het buitenland, dat niet beheerd wordt
door de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1, en deze gegevens langs
elektronische weg toegankelijk zijn in België vanuit de arbeidsplaats of vanuit een andere plaats die aan het
toezicht van de sociaal inspecteurs is onderworpen.
```

### social-penal-code-2010 p-3c4f6adfe5819ce0e4f2fa7d (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 35.Beslag en verzegeling
De sociaal inspecteurs kunnen de informatiedragers bedoeld in artikel 28 in beslag nemen of verzegelen,
ongeacht of de werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1 al dan niet eigenaar zijn van
deze informatiedragers.
Zij beschikken over deze bevoegdheden wanneer dit noodzakelijk is voor de opsporing, voor het onderzoek of
voor het leveren van het bewijs van de inbreuken of wanneer het gevaar bestaat dat met deze informatiedragers
de inbreuken worden voortgezet of nieuwe inbreuken zullen worden gepleegd.
Wanneer de inbeslagneming materieel onmogelijk is, worden deze gegevens, evenals de gegevens noodzakelijk
om deze te kunnen verstaan, gekopieerd op dragers, die toebehoren aan de overheid. In geval van noodgeval of
om technische redenen, kan gebruik gemaakt worden van dragers, die ter beschikking staan van personen die
gerechtigd zijn om het informaticasysteem te gebruiken.
----------
(1)<W 2024-05-15/19, art. 22, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-e70205fe247a97fd48f6f5ce (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385, lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a)

```text
Art. 36. Vertaling
Wanneer dit nodig is voor het toezicht kunnen de sociaal inspecteurs een vertaling eisen in één van de nationale
talen van de gegevens bedoeld in artikel 28 wanneer deze zijn opgesteld in een andere taal dan één van de
nationale talen.
```

### social-penal-code-2010 p-ffee88d255a6d55f8f7113ac (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385, lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a)

```text
Art. 37. Staalname
De sociaal inspecteurs mogen van alle bewerkte of afgewerkte goederen, van producten en stoffen die
bewaard, gebruikt of behandeld worden, stalen nemen en meenemen voor ontleding of voor het leveren van het
bewijs van de inbreuk, mits de houders van deze goederen, producten en stoffen, de werkgever, zijn
aangestelden of lasthebbers, daarvan op de hoogte te brengen. In voorkomend geval moeten de houders van
deze goederen, producten en stoffen, de werkgever, zijn aangestelden of lasthebbers de verpakkingen leveren
die nodig zijn voor het vervoer en het behoud van die stalen. De Koning bepaalt de voorwaarden en de nadere
regelen voor het nemen, meenemen en ontleden van deze stalen alsook de voorwaarden en de nadere regelen
voor de erkenning van natuurlijke of rechtspersonen bevoegd om de ontledingen uit te voeren.
```

### social-penal-code-2010 p-8ee2ab23a2726cfe9afaa036 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 4. De sociaal inspecteurs zien erop toe dat de integriteit van de verzamelde gegevens en van het materieel
waartoe zij toegang hebben gewaarborgd is.
----------
(1)<W 2024-05-15/19, art. 18, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ce786cd48f2f790a090c1543 (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 32.Informatie over het beheer van het informaticasysteem
De werkgever, zijn aangestelden [1 , zijn lasthebbers of de zelfstandige]1 die een beroep doen op een
informaticasysteem of op elk ander elektronisch apparaat om de in artikel 28 bedoelde gegevens op te maken, bij
te houden of te bewaren, zijn ertoe gehouden, op verzoek van de sociaal inspecteurs, ter plaatse, de dossiers
met betrekking tot de analyses, de programma's, het beheer en de exploitatie van het gebruikte systeem ter
inzage over te leggen.
----------
(1)<W 2024-05-15/19, art. 19, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-3aa6f72235f2b6fa595c84bb (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 3. De onderzoeksrechter beslist binnen een termijn van maximum 48 uur na de ontvangst van het verzoek.
De beslissing van de onderzoeksrechter is met redenen omkleed.
De beslissing van de onderzoeksrechter ten gevolge van een verzoek tot visitatie voor de toegang tot de
bewoonde ruimten na 21 uur en voor 5 uur is echter bijzonder gemotiveerd.
Tegen deze beslissing is geen beroep mogelijk.
Met uitzondering van de stukken waaruit de identiteit van de indiener van een eventuele klacht of aangifte kan
worden afgeleid en onverminderd de toepassing van artikel 59 dient het geheel van de motiveringsstukken tot
het bekomen van de machtiging tot visitatie, zoals bedoeld in § 2, eerste lid, aan het strafdossier of aan het
dossier in het kader waarvan een administratieve geldboete kan worden opgelegd, te worden toegevoegd.
```

### social-penal-code-2010 p-505b2baa3a161f6dea333327 (cited by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
§ 4. In geval van visitatie van bewoonde ruimten beschikken de sociaal inspecteurs over alle bevoegdheden
bedoeld in Boek 1, Titel 2, Hoofdstuk 2, afdelingen 1, 2 en 3, met uitzondering van de opsporing van
informatiedragers bedoeld in artikel 28 en van de bevoegdheden bedoeld in de artikelen 30, 31, 32, 33 en 34,
tweede lid.
[1 § 5. Indien nodig kunnen de sociaal inspecteurs een beroep doen op de politiediensten om een machtiging tot
visitatie uit te voeren.]1
----------
(1)<W 2024-05-15/19, art. 16, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-ede9cd6a4fbd3862c7893911 (context by lk-0499b346-2525-4783-ae2a-4d04875c6385)

```text
Art. 25. Inwinnen van inlichtingen
Onverminderd de bepalingen van dit hoofdstuk mogen de sociaal inspecteurs overgaan tot elk onderzoek, elke
controle en elk verhoor, alsook alle inlichtingen inwinnen die zij nodig achten om zich ervan te vergewissen dat de
bepalingen van de wetgeving waarop zij toezicht uitoefenen, werkelijk worden nageleefd.
```

### social-penal-code-2010 p-0dba3c65c099444a37c266fa (context by lk-c2b19775-a2b0-4ad5-9765-d8a546c1e49a)

```text
Art. 38. Beslag en verzegeling van andere goederen
De sociaal inspecteurs mogen andere roerende goederen dan informatiedragers, alsmede onroerende
goederen, ongeacht of de overtreder al dan niet de eigenaar is van deze goederen, die aan hun toezicht
onderworpen zijn of aan de hand waarvan inbreuken kunnen worden vastgesteld op de wetgeving waarop zij
toezicht uitoefenen, in beslag nemen of verzegelen wanneer zulks noodzakelijk is voor het leveren van het bewijs
van deze inbreuken of het gevaar bestaat dat met deze goederen de inbreuken worden voortgezet of nieuwe
inbreuken worden gepleegd.
```

### social-penal-code-2010 p-f24cde1eda1a3358304d6644 (context by lk-9d22705b-9ff7-4a9b-8035-08d743604ea1)

```text
Art. 43. Passende preventiemaatregelen
De sociaal inspecteurs zijn bevoegd om de passende maatregelen voor te schrijven waarmee de gevaren voor
de gezondheid en de veiligheid van de werknemers op de arbeidsplaatsen of andere plaatsen die aan hun
toezicht onderworpen zijn, kunnen worden voorkomen en waarmee de gebreken of vormen van hinder die zij
vaststellen en als een gevaar voor de gezondheid en de veiligheid van de werknemers beschouwen, kunnen
worden bestreden of weggewerkt.
De sociaal inspecteurs mogen tijdens de uitoefening van hun opdracht bevelen dat, met het oog op het
voorkomen van de gevaren en het verhelpen van de in het eerste lid bedoelde gebreken of vormen van hinder,
de nodige wijzigingen worden aangebracht binnen een termijn die zij bepalen, of zonder uitstel indien het
vastgestelde gevaar hun dreigend lijkt.
```

### social-penal-code-2010 p-65c7a678c089bffb5ac49ced (cited by lk-9d22705b-9ff7-4a9b-8035-08d743604ea1)

```text
Art. 44. Specifieke verboden
De sociaal inspecteurs mogen, wanneer de gezondheid of de veiligheid van de werknemers zulks vereist, tijdelijk
of definitief verbod opleggen om :
1° aanwezig te zijn op een arbeidsplaats of op een andere plaats die aan hun toezicht onderworpen is, dan wel
de toegang daartoe aan alle of aan bepaalde werknemers te verlenen;
2° gebruik te maken van enigerlei uitrustingen, installaties, machines of materieel of die in gebruik te houden;
3° bepaalde gevaarlijke stoffen of preparaten, de bronnen van risico's voor infectie, aan te wenden;
4° bepaalde productieprocessen toe te passen dan wel bepaalde gevaarlijke producten of afvalstoffen te
bewaren;
5° incorrecte methoden te gebruiken voor identificatie van risico's die aan gevaarlijke stoffen, preparaten of
afvalstoffen te wijten zijn.
```

### social-penal-code-2010 p-3e25f626e47d32f15ff6309f (context by lk-9d22705b-9ff7-4a9b-8035-08d743604ea1, lk-5f184a42-834c-4094-8cb8-daa01eb30c70)

```text
Art. 45.Bevel om bijzondere maatregelen in te voeren
```

### social-penal-code-2010 p-a00b55500cef7f4a45f94d4e (context by lk-9d22705b-9ff7-4a9b-8035-08d743604ea1, lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4)

```text
§ 3. De sociaal inspecteurs mogen bevelen om maatregelen te treffen, organisatorische maatregelen
inbegrepen, wanneer zij vaststellen dat de werkgever geen interne dienst voor preventie en bescherming op het
werk heeft opgericht of geen beroep doet op een externe dienst voor preventie en bescherming op het werk
terwijl hij hiertoe verplicht was en deze nalatigheid de veiligheid of de gezondheid van de werknemers in het
gedrang brengt.
Zij kunnen, vooraleer die maatregelen te bevelen, aan de werkgever de verplichting opleggen een interne dienst
voor preventie en bescherming op het werk op te richten of een beroep te doen op een externe dienst voor
preventie en bescherming op het werk, binnen de termijn die zij bepalen.
[1 § 4. De sociaal inspecteurs mogen bevelen om concrete preventiemaatregelen te treffen, organisatorische
maatregelen inbegrepen, die door een verzekeringsonderneming of een preventie-instituut voorgesteld zijn in
een actieplan met concrete preventiemaatregelen teneinde een herhaling van arbeidsongevallen die aanleiding
hebben gegeven tot de toepassing van het koninklijk besluit van 23 december 2008 tot uitvoering van de
arbeidsongevallenwet van 10 april 1971 in verband met de onevenredig verzwaarde risico's, te voorkomen,
wanneer zij vaststellen dat de werkgever de in dit actieplan voorgestelde concrete preventiemaatregelen niet of
slechts gedeeltelijk uitvoert, en dat hij, ingevolge deze nalatigheid, de reglementering i.v.m. het welzijn van de
werknemers bij de uitvoering van hun werk overtreedt.]1
----------
(1)<W 2024-05-15/19, art. 25, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-257163f2b5ba0346376192f7 (cited by lk-9d22705b-9ff7-4a9b-8035-08d743604ea1)

```text
Art. 46. Bevel tot stopzetting van de arbeid
De sociaal inspecteurs mogen :
1° de stopzetting bevelen van iedere arbeid in een arbeidsplaats of op een andere plaats die aan hun toezicht
onderworpen is, wanneer de gezondheid of de veiligheid van de werknemers zulks vereist;
2° de stopzetting bevelen van iedere arbeid waarvoor, overeenkomstig de toepasselijke wetgeving waarop zij
toezicht uitoefenen, organisatorische maatregelen moeten worden getroffen, wanneer deze maatregelen niet
werden getroffen en hierdoor de veiligheid of de gezondheid van de werknemers onmiddellijk of op termijn in
gevaar kunnen worden gebracht.
Deze stopzetting wordt bevolen in afwachting dat de personen die hiertoe verplicht zijn, de bedoelde
maatregelen hebben genomen.
```

### social-penal-code-2010 p-425efd26b5f8dd48f501d49c (context by lk-9d22705b-9ff7-4a9b-8035-08d743604ea1)

```text
Art. 47. Ontruimingsbevel
De sociaal inspecteurs mogen iedere arbeidsplaats of iedere andere plaats die aan hun toezicht onderworpen is
onmiddellijk laten ontruimen, wanneer het gevaar hun dreigend lijkt.
```

### social-penal-code-2010 p-fb065cb3a6f50879a877b606 (cited by lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4, lk-5f184a42-834c-4094-8cb8-daa01eb30c70)

```text
§ 1. De sociaal inspecteurs mogen bevelen om organisatorische maatregelen te treffen met betrekking tot de
interne diensten voor preventie en bescherming op het werk, die opgericht moeten worden met toepassing van
de reglementering inzake het welzijn van de werknemers bij de uitvoering van hun werk, wanneer zij vaststellen
dat de organisatorische maatregelen die moeten getroffen worden in het kader van deze reglementering niet of
slechts gedeeltelijk zijn getroffen en hierdoor de veiligheid of de gezondheid van de werknemers onmiddellijk of
op termijn in gevaar kan worden gebracht.
Pagina 26 van 130 Copyright Belgisch S taatsblad 10-09-2026
Zij mogen de termijn bepalen waarbinnen de organisatorische maatregelen moeten worden getroffen.
```

### social-penal-code-2010 p-89167555e318ddef9da461a3 (cited by lk-155e4abe-fba5-47bf-a697-a030e3e1e4c4, lk-5f184a42-834c-4094-8cb8-daa01eb30c70)

```text
§ 2. De sociaal inspecteurs mogen bevelen om maatregelen te treffen, organisatorische maatregelen
inbegrepen, die door preventieadviseurs van interne of externe diensten voor preventie en bescherming op het
werk aan de werkgevers zijn aanbevolen om de veiligheid of de gezondheid van de werknemers te waarborgen,
wanneer zij vaststellen dat deze werkgevers de aanbevolen maatregelen niet of slechts gedeeltelijk treffen en
indien zij ingevolge deze onthouding, de reglementering inzake het welzijn van de werknemers bij de uitvoering
van hun werk overtreden.
Zij mogen eveneens bevelen om alternatieve maatregelen te treffen die tot een resultaat leiden dat ten minste
evenwaardig is wat de veiligheid en de gezondheid van de werknemers betreft.
Zij mogen de termijn bepalen waarbinnen de organisatorische maatregelen moeten worden getroffen.
```

### social-penal-code-2010 p-3cc320766686ef26fcd6733a (context by lk-741c8093-7f73-4583-96d9-440b2a1ad2eb)

```text
Art. 53.Formele garanties
```

### social-penal-code-2010 p-fbf4c265174a5b973d1e0741 (cited by lk-741c8093-7f73-4583-96d9-440b2a1ad2eb)

```text
§ 1. De inbeslagnemingen en de verzegelingen verricht op basis van de artikelen 35 en 38 en de maatregelen
genomen door de sociaal inspecteurs ter uitvoering van de artikelen 31, 37, en 43 tot 49 moeten het voorwerp
uitmaken van een schriftelijke vaststelling.
De in artikel 28, § 3, bedoelde opsporingsmaatregelen en, in voorkomend geval, de onderzoeksmaatregelen die
er uit voortvloeien en welke op die plaats worden uitgevoerd, moeten eveneens het voorwerp uitmaken van een
schriftelijke vaststelling.
```

### social-penal-code-2010 p-cc5364bbf258085d57dea5a0 (cited by lk-741c8093-7f73-4583-96d9-440b2a1ad2eb)

```text
§ 2. De schriftelijke vaststelling wordt persoonlijk overhandigd aan de werkgever, zijn aangestelde [1 , zijn
lasthebber of de zelfstandige]1, die tekent voor ontvangst.
[2 Indien de werkgever, zijn aangestelde, zijn lasthebber of de zelfstandige niet aanwezig is, wordt de
schriftelijke vaststelling onmiddellijk achtergelaten. Binnen een termijn van veertien dagen wordt tevens bij een
aangetekende zending of elk ander middel dat de datum van de zending waarborgt, in beide gevallen met
ontvangstbewijs, een kopie verstuurd naar de werkgever, zijn aangestelde, zijn lasthebber of de zelfstandige.]2
```

### social-penal-code-2010 p-073c66597db8ee58018adff7 (cited by lk-741c8093-7f73-4583-96d9-440b2a1ad2eb)

```text
§ 3. Het in § 1 bedoelde geschrift moet minstens vermelden :
1° de datum en het uur waarop de maatregelen zijn genomen;
2° de identiteit van de sociaal inspecteurs, de hoedanigheid waarin zij optreden en de administratie waartoe zij
behoren;
3° de genomen maatregelen;
4° de weergave van de tekst van de artikelen 209 en 210;
5° de rechtsmiddelen tegen de maatregelen, het bevoegde gerechtelijk arrondissement en de weergave van de
tekst van artikel 2 van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht;
6° de overheidsinstelling die in geval van beroep moet worden gedagvaard.
Wanneer de maatregelen bedoeld in het eerste lid, 3°, betrekking hebben op de in artikel 28, § 3, bedoelde
opsporingsmaatregelen en, in voorkomend geval, op de onderzoeksmaatregelen die eruit voortvloeien en welke
op die plaats werden uitgevoerd, bevat de beschrijving onder meer de volgende gegevens :
1° de beschrijving van de plaats of de plaatsen waar deze opsporings- of onderzoeksmaatregelen hebben
plaats gevonden;
2° de wetgeving waarop toezicht wordt uitgeoefend en waarop zich een inbreuk heeft voorgedaan of mogelijk
heeft voorgedaan die deze opsporings- of onderzoeksmaatregelen noodzakelijk maakt;
3° de lijst van de informatiedragers bedoeld in artikel 28, § 1, die werden opgespoord en, in voorkomend geval,
die ter plaatse werden onderzocht;
4° de beschrijving van de feiten waaruit blijkt dat de bedoelde opsporingsmaatregelen of
onderzoeksmaatregelen zijn gebeurd in de gevallen en onder de voorwaarden bedoeld bij artikel 28, § 3;
```

### social-penal-code-2010 p-0e5457fd1139901563bf8e1d (cited by lk-741c8093-7f73-4583-96d9-440b2a1ad2eb)

```text
5° de verantwoording van het feit dat het met de bedoelde opsporings- of onderzoeksmaatregelen beoogde
resultaat niet kon worden bereikt met andere, minder ingrijpende maatregelen.
----------
(1)<W 2016-02-29/09, art. 4, 017; Inwerkingtreding : 01-05-2016>
(2)<W 2023-05-13/17, art. 4, 060; Inwerkingtreding : 22-06-2023>
HOOFDSTUK 4. - Overlegging en mededeling van de gegevens
```

### social-penal-code-2010 p-6b693dd615870fd06f8cec99 (context by lk-741c8093-7f73-4583-96d9-440b2a1ad2eb)

```text
Art. 54. Mededeling van inlichtingen door de sociaal inspecteurs aan andere administraties
Wanneer zij zulks nodig achten, delen de sociaal inspecteurs de inlichtingen die zij tijdens hun onderzoek
hebben ingewonnen mee aan de openbare en aan de meewerkende instellingen van sociale zekerheid, aan de
sociaal inspecteurs van de andere inspectiediensten, alsook aan alle ambtenaren belast met het toezicht op een
Pagina 30 van 130 Copyright Belgisch S taatsblad 10-09-2026
andere wetgeving of met de toepassing van een andere wetgeving, in de mate dat die inlichtingen
laatstgenoemden kunnen aanbelangen bij de uitoefening van het toezicht waarmee zij belast zijn of voor de
toepassing van een andere wetgeving.
Deze inlichtingen moeten verplicht worden meegedeeld wanneer de openbare instellingen van sociale zekerheid,
de sociaal inspecteurs van de andere inspectiediensten of de andere ambtenaren belast met het toezicht of met
de toepassing van een andere wetgeving erom verzoeken.
Evenwel mogen inlichtingen die werden ingewonnen tijdens de uitoefening van plichten voorgeschreven door de
rechterlijke overheid slechts worden meegedeeld mits uitdrukkelijke machtiging van deze laatste.
Inlichtingen betreffende medische gegevens van persoonlijke aard mogen slechts worden meegedeeld of
gebruikt met inachtneming van het medisch beroepsgeheim.
```

### social-penal-code-2010 p-7ee3568c53e11b5c64dd2c56 (context by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
Art. 91/3.[1 Verzoek van een andere EU-lidstaat tot kennisgeving van een beslissing tot oplegging van een
administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter wegens het
niet-naleven van de in de betreffende lidstaat geldende regels inzake detachering van werknemers.
```

### social-penal-code-2010 p-17f35938ecebe107843c15ef (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 1. De bevoegde administratie neemt, overeenkomstig de bepalingen van hoofdstuk VI van voormelde richtlijn
2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014, kennis van ieder verzoek van een
bevoegde instantie van een andere EU-lidstaat tot kennisgeving van een beslissing tot oplegging van een
administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter wegens het
niet-naleven van de in de betreffende lidstaat geldende regels inzake detachering van werknemers.
Het moet hierbij gaan om een administratieve financiële sanctie en/of boete die :
1. overeenkomstig de wetten en procedures van de verzoekende lidstaat door een bevoegde instantie is
opgelegd of door een administratieve of gerechtelijke instantie of, in voorkomend geval, door arbeidsgerechten is
bevestigd;
2. door de verzoekende instantie van een andere EU-lidstaat niet ter kennis kan worden gebracht aan de in
België gevestigde dienstverrichter overeenkomstig de in die EU-lidstaat geldende nationale wettelijke en
bestuursrechtelijke bepalingen en administratieve gebruiken.
```

### social-penal-code-2010 p-7355ea3a7d252ebbf1cf24f1 (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 2. De bevoegde administratie gaat na of :
1. het via het IMI-systeem ontvangen verzoek vergezeld is van de relevante documenten, desgevallend met
inbegrip van het vonnis of arrest of de onherroepelijke beslissing, of een gewaarmerkt afschrift daarvan;
2. deze administratieve financiële sanctie of boete onder de toepassing valt van voormelde richtlijn;
3. het verzoek volledig is, strookt met de onderliggende beslissing en de in artikel 16, leden 1 en 2, van
voormelde richtlijn vermelde gegevens bevat en met name :
a) de naam en het bekende adres van de geadresseerde en alle andere relevante gegevens of informatie voor
de identificatie van de geadresseerde;
b) een samenvatting van de feiten en de omstandigheden van de inbreuk, de aard van de inbreuk en de
toepasselijke regelgeving;
c) het instrument dat de handhaving in de verzoekende lidstaat toelaat en alle andere relevante gegevens of
documenten - met inbegrip van gegevens of documenten van juridische aard - met betrekking tot de
onderliggende vordering en de administratieve financiële sanctie en/of boete;
d) de naam, het adres en andere contactgegevens van de voor de beoordeling van de administratieve
financiële sanctie en/of boete bevoegde instantie en van de bevoegde instantie - als die van de eerstgenoemde
instantie verschilt - waar nadere informatie kan worden verkregen over de administratieve financiële sanctie en/of
boete of over de mogelijkheden om de betalingsverplichting of de beslissing tot betalingsverplichting te betwisten
en;
e) het doel van de kennisgeving en de termijn waarbinnen de kennisgeving moet worden gedaan.
```

### social-penal-code-2010 p-b3e9cdea626cd7df9782fc0d (context by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
Art. 91/4. [1 Verzoek van een andere EU-lidstaat tot invordering van een beslissing tot oplegging van een
administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter wegens het
niet-naleven van de in de betreffende lidstaat geldende regels inzake detachering van werknemers.
```

### social-penal-code-2010 p-878427c0cb3e0c5b7ddd817a (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 1. De bevoegde administratie neemt, overeenkomstig de bepalingen van hoofdstuk VI van voormelde richtlijn
2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014, kennis van ieder verzoek van een
bevoegde instantie van een andere EU-lidstaat tot invordering van een administratieve financiële sanctie en/of
boete opgelegd aan een in België gevestigde dienstverrichter wegens het niet-naleven van de in de betreffende
lidstaat geldende regels inzake detachering van werknemers.
Het moet hierbij gaan om een administratieve financiële sanctie en/of boete die :
1. overeenkomstig de wetten en procedures van de verzoekende lidstaat door een bevoegde instantie is
opgelegd of door een administratieve of gerechtelijke instantie of, in voorkomend geval, door arbeidsgerechten is
bevestigd;
2. waartegen geen beroep meer kan worden ingesteld;
3. door de verzoekende instantie van een andere EU-lidstaat niet kan worden ingevorderd van de in België
gevestigde dienstverrichter overeenkomstig de in die EU-lidstaat geldende nationale wettelijke en
bestuursrechtelijke bepalingen en administratieve gebruiken.
```

### social-penal-code-2010 p-40acf03ab9839651a690b70d (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 2. De bevoegde administratie gaat na of :
1. het via het IMI-systeem ontvangen verzoek vergezeld is van de relevante documenten in verband met de
invordering van die administratieve financiële sanctie en/of boete, desgevallend met inbegrip van het vonnis of
arrest of de definitieve beslissing, of een gewaarmerkt afschrift daarvan, die de wettelijke basis en titel vormt
voor de tenuitvoerlegging van het invorderingsverzoek;
2. de in te vorderen financiële sanctie of boete onder de toepassing valt van voormelde richtlijn;
3. het verzoek volledig is, strookt met de onderliggende beslissing en de in artikel 16, leden 1 en 2, van
voormelde richtlijn vermelde gegevens bevat en met name :
a) de naam en het bekende adres van de geadresseerde en alle andere relevante gegevens of informatie voor
de identificatie van de geadresseerde;
b) een samenvatting van de feiten en de omstandigheden van de inbreuk, de aard van de inbreuk en de
toepasselijke regelgeving;
c) het instrument dat de handhaving in de verzoekende lidstaat toelaat en alle andere relevante gegevens of
documenten - met inbegrip van gegevens of documenten van juridische aard - met betrekking tot de
onderliggende vordering en de administratieve financiële sanctie en/of boete;
d) de naam, het adres en andere contactgegevens van de voor de beoordeling van de administratieve sanctie
en/of boete bevoegde instantie en van de bevoegde instantie - als die van de eerstgenoemde instantie verschilt -
waar nadere informatie kan worden verkregen over de administratieve financiële sanctie en/of boete of over de
mogelijkheden om de betalingsverplichting of de beslissing tot betalingsverplichting te betwisten, en;
e) de datum waarop het vonnis of arrest of de beslissing voor tenuitvoerlegging vatbaar of definitief is
```

### social-penal-code-2010 p-237e27c865fc289a681f52ea (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
geworden, een beschrijving van de aard en het bedrag van de administratieve financiële sanctie en/of boete, alle
gegevens die voor het handhavingsproces relevant zijn - met inbegrip van het feit of het vonnis of arrest of de
beslissing aan de verweerder(s) betekend is en/of bij verstek is gewezen, alsmede een bevestiging van de
verzoekende instantie dat tegen de administratieve financiële sanctie en/of boete geen beroep meer kan worden
aangetekend - evenals de onderliggende vordering op basis waarvan het verzoek wordt ingediend, en de
verschillende componenten ervan;
4. de in te vorderen administratieve financiële sanctie en/of boete minstens 350 euro bedraagt of het
equivalent van dat bedrag;
```

### social-penal-code-2010 p-f6b10499e59adf77fc21eb16 (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e)

```text
§ 3. In bevestigend geval, maakt zij het verzoek tot invordering overeenkomstig artikel 89, eerste lid, aanhangig
bij de administratie van de FOD Financiën belast met de inning en de invordering van niet-fiscale
schuldvorderingen, met het oog op de invordering van het bedrag van deze administratieve financiële sanctie
en/of boete.
Deze invordering gebeurt op basis van de in voormelde richtlijn voorziene titel ontvangen via het IMI-systeem.
Deze invordering gebeurt overeenkomstig de artikelen 3 en volgende van de domaniale wet van 22 december
1949.
```

### social-penal-code-2010 p-baeeb7941d6d06627ff1d915 (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e)

```text
§ 4. De administratie van de FOD Financiën belast met de inning en de invordering van niet-fiscale
schuldvorderingen doet de kennisgeving van het verzoek tot invordering van een administratieve financiële
sanctie en/of boete, alsmede van de desbetreffende documenten, aan de in België gevestigde dienstverrichter
binnen de maand na ontvangst van het verzoek daartoe van een bevoegde instantie van de andere EU-lidstaat.
```

### social-penal-code-2010 p-3c52dd8a0faa9b9666002781 (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 5. De administratie van de FOD Financiën belast met de inning en de invordering van niet-fiscale
schuldvorderingen kan weigeren om gevolg te geven aan het invorderingsverzoek indien :
1. het verzoek van de andere EU-lidstaat de in § 2, 3, a) t.e.m. e), vermelde gegevens niet bevat;
2. het verzoek onvolledig is;
3. het verzoek onmiskenbaar niet strookt met de onderliggende beslissing;
4. de in te vorderen administratieve financiële sanctie en/of boete minder bedraagt dan 350 euro of het
equivalent van dat bedrag;
5. uit onderzoek duidelijk blijkt dat de verwachte kosten of middelen van de invordering van de boete niet in
verhouding staan tot het in te vorderen bedrag of grote moeilijkheden zouden opleveren;
6. de in de Belgische Grondwet opgenomen grondrechten en vrijheden van verweerders en de
rechtsbeginselen die op hen van toepassing zijn, niet zijn nageleefd.
Pagina 40 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-41a74704fb02bffa1b27eb64 (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 6. De administratie van de FOD Financiën belast met de inning en de invordering van niet-fiscale
schuldvorderingen stelt de verzoekende instantie van de andere EU-lidstaat zo snel mogelijk in kennis van :
1. de maatregelen die zij naar aanleiding van het verzoek tot invordering heeft genomen en, meer in het
bijzonder, de datum waarop de geadresseerde in kennis werd gebracht;
2. de weigeringsgronden, in het geval dat zij de uitvoering weigert van een verzoek tot invordering van een
administratieve financiële sanctie en/of boete.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 32, 021; Inwerkingtreding : 30-12-2016>
```

### social-penal-code-2010 p-894d6619d09c2ad4c2e06227 (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
Art. 91/5. [1 Schorsing van de procedure tot kennisgeving van een beslissing tot oplegging van een
administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter en van de
procedure tot invordering van een administratieve financiële sanctie en/of boete opgelegd aan een in België
gevestigde dienstverrichter.
Indien de betrokken dienstverrichter of een belanghebbende partij in de loop van de procedure tot
kennisgeving van een beslissing tot oplegging van een administratieve financiële sanctie en/of boete die
beschreven wordt in artikel 91/3, of in de loop van de procedure tot invordering van een administratieve
financiële sanctie en/of boete die beschreven wordt in artikel 91/4, de administratieve sanctie en/of boete en/of
de onderliggende vordering aanvecht of er beroep tegen instelt, wordt deze procedure geschorst in afwachting
van een beslissing van het bevoegde orgaan of instantie in de verzoekende lidstaat.
Het aanvechten of het instellen van beroep dient te geschieden bij de bevoegde instantie of autoriteit in de
verzoekende lidstaat.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 33, 021; Inwerkingtreding : 30-12-2016>
```

### social-penal-code-2010 p-9358b6436a38c172a315a291 (context by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
Art. 91/6. [1 Praktische modaliteiten van de procedure tot kennisgeving van een beslissing tot oplegging van
een administratieve financiële sanctie en/of boete opgelegd aan een in België gevestigde dienstverrichter en van
de procedure tot invordering van een administratieve financiële sanctie en/of boete opgelegd aan een in België
gevestigde dienstverrichter.
```

### social-penal-code-2010 p-9afdba25834011e11cc637dc (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 4. De bevoegde administratie kan weigeren om gevolg te geven aan het verzoek tot kennisgeving wanneer :
1. het verzoek van de andere EU-lidstaat de in § 2, 3, a) t.e.m. e), vermelde gegevens niet bevat;
2. het verzoek van de andere EU-lidstaat onvolledig is;
3. het verzoek onmiskenbaar niet strookt met de onderliggende beslissing.
```

### social-penal-code-2010 p-22c6a05a9838db8b9555367c (cited by lk-0b1d0f9a-f31e-4ba4-8e15-2295d7cc4a3e, lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 5. De bevoegde administratie stelt de verzoekende instantie van de andere EU-lidstaat zo snel mogelijk in
kennis van :
1. de maatregelen die zij naar aanleiding van het verzoek tot kennisgeving heeft genomen en, meer in het
bijzonder, de datum waarop de geadresseerde in kennis werd gebracht;
2. de weigeringsgronden, in het geval dat zij de kennisgeving weigert van de beslissing tot oplegging van een
administratieve financiële sanctie en/of boete.]1
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 31, 021; Inwerkingtreding : 30-12-2016>
Pagina 39 van 130 Copyright Belgisch S taatsblad 10-09-2026
(2)<W 2023-05-13/17, art. 7, 060; Inwerkingtreding : 22-06-2023>
```

### social-penal-code-2010 p-b20fb83470030238ecbe0e58 (cited by lk-8260259a-c3b2-4ada-8bc1-ead3f4fe43ca)

```text
§ 3. [2 In bevestigend geval, gaat zij over tot de kennisgeving van de beslissing bij een aangetekende zending of
elk ander middel dat de datum van de zending waarborgt.]2
De bevoegde administratie doet de kennisgeving van de beslissing tot oplegging van een administratieve
financiële sanctie en/of boete, alsmede van de desbetreffende documenten, aan de in België gevestigde
dienstverrichter binnen de maand na ontvangst van het verzoek daartoe van een bevoegde instantie van de
andere EU-lidstaat.
De beslissing die aldus door de bevoegde administratie ter kennis werd gebracht aan de in België gevestigde
dienstverrichter, heeft uitvoerbare kracht. Zij wordt geacht hetzelfde effect te sorteren als wanneer de
kennisgeving door de verzoekende lidstaat was gedaan.
```

### temporary-work-act-1987 p-acc7202f65e79283de2c099b (context by lk-a32a8fda-4974-4bc0-a3c7-c1f4ef01d91d)

```text
Art. 30. De beslissingen die in het Paritair Comit� voor de uitzendarbeid worden genomen en de overeenkomsten die er worden gesloten moeten door de uitzendbureaus worden nageleefd, zelfs vooraleer ze personeel aanwerven.
HOOFDSTUK III. - Reglementering van het ter beschikking stellen van werknemers ten behoeve van gebruikers.
```

### temporary-work-act-1987 p-8f81190847ad6cfd750ffd4d (cited by lk-a32a8fda-4974-4bc0-a3c7-c1f4ef01d91d, lk-097d0a00-9550-4a7a-9981-9e426e99d3d6, lk-2b364c61-9285-422e-811b-1236fd9081ea)

```text
Art. 31.� 1. Verboden is de activiteit die buiten de in de hoofdstukken I en II voorgeschreven regels, door een natuurlijke persoon of een rechtspersoon wordt uitgeoefend om door hen in dienst genomen werknemers ter beschikking te stellen van derden die deze werknemers gebruiken en over hen enig gedeelte van het gezag uitoefenen dat normaal aan de werkgever toekomt, (...). <W 1998-02-13/32, art. 71, 007; Inwerkingtreding : 01-03-1998>
[1 Geldt voor de toepassing van dit artikel evenwel niet als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, het naleven door deze derde van de verplichtingen die op hem rusten inzake het welzijn op het werk.]1
[1 Geldt voor de toepassing van dit artikel evenmin als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, de instructies die door de derde worden gegeven aan de werknemers van de werkgever in uitvoering van een geschreven overeenkomst tussen de derde en de werkgever, op voorwaarde dat in deze geschreven overeenkomst uitdrukkelijk en gedetailleerd is bepaald welke instructies precies door de derde kunnen worden gegeven aan de werknemers van de werkgever, dat dit instructierecht van de derde het werkgeversgezag van de werkgever op geen enkele wijze uitholt en dat de feitelijke uitvoering van deze overeenkomst tussen de derde en de werkgever volledig overeenstemt met de uitdrukkelijke bepalingen van voormelde geschreven overeenkomst.
Geldt voor de toepassing van dit artikel daarentegen wel als de uitoefening van enig gedeelte van het werkgeversgezag door de derde, eender welke instructie, andere dan deze bepaald in het tweede lid, die gegeven wordt hetzij zonder dat er tussen de derde en de werkgever een geschreven overeenkomst bestaat, hetzij wanneer de tussen de derde en de werkgever gesloten geschreven overeenkomst niet voldoet aan de in het voorgaande lid bepaalde vereisten, hetzij wanneer de feitelijke uitvoering van de tussen de derde en de werkgever gesloten geschreven overeenkomst niet overeenstemt met de in deze overeenkomst opgenomen uitdrukkelijke bepalingen.
Wanneer, overeenkomstig de bepalingen van het derde lid, tussen een derde en een werkgever een overeenkomst wordt afgesloten waarin wordt bepaald welke instructies in uitvoering van die overeenkomst door de derde kunnen worden gegeven aan de werknemers van de werkgever, brengt de derde onverwijld zijn ondernemingsraad op de hoogte van het bestaan van deze overeenkomst. De derde bezorgt vervolgens aan de leden van zijn ondernemingsraad die hierom verzoeken een afschrift van het gedeelte van de voormelde overeenkomst waarin de instructies zijn bepaald die door de derde aan de werknemers van de werkgever kunnen worden gegeven. Wanneer de derde, na hiertoe een verzoek te hebben ontvangen, weigert om het bedoelde afschrift van de overeenkomst over te maken, wordt een geschreven overeenkomst voor de toepassing van dit artikel geacht niet te bestaan. Bij ontstentenis van ondernemingsraad wordt de in dit lid bedoelde informatie verstrekt aan het comit� voor preventie en bescherming op het werk en, bij ontstentenis hiervan, aan de leden van de vakbondsafvaardiging. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de procedure volgens dewelke de in dit lid bepaalde informatieverplichtingen worden nageleefd.]1
� 2. De overeenkomst waarbij een werknemer in dienst werd genomen om ter beschikking te worden gesteld van een gebruiker in strijd met de bepaling van � 1, is nietig vanaf het begin der uitvoering van de arbeid bij laatstgenoemde.
� 3. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepaling van � 1, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid.
De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
� 4. De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepaling van � 1, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de bij � 3 bedoelde overeenkomst voortvloeien.
----------
(1)<W 2012-12-27/06, art. 21, 017; Inwerkingtreding : 10-01-2013>
```

### temporary-work-act-1987 p-598b965f8dfca25343727884 (cited by lk-a32a8fda-4974-4bc0-a3c7-c1f4ef01d91d, lk-097d0a00-9550-4a7a-9981-9e426e99d3d6, lk-2b364c61-9285-422e-811b-1236fd9081ea)

```text
Art. 32.� 1. (In afwijking van artikel 31 kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker als hij vooraf de toestemming van de door de Koning aangewezen ambtenaar heeft verkregen.) (Een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan het begrip beperkte tijd preciseren). <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998> <W 2000-08-12/62, art. 182, 1�, 009; Inwerkingtreding : 10-09-2000>
De voorafgaande toestemming bedoeld in het eerste lid is echter niet vereist wanneer een vaste werknemer die met zijn werkgever verbonden blijkt krachtens zijn oorspronkelijke arbeidsovereenkomst, uitzonderlijk ter beschikking wordt gesteld van een gebruiker :
a) in het kader van de samenwerking tussen de ondernemingen van eenzelfde economische en financi�le entiteit;
b) met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen; (een collectieve arbeidsovereenkomst gesloten in de schoot van de Nationale Arbeidsraad kan de begrippen kortstondige uitvoering en gespecialiseerde opdrachten die een bijzondere beroepsbekwaamheid vereisen, preciseren). <W 2000-08-12/62, art. 182, 2�, 009; Inwerkingtreding : 10-09-2000>
In die gevallen verwittigt de gebruiker minstens 24 uren vooraf de door de Koning aangewezen ambtenaar.
(De beperkte duur van de terbeschikkingstelling van werknemers is niet vereist wanneer het mindervalide werknemers betreft die zijn tewerkgesteld door een beschermde werkplaats die erkend is op grond van de reglementering betreffende de sociale reclassering van de mindervaliden.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
� 2. De voorwaarden en de duur van de periode van het in � 1 bedoelde ter beschikking stellen moeten worden vastgelegd in een geschrift ondertekend door de werkgever, de gebruiker en de werknemer. Het geschreven akkoord van de werknemer is evenwel niet vereist wanneer de stilzwijgende toestemming een gewoonte is in de bedrijfstak waar de werknemer wordt tewerkgesteld.
Dit geschrift moet worden opgesteld v��r het begin van het ter beschikking stellen.
� 3. De bij � 1 bedoelde toestemming wordt enkel verleend na akkoord tussen de gebruiker en de vakbondsafvaardiging van het personeel van zijn onderneming of, bij ontstentenis van die afvaardiging, de werknemersorganisaties die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. In geval van onenigheid bij de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegd paritair comit�.
� 4. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden tijdens de periode van het in � 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen.
(De verplichtingen bedoeld bij artikel 19, eerste en tweede lid, zijn eveneens van toepassing in geval van de terbeschikkingstelling van een werknemer ten behoeve van een gebruiker.) <W 1998-02-13/32, art. 72, 007; Inwerkingtreding : 01-03-1998>
In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
Wanneer evenwel het vierde lid van � 1 wordt toegepast, stelt de door de Koning aangewezen ambtenaar de lonen, vergoedingen en voordelen vast welke aan de betrokken minder-valide werknemers worden uitgekeerd; het loon mag in geen geval minder bedragen dan het minimum dat is vastgesteld ter uitvoering van artikel 23 van de wet van 16 april 1963 betreffende de sociale reclassering van de minder-validen.
[1 � 5. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 15, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 26, 031; Inwerkingtreding : 11-07-2022>
```

### temporary-work-act-1987 p-85756fcbde62f72ba8d52384 (context by lk-097d0a00-9550-4a7a-9981-9e426e99d3d6, lk-2b364c61-9285-422e-811b-1236fd9081ea; excerpt; retrieve the complete passage with source.passages)

```text
Art. 32bis.<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> � 1. In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt. De Koning kan het begrip beperkte tijd preciseren.
� 2. De werknemers die in het kader van � 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad. De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de door de Koning aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
� 4. Gedurende de periode waarin de werknemer ter beschikking van de gebruiker wordt gesteld is de gebruiker verantwoordelijk voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid, die gelden op de plaats van het werk zoals bedoeld bij artikel 19.
� 5. De voorwaarden en de duur van de terbeschikkingstelling evenals de aard van de opdracht moeten worden vastgesteld in een geschrift, goedgekeurd door de gewestelijke bemiddelingsdienst en ondertekend door de werkgever, de gebruiker en de werknemer nog voor het begin van de terbeschikkingstelling.
� 6. De overeenkomst die de werknemer met zijn werkgever verbindt, blijft gelden, tijdens de periode van het in � 1 bedoelde ter beschikking stellen; de gebruiker wordt echter hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die daaruit volgen. In geen geval mogen die lonen, vergoedingen en voordelen lager zijn dan die welke de werknemers ontvangen die dezelfde functies in de onderneming van de gebruiker uitoefenen.
� 7. Wanneer een gebruiker arbeid laat uitvoeren door werknemers die te zijner beschikking werden gesteld in strijd met de bepalingen van dit artikel, worden die gebruiker en die werknemers beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd vanaf het begin der uitvoering van de arbeid. De werknemers kunnen evenwel de overeenkomst be�indigen zonder opzegging, noch vergoeding. Van dit recht kunnen zij gebruik maken tot op de datum waarop zij normaal niet meer ter beschikking van de gebruiker zouden zijn gesteld.
De gebruiker en de persoon die werknemers ter beschikking stelt van de gebruiker in strijd met de bepalingen van dit artikel, zijn hoofdelijk aansprakelijk voor de betaling van de sociale bijdragen, lonen, vergoedingen en voordelen die uit de in het eerste lid van deze paragraaf bedoelde overeenkomst voortvloeien.
[1 � 8. Wanneer arbeidsprestaties moeten worden verricht in Zwitserland of in een andere lidstaat van de Europese Economische Ruimte dan Belgi� door een werknemer die, overeenkomstig paragraaf 1, ter beschikking werd gesteld van een in Belgi� gevestigde gebruiker, dan moet de gebruiker de werkgever van de werknemer, voorafgaand aan de uitvoering van de arbeidsprestaties, via geschrift op papier of op elektronische wijze, meedelen in welke andere staat of staten dan Belgi� deze arbeidsprestaties zullen worden verricht.
[2 ...]2]1
----------
(1)<W 2020-06-12/05, art. 16, 030; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 27, 031; Inwerkingtreding : 11-07-2022>
Art. 32bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij W 2005-12-23/30, art. 56 ; Inwerkingtreding : 01-08-2006> � 1. [1 In afwijking van artikel 31 kan een werkgever door hem tewerkgestelde werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker in het kader van een tewerkstellingstraject erkend door de [4 door de Regering bepaalde dienst]4. De Regering kan het begrip "voor een beperkte tijd" preciseren.]1
� 2. De werknemers die in het kader van � 1 ter beschikking kunnen worden gesteld ten behoeve van gebruikers zijn niet-werkende werkzoekenden of leefloontrekkers die in het kader van vermeld tewerkstellingstraject worden aangeworven door de werkgever. [1 De Regering kan de doelgroepen wijzigen.]1 De arbeidsovereenkomst tussen de werkgever en de werknemer die ter beschikking zal worden gesteld moet schriftelijk worden vastgesteld voor het ogenblik waarop de uitvoering van deze overeenkomst een aanvang neemt. In de overeenkomst moet worden verduidelijkt dat zij gesloten wordt met het oog op het ter beschikking stellen van de werknemers ten behoeve van gebruikers.
� 3. De gebruiker die arbeid laat uitvoeren door werknemers die te zijner beschikking worden gesteld, verwittigt minstens 24 uren voorafgaand aan de terbeschikkingstelling de [1 door de Regering]1 aangewezen ambtenaar en stelt tevens de vakbondsafvaardiging hiervan in kennis. Bij ontstentenis van die afvaardiging stelt de gebruiker de werknemersorganisaties in kennis die zijn vertegenwoordigd in het paritair comit� waaronder zijn onderneming ressorteert. De gebruiker mag de ter beschikking gestelde werknemers niet inschakelen ter vervanging van werknemers die hij in dienst heeft.
� 4. Gedurende
[... 1075 more characters]
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-097d0a00-9550-4a7a-9981-9e426e99d3d6)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (cited by lk-097d0a00-9550-4a7a-9981-9e426e99d3d6)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (context by lk-097d0a00-9550-4a7a-9981-9e426e99d3d6)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

