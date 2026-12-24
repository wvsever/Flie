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
  "seconds": 10.8,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-eb601678-d742-4ee6-b884-3bcf25dc8a11

- inputSha256: `4769f3a9068cefac083d8d8d98fcde85f462a26f892336e7c44f7c999eca2f72`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-c102da4addf8965aeeecc3d4 (context), royal-decree-2001-01-25/p-8223994ab218d6a347a74ffe (cited), royal-decree-2001-01-25/p-82e001d2f840f07d46047a4c (cited), royal-decree-2001-01-25/p-0b47b8d2936ffbaf6b226cc4 (context), royal-decree-2001-01-25/p-5276170001d49793ec39ac4d (cited), royal-decree-2001-01-25/p-2508d05341e3fad7107fc743 (cited), royal-decree-2001-01-25/p-f11a9dd4aa60c311d85790ad (context), royal-decree-2001-01-25/p-fda5297d4e5befc15e6e61c9 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb601678-d742-4ee6-b884-3bcf25dc8a11","kind":"obligation","title":"Royal decree of 25 January 2001 arts. 4sexies and 11: the design coordinator draws up the safety and health plan with the design choices and the critical phases for the realisation coordinator's presence, adapts it to design changes, passes relevant parts to the parties, in section II (art. 4sexies, 4°) has them warned in writing of breaches of the general prevention principles, advises the principals on whether bidders' documents match the plan, keeps the post-intervention file (and in section III the coordination journal) and hands them over","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"1° hij stelt het veiligheids- en gezondheidsplan op en neemt er de keuzen, bedoeld in artikel 17 van de wet in op,"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"4° hij zorgt ervoor dat de betrokkenen schriftelijk in kennis worden gesteld van hun eventuele gedragingen,"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"5° hij adviseert de opdrachtgevers inzake de overeenstemming van het document gevoegd bij de offertes,"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"6° hij opent het postinterventiedossier, houdt het bij en vult het aan;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"7° hij draagt het veiligheids- en gezondheidsplan, het eventuele coördinatiedagboek en het"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"5° hij opent het coördinatiedagboek en postinterventiedossier, houdt ze bij en vult ze aan (...); <KB 2005-01-"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"aan de (opdrachtgevers) en stelt die overdracht en het einde van het ontwerp van bouwwerk vast in het"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-82e001d2f840f07d46047a4c","quote":"coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 4sexies, 7°."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-2508d05341e3fad7107fc743","quote":"Art. 12. De opdracht van de coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 11, 6°."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-8223994ab218d6a347a74ffe","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005>"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-5276170001d49793ec39ac4d","quote":"<KB 2005-01-\n19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Design coordinator (section II: art. 4sexies; section III: art. 11), in addition to the tasks of Welfare Act art. 18.","evidenceIds":["e1","e7"]},"action":{"text":"Draws up the safety and health plan with the choices of Welfare Act art. 17 and the critical phases where the realisation coordinator must at least be on site; adapts the plan to every design change; passes the relevant parts to the intervening parties.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Section II only (art. 4sexies, 4°): ensures the persons concerned are notified in writing of conduct, acts, choices or omissions contrary to the general prevention principles, and may use a coordination journal for that; the task list of art. 11 (section III) has no matching item.","evidenceIds":["e3"]},{"text":"Advises the principals whether the document bidders attach under art. 30 matches the plan and notifies them of mismatches.","evidenceIds":["e4"]},{"text":"Opens, keeps and completes the post-intervention file, and in section III also the coordination journal.","evidenceIds":["e5","e7"]}],"timing":[{"text":"At the end of the design, hands the plan, the (possible) coordination journal and the post-intervention file to the principals and records that handover and the end of the design in writing (section III: in the journal and a separate document); the assignment ends with that handover (arts. 4septies and 12).","evidenceIds":["e6","e8","e10","e11"]}],"limitations":["Research package rq-6fc1b2c30e27a3a1e583b530f36179d0 (royal-decree-2001-01-25). Assigned passages p-8223994ab218d6a347a74ffe (art. 4sexies) and p-5276170001d49793ec39ac4d (art. 11).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Welfare Act arts. 17 and 18 were not read for this proposition.","For Flie: relevant when a company bids with a document under art. 30 or receives plan extracts; Flie could store the received plan elements per site.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 4sexies, Art. 11, Art. 4septies, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-43dce3bf-977b-4631-8f50-42727891c458

- inputSha256: `169efa0e76e3e309049f491b986d411c92747216f3bb66fb796b910df0843aa4`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (context), royal-decree-2001-01-25/p-026431281fa996001641d1cb (cited), royal-decree-2001-01-25/p-54fa26480bc66b50e7469755 (cited), royal-decree-2001-01-25/p-7a604ce46ec271b73e270238 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43dce3bf-977b-4631-8f50-42727891c458","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 14: for roof work, general preventive measures against falls of workers, tools or other objects or materials are taken where needed to prevent risks or where height or slope exceed the values set in the general regulation (ARAB arts. 462, 434.7.1 and 434.9.1, values unknown here); where workers work on or near a roof or other surface of fragile material they could fall through, preventive measures stop them stepping on it by mistake or falling","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"14. Werken op het dak."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"14. a. Indien zulks nodig is om risico's te voorkomen of wanneer de hoogte of de helling de waarden"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"vastgesteld in de artikelen 462, 434.7.1 en 434.9.1. van het Algemeen Reglement voor de arbeidsbescherming"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"overschrijden, moeten algemeen preventieve maatregelen worden getroffen om te vermijden dat werknemers,"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"werktuigen of andere voorwerpen of materialen vallen."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"14. b. Indien werknemers moeten werken op of in de nabijheid van een dak of een ander oppervlak van"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"breekbaar materiaal waar men door kan vallen, moeten preventieve maatregelen worden getroffen om te"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-54fa26480bc66b50e7469755","quote":"voorkomen dat zij het oppervlak van breekbaar materiaal per vergissing betreden of ten val komen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e1"]},"action":{"text":"Take general preventive measures to prevent workers, tools or other objects or materials from falling (14.a).","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"Item 14.a is triggered where such measures are needed to prevent risks, or where the height or slope exceeds the values set in ARAB arts. 462, 434.7.1 and 434.9.1; these are alternative triggers. The ARAB values are not archived and whether those articles are still in force or were replaced by Codex provisions was not verified, so the numeric threshold is unknown.","evidenceIds":["e3","e4"]},{"text":"Where workers must work on or near a roof or other surface of fragile material through which they could fall, preventive measures are taken to prevent them stepping on the fragile surface by mistake or falling (14.b).","evidenceIds":["e7","e8","e9"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph); the Codex on well-being at work was not read here, so whether stricter rules prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II items 11 to 14; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-8ba1e07e-0714-4259-9d44-529196eefebc (annex III part B section II items 11 to 14), which two independent reviews found bundled requirements with different triggers; this record states item 14 and its own trigger. The original keeps its text and history.","Fragile roofs include asbestos-cement sheets; the asbestos rules for such roofs are in separate asbestos propositions. ARAB arts. 462, 434.7.1 and 434.9.1 were not read and are an unread source.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist, a photo note or the name of the competent supervising person as the company's own record; it must not present a completed checklist as compliance.","Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ba1e07e-0714-4259-9d44-529196eefebc","evidenceIds":["e3","e4","e5","e6","e7","e9"],"note":"Atomic successor: item 14 of annex III part B section II, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9

- inputSha256: `83a65eddd21897f657d1d86d6b8178fa7fdd663aa783a9900f3fd3269f28a19f`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (context), royal-decree-2001-01-25/p-026431281fa996001641d1cb (cited), royal-decree-2001-01-25/p-54fa26480bc66b50e7469755 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 12: metal and concrete structures and their parts, formwork, prefabricated elements and temporary props and shores are assembled or dismantled only under a competent person's supervision; adequate precautions protect workers against the fragility or temporary instability of a work; formwork, temporary props and shores are designed, calculated, installed and maintained to bear safely the loads they may be subjected to","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"12. Metaal- en betonconstructies, bekisting en zware prefabelementen."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"12. a. Metaal- en betonconstructies en hun onderdelen, bekistingen, prefabelementen of tijdelijke stutten en"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"schoren mogen slechts worden gemonteerd of gedemonteerd onder toezicht van een bevoegd persoon."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"12. b. Er moeten toereikende voorzorgsmaatregelen worden getroffen om de werknemers te beschermen"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"tegen gevaren die samenhangen met de breekbaarheid of de tijdelijke instabiliteit van een werk."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"12. c. Bekistingen, tijdelijke stutten en schoren moeten zodanig ontworpen, berekend, geïnstalleerd en"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"onderhouden worden dat zij zonder gevaar de spanning kunnen dragen waaraan zij kunnen blootstaan."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e1"]},"action":{"text":"Assemble or dismantle metal and concrete structures and their parts, formwork, prefabricated elements or temporary props and shores only under the supervision of a competent person (12.a).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Take adequate precautions to protect workers against dangers linked to the fragility or temporary instability of a work (12.b).","evidenceIds":["e5","e6"]},{"text":"Design, calculate, install and maintain formwork, temporary props and shores so that they can bear without danger the loads they may be subjected to (12.c).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph); the Codex on well-being at work was not read here, so whether stricter rules prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II items 11 to 14; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-8ba1e07e-0714-4259-9d44-529196eefebc (annex III part B section II items 11 to 14), which two independent reviews found bundled requirements with different triggers; this record states item 12 and its own trigger. The original keeps its text and history. Items 12.b and 12.c, missing from the original, are now stated.","Who is a 'competent person' is not defined in this item and is not determined here.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist, a photo note or the name of the competent supervising person as the company's own record; it must not present a completed checklist as compliance.","Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ba1e07e-0714-4259-9d44-529196eefebc","evidenceIds":["e3","e4"],"note":"Atomic successor: item 12 of annex III part B section II, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e

- inputSha256: `b988264ea7c1380b65270deddf8f94d3896fd1f7160b082564cb139efefae88b`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (context), royal-decree-2001-01-25/p-026431281fa996001641d1cb (cited), royal-decree-2001-01-25/p-54fa26480bc66b50e7469755 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 13: cofferdams and caissons are well constructed of suitable, sturdy and sufficiently resistant material and have adequate equipment for workers to reach safety if water or material enters; they are built, installed, altered or dismantled only under a competent person's supervision and regularly inspected by a competent person","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"13. a. Alle bouwkuipen en caissons moeten :"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"1° goed geconstrueerd zijn, met geschikt en stevig materiaal dat voldoende resistent is;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"2° voorzien zijn van een adequate uitrusting die de werknemers in staat stelt een veilig onderkomen te vinden"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"wanneer water of materiaal binnendringt."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"13. b. Een bouwkuip of caisson mag slechts worden gebouwd, geïnstalleerd, aangepast of gedemonteerd"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"onder toezicht van een bevoegd persoon."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"13. c. Alle bouwkuipen en caissons moeten regelmatig door een bevoegd persoon worden geïnspecteerd."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e1"]},"action":{"text":"Ensure every cofferdam and caisson is well constructed of suitable, sturdy and sufficiently resistant material and has adequate equipment enabling workers to reach safety if water or material enters (13.a).","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"A cofferdam or caisson is built, installed, altered or dismantled only under the supervision of a competent person (13.b).","evidenceIds":["e6","e7"]},{"text":"Every cofferdam and caisson is inspected regularly by a competent person (13.c); the interval is not set in this item.","evidenceIds":["e8"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph); the Codex on well-being at work was not read here, so whether stricter rules prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II items 11 to 14; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-8ba1e07e-0714-4259-9d44-529196eefebc (annex III part B section II items 11 to 14), which two independent reviews found bundled requirements with different triggers; this record states item 13 and its own trigger. The original keeps its text and history. Item 13.a, missing from the original, is now stated.","Who is a 'competent person' and how often 'regularly' is are not defined in this item and are not determined here.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist, a photo note or the name of the competent supervising person as the company's own record; it must not present a completed checklist as compliance.","Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ba1e07e-0714-4259-9d44-529196eefebc","evidenceIds":["e6","e8"],"note":"Atomic successor: item 13 of annex III part B section II, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12

- inputSha256: `47abdd3ececf5e481e7a54ae04d1d37c78e2a85850438fb1e9f8c8f81df5ab97`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (context), royal-decree-2001-01-25/p-026431281fa996001641d1cb (cited), royal-decree-2001-01-25/p-54fa26480bc66b50e7469755 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 11: where demolition of a building or structure may be dangerous, suitable precautions, methods and procedures are adopted and the work is planned and carried out only under the supervision of a competent person","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"11. Sloopwerkzaamheden."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"Indien de sloop van een gebouw of een werk gevaar kan opleveren :"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"1° moeten passende voorzorgen, methoden en procedures worden aanvaard;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-026431281fa996001641d1cb","quote":"2° mogen de werkzaamheden slechts worden gepland en uitgevoerd onder toezicht van een bevoegd persoon."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e1"]},"action":{"text":"Adopt suitable precautions, methods and procedures and plan and carry out the demolition only under the supervision of a competent person.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The demolition of a building or structure may present a danger; demolition that cannot present a danger does not trigger this item.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph); the Codex on well-being at work was not read here, so whether stricter rules prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II items 11 to 14; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-8ba1e07e-0714-4259-9d44-529196eefebc (annex III part B section II items 11 to 14), which two independent reviews found bundled requirements with different triggers; this record states item 11 and its own trigger. The original keeps its text and history.","Who is a 'competent person' is not defined in this item and is not determined here.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist, a photo note or the name of the competent supervising person as the company's own record; it must not present a completed checklist as compliance.","Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ba1e07e-0714-4259-9d44-529196eefebc","evidenceIds":["e3","e4","e5"],"note":"Atomic successor: item 11 of annex III part B section II, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23d3bf4f-f999-44a7-908f-6eab577b1162

- inputSha256: `ab799b2bdd33cfb9fc5864fe296e18d2dc45097689388c31b67aebc63ac464b6`
- dependencyDigests: `{"lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155": "5eb781a25407944c4c0eaa505216df38003b0c0477db1331de9ad70fa69a6c2b", "lk-79448326-cb1b-4a88-9693-aeafd60330cd": "100a1cdd4e32e8d6fcaac4a9312ed3e603e5f19ca51953cbf1cbb1059c1c93db"}`
- passages: constructiv-basic-safety-training-faq/p-002ba483f57e70266a91118a (context), constructiv-basic-safety-training-faq/p-e8b4a8341c0e538ea8017548 (cited), constructiv-basic-safety-training-faq/p-7c11a246032ae44f2024424d (cited), constructiv-basic-safety-training-faq/p-9639a5ea357a8d096b707564 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (cited), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (cited), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context), royal-decree-2001-01-25/p-b2a40388aa5d26d62593c74e (context), royal-decree-2001-01-25/p-2b0ced39872dcafd6ed0587d (context), royal-decree-2001-01-25/p-9cb2071bf41fe9e9ee327f83 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-34cdaf24face9d2c58c859b6 (cited), royal-decree-2001-01-25/p-4f77171c3a75f2a18bd8f873 (context), royal-decree-2001-01-25/p-4b469f829a0567f0f3901665 (context), royal-decree-2001-01-25/p-7c382cb9ff13a4bfe59dbd07 (cited), royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23d3bf4f-f999-44a7-908f-6eab577b1162","kind":"obligation","title":"Constructiv FAQ (guidance, not law): the fund reads the basic safety training of the royal decree on temporary or mobile sites as applying, beyond PC 124, to self-employed persons, foreign workers, trainees, working employers, pensioners working limited hours and drivers delivering to sites, on every site whatever its location or kind of work and even without a declaration of works, but not to workshop or plant staff while they do not work on a site; the binding decree limits this by its art. 2 scope, the 'works relating to the realisation of the structure' trigger of art. 50bis, § 1, the art. 50bis, § 2 presumptions and the art. 50septies EU exemption","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Les indépendants, ouvriers étrangers, stagiaires, ... qui n’appartiennent pas à la CP 124 doivent-ils également répondre à cette obligation de formation ?"},{"id":"e2","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"mais relèvent bien du champ d’application de l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Ces statuts sont donc également soumis à cette obligation."},{"id":"e3","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Aussi longtemps qu’il n’est pas question d’occupation sur le chantier, l’obligation de formation telle que définie dans l’AR chantiers temporaires ou mobiles ou dans la CCT du 12/05/2022"},{"id":"e4","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Les chauffeurs qui livrent des matériaux sur les chantiers temporaires ou mobiles ne doivent pas répondre à la CCT du 12 mai 2022"},{"id":"e5","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"ils doivent donc suivre la formation de base en sécurité (à moins qu’ils puissent recourir à l’une ou l’autre dispense)."},{"id":"e6","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Oui - L’emplacement du chantier et la nature des travaux n’ont aucune importance."},{"id":"e7","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"valent pour tous les chantiers, également ceux pour lesquels aucune déclaration de travaux n’est obligatoire."},{"id":"e8","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"les indépendants et les employeurs exerçant personnellement une activité manuelle professionnelle sur le chantier, suivent également la formation de base en sécurité"},{"id":"e9","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-7c11a246032ae44f2024424d","quote":"Oui, à moins qu’elles ne puissent recourir à l’une ou l’autre dispense."},{"id":"e13","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Un chantier temporaire ou mobile est un lieu où s'effectuent les travaux du bâtiment ou de génie civil tels que repris dans l'article 2 de l'AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles."},{"id":"e14","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Donc, si la centrale à béton temporaire se trouve sur un chantier"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"is elke aannemer ertoe gehouden aan zijn werknemers een"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie."},{"id":"e20","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-e8b4a8341c0e538ea8017548","quote":"Les personnes pensionnées qui travaillent un nombre limité d’heures sur un chantier temporaire ou mobile doivent-elles suivre la formation de base en sécurité ?"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-e5fae1dd03b7a050504d5ff7","quote":"Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e24","sourceId":"royal-decree-2001-01-25","passageId":"p-b9ec8569322046c04afae798","quote":"De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen."},{"id":"e30","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de"},{"id":"e31","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"§ 2. Dit besluit is niet van toepassing op :"},{"id":"e32","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"1° de boor- en winningswerkzaamheden in de winningsindustrieën;"},{"id":"e33","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties"},{"id":"e34","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken"},{"id":"e35","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;"},{"id":"e36","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de"},{"id":"e37","sourceId":"royal-decree-2001-01-25","passageId":"p-34cdaf24face9d2c58c859b6","quote":"De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°."},{"id":"e38","sourceId":"royal-decree-2001-01-25","passageId":"p-7c382cb9ff13a4bfe59dbd07","quote":"Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen."},{"id":"e39","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e40","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Per the FAQ: everyone working on a temporary or mobile site outside the PC 124 agreement, including self-employed persons, foreign workers, trainees, working employers, pensioners and delivery drivers; the binding duties are the contractor's for its workers (art. 50bis, lk-79448326-cb1b-4a88-9693-aeafd60330cd) and the self-employed persons' and working employers' own (art. 50sexies, lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155).","evidenceIds":["e1","e2","e8","e20","e9"]},"action":{"text":"Per the FAQ: these persons must follow the basic safety training (unless an exemption applies), because they fall within the royal decree of 25 January 2001 even though they are outside the PC 124 collective agreement.","evidenceIds":["e2","e5","e9"]},"conditions":[{"text":"Per the FAQ, a temporary or mobile site is any place where the building or civil-engineering works of art. 2 of the royal decree are carried out; location and kind of work do not matter, and the duty also applies to small jobs for private clients and to sites without a mandatory declaration of works.","evidenceIds":["e6","e7","e13"]},{"text":"Binding limit on the FAQ's 'location and kind of work do not matter': Scope of the royal decree (art. 2): temporary or mobile sites are the places where the building or civil-engineering works listed in art. 2, § 1 are carried out. The decree does not apply to (1°) drilling and extraction in the extractive industries, or (2°) the assembly of installations, in particular production, transformation, transport and treatment installations, and interventions on them, except utility-line works of § 1, 6° and works on foundations, concrete and masonry and load-bearing structures. For works carried out by a single contractor in an establishment where the client employs workers (§ 2, 3°), section VI, which contains arts. 50bis to 50septies, still applies.","evidenceIds":["e30","e31","e32","e33","e34","e35","e36","e37","e38"]},{"text":"Binding trigger: art. 50bis, § 1 imposes the contractor's training duty for carrying out works relating to the realisation of the structure on a temporary or mobile site.","evidenceIds":["e21","e11"]}],"exceptions":[{"text":"Binding presumptions (art. 50bis, § 2, extended to self-employed persons by art. 50sexies): a person is presumed to have the basic safety training with an attestation of other training giving the knowledge of § 1, or with at least five years' experience in the last ten years from work on a temporary or mobile site. These are the exemptions the FAQ's 'unless an exemption applies' refers to, together with the PC 124 agreement's own equivalences.","evidenceIds":["e22","e23","e24","e5","e9"]},{"text":"Royal decree, art. 50septies (binding): the training duties of art. 50bis, §§ 1 to 3 and art. 50sexies do not apply to employers established in another EU member state, for their workers and when they work on the site themselves, nor to self-employed persons established in another EU member state, if they can show that comparable basic-safety-training conditions set in another member state are met. The FAQ's mention of foreign workers is read subject to this exception.","evidenceIds":["e15","e16","e17","e18"]},{"text":"Per the FAQ, staff not employed on a site (workshop staff, concrete-plant operators) are outside the duty as long as they do not work on a site, but fall under it as soon as they do, for example at a temporary concrete plant on a site.","evidenceIds":["e3","e14"]},{"text":"Per the FAQ (the fund's reading): delivery drivers fall outside the PC 124 agreement but under the royal decree, unless an exemption applies. Whether delivery-only drivers carry out 'works relating to the realisation of the structure' (art. 50bis, § 1) is not stated in the decree's text.","evidenceIds":["e4","e5","e21"]}],"limitations":["Guidance, not law: FAQ of Constructiv, the construction sector's training fund (constructiv-basic-safety-training-faq, authority INSTRUCTION, French text as archived). It interprets the royal decree of 25 January 2001 on temporary or mobile sites (arts. 50bis to 50septies, inserted by the royal decree of 7 April 2023, in force 15 April 2023) and the PC 124 collective agreement of 12 May 2022 as amended on 14 September 2023 and 19 March 2026. Where the FAQ goes beyond the decree, the decree is the default and the FAQ is the fund's reading only. The page date and later changes were not verified.","The FPS Employment FAQ reads delivery drivers differently (in principle outside unless they directly apply or place the materials on the structure; lk-e23d3606-fbf6-4630-890a-5b1dbf79150e). The decree's text decides; neither guidance reading is binding, and the company settles its own practice with its advisor.","The FAQ answers that pensioners working a limited number of hours must follow the training unless an exemption applies; the decree has no age or hours threshold, which is consistent with that answer.","The PC 124 collective-agreement rules (equivalences, 8-hour sector training, one-month deadline, 10-year refresher with the 31 December 2035 transition) are covered by propositions on the PC 124 agreements (for example lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de, lk-a670ca14-5318-49a0-8a91-bf5046f3ce73 and lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209); the decree's deadlines and the 2023 transition are in lk-79448326-cb1b-4a88-9693-aeafd60330cd and lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155.","Relevance for Flie: a training or exemption record per person (employees and subcontractor staff) could support the company's own check before site assignment; an unavailable training or equivalence document is an unknown evidence state, not proof of non-compliance, and the worker check-in must not be blocked on it.","LR5 improvement 2026-12-15: created as a successor of lk-62a7f441-f130-46d8-b255-b67d4586673e after the initial reviews run-lr5-opus-w5-82fa-a and run-lr5-opus-w5-82fa-b (ATOMICITY, SCOPE, EXCEPTIONS); keeps the FAQ's scope reading as guidance, adds the binding art. 2, § 2 exclusions, the art. 50bis, § 1 trigger and the art. 50bis, § 2 presumptions from the archived decree, and replaces the earlier limitation that arts. 2 and 3 were not read.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-62a7f441-f130-46d8-b255-b67d4586673e","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e13","e14","e11","e15","e16","e17","e18"],"note":"The FAQ's scope reading taken out of the compound FAQ-and-decree record, with its original evidence."},{"type":"DEPENDS_ON","target":"lk-79448326-cb1b-4a88-9693-aeafd60330cd","evidenceIds":["e11","e21"],"note":"The FAQ interprets the contractor's art. 50bis duty recorded in the target."},{"type":"DEPENDS_ON","target":"lk-50e87ee2-b7b0-4bbf-8de3-dc7314b57155","evidenceIds":["e8","e24"],"note":"The FAQ's statements on self-employed persons and working employers interpret the art. 50sexies duty recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e39","e40"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 50bis, Art. 50septies, Art. 50sexies, Art. 2, Art. 43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9

- inputSha256: `5b3da5bb56f23e40c00f44296e84088661a13d4cc20f1d28a51ca3c0f84c6799`
- dependencyDigests: `{"lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01": "ef2f0971b4c46bd45277fe5acb4af1dccf785edbe4f43a401781ec568090d09d"}`
- passages: constructiv-basic-safety-training-faq/p-9639a5ea357a8d096b707564 (context), constructiv-basic-safety-training-faq/p-8a75b974740bac2f52a88dd3 (cited), constructiv-basic-safety-training-faq/p-e26860c9b4d1293d1d7579e4 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9","kind":"obligation","title":"Royal decree on temporary or mobile sites, art. 50bis § 3: the employer repeats basic safety training regularly unless it demonstrates current knowledge through training, information and practical experience; not for an employer established in another EU member state that shows comparable conditions of that state (art. 50septies)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-8a75b974740bac2f52a88dd3","quote":"La formation de base en sécurité est répétée à intervalles réguliers, sauf si l'employeur peut démontrer que les connaissances des employés restent à jour"},{"id":"e2","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-8a75b974740bac2f52a88dd3","quote":"Ces moments de formation ou d'information doivent être étayés par des documents écrits."},{"id":"e3","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-8a75b974740bac2f52a88dd3","quote":"(par exemple, des réunions de boîte à outils, d'autres formations en sécurité, journée de sécurité, etc.)"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"informatieverstrekking, en door praktijkervaring."},{"id":"e9","sourceId":"constructiv-basic-safety-training-faq","passageId":"p-8a75b974740bac2f52a88dd3","quote":"Le travailleur suit la formation de base en sécurité, si possible avant de commencer à travailler sur le chantier temporaire ou mobile, et en tout cas dans le mois suivant le début de ses activités."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"indien mogelijk vooraleer de"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"}],"actor":{"text":"Employer (contractor) of workers on temporary or mobile sites to whom art. 50bis applies (not an employer established in another EU member state, for its workers, that shows comparable basic-safety-training conditions set in that state: art. 50septies).","evidenceIds":["e1","e7","e17","e18","e19"]},"action":{"text":"Repeats basic safety training regularly unless the employer demonstrates current knowledge through regular or continuous training and information and practical experience.","evidenceIds":["e1","e7","e8"]},"exceptions":[{"text":"The employer can demonstrate current knowledge through training, information and practical experience; Constructiv FAQ describes written records and toolbox meetings as evidence, not an independently established statutory documentation duty.","evidenceIds":["e1","e2","e3","e7","e8"]},{"text":"Art. 50septies, first paragraph, 1° (inserted by the royal decree of 7 April 2023, in force 15 April 2023): the training obligations of art. 50bis, §§ 1 to 3, including this repetition, do not apply to an employer established in another EU member state, for its workers, that can show that comparable conditions on basic safety training for temporary or mobile sites set in that member state are met. The exemption as a whole is recorded in lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01.","evidenceIds":["e17","e18","e19","e20"]}],"timing":[{"text":"No fixed repetition interval: 'regular intervals' is not quantified. The initial-training deadline of art. 50bis, § 3, first paragraph (if possible before starting site work, in any case within one month) is a separate claim owned by lk-79448326-cb1b-4a88-9693-aeafd60330cd and is quoted here only as context.","evidenceIds":["e9","e10","e11"]}],"limitations":["Primary source: royal decree of 25 January 2001 on temporary or mobile construction sites (royal-decree-2001-01-25), archived consolidated Justel text (Gazette copy of 18 April 2023); arts. 50bis to 50septies were inserted by the royal decree of 7 April 2023, in force 15 April 2023 according to the archived annotation (e20). Amendments after that consolidation were not verified.","Guidance: FAQ of Constructiv, the construction sector's training fund (constructiv-basic-safety-training-faq, authority INSTRUCTION, French text as archived), used only for its reading that the training or information moments are documented in writing and for examples (toolbox meetings, safety days). Where the FAQ goes beyond the decree, treat it as the fund's reading only; the page date and later changes were not verified.","Sector context, not a condition of this duty: art. 50ter of the royal decree (passage p-17981b81b30bf843149fd866) leaves stricter sector or enterprise rules intact. The PC 124 refresher (agreement of 19 March 2026, declared generally binding by the royal decree of 3 September 2026) is a separate sector duty owned by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209 and lk-56637bd9-12f9-4482-8997-b5c8009cb75e; other PC 124 rules are in lk-d348cf00-8aaf-45e3-ba6d-e139c3ae12de and lk-a670ca14-5318-49a0-8a91-bf5046f3ce73.","The royal decree sets no fixed interval for the general repetition; \"regular intervals\" is not quantified in the archived text. The written-documentation requirement is the FAQ's reading of how the employer can show current knowledge.","Relevance for Flie: a dated record of toolbox meetings or safety briefings per worker, with attendance, could serve as the written evidence the FAQ mentions; this must stay an office feature and must not add steps to the worker check-in by default.","LR5 improvement 2026-12-11 (earlier pass): the PC 124 refresher was separated from this record and the title split the royal decree's duty from the FAQ's written-record reading.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Independent correction 2026-12-11 (GPT-6.2): revised research only; independent final-digest review required.","General regularity does not equal a universal ten-year interval; the ten-year refresher is a PC 124 rule only.","Unused sector FAQ and CAO citations were removed from this general refresher record; the dedicated sector records retain their own evidence.","LR5 improvement 2026-12-11: added the art. 50septies exemption for EU-established employers showing comparable conditions (e17 to e20) with a DEPENDS_ON edge to lk-b7ccb7bb, and narrowed the title and actor accordingly.","LR5 improvement 2026-12-11: removed the PC 124 'condition' and its evidence (art. 1 of the royal decree of 3 September 2026), which is not a prerequisite of this duty, rewrote stale limitations that cited removed evidence or framed the record as FAQ guidance, and turned the initial-training timing into a cross-reference to lk-79448326."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01","evidenceIds":["e17","e18","e19"],"note":"Art. 50septies disapplies art. 50bis, §§ 1 to 3 (which hold this repetition duty) for EU-established employers showing comparable conditions; the target records that exemption."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-15","evidenceIds":["e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 50bis, Art. 50septies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0be9b39d-674b-415a-b72e-474885f7e037

- inputSha256: `16713d66d65c781779c5f59567cfacbd5ab647393da6d1762eb606c1d93c4412`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (context), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (cited), royal-decree-2001-01-25/p-13934a10d437cce0182d8590 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0be9b39d-674b-415a-b72e-474885f7e037","kind":"obligation","title":"Royal decree of 25 January 2001 art. 51: where at least two contractors, self-employed included, are present at the same time or one after another on the same site, they cooperate in carrying out the well-being measures and, taking account of the nature of the activities, coordinate their actions to prevent and protect against occupational risks; contractors that are employers inform their workers and the workers' representatives of these risks and the prevention measures","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-690f0c25662182ebc683aafa","quote":"Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-690f0c25662182ebc683aafa","quote":"twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-690f0c25662182ebc683aafa","quote":"Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-690f0c25662182ebc683aafa","quote":"Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors, including self-employed persons, where at least two of them are present on the same site at the same time or one after another; the information duty binds those contractors that are employers.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Cooperate in carrying out the measures on the well-being of workers and, taking account of the nature of the activities, coordinate their actions to prevent and protect against occupational risks.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"At least two contractors, self-employed included, are present on the same site simultaneously or successively; with only one contractor this article is not triggered (the art. 52 duties still apply, see lk-07e85093-fcf1-4d76-a40d-89dca013610e).","evidenceIds":["e1","e2"]},{"text":"Contractors that are employers inform their respective workers and the workers' representatives of these risks and of the prevention measures.","evidenceIds":["e4"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25), arts. 51 and 52.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-61b4342b-bb88-41ed-b704-5e73ffdff50a (arts. 51 and 52), which two independent reviews found joined obligations with different triggers; this record states art. 51 only. The employers' information duty is kept here because it has the same trigger and concerns the same risks and measures.","Negative scenario: a site where one contractor works alone throughout does not trigger art. 51; whether a second contractor was or will be present is a fact Flie does not know and must not assume.","For Flie: no record is required by art. 51; the company's own site planning can show which other contractors it knows are on a site, as its own data and not as proof of coordination.","Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61b4342b-bb88-41ed-b704-5e73ffdff50a","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: art. 51, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 51."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-07e85093-fcf1-4d76-a40d-89dca013610e

- inputSha256: `e35344555fe8bb215b229f2e90015f6048956156d21768acee4615d1daf11234`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), royal-decree-2001-01-25/p-13934a10d437cce0182d8590 (cited), royal-decree-2001-01-25/p-7996d6411f0e7e7d78bcc1bd (cited), royal-decree-2001-01-25/p-81393696afd9cdaa8ab3ff8a (cited), royal-decree-2001-01-25/p-f3e364380466709d3a8f8caf (context), royal-decree-2001-01-25/p-7c382cb9ff13a4bfe59dbd07 (context), royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (cited), royal-decree-2001-01-25/p-b8ea87726c4f20cd0f5d49b5 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07e85093-fcf1-4d76-a40d-89dca013610e","kind":"obligation","title":"Royal decree of 25 January 2001 art. 52: every contractor on a temporary or mobile site, following the instructions, takes care of the safety and health of the other persons concerned and, when personally working on site, of its own; to that end it uses machines, tools, dangerous substances, means of transport and personal protective equipment correctly and stores the equipment after use, does not arbitrarily disable, change or move safety devices, immediately reports any situation reasonably considered a serious and immediate danger and any defect in protection systems to the realisation coordinator, the other contractors and the prevention services, and assists them as long as needed","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-13934a10d437cce0182d8590","quote":"Art. 52. § 1. De aannemers moeten, overeenkomstig de instructies die zij moeten raadplegen of die zij"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-13934a10d437cce0182d8590","quote":"ontvangen hebben, zorg dragen voor de veiligheid en de gezondheid van de andere betrokken personen, en,"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-13934a10d437cce0182d8590","quote":"indien zij persoonlijk een beroepsactiviteit op de bouwplaats uitoefenen, eveneens zorg dragen voor hun eigen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"§ 2. Daartoe moeten zij, overeenkomstig de instructies :"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"1° op de juiste wijze gebruik maken van machines, toestellen, gereedschappen, gevaarlijke stoffen,"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"2° op de juiste wijze gebruik maken van de persoonlijke beschermingsmiddelen die zij ter beschikking hebben en"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"die na gebruik weer opbergen;"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"3° de specifieke veiligheidsvoorzieningen van met name machines, toestellen, gereedschappen, installaties en"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"gebouwen niet willekeurig uitschakelen, veranderen of verplaatsen en deze veiligheidsvoorzieningen op de juiste"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"4° de coördinator-verwezenlijking, de andere aannemers en de diensten voor Preventie en Bescherming op het"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"werk, onmiddellijk op de hoogte stellen van elke werksituatie waarvan zij redelijkerwijs kunnen vermoeden dat ze"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"een ernstig en onmiddellijk gevaar voor de veiligheid of de gezondheid met zich meebrengt, evenals van elk"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"gebrek vastgesteld in de beschermingssystemen;"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"5° bijstand verlenen aan de coördinator-verwezenlijking, aan de verschillende aannemers en aan de diensten"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"6° bijstand verlenen aan de coördinator-verwezenlijking, aan de verschillende aannemers en aan de diensten"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-7996d6411f0e7e7d78bcc1bd","quote":"voor Preventie en Bescherming op het werk, zolang dat nodig is, om alle aannemers in staat te stellen ervoor te"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-81393696afd9cdaa8ab3ff8a","quote":"en de gezondheid binnen hun werkterrein."},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-fb79ae6eddbc42fb278404ff","quote":"Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-fb79ae6eddbc42fb278404ff","quote":"werken door één of meerdere aannemers worden uitgevoerd."},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Every contractor on a temporary or mobile site where works are carried out by one or more contractors (section VI, art. 44), self-employed contractors included as contractors; no minimum number of contractors applies.","evidenceIds":["e1","e18","e19"]},"action":{"text":"Following the instructions it must consult or has received, take care of the safety and health of the other persons concerned and, if it personally carries out a professional activity on the site, of its own safety and health.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Use machines, appliances, tools, dangerous substances, means of transport and other means correctly (§ 2, 1°), and use the personal protective equipment at its disposal correctly and store it after use (§ 2, 2°).","evidenceIds":["e4","e5","e6","e7"]},{"text":"Not arbitrarily disable, change or move the specific safety devices of machines, appliances, tools, installations and buildings, and use them correctly (§ 2, 3°).","evidenceIds":["e4","e8","e9"]},{"text":"Immediately inform the realisation coordinator, the other contractors and the prevention and protection services of any work situation it can reasonably consider to present a serious and immediate danger to safety or health, and of any defect found in protection systems (§ 2, 4°).","evidenceIds":["e4","e10","e11","e12","e13"]},{"text":"Assist the realisation coordinator, the other contractors and the prevention and protection services as long as needed so they can carry out their tasks and obligations (§ 2, 5°), and so that all contractors can ensure a safe working environment and working conditions within their area of work (§ 2, 6°).","evidenceIds":["e4","e14","e15","e16","e17"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25), arts. 51 and 52. Context passage p-fb79ae6eddbc42fb278404ff (art. 44).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-61b4342b-bb88-41ed-b704-5e73ffdff50a (arts. 51 and 52), which two independent reviews found presented these duties as conditions of the art. 51 cooperation duty; this record states art. 52 §§ 1-2 without the two-contractor condition and adds § 2, 2° storage and § 2, 6°.","Items 1° to 6° are kept in this record as the content of the § 1 care duty ('Daartoe'), not as separate obligations. Where a site has no realisation coordinator or no other contractor, the reporting and assistance items have no such addressee; the care, use and non-disabling duties still apply.","For Flie: a worker's or supervisor's 'report a danger' note on a site, visible to the office and, where the company chooses, exportable for the coordinator, could support the reporting duty; it is off by default on worker screens and is not an official notification.","Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-61b4342b-bb88-41ed-b704-5e73ffdff50a","evidenceIds":["e1","e2","e3","e4","e5","e6","e8","e10","e11","e12","e14"],"note":"Atomic successor: art. 52 §§ 1-2, taken from the passages of the compound original, with art. 44 and § 2, 6° added as context."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e20"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 52, Art. 44."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e6ceefdf-35d3-486c-952b-56b2733a9568

- inputSha256: `646b819e0b6d77391c3c3076867792885455bd2f321eea723858f1785143e162`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-d6b91f0492a224ec7ee81bcd (cited), royal-decree-2001-01-25/p-36c7df92215318a0b2340204 (cited), royal-decree-2001-01-25/p-df8652ef41956138a4bb6fbf (cited), royal-decree-2001-01-25/p-0fbf915404554cdec1ae1218 (cited), royal-decree-2001-01-25/p-60684b45f8974e2452cc1a65 (cited), royal-decree-2001-01-25/p-207fa7f94e3ae5553902f13a (cited), royal-decree-2001-01-25/p-5aae59c4d5fe83dc6b8132c1 (cited), royal-decree-2001-01-25/p-39bca72f7f93c4271247cd7c (context), royal-decree-2001-01-25/p-8e7bbdad53f129b938f3c216 (cited), royal-decree-2001-01-25/p-92952d5002751089d8aee3b3 (cited), royal-decree-2001-01-25/p-0cd93b461a2ff5fb15e5c8d6 (cited), royal-decree-2001-01-25/p-c558bdb11bcb0778b10aa0a2 (cited), royal-decree-2001-01-25/p-7ed07ca00a39d36340bd96da (cited), royal-decree-2001-01-25/p-50830b2bd800c31dfcc1a8db (cited), royal-decree-2001-01-25/p-26bab6f7ae781f263688144a (context), royal-decree-2001-01-25/p-8dc5a8e266dad7e6fb41da6b (context), royal-decree-2001-01-25/p-2b0ced39872dcafd6ed0587d (context), royal-decree-2001-01-25/p-9cb2071bf41fe9e9ee327f83 (cited), royal-decree-2001-01-25/p-6b6a8712294abc2b1d4bb171 (context), royal-decree-2001-01-25/p-110deb7337bec291ee8e9523 (context), royal-decree-2001-01-25/p-95ec3769217bc522e570ce5a (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6ceefdf-35d3-486c-952b-56b2733a9568","kind":"threshold","title":"Royal decree of 25 January 2001 arts. 56 to 60: coordinators on sites of 500 m² or more need relevant experience by diploma (art. 26 § 1 or § 2 sites: 2, 5 or 10 years; art. 26 § 3 sites: 1, 3 or 5 years), design or site-management experience according to the function, sufficient knowledge of site well-being rules and, on art. 26 § 1 or § 2 sites, a recognised specific course (level A where a coordination structure is required, level B otherwise; at least 150 or 80 hours), a prevention-adviser supplementary course together with a 30-hour 'aanvulling tot coördinator' module, or a recognised specific exam (also level A or B); architects whose training integrated all annex IV part B section I attainment targets and closed with an exam verifying them are equated with the level A course; for sites with only underground utility works, experience in those works suffices","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-36c7df92215318a0b2340204","quote":"1° twee jaar beroepservaring voor de houders van een diploma van ingenieur of een einddiploma van het hoger"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-36c7df92215318a0b2340204","quote":"2° vijf jaar beroepservaring voor de houders van een einddiploma van het hoger technisch onderwijs van het"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-36c7df92215318a0b2340204","quote":"3° tien jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-df8652ef41956138a4bb6fbf","quote":"1° één jaar beroepservaring voor de houders van één van de diploma's bedoeld in § 1, 1° en 2°;"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-df8652ef41956138a4bb6fbf","quote":"2° drie jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-df8652ef41956138a4bb6fbf","quote":"3° vijf jaar beroepservaring voor de houders van een diploma van het lager secundair onderwijs."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-0fbf915404554cdec1ae1218","quote":"2° voor de functie van coördinator-verwezenlijking : een beroepservaring in verband met de leiding van een"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"Het bewijs betreft een aanvullende vorming van het niveau A wanneer voor de bouwplaats een"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid en van het niveau B in de andere gevallen."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-5aae59c4d5fe83dc6b8132c1","quote":"2° het uurrooster van de module omvat ten minste 30 lesuren;"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-92952d5002751089d8aee3b3","quote":"c) het uurrooster van de cursus beslaat ten minste 150 uren, de tijd besteed aan de uitwerking van het"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-92952d5002751089d8aee3b3","quote":"b) het uurrooster van de cursussen beslaat ten minste 80 uren, de tijd besteed aan de uitwerking van het"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-7ed07ca00a39d36340bd96da","quote":"Art. 59. De in artikel 56 bedoelde personen moeten kunnen aantonen dat zij een voldoende kennis bezitten van"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-50830b2bd800c31dfcc1a8db","quote":"werken opgesomd in artikel 2, § 1, 1°, 2° en 6°, wanneer de tijdelijke of mobiele bouwplaats geen andere werken"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"of mobiele bouwplaats waarvoor een veiligheids- en gezondheidsplan vereist is, in toepassing van artikel 26, § 1"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-8e7bbdad53f129b938f3c216","quote":"§ 3. Om erkend te kunnen worden, voldoet de cursus van de specifieke aanvullende vorming voor"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"1° hetzij, met vrucht elk van de volgende vormingen beëindigd heeft :"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"Het bewijs betreft een aanvullende vorming van het eerste niveau wanneer voor de bouwplaats een"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"b) een erkende cursusmodule \" aanvulling tot coördinator \" bedoeld in § 2."},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-60684b45f8974e2452cc1a65","quote":"3° hetzij, geslaagd is in een erkend specifiek examen voor coördinatoren inzake veiligheid en gezondheid op de"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"1° graafwerken;"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-9cb2071bf41fe9e9ee327f83","quote":"2° grondwerken;"},{"id":"e24","sourceId":"royal-decree-2001-01-25","passageId":"p-207fa7f94e3ae5553902f13a","quote":"Het bewijs betreft een specifiek examen van het niveau A wanneer voor de bouwplaats een"},{"id":"e25","sourceId":"royal-decree-2001-01-25","passageId":"p-207fa7f94e3ae5553902f13a","quote":"coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid en van het niveau B in de andere gevallen."},{"id":"e26","sourceId":"royal-decree-2001-01-25","passageId":"p-92952d5002751089d8aee3b3","quote":"a) slechts de houders van één van de diploma's, bedoeld in artikel 56, § 1, 1°, worden tot de cursus toegelaten;"},{"id":"e27","sourceId":"royal-decree-2001-01-25","passageId":"p-0cd93b461a2ff5fb15e5c8d6","quote":"Voor de kandidaten waarvan de nuttige beroepservaring zich beperkt tot deze, bedoeld in artikel 60, heeft het"},{"id":"e28","sourceId":"royal-decree-2001-01-25","passageId":"p-0cd93b461a2ff5fb15e5c8d6","quote":"coördinatieproject uitsluitend betrekking op het in datzelfde artikel bedoelde type van werken. Deze beperking"},{"id":"e29","sourceId":"royal-decree-2001-01-25","passageId":"p-0cd93b461a2ff5fb15e5c8d6","quote":"wordt door de organisatoren ingeschreven op het bewijs dat de kandidaat de cursus met vrucht heeft gevolgd."},{"id":"e30","sourceId":"royal-decree-2001-01-25","passageId":"p-c558bdb11bcb0778b10aa0a2","quote":"(§ 8. Worden met de personen die het bewijs kunnen leveren met vrucht een erkende cursus van specifieke"},{"id":"e31","sourceId":"royal-decree-2001-01-25","passageId":"p-c558bdb11bcb0778b10aa0a2","quote":"aanvullende vorming van niveau A bedoeld in § 1, 2°, te hebben beëindigd, gelijkgesteld, de personen die het"},{"id":"e32","sourceId":"royal-decree-2001-01-25","passageId":"p-c558bdb11bcb0778b10aa0a2","quote":"bewijs kunnen leveren met succes een opleiding van architect te hebben gevolgd, waarin alle eindtermen bedoeld"},{"id":"e33","sourceId":"royal-decree-2001-01-25","passageId":"p-c558bdb11bcb0778b10aa0a2","quote":"in de bijlage IV, deel B, afdeling I, geïntegreerd zijn en die afgesloten wordt door een examen waarin de verificatie"},{"id":"e34","sourceId":"royal-decree-2001-01-25","passageId":"p-c558bdb11bcb0778b10aa0a2","quote":"dat zij in voldoende mate aan deze eindtermen beantwoorden geïntegreerd is.) <KB 2005-01-19/31, art. 37, 004;"},{"id":"e35","sourceId":"royal-decree-2001-01-25","passageId":"p-c558bdb11bcb0778b10aa0a2","quote":"<KB 2005-01-19/31, art. 37, 004;\nInwerkingtreding : 27-01-2005>"},{"id":"e36","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Persons who want to act as design or realisation coordinator on a site of 500 m² or more (section VII, subsection I).","evidenceIds":["e17"]},"action":{"text":"Can prove the required relevant professional experience and diplomas, design or engineering experience for design coordinators and site-management or works-follow-up experience for realisation coordinators, and sufficient knowledge of the rules and techniques on well-being on temporary or mobile sites.","evidenceIds":["e1","e7","e13"]},"conditions":[{"text":"On sites needing a safety and health plan under art. 26 § 1 or § 2: 2 years (engineer or long-type higher technical diploma), 5 years (short-type higher technical) or 10 years (upper secondary); and proof of one of three: both a recognised supplementary training course under the royal decree of 10 August 1978 (first level where a coordination structure is required under art. 37, second level otherwise) and a recognised 'aanvulling tot coördinator' module; or a recognised specific supplementary training course for coordinators (level A where a coordination structure is required under art. 37, level B otherwise); or a recognised specific exam for coordinators (level A where a coordination structure is required under art. 37, level B otherwise).","evidenceIds":["e1","e2","e3","e15","e8","e9","e18","e19","e20","e21","e24","e25"]},{"text":"On art. 26 § 3 sites: 1 year (higher diplomas), 3 years (upper secondary) or 5 years (lower secondary).","evidenceIds":["e4","e5","e6"]},{"text":"Recognised courses: the 'aanvulling tot coördinator' module has at least 30 lesson hours; the specific supplementary course has at least 150 hours at level A and 80 hours at level B, project and exam time excluded.","evidenceIds":["e10","e16","e11","e12"]},{"text":"Only holders of a diploma of art. 56 § 1, 1° (engineer or long-type higher technical education) are admitted to the level A specific course. For candidates whose relevant experience is limited to that of art. 60, the course's coordination project covers only that type of works and the organisers record this restriction on the certificate.","evidenceIds":["e26","e27","e28","e29"]}],"exceptions":[{"text":"Where the site has no works other than underground utility works (art. 2 § 1, 6°), relevant experience in each of excavation works, earthworks and the laying of utility lines (art. 2 § 1, 1°, 2° and 6°) suffices instead of the experience of art. 57.","evidenceIds":["e14","e22","e23"]},{"text":"Art. 58 § 8: persons who can prove that they successfully completed an architect's training in which all final attainment targets of annex IV, part B, section I are integrated and which is closed by an exam verifying that they sufficiently meet those targets are equated with persons who completed a recognised level A specific supplementary course (§ 1, 2°). Inserted by the royal decree of 19 January 2005, in force 27 January 2005 according to the Justel footnote.","evidenceIds":["e30","e31","e32","e33","e34"]}],"quantities":[{"text":"2/5/10 or 1/3/5 years of experience; 30, 80 or 150 hours of training.","evidenceIds":["e1","e2","e3","e4","e5","e6","e10","e11","e12"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned (arts. 56 and 58 in the first, arts. 59 and 60 in the second) passages p-36c7df92215318a0b2340204 and p-df8652ef41956138a4bb6fbf (art. 56), p-60684b45f8974e2452cc1a65 (art. 58 § 1), p-5aae59c4d5fe83dc6b8132c1 (§ 2), p-8e7bbdad53f129b938f3c216 and p-92952d5002751089d8aee3b3 (§ 3), p-7ed07ca00a39d36340bd96da (art. 59) and p-50830b2bd800c31dfcc1a8db (art. 60); context passages p-d6b91f0492a224ec7ee81bcd (art. 55) and p-0fbf915404554cdec1ae1218 (art. 57).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Organiser duties for exams and admission (art. 58 §§ 4-5, passages p-110deb7337bec291ee8e9523 and p-58b3c2e8628b6d076ba18e09) and the expired transitional rules of arts. 63-64 are not restated.","For Flie: relevant only if the company's own staff act as coordinators; a qualification record per person (diploma level, course level, certificate) could hold the proof as the company's own data.","Art. 62 (adjunct coordinators; § 2 lets years as adjunct replace the art. 56 § 1 experience) is recorded in lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, which has an EXCEPTION_TO edge to this record; it is not restated here.","LR5 improvement 2026-12-12: after two blind reviews (run-lr5-opus-w3-075e-a and -b), added the art. 58 § 8 equivalence of an architect's training with the level A course as an exception, the level A/B split of the specific exam, the admission restriction of the level A course and the art. 60 restriction recorded on the course certificate; the art. 62 adjunct route is referenced, not duplicated.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e35","e36"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 58, Art. 56, Art. 57, Art. 59, Art. 60, Art. 55, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22

- inputSha256: `564e1e86b963d0fb228099b4fe34da8f4aea8e81abc45e54893fae74e89eb437`
- dependencyDigests: `{"lk-e6ceefdf-35d3-486c-952b-56b2733a9568": "646b819e0b6d77391c3c3076867792885455bd2f321eea723858f1785143e162"}`
- passages: royal-decree-2001-01-25/p-26bab6f7ae781f263688144a (context), royal-decree-2001-01-25/p-2e1b8eddbbce43ae1fb570d9 (cited), royal-decree-2001-01-25/p-7d2aebdffb36deb7682291fa (cited), royal-decree-2001-01-25/p-3229828eb06091a7070d25c6 (context), royal-decree-2001-01-25/p-8dc5a8e266dad7e6fb41da6b (context), royal-decree-2001-01-25/p-d6b91f0492a224ec7ee81bcd (cited), royal-decree-2001-01-25/p-36c7df92215318a0b2340204 (context), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (context), royal-decree-2001-01-25/p-0f4606835126f87e9d3f74f4 (cited), royal-decree-2001-01-25/p-7092f955a5290a0809fe068b (context), royal-decree-2001-01-25/p-0e98fc6e754304c9ea7b8e16 (context), royal-decree-2001-01-25/p-471abab28fdb1cc188d0a930 (cited), royal-decree-2001-01-25/p-9f9e4f0e979d8de52f1c6fef (context), royal-decree-2001-01-25/p-b710cc6b390a169c526b72e5 (context), royal-decree-2001-01-25/p-63c7c0348ca4aa4489acd35d (cited), royal-decree-2001-01-25/p-4d9deb5d2b9167ced6f4fabe (context), royal-decree-2001-01-25/p-3d77d0624c7c5b29482aa6be (context), royal-decree-2001-01-25/p-e8766fc70822f688ad426252 (cited), royal-decree-2001-01-25/p-1c89fb9740f93ddd442484ba (context), royal-decree-2001-01-25/p-fe5b462100e76de2a78c8a2f (context), royal-decree-2001-01-25/p-e0d7bb72320a1928f7dde419 (cited), royal-decree-2001-01-25/p-3c00d35ecc1ad58212fc7ae8 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22","kind":"exception","title":"Royal decree of 25 January 2001 art. 62 (section VII, subsection I: sites of 500 m² or more, art. 55): by derogation from arts. 8 and 19, second paragraph, a person with a diploma of art. 56 § 1 who passed the recognised specific exam or completed a recognised course may assist a coordinator as adjunct under the coordinator's direction and responsibility (level A or first-level holders only assisting coordinators with such proof); after 2, 5 or 10 years as adjunct, by diploma, that experience replaces the art. 56 § 1 experience requirement for acting as design or realisation coordinator, without setting aside the other conditions for coordinators; whether the route also counts on smaller sites through the references to subsection I or to the art. 65ter § 1 persons in arts. 65ter § 1, 65quater § 1 and 65quinquies 1° is a reading, not settled by the text","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"op tijdelijke of mobiele bouwplaatsen een coördinator, onder zijn leiding en zijn verantwoordelijkheid, als adjunct"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"1° houder zijn van één van de diploma's bedoeld in artikel 56, § 1;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"2° geslaagd zijn in het in artikel 58, § 1, 3° bedoeld erkend specifiek examen voor coördinatoren inzake"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"uitsluitend coördinatoren bijstaan die eveneens houder zijn van één van deze bewijzen.)"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"1° twee jaar voor de houders van een in artikel 56, § 1, 1° bedoeld diploma;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"2° vijf jaar voor de houders van een in artikel 56, § 1, 2° bedoeld diploma;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"3° tien jaar voor de houders van een in artikel 56, § 1, 3° bedoeld diploma."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"coördinator-ontwerp of van coördinator-verwezenlijking uitoefenen, afhankelijk van de nuttige beroepservaring"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-7d2aebdffb36deb7682291fa","quote":"§ 2. In afwijking van de bepalingen van artikel 56, § 1, mogen de personen bedoeld in § 1 die een coördinator als"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-d6b91f0492a224ec7ee81bcd","quote":"oppervlakte gelijk aan of groter dan 500 m2."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"In afwijking van de bepalingen van de artikelen 8, tweede lid en 19, tweede lid, kunnen personen"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-471abab28fdb1cc188d0a930","quote":"Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-63c7c0348ca4aa4489acd35d","quote":"Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-e8766fc70822f688ad426252","quote":"van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"1° hetzij een persoon bedoeld in artikel 65ter, § 1;"},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-0f4606835126f87e9d3f74f4","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-2e1b8eddbbce43ae1fb570d9","quote":"<KB 2001-12-19/43, art.\n3, 002; Inwerkingtreding : 02-02-2002>"},{"id":"e21","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Persons assisting a coordinator as adjunct on sites covered by section VII, subsection I (total area of 500 m² or more, art. 55). Reading, not settled by the text: on smaller sites, art. 65ter § 1 (architect legally required) lets persons meeting the subsection I conditions, certification excepted, act as coordinator, and art. 65quater § 1 (no architect required; art. 26 § 1 works or the art. 26 § 2 size) and art. 65quinquies 1° (no architect required, no art. 26 § 1 works, below the art. 26 § 2 size) refer to the persons of art. 65ter § 1; the § 2 adjunct route to the coordinator function may therefore count on those sites too, while the § 1 adjunct permission itself follows less directly from those articles, which govern who exercises the coordinator function.","evidenceIds":["e1","e10","e11","e12","e13","e17","e18"]},"action":{"text":"By derogation from arts. 8 and 19, second paragraph (under which adjuncts of the design or realisation coordinator are subject to the same provisions as that coordinator), may assist a coordinator as adjunct, under the coordinator's direction and responsibility, if they hold a diploma of art. 56 § 1 and passed the recognised specific exam or completed a recognised supplementary or specific course.","evidenceIds":["e1","e2","e3","e14","e15","e16"]},"conditions":[{"text":"Adjuncts holding level A or first-level proof may only assist coordinators who hold one of those proofs too.","evidenceIds":["e4"]}],"timing":[{"text":"After 2 years (engineer or long-type higher diploma), 5 years (short-type higher technical) or 10 years (upper secondary) as adjunct, the person may act as design or realisation coordinator according to the relevant experience gained. This derogates only from art. 56 § 1 (diploma and experience); the other conditions for acting as coordinator still apply by their own terms, in particular the certification of art. 65 on sites of 500 m² or more (except art. 56 § 2 persons) and the refresher training of art. 65septies (see lk-cbc4dc49-e196-4c10-8347-bb454f255ce8).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned passages p-2e1b8eddbbce43ae1fb570d9 (art. 62 § 1) and p-7d2aebdffb36deb7682291fa (§ 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","For Flie: no direct feature; noted for completeness of the coordinator qualification rules.","Arts. 58, 65 and 65septies were not re-read for this record; their content is taken from lk-cbc4dc49-e196-4c10-8347-bb454f255ce8 and lk-e6ceefdf-35d3-486c-952b-56b2733a9568. Art. 65sexies is marked repealed in the archived copy; the archived Act of 9 May 2019 (construction-liability-insurance-act-2019) repeals it in art. 21, and its art. 3 makes professional liability insurance compulsory for safety and health coordinators (stated in lk-0e7bd236-9ef8-4412-b086-0ee2765d4a12), one of the other conditions that still apply by its own terms. § 1 (assisting as adjunct) and § 2 (adjunct experience as a route to the coordinator function) are kept in one record because § 2 applies only to the persons of § 1.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: stated the scope (subsection I, art. 55; art. 65ter § 1) and that § 2 derogates only from art. 56 § 1, so the other coordinator conditions (art. 65 certification, art. 65septies refresher training) still apply; the title no longer reads as a complete entitlement.","LR5 improvement 2026-12-11: after the final reviews run-lr5-opus-w2-finF2-a and -b, the scope is no longer a closed list: the reach to smaller sites through arts. 65ter § 1, 65quater § 1 and 65quinquies 1° is stated as a reading of the cross-references (arts. 65bis to 65quinquies re-read; subsection II covers sites under 500 m²); the § 1 derogation from arts. 8 and 19, second paragraph, is stated with quotes; an EXCEPTION_TO edge to the art. 56 § 1 record is added; the art. 65sexies limitation now points to the archived Act of 9 May 2019, arts. 3 and 21. No record states arts. 8 and 19 on their own, so no edge is added for them."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-e6ceefdf-35d3-486c-952b-56b2733a9568","evidenceIds":["e9"],"note":"Art. 62 § 2 opens 'In afwijking van de bepalingen van artikel 56, § 1'; the target states the art. 56 § 1 experience-by-diploma requirement."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e19","e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 65ter, Art. 65quater, Art. 65quinquies, Art. 62, Art. 55, Art. 8, Art. 19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9974d3ef-3a93-4e14-8b36-d91679397788

- inputSha256: `7367542a3180bd22c3add2212560cab8e379fbc5f9d4b4a68e33384012d5b8d6`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-8e8debbd1d1feb4b50acc372 (context), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (cited), royal-decree-2001-01-25/p-0f4606835126f87e9d3f74f4 (context), royal-decree-2001-01-25/p-3d77d0624c7c5b29482aa6be (context), royal-decree-2001-01-25/p-e8766fc70822f688ad426252 (cited), royal-decree-2001-01-25/p-1c89fb9740f93ddd442484ba (cited), royal-decree-2001-01-25/p-a003d1ebe94f0849bed275ce (cited), royal-decree-2001-01-25/p-fe5b462100e76de2a78c8a2f (cited), royal-decree-2001-01-25/p-e0d7bb72320a1928f7dde419 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9974d3ef-3a93-4e14-8b36-d91679397788","kind":"exception","title":"Royal decree of 25 January 2001 art. 65quater § 2: on sites under 500 m² for which an architect is not legally required and where art. 26 § 1 works are carried out or the art. 26 § 2 size is reached, by derogation from § 1 the natural person who leads one of the execution managements involved, or one of that person's employees, may act as design and realisation coordinator if the coordinator can prove at least 10 years' relevant experience in the art. 26 § 1 works concerned, at least 5 years leading a construction business or equivalent site experience, no final conviction, administrative fine or non-annulled stop order for well-being breaches in the relevant period, and a successfully completed course of at least 24 hours, and the execution management is on the list published by the FPS Directorate-General for supervision of well-being at work","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"kleiner dan 500 m2."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-e8766fc70822f688ad426252","quote":"tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is en waar"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-e8766fc70822f688ad426252","quote":"ofwel werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1, ofwel de omvang van de werkzaamheden"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-ontwerp en van coördinator-"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"verwezenlijking uitgeoefend worden door de natuurlijke persoon die één van de betrokken bouwdirecties belast"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"met de uitvoering leidt, of door één van zijn werknemers, indien aan de volgende voorwaarde voldaan is :"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"a) ten minste tien jaar nuttige beroepservaring bezitten inzake de soorten werken, bedoeld in artikel 26, § 1,"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"b) gedurende ten minste vijf jaar een onderneming hebben geleid die één of meer van de in artikel 2, § 1,"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"dit bewijs :"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"- hetzij, een definitief geworden veroordeling;"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"- hetzij, een administratieve geldboete;"},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-1c89fb9740f93ddd442484ba","quote":"- hetzij, een niet vernietigd bevel tot stopzetting der werken in toepassing van de bepalingen van artikel 3 van de"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-a003d1ebe94f0849bed275ce","quote":"beroepsopleiding, met gunstig gevolg hebben beëindigd, waarin gedurende ten minste 24 uur, de duur van het"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-a003d1ebe94f0849bed275ce","quote":"2° de bouwdirectie is opgenomen in een lijst die de Algemene Directie Toezicht op het Welzijn op het Werk"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-a003d1ebe94f0849bed275ce","quote":"Om in de lijst te worden opgenomen richten de aannemers een aanvraag tot de in vorig lid bedoelde Algemene"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-a003d1ebe94f0849bed275ce","quote":"De Algemene Directie plaatst een aannemer op de lijst na verificatie van de bewijsstukken en vaststelling dat aan"},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-fe5b462100e76de2a78c8a2f","quote":"dat hij aan één of meer van de voorwaarden niet langer beantwoordt."},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The natural person who leads one of the execution managements involved in the site (bouwdirectie belast met de uitvoering), or one of that person's employees.","evidenceIds":["e6","e7"]},"action":{"text":"May act as design coordinator and as realisation coordinator, by derogation from art. 65quater § 1, if the conditions are met.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"The site has a total area under 500 m² (art. 65bis), no architect is legally required, and either art. 26 § 1 works are carried out or the works reach the art. 26 § 2 size (art. 65quater § 1).","evidenceIds":["e1","e2","e3","e4"]},{"text":"The coordinator can prove at least 10 years of relevant professional experience in the kinds of art. 26 § 1 works coordinated, with knowledge of the execution and prevention techniques of the other works in the same assignment, and at least 5 years leading a business doing art. 2 § 1 works or equally long practical experience in leading or managing a site.","evidenceIds":["e8","e9"]},{"text":"During that 5-year period, or during the last five years on sites where the person acted as coordinator, no final conviction, administrative fine or non-annulled stop order for breaches of the well-being rules; for this condition the natural person of the employer also gives proof, besides the employee.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Successful completion of a further training in well-being at work or another vocational training of at least 24 hours, exam included, covering the legal rules, safety and health risks on sites, risk analysis and prevention measures, and the coordination instruments and practices.","evidenceIds":["e14"]},{"text":"The execution management is on the list that the Directorate-General for supervision of well-being at work publishes on the website of the FPS; a contractor applies with copies of all evidence, is listed after the Directorate-General has checked it, and is removed once it learns a condition is no longer met.","evidenceIds":["e15","e16","e17","e18"]}],"quantities":[{"text":"At least 10 years' works experience, at least 5 years leading a business or site, a course of at least 24 hours (exam included).","evidenceIds":["e8","e9","e14"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Passages p-913872b327d5a9814302c3ad (art. 65bis), p-e8766fc70822f688ad426252 (art. 65quater § 1), p-1c89fb9740f93ddd442484ba, p-a003d1ebe94f0849bed275ce and p-fe5b462100e76de2a78c8a2f (art. 65quater § 2).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states only the art. 65quater § 2 route (24-hour course and FPS list). The 12-hour attest route for the head of an execution management on the smallest non-architect sites is lk-a091a9d5-72be-41c8-9844-bd6c49afa97f (art. 65quinquies), and the use of these routes for the realisation coordinator only on architect-required sites is lk-81b5363c-e0cf-4976-b079-1c61381f098d (art. 65ter § 2). The original keeps its text and history.","Persons meeting this paragraph are also admitted on the smallest non-architect sites (art. 65quinquies, 2°). Negative scenario: on a site for which an architect is legally required, this route does not give access to the design coordinator function (art. 65ter § 1; art. 4bis, see lk-e5d9eab7-449f-447f-a8af-c59e57b88337).","Separate duties of every coordinator are not stated here: continuous refresher training (art. 65septies, lk-cbc4dc49-e196-4c10-8347-bb454f255ce8); art. 65sexies on liability insurance was repealed by the Act of 9 May 2019 according to the archived annotation, and that Act was not read.","The FPS list itself and its current content were not consulted.","For Flie: Flie could record which person coordinates a site and that person's list entry as the company's own data, never as a verified qualification.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3","evidenceIds":["e5","e6","e7","e8","e9","e14","e15"],"note":"Atomic successor: the art. 65quater § 2 qualification route."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 65bis, Art. 65quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a091a9d5-72be-41c8-9844-bd6c49afa97f

- inputSha256: `ea41010914e75d4efed28688247de021a6f643bfd17554b8b64c2e9ffbd13651`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-8e8debbd1d1feb4b50acc372 (context), royal-decree-2001-01-25/p-913872b327d5a9814302c3ad (cited), royal-decree-2001-01-25/p-0f4606835126f87e9d3f74f4 (context), royal-decree-2001-01-25/p-fe5b462100e76de2a78c8a2f (context), royal-decree-2001-01-25/p-e0d7bb72320a1928f7dde419 (cited), royal-decree-2001-01-25/p-3c00d35ecc1ad58212fc7ae8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a091a9d5-72be-41c8-9844-bd6c49afa97f","kind":"exception","title":"Royal decree of 25 January 2001 art. 65quinquies: on sites under 500 m² for which an architect is not legally required, where no art. 26 § 1 works are carried out and whose size is below the art. 26 § 2 size, the design and realisation coordinator may be a person meeting art. 65ter § 1, a person meeting art. 65quater § 2, or the person who leads one of the execution managements involved if that person can produce an attest generally accepted by the construction sector of a successfully completed training of at least 12 hours, exam included, on safety and health measures, techniques and rules on temporary or mobile sites","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"kleiner dan 500 m2."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is, waar geen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner is dan de omvang"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"1° hetzij een persoon bedoeld in artikel 65ter, § 1;"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"2° hetzij een persoon bedoeld in artikel 65quater, § 2;"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"3° hetzij de persoon die één van de betrokken bouwdirecties belast met de uitvoering leidt, op voorwaarde dat"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"hij in staat is om een attest voor te leggen dat algemeen door de bouwsector aanvaard wordt als bewijs dat hij"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d7bb72320a1928f7dde419","quote":"met gunstig gevolg een opleiding heeft beëindigd van ten minste 12 uur, de duur van het examen inbegrepen,"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-913872b327d5a9814302c3ad","quote":"<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>"}],"actor":{"text":"The person who leads one of the execution managements involved in the site (point 3°; the article does not name that person's employees for this route).","evidenceIds":["e7"]},"action":{"text":"May act as design coordinator and as realisation coordinator on these sites, as an alternative to a person meeting art. 65ter § 1 (1°) or art. 65quater § 2 (2°).","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"The site has a total area under 500 m² (art. 65bis), no architect is legally required, no art. 26 § 1 works are carried out and its size is below the art. 26 § 2 size.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The person can produce an attest, generally accepted by the construction sector, proving successful completion of a training of at least 12 hours, exam included, on safety and health measures, techniques and rules on temporary or mobile sites.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"A training of at least 12 hours, exam included.","evidenceIds":["e9"]}],"limitations":["Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Passage p-e0d7bb72320a1928f7dde419 (art. 65quinquies); context passage p-913872b327d5a9814302c3ad (art. 65bis).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states the art. 65quinquies route, which the original placed under 'exceptions' of the 24-hour route although it is a separate alternative; the 24-hour route is lk-9974d3ef-3a93-4e14-8b36-d91679397788. The original keeps its text and history.","Point 3° states only the attest condition; it names no experience, clean-record or listing condition. Which attests the construction sector generally accepts is not stated in the decree and was not researched. Kind 'exception': the article admits persons other than those of art. 65ter § 1.","Negative scenario: on a non-architect site where art. 26 § 1 works are carried out or the art. 26 § 2 size is reached, the 12-hour attest does not suffice; art. 65quater applies (lk-9974d3ef-3a93-4e14-8b36-d91679397788). On architect-required sites see lk-81b5363c-e0cf-4976-b079-1c61381f098d.","Separate duties of every coordinator are not stated here: continuous refresher training (art. 65septies, lk-cbc4dc49-e196-4c10-8347-bb454f255ce8); art. 65sexies on liability insurance was repealed by the Act of 9 May 2019 according to the archived annotation, and that Act was not read.","For Flie: Flie could record which person coordinates a site and that person's attest as the company's own data, never as a verified qualification.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-30f5b11f-ba0d-435c-9cec-645f1ed2b1e3","evidenceIds":["e3","e7","e8","e9"],"note":"Atomic successor: the art. 65quinquies route, including the 12-hour attest for the head of an execution management."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2005-01-27","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 65bis, Art. 65quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0785a505-3094-4340-92d2-c7e59897953d

- inputSha256: `7cf03c6700f58dfe237ee485d944fbd104d24267035ecd63d408d2d27fcad164`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (cited), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0785a505-3094-4340-92d2-c7e59897953d","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 2: energy distribution installations on site, especially those exposed to external influences, are regularly checked and maintained; installations present before works start are identified, checked and clearly marked; overhead power lines are routed outside the site or de-energised where possible, otherwise fences or warnings keep vehicles and installations away, and where vehicles must pass under the lines suitable warnings and protection are placed beneath them; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"2. a. Op de bouwplaats aanwezige installaties voor energiedistributie, met name die welke aan externe invloeden"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"blootstaan, dienen regelmatig te worden gecontroleerd en onderhouden."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"2. b. Installaties die al voor het begin van de werkzaamheden op de bouwplaats aanwezig waren dienen te"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"worden geïdentificeerd, gecontroleerd en duidelijk gekenmerkt."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"2. c. Wanneer er bovengrondse elektriciteitsleidingen zijn, dienen deze zoveel mogelijk hetzij buiten de"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"bouwplaats om te worden geleid, hetzij spanningloos te worden gemaakt."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"Indien dit niet mogelijk is, moeten er hekken of waarschuwingen worden geplaatst om voertuigen en installaties"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"Wanneer voertuigen op de bouwplaats onder elektriciteitsleidingen door moeten rijden, dienen passende"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"waarschuwingen en een bescherming onder deze draden te zijn aangebracht."},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e10"]},"action":{"text":"Regularly check and maintain the energy distribution installations present on site, in particular those exposed to external influences (2 a); identify, check and clearly mark installations already present before the works start (2 b); route overhead power lines outside the site or de-energise them as far as possible, and where that is not possible place fences or warnings to keep vehicles and installations away; where vehicles on site must pass under power lines, place suitable warnings and protection beneath the lines (2 c).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e12"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 12 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Many annex III items are detailed further in the Codex on well-being at work, which was not read for this proposition; whether and where its rules are the specific or stricter provisions that displace this item under art. 50 is not determined here.","LR5 improvement 2026-12-12: split from the compound record lk-daeb792d-d8f6-474e-926a-1242fb43da41, which two blind reviews (run-lr5-opus-w3-075e-a and -b) found joined annex III part B section II items 2, 3 and 10 and recorded items 2, 3 and 10 c-d as conditions of the excavation duty; this record states item 2 (energy distribution installations and overhead power lines) only; item 3 is lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f and item 10 is lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab. The original keeps its text and history.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-daeb792d-d8f6-474e-926a-1242fb43da41","evidenceIds":["e1"],"note":"Atomic successor: annex III part B section II item 2 (energy distribution installations and overhead power lines)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-206a6d91-2e08-4a6c-9072-6ef510dd5155

- inputSha256: `6b6bd1324727781dea1e95d2bc949205a67d0c2292d2f09b3c1a5e7b2a2fbf16`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (context), royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (cited), royal-decree-2001-01-25/p-f519b86564715c10bccb4358 (cited), royal-decree-2001-01-25/p-ce41d7961e53ed3187a6f99e (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-206a6d91-2e08-4a6c-9072-6ef510dd5155","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 4 (applied by contractors under art. 50): on temporary or mobile construction sites, a sufficient number of suitable fire-fighting means and, where needed, fire detectors and alarm systems are installed according to the site's characteristics, rooms, equipment, substances and maximum number of persons; they are regularly checked and maintained, with tests and drills at set times; and non-automatic fire-fighting equipment is easily accessible, easy to use and durably marked under the safety-signs rules","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-2ac04420af2993712dc95de3","quote":"4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"het maximale aantal personen dat aanwezig kan zijn, dient er een voldoende aantal passende"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"brandbestrijdingsmiddelen en voor zover nodig brandmelders en alarmsystemen te worden geplaatst."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"4. b. Deze brandbestrijdingsmiddelen, brandmelders en alarmsystemen dienen regelmatig te worden"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"gecontroleerd en onderhouden."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"Op gezette tijden moeten testen en relevante oefeningen plaatsvinden."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"4. c. De niet-automatische brandbestrijdingsmiddelen dienen gemakkelijk bereikbaar en te gebruiken te zijn."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"Zij dienen te worden voorzien van een markering in overeenstemming met de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-f519b86564715c10bccb4358","quote":"Deze markering dient duurzaam te zijn en op de daarvoor in aanmerking komende plaatsen te worden"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites within the scope of the royal decree: art. 50 has them apply the rules of annex III, to the extent that no specific or stricter rules adopted under the Welfare Act exist.","evidenceIds":["e10"]},"action":{"text":"Install a sufficient number of suitable fire-fighting means and, where needed, fire detectors and alarm systems (4 a); check and maintain them regularly, with tests and relevant drills at set times (4 b).","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"What is sufficient and needed depends on the characteristics of the site, the dimensions and use of the rooms, the equipment present, the physical and chemical properties of the substances or materials present and the maximum number of persons who may be present (4 a).","evidenceIds":["e1","e2"]},{"text":"Non-automatic fire-fighting equipment is easily accessible and easy to use, and is marked in accordance with the rules on safety or health signs at work; the marking is durable and placed at appropriate points (4 c).","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"Checks and maintenance 'regularly'; tests and drills 'at set times'. The text sets no interval.","evidenceIds":["e4","e6"]}],"limitations":["Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. The index labels annex III mechanically as 'Art. 72'; the annex and item named in the title are the real ones.","Annex III applies as a minimum set, without prejudice to specific or stricter rules adopted under the Act of 4 August 1996 (art. 50). The 2017 Codex on well-being at work does not replace it for these sites: Codex title III.1 on workplaces states that it does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°; wellbeing-at-work-code-2017 passage p-aa0e03bae59da47b0a11d80b). Other Codex titles (for example on safety signs, which items 3 d and 4 c refer to) were not read for this proposition.","Not triggered: item 4 a requires detectors and alarm systems only 'voor zover nodig' (where needed); the text does not say when they are needed, and an unknown need is not a finding that none is required.","For Flie: these are physical site conditions, not records. Flie could at most offer an optional site checklist or a photo note for the office; it must not present a completed checklist as compliance.","LR5 improvement 2026-12-11: split from the compound record lk-0fb3477e-1155-485b-aac4-057b328f258f, which two independent reviews found joined four independently amendable annex III part A items (3 to 6) and stored items 4 to 6 as conditions of the escape-route duty. This record states item 4 (fire detection and fire-fighting, sub-items a to c) only, with all its sub-items as they read in the archived text; the original keeps its text, evidence and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fb3477e-1155-485b-aac4-057b328f258f","evidenceIds":["e3"],"note":"Atomic successor for annex III part A item 4 (fire detection and fire-fighting), which the original stored as a condition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab

- inputSha256: `4a72b217a1c07b5e4d327f1ab1ed7e94e17456e9c7fbee636dd5ce86bfbec4ff`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-a11fc943d23557ba34bcecac (context), royal-decree-2001-01-25/p-458f8b9a502300f9070207db (cited), royal-decree-2001-01-25/p-026431281fa996001641d1cb (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 10: in excavations, pits, underground works and tunnels suitable precautions are taken (shoring or sloping, prevention of falls of persons, materials or objects and of flooding, sufficient ventilation, means for workers to reach safety in case of fire, flooding or collapse); before earthworks start, measures are taken to detect and minimise the hazards of underground cables and other distribution systems; safe access routes into and out of the excavation are laid; spoil, materials and vehicles in use are kept at a safe distance, with fencing where appropriate; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"10. a. Bij een uitgraving, bouwput, ondergronds werk of tunnel moeten passende voorzorgsmaatregelen"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"1° door middel van passende stut- of taludwerkzaamheden;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"2° om gevaren in verband met het vallen van personen, materiaal of voorwerpen dan wel overstromingsgevaar"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"3° om te zorgen voor voldoende ventilatie op alle werkplekken zodat er een gezonde werkomgeving ontstaat"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"4° om de werknemers de gelegenheid te bieden om zich in geval van brand, overstroming of instorting in"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"10. b. Vóór het begin van de grondverzetwerkzaamheden moeten maatregelen worden getroffen om gevaren"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"in verband met ondergrondse kabels en andere distributiesystemen op te sporen en tot een minimum te"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"10. c. Er moeten veilige wegen naar en vanuit de uitgraving worden aangelegd."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"10. d. De uitgegraven aarde, het materiaal en de voertuigen die in gebruik zijn moeten op veilige afstand van de"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-458f8b9a502300f9070207db","quote":"uitgravingen worden gehouden; in voorkomend geval moet passend hekwerk worden geplaatst."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e11"]},"action":{"text":"In an excavation, pit, underground work or tunnel, take suitable precautions: by suitable shoring or sloping; to prevent hazards from falling persons, materials or objects and the hazard of flooding; to ensure sufficient ventilation at all workplaces for a healthy working environment that is not dangerous or harmful to the respiratory tract; and to allow workers to reach safety in case of fire, flooding or collapse (10 a). Lay safe routes into and out of the excavation (10 c), and keep excavated earth, materials and vehicles in use at a safe distance from excavations, placing suitable fencing where appropriate (10 d).","evidenceIds":["e1","e2","e3","e4","e5","e8","e9","e10"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e13"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e11","e12"]}],"timing":[{"text":"Before earthworks start, take measures to detect the hazards of underground cables and other distribution systems and keep them to a minimum (10 b).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 12 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","Many annex III items are detailed further in the Codex on well-being at work, which was not read for this proposition; whether and where its rules are the specific or stricter provisions that displace this item under art. 50 is not determined here.","How underground cables are detected in practice is governed by regional utility-information rules (for example KLIP in Flanders, PoWalCo/CICC in Wallonia), which were not read here; trenches deeper than 1.20 m are also art. 26 § 1 works.","For Flie: a work order for earthworks could carry an optional 'utility plans requested' reference and date entered by the office; Flie does not request or interpret utility plans.","LR5 improvement 2026-12-12: split from the compound record lk-daeb792d-d8f6-474e-926a-1242fb43da41, which two blind reviews (run-lr5-opus-w3-075e-a and -b) found joined annex III part B section II items 2, 3 and 10 and recorded items 2, 3 and 10 c-d as conditions of the excavation duty; this record states item 10 (excavations, pits, underground works, tunnels and earthworks) only; item 2 is lk-0785a505-3094-4340-92d2-c7e59897953d and item 3 is lk-9ea127fc-f29c-4c0c-9bd6-d8defdd7144f. The original keeps its text and history.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-daeb792d-d8f6-474e-926a-1242fb43da41","evidenceIds":["e1"],"note":"Atomic successor: annex III part B section II item 10 (excavations and earthworks)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e14"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-336edf1f-dca4-4b11-af05-86fd6f226ca4

- inputSha256: `7839dc818bbec751c7afb11babaca3dd672f71fbf0552d9a7c22267cb291987a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-36f0b898f680ba95dd56852c (context), royal-decree-2001-01-25/p-a00e75c1ec21c8c918c23483 (cited), royal-decree-2001-01-25/p-6edb3788e87485e275df4164 (cited), royal-decree-2001-01-25/p-89f0d91d81cd087e70755f09 (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-336edf1f-dca4-4b11-af05-86fd6f226ca4","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part B section II item 1: mobile or fixed workplaces at height or depth are solid and stable, taking into account the number of workers on them, the maximum load and its distribution, and external influences; supports that are not themselves stable are secured with suitable, safe fastenings against accidental or unintended movement; stability and strength are checked adequately, especially after any change of the height or depth of the workplace; contractors apply this under art. 50 where no specific or stricter rules exist","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"1. a. Hoger of lager gesitueerde mobiele of vaste werkplekken moeten stevig en stabiel zijn, waarbij rekening"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"- het aantal werknemers dat zich op een plek bevindt;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"- de maximale belasting en de verdeling daarvan;"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"- eventuele externe invloeden."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Indien de ondersteunende en de andere samenstellende delen van deze werkplekken zelf niet stabiel zijn, moet"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"men voor stabiliteit zorgen door middel van geschikte, veilige bevestigingsmiddelen ten einde een toevallige of"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"De stabiliteit en de stevigheid moeten adequaat en vooral na een eventuele wijziging van de hoogte of van de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-6edb3788e87485e275df4164","quote":"diepte van de werkplek worden gecontroleerd."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"bepalingen zijn die zijn vastgesteld in uitvoering van de wet."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-a00e75c1ec21c8c918c23483","quote":"Afdeling II. - Werkplekken in de open lucht op bouwplaatsen."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors on temporary or mobile construction sites, which apply annex III under art. 50.","evidenceIds":["e9"]},"action":{"text":"Ensure mobile or fixed workplaces at height or depth are solid and stable, taking into account the number of workers on them, the maximum load and its distribution, and external influences; where supports and other components are not themselves stable, secure stability with suitable, safe fastenings to prevent accidental or unintended movement of the workplace or its parts (1 a); and check stability and strength adequately (1 b).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The requirement is in annex III part B, section II, on outdoor workplaces on sites.","evidenceIds":["e11"]},{"text":"Annex III applies only to the extent that no specific or stricter provisions adopted in execution of the Welfare Act exist (art. 50, last paragraph).","evidenceIds":["e9","e10"]}],"timing":[{"text":"The check of stability and strength is made adequately and especially after any change of the height or depth of the workplace (1 b).","evidenceIds":["e7","e8"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part B section II (outdoor workplaces on sites); context passages p-fa36f16447307b86d6f1f33a (art. 50) and p-a00e75c1ec21c8c918c23483 (section heading).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 11 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-446a018b-a18f-4226-8710-36430a02d400, which two independent blind reviews (run-lr5-opus-w2-fbd0-a and -b) found joined separate rules; this record states item 1 (stability and strength) only; items 4, 5 and 6 are lk-3eca003a-87e8-4fe0-b436-8a10d6a9f26b, lk-6ed26500-df8b-4164-a5b5-24e739f8fb77, lk-b5294550-851e-4211-a693-d9bac83ce581 and lk-f1031c28-0f84-4790-9b09-c733f4a83f90. Item 1 a and the art. 50 subsidiarity as a condition were added. The original keeps its text and history.","Related, more detailed Codex rules on temporary work at height exist in other records and were not compared item by item: art. IV.5-2 (lk-f07901f4-cd33-49ca-a4f6-964a92526589), annex IX.1-2 on collective protection where the fall exceeds 2 m (lk-42f4a2af-009f-456c-91d1-776784daf316), art. IV.5-5 on ladders (lk-ad345cba-c673-4882-a729-e21f08709886), arts. IV.5-8 and IV.5-10 (lk-7ad136b6-121c-47f0-b4af-8f47782e0f1e), art. IV.5-11 (lk-487c535e-9dba-4308-a985-84e8373f5404), art. IV.5-13 (lk-8b8bc9ce-b8a8-48f9-ae12-21b2b6e63efc) and art. IV.5-15 (lk-1bd810b9-2e18-4806-bb5e-09238ad94274). Whether and where they are the specific or stricter provisions that displace this item under art. 50 is not determined here.","Research proposition, not formally reviewed; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-446a018b-a18f-4226-8710-36430a02d400","evidenceIds":["e7","e8"],"note":"Atomic successor: annex III part B section II item 1 (stability and strength of workplaces)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2001-01-25 p-c102da4addf8965aeeecc3d4 (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
§ 4. Het document bedoeld in § 1, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-ontwerp;
2° de tijd die de coördinator-ontwerp en zijn eventuele medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-8223994ab218d6a347a74ffe (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 4sexies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> Naast de uitvoering van
de opdrachten bedoeld in artikel 18 van de wet is de coördinator-ontwerp, inzonderheid, belast met de volgende
taken :
1° hij stelt het veiligheids- en gezondheidsplan op en neemt er de keuzen, bedoeld in artikel 17 van de wet in op,
alsook de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten minste
op de bouwplaats aanwezig moet zijn;
2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;
3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen
voorzover deze elementen hen betreffen;
4° hij zorgt ervoor dat de betrokkenen schriftelijk in kennis worden gesteld van hun eventuele gedragingen,
handelingen, keuzen of nalatigheden die in strijd zijn met de algemene preventieprincipes; daartoe mag hij ook
een coördinatiedagboek aanwenden;
5° hij adviseert de opdrachtgevers inzake de overeenstemming van het document gevoegd bij de offertes,
bedoeld in artikel 30, tweede lid, 1°, met het veiligheids- en gezondheidsplan en stelt hen in kennis van eventuele
niet-overeenstemmingen;
6° hij opent het postinterventiedossier, houdt het bij en vult het aan;
7° hij draagt het veiligheids- en gezondheidsplan, het eventuele coördinatiedagboek en het
postinterventiedossier over aan de opdrachtgevers en stelt die overdracht en het einde van het ontwerp van
bouwwerk schriftelijk vast.
```

### royal-decree-2001-01-25 p-82e001d2f840f07d46047a4c (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 4septies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De opdracht van de
coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 4sexies, 7°.
Onderafdeling II.De coördinatie van de verwezenlijking van het bouwwerk
```

### royal-decree-2001-01-25 p-0b47b8d2936ffbaf6b226cc4 (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
§ 3. Het document bedoeld in artikel 9, tweede lid, bepaalt bovendien nader :
1° in voorkomend geval, het aantal adjuncten van de coördinator-ontwerp en de wijze waarop zij worden
aangesteld;
2° in voorkomend geval, de medewerkers, lokalen en arbeidsmiddelen, die ter beschikking gesteld worden van
de coördinator-ontwerp;
3° de tijd die de coördinator-ontwerp en zijn eventuele adjuncten en medewerkers voor het vervullen van de
coördinatieopdracht ter beschikking gesteld wordt.
```

### royal-decree-2001-01-25 p-5276170001d49793ec39ac4d (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 11. Naast de uitvoering van de opdrachten bedoeld in artikel 18 van de wet is de coördinator-ontwerp,
inzonderheid, belast met de volgende taken :
1° hij stelt het veiligheids- en gezondheidsplan op, (en neemt er de keuzen, bedoeld in artikel 17 van de wet in
op, alsook de voor de veiligheid en de gezondheid kritieke fasen waarop de coördinator-verwezenlijking ten
minste op de bouwplaats aanwezig moet zijn); <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-01-
2005>
2° hij past het veiligheids- en gezondheidsplan aan aan elke wijziging aangebracht aan het ontwerp;
3° hij maakt de elementen uit het veiligheids- en gezondheidsplan over aan de tussenkomende partijen voor
zover deze elementen hen betreffen;
4° hij adviseert de (opdrachtgevers) inzake de overeenstemming van het document gevoegd bij de offertes,
bedoeld in artikel 30, tweede lid, 1°, met het veiligheids- en gezondheidsplan en stelt hen in kennis van eventuele
niet-overeenstemmingen; <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>
5° hij opent het coördinatiedagboek en postinterventiedossier, houdt ze bij en vult ze aan (...); <KB 2005-01-
19/31, art. 10, 004; Inwerkingtreding : 27-01-2005>
6° hij draagt het veiligheids- en gezondheidsplan, het coördinatiedagboek en het postinterventiedossier over
aan de (opdrachtgevers) en stelt die overdracht en het einde van het ontwerp van bouwwerk vast in het
coördinatiedagboek en in een afzonderlijk document. <KB 2005-01-19/31, art. 10, 004; Inwerkingtreding : 27-
01-2005>
```

### royal-decree-2001-01-25 p-2508d05341e3fad7107fc743 (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 12. De opdracht van de coördinator-ontwerp wordt beëindigd door de overdracht bedoeld in artikel 11, 6°.
Onderafdeling II. - De coördinatie van de verwezenlijking van het bouwwerk.
```

### royal-decree-2001-01-25 p-f11a9dd4aa60c311d85790ad (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 4octies. <Ingevoegd bij KB 2005-01-19/31, art. 3; Inwerkingtreding : 27-01-2005> De coördinatie,
uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de verwezenlijking van het bouwwerk
niet verder gezet, wanneer alle werken door één enkele aannemer worden uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### royal-decree-2001-01-25 p-fda5297d4e5befc15e6e61c9 (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11)

```text
Art. 13. De coördinatie, uitgevoerd in de loop van het ontwerp van het bouwwerk, wordt tijdens de
verwezenlijking van het bouwwerk niet verdergezet, wanneer alle werken door één enkele aannemer worden
uitgevoerd.
In dit geval passen de opdrachtgever en de aannemer de voorschriften van de artikelen 42 en 43 toe.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11, lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-0be9b39d-674b-415a-b72e-474885f7e037, lk-07e85093-fcf1-4d76-a40d-89dca013610e, lk-e6ceefdf-35d3-486c-952b-56b2733a9568, lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-0785a505-3094-4340-92d2-c7e59897953d, lk-206a6d91-2e08-4a6c-9072-6ef510dd5155, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-eb601678-d742-4ee6-b884-3bcf25dc8a11, lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-0be9b39d-674b-415a-b72e-474885f7e037, lk-07e85093-fcf1-4d76-a40d-89dca013610e, lk-e6ceefdf-35d3-486c-952b-56b2733a9568, lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-0785a505-3094-4340-92d2-c7e59897953d, lk-206a6d91-2e08-4a6c-9072-6ef510dd5155, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-0785a505-3094-4340-92d2-c7e59897953d, lk-206a6d91-2e08-4a6c-9072-6ef510dd5155, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-0785a505-3094-4340-92d2-c7e59897953d, lk-206a6d91-2e08-4a6c-9072-6ef510dd5155, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (cited by lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-0785a505-3094-4340-92d2-c7e59897953d, lk-206a6d91-2e08-4a6c-9072-6ef510dd5155, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-458f8b9a502300f9070207db (cited by lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab)

```text
4° worden bediend door werknemers die hiervoor speciaal zijn opgeleid.
9. b. Installaties en toestellen onder druk moeten, overeenkomstig de vigerende wetsvoorschriften, regelmatig
worden nagekeken en aan tests en controles worden onderworpen.
10. Uitgravingen, bouwputten, ondergrondse werkzaamheden, tunnels, grondverzetwerkzaamheden.
10. a. Bij een uitgraving, bouwput, ondergronds werk of tunnel moeten passende voorzorgsmaatregelen
worden genomen :
1° door middel van passende stut- of taludwerkzaamheden;
Pagina 33 van 37 Copyright Belgisch S taatsblad 18-04-2023
2° om gevaren in verband met het vallen van personen, materiaal of voorwerpen dan wel overstromingsgevaar
te voorkomen;
3° om te zorgen voor voldoende ventilatie op alle werkplekken zodat er een gezonde werkomgeving ontstaat
die niet gevaarlijk of schadelijk is voor de luchtwegen;
4° om de werknemers de gelegenheid te bieden om zich in geval van brand, overstroming of instorting in
veiligheid te brengen.
10. b. Vóór het begin van de grondverzetwerkzaamheden moeten maatregelen worden getroffen om gevaren
in verband met ondergrondse kabels en andere distributiesystemen op te sporen en tot een minimum te
beperken.
10. c. Er moeten veilige wegen naar en vanuit de uitgraving worden aangelegd.
10. d. De uitgegraven aarde, het materiaal en de voertuigen die in gebruik zijn moeten op veilige afstand van de
uitgravingen worden gehouden; in voorkomend geval moet passend hekwerk worden geplaatst.
```

### royal-decree-2001-01-25 p-026431281fa996001641d1cb (cited by lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab)

```text
11. Sloopwerkzaamheden.
Indien de sloop van een gebouw of een werk gevaar kan opleveren :
1° moeten passende voorzorgen, methoden en procedures worden aanvaard;
2° mogen de werkzaamheden slechts worden gepland en uitgevoerd onder toezicht van een bevoegd persoon.
12. Metaal- en betonconstructies, bekisting en zware prefabelementen.
12. a. Metaal- en betonconstructies en hun onderdelen, bekistingen, prefabelementen of tijdelijke stutten en
schoren mogen slechts worden gemonteerd of gedemonteerd onder toezicht van een bevoegd persoon.
12. b. Er moeten toereikende voorzorgsmaatregelen worden getroffen om de werknemers te beschermen
tegen gevaren die samenhangen met de breekbaarheid of de tijdelijke instabiliteit van een werk.
12. c. Bekistingen, tijdelijke stutten en schoren moeten zodanig ontworpen, berekend, geïnstalleerd en
onderhouden worden dat zij zonder gevaar de spanning kunnen dragen waaraan zij kunnen blootstaan.
13. Bouwkuipen en caissons.
13. a. Alle bouwkuipen en caissons moeten :
1° goed geconstrueerd zijn, met geschikt en stevig materiaal dat voldoende resistent is;
2° voorzien zijn van een adequate uitrusting die de werknemers in staat stelt een veilig onderkomen te vinden
wanneer water of materiaal binnendringt.
13. b. Een bouwkuip of caisson mag slechts worden gebouwd, geïnstalleerd, aangepast of gedemonteerd
onder toezicht van een bevoegd persoon.
13. c. Alle bouwkuipen en caissons moeten regelmatig door een bevoegd persoon worden geïnspecteerd.
14. Werken op het dak.
```

### royal-decree-2001-01-25 p-54fa26480bc66b50e7469755 (cited by lk-43dce3bf-977b-4631-8f50-42727891c458, lk-82a5feaa-b63f-4c3a-83a9-e346446c93e9, lk-9677e5d8-b1e2-4856-bcd3-2777ec136f2e, lk-f0c31c35-c34d-4ff5-b559-e647bb1abc12)

```text
14. a. Indien zulks nodig is om risico's te voorkomen of wanneer de hoogte of de helling de waarden
vastgesteld in de artikelen 462, 434.7.1 en 434.9.1. van het Algemeen Reglement voor de arbeidsbescherming
overschrijden, moeten algemeen preventieve maatregelen worden getroffen om te vermijden dat werknemers,
werktuigen of andere voorwerpen of materialen vallen.
14. b. Indien werknemers moeten werken op of in de nabijheid van een dak of een ander oppervlak van
breekbaar materiaal waar men door kan vallen, moeten preventieve maatregelen worden getroffen om te
voorkomen dat zij het oppervlak van breekbaar materiaal per vergissing betreden of ten val komen.
Art. N4.<KB 2001-12-19/43, art. 6, 002; Inwerkingtreding : 02-02-2002> Bijlage IV.
Deel A.
De inhoud van het programma van de erkende cursusmodule " aanvulling tot coördinator ", bedoeld in artikel
58, § 2.
1° Algemene en specifieke risico's betreffende het welzijn op het werk op de tijdelijke of mobiele bouwplaatsen
en de reglementering terzake.
2° Coördinatietechnieken.
3° De burgerrechtelijke aansprakelijkheid, de strafrechtelijke verantwoordelijkheid en de bevoegdheden van de
coördinator en van de andere tussenkomende partijen.
4° De algemene principes van de reglementeringen die een invloed kunnen hebben op de activiteiten op tijdelijke
of mobiele bouwplaatsen, andere dan de reglementeringen betreffende het welzijn van de werknemers bij het
uitoefenen van hun werk, inzonderheid :
- de wet van 24 december 1993 betreffende de overheidsopdrachten en sommige opdrachten voor aanneming
```

### royal-decree-2001-01-25 p-7a604ce46ec271b73e270238 (context by lk-43dce3bf-977b-4631-8f50-42727891c458)

```text
van werken, leveringen en diensten en haar uitvoeringsbesluiten;
- de reglementering betreffende de overeenkomsten en het opstellen van overeenkomsten;
- de reglementeringen betreffende de wegsignalisatie;
- de reglementeringen in verband met het leefmilieu.
Deel B.
De criteria waaraan de erkende cursus van de specifieke aanvullende vorming voor coördinatoren inzake
veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen, bedoeld in artikel 58, § 3 en het erkend
specifiek examen voor coördinatoren inzake veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen,
bedoeld in artikel 58, § 4, moeten voldoen.
Afdeling I. - De eindtermen.
Na het beëindigen van de cursus, moeten de kandidaten in staat zijn om of door te slagen in het specifiek
examen moeten zij bewezen hebben in staat te zijn om, inzonderheid :
- veiligheids- en gezondheidsanalyses uit te voeren van concepten en arbeidsmethoden en -situaties op de
bouwplaats, tijdens eventuele latere werken aan het bouwwerk en, in de mate dat zij de veiligheid en de
gezondheid op de bouwplaats kunnen beïnvloeden, nabij de bouwplaats, door de verschillende vormen van
Pagina 34 van 37 Copyright Belgisch S taatsblad 18-04-2023
risico's te identificeren en de preventiemaatregelen voor te stellen;
- de evolutie te kunnen volgen van het veiligheids- en gezondheidsniveau van installaties gedurende hun
aanwezigheid op de bouwplaats;
- het geheel van de risico's op de bouwplaats te kunnen beheren en in het bijzonder de residuele risico's die
```

### constructiv-basic-safety-training-faq p-002ba483f57e70266a91118a (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Contactez-nous
MyConstructiv
Avis important!
Incident de cybersécurité Constructiv
Meer info
Home
Bien-être
FAQ bien-être
FAQ Formation de base en ...
```

### constructiv-basic-safety-training-faq p-e8b4a8341c0e538ea8017548 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
FAQ Formation de base en sécurité
Plus à propos: Bien-être Formation
Champ d'Application
Qu'est-ce qu'un chantier temporaire ou mobile?
Un chantier temporaire ou mobile est un lieu où s'effectuent les travaux du bâtiment ou de génie civil tels que repris dans l'article 2 de l'AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Il s'agit de : 1° travaux d’excavation; 2° travaux de terrassement; 3° travaux de fondation et de renforcement; 4° travaux hydrauliques; 5° travaux de voirie; 6° pose de conduits utilitaires, notamment, des égouts, des conduits de gaz, des câbles électriques, et interventions sur ces conduits, précédées par d’autres travaux visés au présent paragraphe; 7° travaux de construction; 8° travaux de montage et démontage, notamment, d’éléments préfabriqués, de poutres et de colonnes; 9° travaux d’aménagement ou d’équipement; 10°travaux de transformation; 11°travaux de rénovation; 12°travaux de réparation; 13°travaux de démantèlement; 14°travaux de démolition; 15°travaux de maintenance; 16°travaux d’entretien, de peinture et de nettoyage; 17°travaux d’assainissement; 18°travaux de finition se rapportant à un ou plusieurs travaux visés aux points 1° à 17°.
Les indépendants, ouvriers étrangers, stagiaires, ... qui n’appartiennent pas à la CP 124 doivent-ils également répondre à cette obligation de formation ?
Ceux-ci ne relèvent pas du champ d’application de la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026), mais relèvent bien du champ d’application de l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles. Ces statuts sont donc également soumis à cette obligation.
Des ouvriers qui ne sont pas occupés sur des chantiers (p.ex. collaborateurs en atelier, opérateurs d’une centrale à béton, ...) doivent-ils également répondre à l’obligation de formation de base ?
Aussi longtemps qu’il n’est pas question d’occupation sur le chantier, l’obligation de formation telle que définie dans l’AR chantiers temporaires ou mobiles ou dans la CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) n’est pas d’application pour eux. Mais dès que cela change, ce n’est plus le cas. Donc, si la centrale à béton temporaire se trouve sur un chantier, qu’un collaborateur d’entrepôt est engagé pour des bricolages sur un chantier ou qu’une aide-ménagère vient aussi nettoyer des installations sanitaires sur un chantier, l’obligation est alors d’application.
NB Les chauffeurs qui livrent des matériaux sur les chantiers temporaires ou mobiles ne doivent pas répondre à la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) mais bien à l’AR du 25 janvier 2001 concernant les chantiers temporaires ou mobiles, ils doivent donc suivre la formation de base en sécurité (à moins qu’ils puissent recourir à l’une ou l’autre dispense).
L’obligation de formation et de recyclage vaut-elle également si l’on effectue uniquement des travaux (petits) chez des particuliers ?
Oui - L’emplacement du chantier et la nature des travaux n’ont aucune importance. L’AR Chantiers temporaires ou mobiles et la CCT du 12 mai 2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) valent pour tous les chantiers, également ceux pour lesquels aucune déclaration de travaux n’est obligatoire.
Le fait que la coordination est obligatoire sur un chantier a un impact sur le type de formation qui est possible mais l’obligation de formation et de recyclage est maintenue.
Quelle est la différence dans les possibilités de formation entre des chantiers avec coordination de la sécurité et des chantiers sans coordination de la sécurité?
La CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023 et du 19 mars 2026) prévoit une possibilité de suivre la formation en entreprise spécifiquement pour ceux qui effectuent des travaux sur des chantiers sans coordination de la sécurité (Constructiv - Coordination de la sécurité et de la santé). Etant donné que l’AR du 25 janvier 2001 ne prévoit pas cette possibilité et impose que les entrepreneurs veillent à ce que la formation et le recyclage soient suivis auprès d’organisateurs qui appliquent un système de contrôle de la qualité, il est préférable de suivre la formation et le recyclage en externe dans un centre de formation avec des instructeurs expérimentés ou il faut prévoir que les formations données en interne soient reconnues par Constructiv (Formations en entreprise FEE).
Dans ce cas, il faut utiliser le contenu de la formation développée par le secteur et celle-ci peut être donnée par une personne interne compétente (p.ex. le conseiller en prévention interne lorsque cela est possible). Contactez votre conseiller en formation régional (Constructiv - Régions) de Constructiv si vous souhaitez programmer une telle formation et un tel recyclage en entreprise.
NB Pour des entreprises qui ne veulent pas ou ne le peuvent pas, il existe toujours la possibilité (plus simple) de suivre la formation et le recyclage en externe qui appliquent un système de contrôle de la qualité dans un centre de formation avec des instructeurs expérimentés. Pour les personnes occupées sur les deux types de chantiers, il est nécessaire de suivre la formation et le recyclage en externe.
Un employeur qui collabore sur le chantier doit-il aussi être formé ?
Oui. Afin de préserver leur propre bien-être au travail ainsi que celui des autres personnes présentes sur le chantier temporaire ou mobile, les indépendants et les employeurs exerçant personnellement une activité manuelle professionnelle sur le chantier, suivent également la formation de base en sécurité et ils peuvent démontrer à tout moment que la formation qu’ils ont suivie répond aux objectifs visés à l’article 50bis, § 1er, alinéa 3. Les présomptions visées à l’article 50bis, § 2 s’appliquent également aux indépendants.
Les personnes pensionnées qui travaillent un nombre limité d’heures sur un chantier temporaire ou mobile doivent-elles suivre la formation de base en sécurité ?
```

### constructiv-basic-safety-training-faq p-7c11a246032ae44f2024424d (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Oui, à moins qu’elles ne puissent recourir à l’une ou l’autre dispense.
Quelle formation doit être suivie ?
Pour les ouvriers de la construction, il y a plusieurs formations qui entrent en ligne de compte. En premier lieu, il y a la formation sectorielle développée par Constructiv. En complément, les formations suivantes ont été reconnues comme équivalentes par le Comité de gestion de Constructiv Building on People.
B-VCA (VCA(*) Sécurité de base) / VOL-VCA / VIL-VCU
‘Sécurité pour les entrants dans le secteur’ / ‘Sécurité pour les nouveaux entrants’ (Constructiv)
Atelier Sécurité (en collaboration avec Construtec / ConstruFutur)
Module de sensibilisation à la sécurité sur chantier temporaire et mobile - Ateliers "Construction" (le FOREM)
Formation Opérateur fondations profondes (uniquement dans le cadre de la certification sectorielle de personnes)
Formation Monteur d’échafaudages - Aide-monteur (dans le cadre de la certification sectorielle de personnes)
Chauffeur de camion malaxeur & Opérateur de pompe à béton (dans le cadre de la certification sectorielle de personnes)
Conseiller en prévention - Niveau 1 / 2 / 3
Formations coordinateur de sécurité - Niveau A & B
Preuve d’attitude à la sécurité (VDAB)
Désamiantage base (32h) (Embuild Antwerpen / Tecnobouw)
“Klassewerk, veilig werk” (Act Now)
“Basis bouw - De bouwwereld, verleidelijk veilig” (ORA MANAGEMENT / ACADEMY)
Basisveiligheid in de bouw (NOA Trainings)
Basisveiligheid (i-Diverso)
Sécurité de base pour les ouvriers occupés aux travaux ferroviaires (NL) (Embuild)
CONSEIL: assurez-vous tout d’abord auprès de votre conseiller en formation (Constructiv - Régions) de Constructiv si la formation que vous souhaitez suivre entre en ligne de compte.
```

### constructiv-basic-safety-training-faq p-9639a5ea357a8d096b707564 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
(*) Voir l’interprétation concernant le VCA dans les FAQ du SPF Emploi, Travail et Concertation Sociale (chapitre ‘Formations équivalentes’) :
En résumé :
Formation VCA (8h) suivie et examen réussi (avec certificat): valable
Formation VCA (8h) suivie mais examen non réussi : pas valable (sauf si antérieur au 15.4.2023)
Examen réussi sans formation VCA : pas valable (sauf si antérieur au 15.4.2023)
Un recyclage doit êtrre suivi tous les 10 ans. Un nouveau diplôme VCA est également valable (voir plus bas)
Une formation ‘Travailler en hauteur en toute sécurité’ est-elle équivalente ?
Non, les modules connus dans le secteur pour (personne compétente) utilisateurs d’échafaudages et (personne compétente) monteurs d’échafaudages ‘Travailler en hauteur en toute sécurité modules 1, 2 ou 3’, n’entrent en aucun cas en ligne de compte.
Les travailleurs de la construction sont-ils soumis à l’obligation de suivre une formation de sécurité de base et un recyclage ?
Certains travailleurs y sont soumis, par exemple les entrants dans le secteur, les travailleurs ayant une expérience de moins de 5 ans dans le secteur de la construction dans les 10 dernières années ou encore les travailleurs qui n’ont pas suivi une formation de sécurité validée par Constructiv.
Lisez les détails de cette obligation repris dans la CCT du 12 mai 2022 ‘Formations à la sécurité de base’ (+ modification de la convention collective du 14 septembre 2023 et du 19 mars 2026) ou sur constructiv.be/fr/bien-etre/reglementation/cct-formation-de-base-a-la-securite/
Exemptions et équivalences, exceptions et comment les prouver/demander ?
Quelles formations, attestations et expérience précédentes peut-on invoquer pour être dispensé?
L’arrêté royal du 25 janvier 2001 concernant les chantiers temporaires ou mobiles prévoit 2 conditions qui permettent aux travailleurs d’être dispensés de la formation de base en sécurité :
Soit ils disposent d’une attestation qu’ils ont les connaissances requises en ayant suivi une autre formation
Soit ils peuvent démontrer qu’ils ont acquis une expérience relative à l’exécution des activités sur un chantier temporaire ou mobile d’au moins 5 ans dans les 10 dernières années
La CCT du 12/05/2022 (+ modification CCT du 14 septembre 2023) prévoit quelques possibilités pour les travailleurs de la CP 124:
Être en possession d’un certificat VCA en cours de validité et avoir suivi une formation de 8h;
Avoir suivi dans le passé une des formations équivalentes ;
Avoir suivi la formation à la sécurité de base du travail intérimaire dans la construction (16 h).
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9, lk-0be9b39d-674b-415a-b72e-474885f7e037)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9, lk-0be9b39d-674b-415a-b72e-474885f7e037, lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-b2a40388aa5d26d62593c74e (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 50quinquies. [1 De inhoud en de nadere regels betreffende de in artikel 50bis bedoelde
basisveiligheidsopleiding kunnen vastgesteld worden in een collectieve arbeidsovereenkomst die gesloten wordt
in elk paritair comité dat bevoegd is voor de werkgevers en werknemers die activiteiten uitvoeren op de
bouwplaats, waardoor zij vallen onder het ressort van dat paritair comité.
Zonder afbreuk te doen aan de bepaling van artikel 50bis, § 2, kan de in het eerste lid bedoelde collectieve
arbeidsovereenkomst de voorwaarden bepalen waaronder werknemers kunnen worden vrijgesteld van het
volgen van de basisveiligheidsopleiding, voor zover deze werknemers kunnen aantonen dat zij de door de
basisveiligheidsopleiding bedoelde kennis en vaardigheden op een andere wijze hebben verworven.
Indien de in het eerste lid bedoelde paritaire comités beschikken over een sectorale vormingsinstelling, kan
deze instelling belast worden met het organiseren en geven van deze basisveiligheidsopleiding
De vormingsinstellingen bedoeld in het derde lid zijn verplicht om ook zelfstandigen toe te laten tot de
basisveiligheidsopleiding die zij verstrekken.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-2b0ced39872dcafd6ed0587d (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werknemers en de daarmee gelijkgestelde
personen bedoeld in artikel 2, § 1, van de wet, evenals op de personen die betrokken zijn bij de werkzaamheden
betreffende tijdelijke of mobiele bouwplaatsen bedoeld in artikel 2, § 2, en artikel 14 van de wet.
```

### royal-decree-2001-01-25 p-9cb2071bf41fe9e9ee327f83 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
Art. 2. § 1. Dit besluit is van toepassing op de tijdelijke of mobiele bouwplaatsen, namelijk de plaatsen waar de
volgende bouwwerken of werken van burgerlijke bouwkunde worden uitgevoerd :
1° graafwerken;
2° grondwerken;
3° funderings- en verstevigingswerken;
4° waterbouwkundige werken;
5° wegenwerken;
6° plaatsing van nutsleidingen, inzonderheid, riolen, gasleidingen, elektriciteitskabels, en tussenkomsten op
deze leidingen, voorafgegaan door andere in deze paragraaf bedoelde werken;
7° bouwwerken;
8° montage en demontage van, inzonderheid, geprefabriceerde elementen, liggers en kolommen;
9° inrichtings- of uitrustingswerken;
10° verbouwingswerken;
11° vernieuwbouw;
12° herstellingswerken;
13° ontmantelingswerken;
14° sloopwerken;
15° instandhoudingswerken;
16° onderhouds-, schilder- en reinigingswerken;
17° saneringswerken;
```

### royal-decree-2001-01-25 p-6b6a8712294abc2b1d4bb171 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
18° afwerkingswerkzaamheden behorende bij één of meer werken bedoeld in de punten 1° tot 17°.
```

### royal-decree-2001-01-25 p-34cdaf24face9d2c58c859b6 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
§ 2. Dit besluit is niet van toepassing op :
1° de boor- en winningswerkzaamheden in de winningsindustrieën;
2° de montage van installaties, inzonderheid, productie-, transformatie-, transport- en behandelingsinstallaties
en de tussenkomsten op deze installaties, met uitzondering van de werken bedoeld in § 1, 6°, en van de werken
Pagina 3 van 37 Copyright Belgisch S taatsblad 18-04-2023
die betrekking hebben op de funderingen, op de beton- en de metselwerken en op de dragende structuren;
3° de werken bedoeld in § 1 die door één enkele aannemer worden uitgevoerd in een inrichting waar de
opdrachtgever werknemers tewerkstelt.
De bepalingen van afdeling VI zijn evenwel van toepassing op de werken bedoeld in het eerste lid, 3°.
```

### royal-decree-2001-01-25 p-4f77171c3a75f2a18bd8f873 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 3. Voor de toepassing van dit besluit, wordt verstaan onder :
1° "wet" : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun
werk;
2° "tussenkomende partij" : elke persoon bedoeld in artikel 14 van de wet, met uitzondering van de
werknemers;
3° "coördinator-ontwerp" : "coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het
ontwerp van het bouwwerk", bedoeld in de wet;
4° "coördinator-verwezenlijking" : "coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het
bouwwerk", bedoeld in de wet.
(5° "totale oppervlakte van een bouwwerk" : de som van de horizontaal gemeten oppervlaktes van de
verschillende niveaus van het te verwezenlijken bouwwerk.
Maken deel uit van eenzelfde bouwwerk, alle al dan niet aan elkaar palende constructies die deel uitmaken van
eenzelfde project.
De oppervlakte van de niveaus wordt berekend tussen de buitenwanden, de oppervlakte ingenomen door de
wanden zelf inbegrepen.
Op de niveaus waar de buitenwanden van een bouwwerk of van een deel ervan, geheel of gedeeltelijk afwezig
zijn, of in de gevallen waar het bouwwerk van dergelijke aard is dat het niet toelaat één of meer niveaus te
definiëren, worden de oppervlaktes begrensd door de verticale projectie van de buitenste contouren van het
bouwwerk.
Op de plaatsen waar openingen in de vloer van een niveau zijn aangebracht, inzonderheid voor de
```

### royal-decree-2001-01-25 p-4b469f829a0567f0f3901665 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162)

```text
Art. 43. § 1. (Een postinterventiedossier wordt opgesteld overeenkomstig de bepalingen van artikel 36.) <KB
2005-01-19/31, art. 34, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-7c382cb9ff13a4bfe59dbd07 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
§ 2. Het in § 1 bedoelde postinterventiedossier wordt opgesteld door de opdrachtgever of door een door hem
aangestelde derde.
De opdrachtgever ziet er tevens op toe dat het postinterventiedossier wordt aangepast aan de eventuele
wijzigingen die tijdens de verwezenlijking van het bouwwerk aan het project worden aangebracht.
Afdeling VI. - Bepalingen van toepassing op alle bouwplaatsen.
Onderafdeling I. - Toepassingsgebied.
```

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-23d3bf4f-f999-44a7-908f-6eab577b1162, lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### constructiv-basic-safety-training-faq p-8a75b974740bac2f52a88dd3 (cited by lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
Les ouvriers qui avaient avant le 15 avril 2023 au moins 5 ans d’expérience dans le secteur de la construction au cours des 15 dernières années et qui après cette date n’ont pas au moins 5 années d’expérience dans le secteur au cours des 10 dernières années, doivent suivre une formation de base en sécurité.
Comment puis-je démontrer que j’ai suivi une formation agréée ?
Cela est uniquement possible sur base d’une attestation, telle que délivrée par le centre de formation qui applique un système de contrôle de la qualité. Si celle-ci n’a pas été remise, elle doit être demandée par l’apprenant/l’employeur auprès du centre de formation en question.
Pour des formations agréées pour lesquelles une intervention sectorielle est demandée et obtenue, Constructiv dispose de données pour confirmer une présence. Constructiv dispose d’un outil de rapport pour débloquer ces données et les mettre à la disposition de l’employeur via un template. Cette attestation peut être demandée auprès de votre bureau régional de Constructiv.
Comment démontrer que, au cours de 10 dernières années, 5 années d'expérience minimum ont été acquises lors de l’exécution d’activités sur un chantier temporaire ou mobile ?
Constructiv, pour les ouvriers du secteur de la construction CP 124, dispose d’un outil de rapport pour débloquer ces données et les mettre à la disposition de l’employeur via un template. Cette attestation peut être demandée auprès de votre bureau régional de Constructiv.
Cet outil est uniquement disponible pour les entreprises qui relèvent de la CP 124, cette attestation reprend l’aperçu des ouvriers de la CP 124.
L’expérience professionnelle qui n’a pas été acquise sous le statut d’ouvrier CP 124 est-elle prise en compte ?
Oui, l’expérience prise en compte est l’expérience dans le secteur relative à l’exécution des activités sur un chantier temporaire ou mobile. L’AR concernant les chantiers temporaires ou mobiles prévoit que ces expériences peuvent être démontrées de différentes manières. Pour les travailleurs de la CP 124, Constructiv peut fournir une attestation démontrant l’expérience professionnelle dans la CP 124. Cette attestation peut être demandée auprès de votre bureau régional de Constructiv.
Comment vérifier si les attestations de formation à la sécurité de base sont conformes à la réglementation ?
Constructiv a compilé une série de FAQ comportant des directives et des outils permettant aux entrepreneurs de vérifier si les attestations de formation (étrangères) et autres documents soumis pourraient répondre aux obligations de la formation à la sécurité de base.
Timing
Quand un nouveau travailleur peut-il suivre la formation ?
Le travailleur suit la formation de base en sécurité, si possible avant de commencer à travailler sur le chantier temporaire ou mobile, et en tout cas dans le mois suivant le début de ses activités.
La formation de base en sécurité est répétée à intervalles réguliers, sauf si l'employeur peut démontrer que les connaissances des employés restent à jour, grâce à l'expérience pratique et à travers des formations régulières ou continues et des informations fournies (par exemple, des réunions de boîte à outils, d'autres formations en sécurité, journée de sécurité, etc.). Ces moments de formation ou d'information doivent être étayés par des documents écrits.
Pour les travailleurs de la CP 124, il y a une obligation de remise à jour de la formation (de base) en sécurité tous les 10 ans (CCT du 12 mai 2022 + modification CCT du 14 septembre 2023 et du 19 mars 2026 ). Voir plus de détails sous la question ‘Faut-il prévoir des formations continues ?’
Faut-il prévoir des formations continues ?
La formation de base en sécurité est répétée à intervalles réguliers, sauf si l'employeur peut démontrer que les connaissances des employés restent à jour, grâce à des formations régulières ou continues et à la fourniture d'informations (par exemple, des réunions de boîte à outils, d'autres formations en sécurité, journée de sécurité, etc.). Ces moments de formation ou d'information doivent être étayés par des documents écrits et grâce à l'expérience pratique.
Pour les travailleurs de la CP 124, il y a une obligation de remise à jour de la formation (de base) en sécurité de 8h tous les 10 ans (CCT du 12 mai 2022 + modification CCT du 14 septembre 2023 et du 19 mars 2026 ).
Ce délai de 10 ans prend cours à la date figurant sur l’attestation délivrée lors de la première formation.
```

### constructiv-basic-safety-training-faq p-e26860c9b4d1293d1d7579e4 (context by lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9)

```text
Les travailleurs qui ont eu une dispense (voir la question ‘Quelles formations antérieures, attestations et expériences peuvent être invoquées pour obtenir une exemption ? ‘) doivent également suivre la remise à jour de la formation. Celle-ci doit avoir lieu au plus tard le 31 décembre 2035 et ensuite tous les 10 ans.
L'obtention d'un nouveau diplôme VCA est également une alternative valable à la remise à jour obligatoire de la formation (de base) en sécurité.
Surveillance - contrôle et pertinence
La direction de chantier chargée de l'exécution – art. 29 de la Loi sur le bien-être – doit-elle contrôler à l'avance ses sous-traitants et doit-elle les exclure s'il apparaît qu'ils ne remplissent pas l'obligation de formation et de recyclage ?
Oui, la direction de chantier chargée de l'exécution (entrepreneurs généraux) doit préalablement demander, vérifier et conserver les justificatifs nécessaires pour tous les travailleurs présents sur son chantier (indépendants, salariés, travailleurs étrangers). En effet, l'article 29 de la loi relative au bien-être au travail stipule que tout entrepreneur, sous-traitant ou travailleur indépendant qui ne respecte pas les obligations de cette loi et ses arrêtés d'exécution doit être exclu.
Quelle instance est compétente pour le contrôle de cette réglementation par le gouvernement ?
L'Inspection du travail du SPF Emploi, Travail et Concertation sociale est compétente en la matière.
Quelles sont les conséquences/amendes en cas de non-respect de la réglementation ?
L'Inspection du travail impose la sanction, conformément au Code pénal social.
Pratique
Comment organiser une formation interne en entreprise ?
Contactez votre conseiller en formation régional.
Notez que cela n'est possible que pour les ouvriers de la CP 124, travaillant exclusivement sur des chantiers sans coordination de sécurité.
Comment savoir si la formation que je souhaite suivre est équivalente ?
Contactez votre conseiller en formation régional.
Constructiv
Rue Royale 132 bte 1
1000 Bruxelles
+32 (0)2 209 65 65
BE 0406.466.622
```

### royal-decree-2001-01-25 p-13934a10d437cce0182d8590 (cited by lk-0be9b39d-674b-415a-b72e-474885f7e037, lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
Art. 52. § 1. De aannemers moeten, overeenkomstig de instructies die zij moeten raadplegen of die zij
ontvangen hebben, zorg dragen voor de veiligheid en de gezondheid van de andere betrokken personen, en,
indien zij persoonlijk een beroepsactiviteit op de bouwplaats uitoefenen, eveneens zorg dragen voor hun eigen
veiligheid en gezondheid.
```

### royal-decree-2001-01-25 p-7996d6411f0e7e7d78bcc1bd (cited by lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
§ 2. Daartoe moeten zij, overeenkomstig de instructies :
1° op de juiste wijze gebruik maken van machines, toestellen, gereedschappen, gevaarlijke stoffen,
vervoermiddelen en andere middelen;
2° op de juiste wijze gebruik maken van de persoonlijke beschermingsmiddelen die zij ter beschikking hebben en
die na gebruik weer opbergen;
3° de specifieke veiligheidsvoorzieningen van met name machines, toestellen, gereedschappen, installaties en
gebouwen niet willekeurig uitschakelen, veranderen of verplaatsen en deze veiligheidsvoorzieningen op de juiste
manier gebruiken;
4° de coördinator-verwezenlijking, de andere aannemers en de diensten voor Preventie en Bescherming op het
werk, onmiddellijk op de hoogte stellen van elke werksituatie waarvan zij redelijkerwijs kunnen vermoeden dat ze
een ernstig en onmiddellijk gevaar voor de veiligheid of de gezondheid met zich meebrengt, evenals van elk
gebrek vastgesteld in de beschermingssystemen;
5° bijstand verlenen aan de coördinator-verwezenlijking, aan de verschillende aannemers en aan de diensten
voor Preventie en Bescherming op het werk, zolang dat nodig is, om hen in staat te stellen alle taken uit te
voeren of aan alle verplichtingen te voldoen die hen met het oog op de bescherming van het welzijn van de
werknemers bij de uitvoering van hun werk en van de veiligheid en de gezondheid van de andere personen op
het werk zijn opgelegd;
6° bijstand verlenen aan de coördinator-verwezenlijking, aan de verschillende aannemers en aan de diensten
voor Preventie en Bescherming op het werk, zolang dat nodig is, om alle aannemers in staat te stellen ervoor te
zorgen dat het arbeidsmilieu en de arbeidsomstandigheden veilig zijn en geen risico's opleveren voor de veiligheid
```

### royal-decree-2001-01-25 p-81393696afd9cdaa8ab3ff8a (cited by lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
en de gezondheid binnen hun werkterrein.
```

### royal-decree-2001-01-25 p-f3e364380466709d3a8f8caf (context by lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
Art. 53. Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele bouwplaats
aanwezige personen te vrijwaren, gebruiken, onderhouden en controleren de zelfstandigen en de werkgevers,
die zelf een beroepsactiviteit op de bouwplaats uitoefenen, de arbeidsmiddelen en de persoonlijke
beschermingsmiddelen die zij op de bouwplaats inzetten, en laten deze controleren, overeenkomstig de
bepalingen van de hierna opgesomde koninklijke besluiten en op dezelfde wijze als de werkgevers hiertoe
verplicht zijn :
1° het koninklijk besluit van 12 augustus 1993 betreffende het gebruik van arbeidsmiddelen;
2° het koninklijk besluit van 4 mei 1999 betreffende het gebruik van mobiele arbeidsmiddelen;
3° het koninklijk besluit van 4 mei 1999 betreffende het gebruik van arbeidsmiddelen voor het heffen of hijsen
van lasten;
4° het koninklijk besluit van (13 juni 2005) betreffende het gebruik van persoonlijke beschermingsmiddelen. <KB
2006-03-22/45, art. 7, 006; Inwerkingtreding : 22-04-2006>
(5° het koninklijk besluit van 31 augustus 2005 betreffende het gebruik van arbeidsmiddelen voor tijdelijke
werkzaamheden op hoogte.) <KB 2005-08-31/38, art. 27, 005; Inwerkingtreding : 25-09-2005>
Onderafdeling V. - Specifieke verplichtingen van de tussenkomende partijen.
```

### royal-decree-2001-01-25 p-b8ea87726c4f20cd0f5d49b5 (context by lk-07e85093-fcf1-4d76-a40d-89dca013610e)

```text
Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de
bouwplaats, wat betreft :
1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,
uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.
2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze
bedoeld in artikel 26, § 2.
Op tijdelijke of mobiele bouwplaatsen waar meerdere bouwdirecties belast met de uitvoering actief zijn, valt de in
het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats
uitvoert.
```

### royal-decree-2001-01-25 p-d6b91f0492a224ec7ee81bcd (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568, lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 55. <Nieuw art. 55 ingevoegd bij KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> De
bepalingen van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale
oppervlakte gelijk aan of groter dan 500 m2.
Basisvorming en nuttige beroepservaring. <Ingevoegd bij KB 2005-01-19/31, art. 37; Inwerkingtreding : 27-01-
2005>
```

### royal-decree-2001-01-25 p-36c7df92215318a0b2340204 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568, lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 56. § 1. De personen die de functie van coördinator willen uitoefenen op een tijdelijke of mobiele bouwplaats
waar een veiligheids- en gezondheidsplan vereist is in toepassing van artikel 26, § 1 of § 2, moeten het bewijs
kunnen leveren dat zij voldoen aan de volgende vereisten inzake nuttige beroepservaring en diploma's :
1° twee jaar beroepservaring voor de houders van een diploma van ingenieur of een einddiploma van het hoger
technisch onderwijs van universitair niveau of van het hoger technisch of kunstonderwijs van het lange type;
2° vijf jaar beroepservaring voor de houders van een einddiploma van het hoger technisch onderwijs van het
korte type;
3° tien jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs.
```

### royal-decree-2001-01-25 p-df8652ef41956138a4bb6fbf (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
§ 2. De personen die de functie van coördinator willen uitoefenen (op een tijdelijke of mobiele bouwplaats
bedoeld in artikel 26, § 3), moeten het bewijs kunnen leveren dat zij voldoen aan de volgende vereisten inzake
nuttige beroepservaring en diploma's : <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
1° één jaar beroepservaring voor de houders van één van de diploma's bedoeld in § 1, 1° en 2°;
2° drie jaar beroepservaring voor de houders van een diploma van het hoger secundair onderwijs;
3° vijf jaar beroepservaring voor de houders van een diploma van het lager secundair onderwijs.
```

### royal-decree-2001-01-25 p-0fbf915404554cdec1ae1218 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
Art. 57. Voor de toepassing van artikel 56 wordt onder beroepservaring verstaan :
1° voor de functie van coördinator-ontwerp : een beroepservaring in verband met het ontwerp van een
bouwproject of met engineering;
2° voor de functie van coördinator-verwezenlijking : een beroepservaring in verband met de leiding van een
tijdelijke of mobiele bouwplaats of het beheer en de opvolging van de werken op zulke bouwplaats;
3° voor de functie van coördinator-ontwerp en verwezenlijking : een beroepservaring in verband met de twee
onder de punten 1° en 2° vermelde activiteitstypes.
(Aanvullende vorming en andere kennis.) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-60684b45f8974e2452cc1a65 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
Art. 58. <AR 2001-12-19/43, art. 1, 002; Inwerkingtreding : 02-02-2002> § 1. De coördinator van een tijdelijke
of mobiele bouwplaats waarvoor een veiligheids- en gezondheidsplan vereist is, in toepassing van artikel 26, § 1
of § 2, moet bovendien het bewijs kunnen leveren dat hij :
1° hetzij, met vrucht elk van de volgende vormingen beëindigd heeft :
a) een erkende cursus van aanvullende vorming bedoeld in het koninklijk besluit van 10 augustus 1978 tot
vaststelling van de aanvullende vorming opgelegd aan de diensthoofden voor veiligheid, gezondheid en
verfraaiing van de werkplaatsen en aan hun adjuncten.
Het bewijs betreft een aanvullende vorming van het eerste niveau wanneer voor de bouwplaats een
coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid en van het tweede niveau in de andere
gevallen;
b) een erkende cursusmodule " aanvulling tot coördinator " bedoeld in § 2.
De Minister van Werkgelegenheid kan bijkomende nadere regelen met betrekking tot de organisatie van de
module vaststellen op advies van de hoge Raad voor preventie en bescherming op het werk;
2° hetzij, met vrucht een erkende cursus van de specifieke aanvullende vorming voor coördinatoren inzake
veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen, bedoeld in § 3, beëindigd heeft.
Het bewijs betreft een aanvullende vorming van het niveau A wanneer voor de bouwplaats een
coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid en van het niveau B in de andere gevallen.
De Minister van Werkgelegenheid kan bijkomende nadere regelen met betrekking tot de organisatie van de
cursus vaststellen op advies van de hoge Raad voor preventie en bescherming op het werk;
3° hetzij, geslaagd is in een erkend specifiek examen voor coördinatoren inzake veiligheid en gezondheid op de
```

### royal-decree-2001-01-25 p-207fa7f94e3ae5553902f13a (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
tijdelijke of mobiele bouwplaatsen bedoeld in § 4.
Het bewijs betreft een specifiek examen van het niveau A wanneer voor de bouwplaats een
coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid en van het niveau B in de andere gevallen.
Pagina 19 van 37 Copyright Belgisch S taatsblad 18-04-2023
De Minister van Werkgelegenheid kan bijkomende nadere regelen met betrekking tot de organisatie van het
examen vaststellen op advies van de hoge Raad voor preventie en bescherming op het werk.
De erkende cursusmodule " aanvulling tot coördinator ".
```

### royal-decree-2001-01-25 p-5aae59c4d5fe83dc6b8132c1 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
§ 2. Om erkend te kunnen worden, voldoet de cursusmodule " aanvulling tot coördinator " aan de volgende
voorwaarden :
1° de inhoud van het programma van de cursusmodule beantwoordt aan de inhoud vastgesteld in de bijlage IV,
deel A;
2° het uurrooster van de module omvat ten minste 30 lesuren;
3° de cursusmodule wordt afgesloten met een examen gericht op het testen van de parate kennis en het
inzicht in de leerstof;
4° de organisatie van de cursusmodule is voorbehouden aan de organisatoren van een erkende cursus van
aanvullende vorming bedoeld in het koninklijk besluit van 10 augustus 1978 tot vaststelling van de aanvullende
vorming opgelegd aan de diensthoofden voor veiligheid, gezondheid en verfraaiing van de werkplaatsen en aan
hun adjuncten.
Deze organisatoren bieden de cursusmodule " aanvulling tot coördinator " aan afzonderlijk van de in vorig lid
bedoelde erkende cursus, integreren haar in deze laatste, of bieden de beide formules aan;
5° worden slechts toegelaten tot het volgen van een cursusmodule " aanvulling tot coördinator ", afzonderlijk
aangeboden van een in 4° bedoelde erkende cursus, de kandidaten die zulke cursus met vrucht hebben
beëindigd.
De organisatoren zien toe op de naleving van deze voorwaarde.
De cursusmodule " aanvulling tot coördinator " wordt erkend overeenkomstig de bepalingen van het koninklijk
besluit van 10 augustus 1978 tot vaststelling van de aanvullende vorming opgelegd aan de diensthoofden voor
veiligheid, gezondheid en verfraaiing van de werkplaatsen en aan hun adjuncten.
```

### royal-decree-2001-01-25 p-39bca72f7f93c4271247cd7c (context by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
De erkende cursus van de specifieke aanvullende vorming voor coördinatoren inzake veiligheid en gezondheid
op de tijdelijke of mobiele bouwplaatsen.
```

### royal-decree-2001-01-25 p-8e7bbdad53f129b938f3c216 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
§ 3. Om erkend te kunnen worden, voldoet de cursus van de specifieke aanvullende vorming voor
coördinatoren inzake veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen aan de volgende
voorwaarden :
1° de cursus is zo opgevat en gestructureerd, dat hij de kandidaten in staat stelt de nodige kennis en
vaardigheid te verwerven voor het vervullen van het geheel van de wettelijke en reglementaire opdrachten
opgelegd aan de coördinatoren inzake veiligheid en gezondheid op tijdelijke of mobiele bouwplaatsen.
Daartoe, voldoet hij aan de eindtermen bepaald in de bijlage IV, deel B, afdeling I;
2° de inhoud van het programma van de cursus beantwoordt aan de inhoud vastgesteld in de bijlage IV, deel B,
afdeling II;
3° de organisatie van de cursus wordt overgelaten aan het vrij initiatief van de openbare, paritaire of privé-
instellingen die de in deze afdeling vastgestelde vereisten naleven;
4° de cursus wordt afgesloten door een examen. Dit examen omvat :
a) een deel gericht op het testen van de parate kennis en het inzicht in de leerstof;
b) het uitwerken en verdedigen van een coördinatieproject, overeenkomstig de nadere regelen vastgesteld in de
bijlage IV, deel B, afdeling III.
Het examen dient in zijn geheel representatief te zijn voor het evalueren van de kennis, het begrip en de
vaardigheid in het toepassen van de aangeboden leerstof.
Het examen wordt afgenomen in aanwezigheid van een jury.
De examenjury is samengesteld uit leden die als groep borg staan voor een degelijke evaluatie van de kennis,
het begrip en de vaardigheid in het toepassen van de aangeboden leerstof.
```

### royal-decree-2001-01-25 p-92952d5002751089d8aee3b3 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
De met het toezicht belaste ambtenaren kunnen de werkzaamheden van de jury als waarnemer bijwonen.
Ten minste vijftien kalenderdagen vóór de datum waarop de examens plaatshebben, delen de organisatoren de
locatie en de data ervan mee aan de in vorig lid bedoelde ambtenaren;
5° de volgende bijzondere voorwaarden zijn van toepassing op de cursus van specifieke aanvullende vorming
van niveau A :
a) slechts de houders van één van de diploma's, bedoeld in artikel 56, § 1, 1°, worden tot de cursus toegelaten;
b) wat de risico-analyse en de vaststelling van de preventiemaatregelen betreft, is de cursus gericht op de
uiteenzetting van hun wetenschappelijke achtergronden;
c) het uurrooster van de cursus beslaat ten minste 150 uren, de tijd besteed aan de uitwerking van het
coördinatieproject en aan het examen niet meegerekend;
d) het coördinatieproject, bedoeld in 4°, eerste lid, b, heeft uitsluitend betrekking op praktijkgevallen van tijdelijke
of mobiele bouwplaatsen waarvoor een coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid;
6° de volgende bijzondere voorwaarden zijn van toepassing op de cursus van specifieke aanvullende vorming
van niveau B :
a) wat de risico-analyse en de vaststelling van de preventiemaatregelen betreft, volgt de cursus van niveau B
hetzelfde schema als de cursus van niveau A, maar wordt hij beperkt tot het onderwijs van de verworven kennis,
zonder noodzakelijk ook de uiteenzetting van hun wetenschappelijke achtergronden te brengen;
b) het uurrooster van de cursussen beslaat ten minste 80 uren, de tijd besteed aan de uitwerking van het
coördinatieproject en aan het examen niet meegerekend;
c) het coördinatieproject, bedoeld in 4°, eerste lid, b, heeft uitsluitend betrekking op praktijkgevallen van tijdelijke
```

### royal-decree-2001-01-25 p-0cd93b461a2ff5fb15e5c8d6 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
of mobiele bouwplaatsen waarvoor geen coördinatiestructuur vereist is in uitvoering van artikel 37, eerste lid.
Voor de kandidaten waarvan de nuttige beroepservaring zich beperkt tot deze, bedoeld in artikel 60, heeft het
coördinatieproject uitsluitend betrekking op het in datzelfde artikel bedoelde type van werken. Deze beperking
Pagina 20 van 37 Copyright Belgisch S taatsblad 18-04-2023
wordt door de organisatoren ingeschreven op het bewijs dat de kandidaat de cursus met vrucht heeft gevolgd.
De cursus van de specifieke aanvullende vorming voor coördinatoren inzake veiligheid en gezondheid op de
tijdelijke of mobiele bouwplaatsen wordt erkend overeenkomstig de bepalingen van het koninklijk besluit van 10
augustus 1978 tot vaststelling van de aanvullende vorming opgelegd aan de diensthoofden voor veiligheid,
gezondheid en verfraaiing van de werkplaatsen en aan hun adjuncten.
Het erkend specifiek examen voor coördinatoren inzake veiligheid en gezondheid op de tijdelijke of mobiele
bouwplaatsen.
```

### royal-decree-2001-01-25 p-c558bdb11bcb0778b10aa0a2 (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
§ 7. De organisatoren bezorgen na afloop van elk burgerlijk jaar aan de in § 6 bedoelde
Kwaliteitswaarborgcommissie en aan de in dezelfde paragraaf, derde lid bedoelde directeurs-generaal een
verslag.
Dit verslag vermeldt de volgende informatie :
- de wijzigingen in het programma en de organisatie van de cursus van aanvullende specifieke vorming of van
het specifiek examen;
- de aangewende methoden;
- de namen en titels van de lesgevers en de leden van de examenjury;
- de voorzieningen voor de kandidaten;
- de evaluatie van de cursus, van de lesgevers en van het examen, door de kandidaten;
- de lijst van de kandidaten (naam, adres en eventueel de instelling of onderneming) die met vrucht de specifieke
aanvullende vorming beëindigd hebben of die in het specifiek examen geslaagd zijn.
Het verslag wordt opgesteld binnen een termijn van drie maanden na afloop van het vorig burgerlijk jaar.
(§ 8. Worden met de personen die het bewijs kunnen leveren met vrucht een erkende cursus van specifieke
aanvullende vorming van niveau A bedoeld in § 1, 2°, te hebben beëindigd, gelijkgesteld, de personen die het
bewijs kunnen leveren met succes een opleiding van architect te hebben gevolgd, waarin alle eindtermen bedoeld
in de bijlage IV, deel B, afdeling I, geïntegreerd zijn en die afgesloten wordt door een examen waarin de verificatie
dat zij in voldoende mate aan deze eindtermen beantwoorden geïntegreerd is.) <KB 2005-01-19/31, art. 37, 004;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-7ed07ca00a39d36340bd96da (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
Art. 59. De in artikel 56 bedoelde personen moeten kunnen aantonen dat zij een voldoende kennis bezitten van
de reglementering en de technieken inzake welzijn op de tijdelijke of mobiele bouwplaatsen.
Bijzondere gevallen. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
Ondergrondse nutsleidingen
```

### royal-decree-2001-01-25 p-50830b2bd800c31dfcc1a8db (cited by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
Art. 60. In afwijking van de bepalingen van artikel 57 volstaat een nuttige beroepservaring inzake elk van de
werken opgesomd in artikel 2, § 1, 1°, 2° en 6°, wanneer de tijdelijke of mobiele bouwplaats geen andere werken
omvat dan de ondergrondse werken bedoeld in artikel 2, § 1, 6°.
(...) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-26bab6f7ae781f263688144a (context by lk-e6ceefdf-35d3-486c-952b-56b2733a9568, lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 61. (Opgeheven) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
Adjunct-coördinatoren. <Ingevoegd bij KB 2001-12-19/43, art. 2; Inwerkingtreding : 09-02-2002>
```

### royal-decree-2001-01-25 p-8dc5a8e266dad7e6fb41da6b (context by lk-e6ceefdf-35d3-486c-952b-56b2733a9568, lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
art. 36, 004; Inwerkingtreding : 27-01-2005>
De in vorig lid bedoelde kennisgeving wordt gedaan binnen de vijftien kalenderdagen na de dag van het ongeval
en omvat ten minste volgende elementen :
1° de naam, de voornaam en het adres van het slachtoffer;
2° de datum van het ongeval;
3° het adres van de tijdelijke of mobiele bouwplaats, waar het ongeval zich heeft voorgedaan;
Pagina 18 van 37 Copyright Belgisch S taatsblad 18-04-2023
4° een bondige beschrijving van de opgelopen letsels;
5° een bondige beschrijving van de wijze waarop het ongeval is gebeurd;
6° de vermoedelijke duur van de arbeidsongeschiktheid.
(Voor de toepassing van dit artikel wordt onder ernstig arbeidsongeval verstaan, het ernstig arbeidsongeval
omschreven in artikel 26 van het koninklijk besluit van 27 maart 1998 betreffende het beleid inzake het welzijn
van de werknemers bij de uitvoering van hun werk.) <KB 2005-01-19/31, art. 36, 004; Inwerkingtreding : 27-01-
2005>
Afdeling VII. - Voorwaarden voor de uitoefening van de functie van coördinator.
Onderafdeling I. - (Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte gelijk aan of groter dan 500
m2.) <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-110deb7337bec291ee8e9523 (context by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
§ 4. Om erkend te kunnen worden, voldoet het specifiek examen voor coördinatoren inzake veiligheid en
gezondheid op de tijdelijke of mobiele bouwplaatsen aan de volgende voorwaarden :
1° het examen is gericht op de eindtermen bepaald in de bijlage IV, deel B, afdeling I;
2° de inhoud van het programma van het examen beantwoordt aan de inhoud vastgesteld in de bijlage IV, deel
B, afdeling II;
3° de organisatie van het examen is voorbehouden aan de organisatoren van een erkende cursus van de
specifieke aanvullende vorming voor coördinatoren inzake veiligheid en gezondheid op de tijdelijke of mobiele
bouwplaatsen;
4° het examen omvat :
a) een deel gericht op het testen van de parate kennis en het inzicht in de materies vervat in het
examenprogramma;
b) het uitwerken en verdedigen van een coördinatieproject, overeenkomstig de nadere regelen vastgesteld in de
bijlage IV, deel B, afdeling III.
Het examen dient in zijn geheel representatief te zijn voor het evalueren van de kennis, het begrip en de
vaardigheid in het toepassen van de materies vervat in het examenprogramma.
Het examen wordt afgenomen in aanwezigheid van een jury.
De examenjury is samengesteld uit leden die als groep borg staan voor een degelijke evaluatie van de kennis,
het begrip en de vaardigheid in het toepassen van de materies vervat in de eindtermen.
De met het toezicht belaste ambtenaren kunnen de werkzaamheden van de jury als waarnemer bijwonen.
Ten minste vijftien kalenderdagen vóór de datum waarop de examens plaatshebben, delen de organisatoren de
```

### royal-decree-2001-01-25 p-95ec3769217bc522e570ce5a (context by lk-e6ceefdf-35d3-486c-952b-56b2733a9568)

```text
opgericht in de Hoge Raad voor Preventie en Bescherming op het werk). <KB 2006-10-23/35, art. 21, 007;
Inwerkingtreding : 01-12-2006>
De Kwaliteitswaarborgcommissie vergadert telkens de organisator een in § 7 bedoeld verslag heeft opgesteld en
minstens eens om de drie jaar.
Verslag van de organisatoren.
```

### royal-decree-2001-01-25 p-2e1b8eddbbce43ae1fb570d9 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 62. (§ 1. In afwijking van de bepalingen van de artikelen 8, tweede lid en 19, tweede lid, kunnen personen
op tijdelijke of mobiele bouwplaatsen een coördinator, onder zijn leiding en zijn verantwoordelijkheid, als adjunct
bijstaan, indien zij aan elk van de volgende voorwaarden voldoen :
1° houder zijn van één van de diploma's bedoeld in artikel 56, § 1;
2° geslaagd zijn in het in artikel 58, § 1, 3° bedoeld erkend specifiek examen voor coördinatoren inzake
veiligheid en gezondheid op de tijdelijke of mobiele bouwplaatsen of met vrucht een erkende cursus hebben
beëindigd :
a) hetzij, van aanvullende vorming en een erkende cursusmodule " aanvulling tot coördinator ", bedoeld in artikel
58, § 1, 1°, waarbij de vrijstelling bedoeld in artikel 63 van toepassing is;
b) hetzij, van de specifieke aanvullende vorming voor coördinatoren inzake veiligheid en gezondheid op tijdelijke
of mobiele bouwplaatsen bedoeld in artikel 58, § 1, 2°.
Voor de toepassing van het eerste lid, mogen adjuncten die houder zijn van een bewijs geslaagd te zijn in een
erkend specifiek examen van niveau A of van een bewijs met vrucht een erkende cursus te hebben beëindigd
van, hetzij, de aanvullende vorming van het eerste niveau, hetzij, de specifieke aanvullende vorming van niveau A,
uitsluitend coördinatoren bijstaan die eveneens houder zijn van één van deze bewijzen.) <KB 2001-12-19/43, art.
3, 002; Inwerkingtreding : 02-02-2002>
```

### royal-decree-2001-01-25 p-7d2aebdffb36deb7682291fa (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. In afwijking van de bepalingen van artikel 56, § 1, mogen de personen bedoeld in § 1 die een coördinator als
adjunct hebben bijgestaan, na de minimumduur vereist door het tweede lid van deze paragraaf, de functie van
coördinator-ontwerp of van coördinator-verwezenlijking uitoefenen, afhankelijk van de nuttige beroepservaring
Pagina 22 van 37 Copyright Belgisch S taatsblad 18-04-2023
die zij in hun hoedanigheid van adjunct hebben opgedaan inzake de opdrachten van een coördinator-ontwerp,
van een coördinator-verwezenlijking, of van beiden.
Om de functie van coördinator uit te oefenen, wordt de vereiste ervaring als adjunct-coördinator, als volgt
vastgesteld :
1° twee jaar voor de houders van een in artikel 56, § 1, 1° bedoeld diploma;
2° vijf jaar voor de houders van een in artikel 56, § 1, 2° bedoeld diploma;
3° tien jaar voor de houders van een in artikel 56, § 1, 3° bedoeld diploma.
Overgangsmaatregelen. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3229828eb06091a7070d25c6 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 63. <KB 2001-12-19/43, art. 4, 002; Inwerkingtreding : 02-02-2002> De personen die aan de bepalingen
van de artikelen 56 en 59 voldoen en in staat zijn binnen een termijn van drie jaar na de datum van
inwerkingtreding van dit besluit het bewijs te leveren, bedoeld in artikel 58, § 1, 1°, a, zijn voor de uitoefening van
de functie van coördinator vrijgesteld van het leveren van het bewijs bedoeld in artikel 58, § 1, 1°, b.
In afwijking van de bepalingen van de artikelen 56, § 1, 58, § 3, 5°, a en 58, § 4, 5°, a, mogen de personen die
niet voldoen aan de diplomavereisten, bedoeld in artikel 56, zich binnen een termijn van 3 jaar na de datum van
inwerkingtreding van dit besluit inschrijven voor het volgen van een erkende cursus van specifieke aanvullende
vorming, bedoeld in artikel 58, § 1, 2°, of deelnemen aan een erkend specifiek examen, bedoeld in artikel 58, § 1,
3°, op voorwaarde dat zij voldoen aan de bepalingen van artikel 59 en dat zij het bewijs kunnen leveren te
beschikken over een beroepservaring, bedoeld in artikel 57, van ten minste 15 jaar.
```

### royal-decree-2001-01-25 p-913872b327d5a9814302c3ad (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788, lk-a091a9d5-72be-41c8-9844-bd6c49afa97f)

```text
Art. 65bis. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> De bepalingen
van deze onderafdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen met een totale oppervlakte
kleiner dan 500 m2.
Pagina 23 van 37 Copyright Belgisch S taatsblad 18-04-2023
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is. <Ingevoegd
bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-0f4606835126f87e9d3f74f4 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788, lk-a091a9d5-72be-41c8-9844-bd6c49afa97f)

```text
Art. 65ter. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Voor de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk vereist is, wordt de
functie van coördinator-ontwerp en van coördinator-verwezenlijking uitgeoefend door personen die voldoen aan
de voorwaarden van de onderafdeling I, (de certificatie uitgezonderd en) met dien verstande dat de personen
bedoeld in artikel 56, § 2, slechts deze functies mogen uitoefenen op bouwplaatsen waar geen werkzaamheden
uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner dan de omvang gedefinieerd in
```

### royal-decree-2001-01-25 p-7092f955a5290a0809fe068b (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
artikel 26, § 2. <KB 2006-03-22/45, art. 9, 006; Inwerkingtreding : 22-04-2006>
```

### royal-decree-2001-01-25 p-0e98fc6e754304c9ea7b8e16 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
§ 2. Zonder afbreuk te doen aan de verantwoordelijkheden van de verschillende tussenkomende partijen, zien
de (opdrachtgevers) erop toe dat de verschillende tussenkomende partijen samenwerken en hun activiteiten
coördineren, teneinde aan de coördinator de bevoegdheid, de middelen en de informatie te verzekeren, nodig
voor de goede uitvoering van zijn opdrachten.<KB 2005-01-19/31, art. 7, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-471abab28fdb1cc188d0a930 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 8. De aangeduide coördinator-ontwerp kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-ontwerp.
```

### royal-decree-2001-01-25 p-9f9e4f0e979d8de52f1c6fef (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 9. <KB 2005-01-19/31, art. 8, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
ontwerp maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en de
Pagina 8 van 37 Copyright Belgisch S taatsblad 18-04-2023
opdrachtgevers.
Wanneer de coördinator-ontwerp een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-b710cc6b390a169c526b72e5 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 18. De functies van coördinator-ontwerp en van coördinator-verwezenlijking mogen door een zelfde
persoon vervuld worden.
```

### royal-decree-2001-01-25 p-63c7c0348ca4aa4489acd35d (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 19. De aangeduide coördinator-verwezenlijking kan bijgestaan worden door één of meerdere adjuncten.
Deze adjuncten zijn voor het vervullen van hun opdracht onderworpen aan dezelfde bepalingen als de
coördinator-verwezenlijking.
```

### royal-decree-2001-01-25 p-4d9deb5d2b9167ced6f4fabe (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22)

```text
Art. 20. <KB 2005-01-19/31, art. 14, 004; Inwerkingtreding : 27-01-2005> De aanstelling van de coördinator-
verwezenlijking maakt het voorwerp uit van een schriftelijke overeenkomst, gesloten tussen deze coördinator en
de opdrachtgevers.
Wanneer de coördinator-verwezenlijking een werknemer is van een opdrachtgever, maakt zijn aanstelling het
voorwerp uit van een document dat door de coördinator en deze opdrachtgever is ondertekend en, in de
gevallen van meerdere opdrachtgevers, tevens van een schriftelijke overeenkomst gesloten tussen de werkgever
van de coördinator en de andere opdrachtgevers.
```

### royal-decree-2001-01-25 p-3d77d0624c7c5b29482aa6be (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-verwezenlijking uitgeoefend worden
door personen die aan de volgende voorwaarden voldoen :
1° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 1, of artikel 26, § 2, voldoen zij aan de
bepalingen van artikel 65quater, § 2;
2° op een tijdelijke of mobiele bouwplaats bedoeld in artikel 26, § 3, voldoen zijn aan de bepalingen van artikel
65quater, § 2 of artikel 65quinquies.
Tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-e8766fc70822f688ad426252 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788)

```text
Art. 65quater. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> § 1. Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is en waar
ofwel werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1, ofwel de omvang van de werkzaamheden
ten minste gelijk is aan de omvang gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en
van coördinator-verwezenlijking uitgeoefend door de personen bedoeld in artikel 65ter, § 1, met uitzondering van
de personen bedoeld in artikel 56, § 2.
```

### royal-decree-2001-01-25 p-1c89fb9740f93ddd442484ba (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788)

```text
§ 2. In afwijking van de bepalingen van § 1 mag de functie van coördinator-ontwerp en van coördinator-
verwezenlijking uitgeoefend worden door de natuurlijke persoon die één van de betrokken bouwdirecties belast
met de uitvoering leidt, of door één van zijn werknemers, indien aan de volgende voorwaarde voldaan is :
1° de persoon die de functie van coördinator uitoefent moet het bewijs kunnen leveren dat hij voldoet aan de
volgende vereisten en, wat betreft c), levert naast de werknemer ook de natuurlijke persoon van de werkgever
dit bewijs :
a) ten minste tien jaar nuttige beroepservaring bezitten inzake de soorten werken, bedoeld in artikel 26, § 1,
waarvoor de functie van coördinator wordt uitgeoefend, alsook kennis van de uitvoerings- en
risicopreventietechnieken van de andere werken die het voorwerp van dezelfde coördinatieopdracht uitmaken;
b) gedurende ten minste vijf jaar een onderneming hebben geleid die één of meer van de in artikel 2, § 1,
bedoelde werken als voorwerp had, of een even lange praktische beroepservaring bezitten in verband met de
leiding van een tijdelijke of mobiele bouwplaats of met het beheer en de opvolging van de werken op zulke
bouwplaats;
c) gedurende de in punt b) bedoelde periode, of, gedurende de laatste vijf jaar op de tijdelijke of mobiele
bouwplaatsen waar hij de functie van coördinator heeft uitgeoefend, en wegens inbreuken op de voorschriften
betreffende het welzijn van de werknemers bij de uitvoering van hun werk, niet het voorwerp hebben uitgemaakt
van :
- hetzij, een definitief geworden veroordeling;
- hetzij, een administratieve geldboete;
- hetzij, een niet vernietigd bevel tot stopzetting der werken in toepassing van de bepalingen van artikel 3 van de
```

### royal-decree-2001-01-25 p-fe5b462100e76de2a78c8a2f (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788, lk-a091a9d5-72be-41c8-9844-bd6c49afa97f)

```text
dat hij aan één of meer van de voorwaarden niet langer beantwoordt.
Pagina 24 van 37 Copyright Belgisch S taatsblad 18-04-2023
Bij de uitoefening van haar in vorig lid opgedragen taak, kan de Algemene Directie een aannemer horen op het
kantoor van haar buitendienst, bevoegd voor de hoofdzetel van de aannemer.
De aannemer die van de lijst is verwijderd om reden van een onverenigbaarheid met één of meer van de onder
1° opgesomde voorwaarden, kan slechts opnieuw in de lijst opgenomen worden, na het indienen van een nieuwe
aanvraag na afloop van de termijn vermeld in de voorwaarde die de reden vormde van de verwijdering.
```

### royal-decree-2001-01-25 p-e0d7bb72320a1928f7dde419 (cited by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-9974d3ef-3a93-4e14-8b36-d91679397788, lk-a091a9d5-72be-41c8-9844-bd6c49afa97f)

```text
Art. 65quinquies. <Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005> Op de
tijdelijke of mobiele bouwplaatsen waarvoor de medewerking van een architect wettelijk niet vereist is, waar geen
werkzaamheden uitgevoerd worden opgesomd in artikel 26, § 1 en waarvan de omvang kleiner is dan de omvang
gedefinieerd in artikel 26, § 2, wordt de functie van coördinator-ontwerp en van coördinator-verwezenlijking
uitgeoefend door :
1° hetzij een persoon bedoeld in artikel 65ter, § 1;
2° hetzij een persoon bedoeld in artikel 65quater, § 2;
3° hetzij de persoon die één van de betrokken bouwdirecties belast met de uitvoering leidt, op voorwaarde dat
hij in staat is om een attest voor te leggen dat algemeen door de bouwsector aanvaard wordt als bewijs dat hij
met gunstig gevolg een opleiding heeft beëindigd van ten minste 12 uur, de duur van het examen inbegrepen,
betreffende de maatregelen, de technieken en de regelgeving inzake de veiligheid en de gezondheid op de
tijdelijke of mobiele bouwplaatsen.
Onderafdeling III. - Voorwaarden geldend voor alle coördinatoren inzake veiligheid en gezondheid op tijdelijke of
mobiel bouwplaatsen. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
Burgerlijke aansprakelijkheidsverzekering. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004;
Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-3c00d35ecc1ad58212fc7ae8 (context by lk-aeff7a80-dfea-4eb9-a160-d3ec40a6aa22, lk-a091a9d5-72be-41c8-9844-bd6c49afa97f)

```text
Art. 65sexies.
<Opgeheven bij W 2019-05-09/16, art. 21, 011; Inwerkingtreding : 01-07-2019>
Bijscholing. <Ingevoegd bij KB 2005-01-19/31, art. 37, 15°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-8e8debbd1d1feb4b50acc372 (context by lk-9974d3ef-3a93-4e14-8b36-d91679397788, lk-a091a9d5-72be-41c8-9844-bd6c49afa97f)

```text
Art. 65. <KB 2005-01-19/31, art. 37, 004; Inwerkingtreding : 27-01-2005> Met uitzondering van de personen
bedoeld in artikel 56, § 2, moet de persoon die de functie van coördinator-ontwerp of coördinator-verwezenlijking
uitoefent, in staat zijn om het bewijs te leveren gecertificeerd te zijn volgens de norm NBN EN ISO 17024 (deze
norm kan bekomen worden bij het Belgisch Instituut voor Normalisatie).
Het in vorig lid bedoelde bewijs wordt geleverd aan de hand van een certificaat, uitgereikt door een certificatie-
instelling die specifiek voor het uitvoeren van de certificatie van personen geaccrediteerd is door het Belgisch
Accreditatiesysteem, overeenkomstig de wet van 20 juli 1990 betreffende de accreditatie van certificatie- en
keuringsinstellingen alsmede van beproevingslaboratoria, of door een gelijkwaardige accreditatie-instelling
opgericht binnen de Europese Economische Ruimte.
Het in het eerste lid bedoelde bewijs moet kunnen voorgelegd worden uiterlijk op (31 december 2009). <KB
2007-05-17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>
Uiterlijk op (31 december 2008) moet de in het eerste lid bedoelde persoon een door de certificatie-instelling
verstrekt ontvangstbewijs kunnen voorleggen waaruit blijkt dat hij bij die instelling een aanvraagdossier heeft
ingediend om als coördinator-ontwerp of coördinator-verwezenlijking te worden gecertificeerd. <KB 2007-05-
17/38, art. 1, 008; Inwerkingtreding : 17-06-2007>
(De Minister die het Welzijn van de werknemers in zijn bevoegdheid heeft, stelt het certificatieschema vast.) <KB
2006-03-22/45, art. 8, 006; Inwerkingtreding : 22-04-2006>
Onderafdeling II. - Tijdelijke of mobiele bouwplaatsen met een totale oppervlakte kleiner dan 500 m2.
<Ingevoegd bij KB 2005-01-19/31, art. 37, 14°, 004; Inwerkingtreding : 27-01-2005>
```

### royal-decree-2001-01-25 p-a003d1ebe94f0849bed275ce (cited by lk-9974d3ef-3a93-4e14-8b36-d91679397788)

```text
wet van 16 november 1972 betreffende de arbeidsinspectie;
d) hetzij, een vervolmakingsvorming inzake het welzijn op het werk, hetzij, een opleiding in een erkend centrum
voor middenstandsopleiding, een opleiding in het kader van een industriële leerlingenwezen of een andere
beroepsopleiding, met gunstig gevolg hebben beëindigd, waarin gedurende ten minste 24 uur, de duur van het
examen inbegrepen, ten minste de volgende onderwerpen worden behandeld :
- de wettelijke en reglementaire voorschriften inzake het welzijn van de werknemers bij de uitvoering van hun
werk op tijdelijke of mobiele bouwplaatsen;
- de veiligheidsrisico's op bouwplaatsen;
- de gezondheidsrisico's op bouwplaatsen;
- het uitvoeren van risicoanalyses en het integreren en vaststellen van passende preventiemaatregelen, met
inbegrip van deze nodig voor het uitvoeren van latere werkzaamheden aan het bouwwerk;
- de instrumenten bij de coördinatie en coördinatiepraktijken;
2° de bouwdirectie is opgenomen in een lijst die de Algemene Directie Toezicht op het Welzijn op het Werk
publiceert op de webstek van de Federale Overheidsdienst bevoegd voor het welzijn op het werk en die de
aannemers van bouwwerken vermeldt die aan alle onder 1° voorwaarden voldoen.
Om in de lijst te worden opgenomen richten de aannemers een aanvraag tot de in vorig lid bedoelde Algemene
Directie, samen met een kopie van alle bewijsstukken waaruit moet blijken dat aan de onder 1° opgesomde
voorwaarden voldaan is.
De Algemene Directie plaatst een aannemer op de lijst na verificatie van de bewijsstukken en vaststelling dat aan
alle onder 1° opgesomde voorwaarden voldaan is en verwijdert een aannemer van de lijst zodra zij kennis krijgt
```

### royal-decree-2001-01-25 p-a00e75c1ec21c8c918c23483 (cited by lk-0785a505-3094-4340-92d2-c7e59897953d, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
9. Verkeersroutes.
Voor zover gebruik en uitrusting van de ruimten dat noodzakelijk maken om de veiligheid van de werknemers te
garanderen, dienen de verkeersroutes duidelijk te worden afgebakend.
10. Specifieke maatregelen voor roltrappen en -paden.
Roltrappen en -paden moeten veilig functioneren.
Zij dienen van de nodige veiligheidsinrichtingen te zijn voorzien.
Zij dienen met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen te zijn uitgerust.
11. Afmetingen en luchtvolume van de ruimten.
Arbeidsruimten dienen een zodanige oppervlakte en hoogte te bezitten dat de werknemers zonder gevaar voor
hun veiligheid, gezondheid of welzijn hun werk kunnen doen.
Afdeling II. - Werkplekken in de open lucht op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. Hoger of lager gesitueerde mobiele of vaste werkplekken moeten stevig en stabiel zijn, waarbij rekening
wordt gehouden met :
- het aantal werknemers dat zich op een plek bevindt;
- de maximale belasting en de verdeling daarvan;
- eventuele externe invloeden.
Indien de ondersteunende en de andere samenstellende delen van deze werkplekken zelf niet stabiel zijn, moet
men voor stabiliteit zorgen door middel van geschikte, veilige bevestigingsmiddelen ten einde een toevallige of
ongewilde verplaatsing van de gehele werkplek of delen ervan te voorkomen.
```

### royal-decree-2001-01-25 p-6edb3788e87485e275df4164 (cited by lk-0785a505-3094-4340-92d2-c7e59897953d, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
1. b. Controle
De stabiliteit en de stevigheid moeten adequaat en vooral na een eventuele wijziging van de hoogte of van de
diepte van de werkplek worden gecontroleerd.
2. Installaties voor energiedistributie.
2. a. Op de bouwplaats aanwezige installaties voor energiedistributie, met name die welke aan externe invloeden
blootstaan, dienen regelmatig te worden gecontroleerd en onderhouden.
2. b. Installaties die al voor het begin van de werkzaamheden op de bouwplaats aanwezig waren dienen te
worden geïdentificeerd, gecontroleerd en duidelijk gekenmerkt.
2. c. Wanneer er bovengrondse elektriciteitsleidingen zijn, dienen deze zoveel mogelijk hetzij buiten de
bouwplaats om te worden geleid, hetzij spanningloos te worden gemaakt.
Indien dit niet mogelijk is, moeten er hekken of waarschuwingen worden geplaatst om voertuigen en installaties
op een afstand te houden.
Wanneer voertuigen op de bouwplaats onder elektriciteitsleidingen door moeten rijden, dienen passende
waarschuwingen en een bescherming onder deze draden te zijn aangebracht.
3. Ongunstige weersomstandigheden.
De werknemers moeten worden beschermd tegen ongunstige weersomstandigheden die hun veiligheid en
gezondheid in gevaar kunnen brengen.
4. Vallende voorwerpen.
Pagina 32 van 37 Copyright Belgisch S taatsblad 18-04-2023
De werknemers moeten, wanneer dat technisch mogelijk is, als groep met algemene middelen tegen vallende
```

### royal-decree-2001-01-25 p-89f0d91d81cd087e70755f09 (context by lk-0785a505-3094-4340-92d2-c7e59897953d, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
voorwerpen worden beschermd.
Materialen en uitrusting moeten zodanig worden geplaatst of gestapeld dat zij niet kunnen instorten,
verschuiven, omvallen of kantelen.
Zo nodig moet er op de bouwplaats in overdekte doorgangen worden voorzien of moet de toegang tot
gevaarlijke zones onmogelijk worden gemaakt.
5. Naar beneden vallen van een hoogte.
5. a. Het vallen van een hoogte moet materieel worden voorkomen door met name stevige leuningen die hoog
genoeg zijn en ten minste een kantplank, een handleuning en een tussenregel of een andere gelijkwaardige
voorziening hebben.
5. b. Werkzaamheden op een hoogte mogen in beginsel alleen worden uitgevoerd met behulp van adequate
uitrustingen en algemene beschermingsmiddelen zoals leuningen, platforms en vangnetten.
Indien het gebruik van dergelijke uitrustingen is uitgesloten op grond van de aard van de werkzaamheden, dient
te worden voorzien in passende toegangsmiddelen en gebruik te worden gemaakt van een hangtuig of andere
veiligheidsvoorzieningen met verankering.
6. Bouwsteigers en ladders.
6. a. Iedere steiger moet naar behoren zijn ontworpen, geconstrueerd en onderhouden, zodat hij niet kan
instorten of bij toeval gaan schuiven.
6. b. De platforms, doorgangen en ladders van de bouwsteiger moeten dusdanig worden geconstrueerd,
gedimensioneerd, beschermd en gebruikt dat niemand kan vallen of door vallende voorwerpen kan worden
getroffen.
```

### royal-decree-2001-01-25 p-36f0b898f680ba95dd56852c (context by lk-0785a505-3094-4340-92d2-c7e59897953d, lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab, lk-336edf1f-dca4-4b11-af05-86fd6f226ca4)

```text
6. c. Transparante of lichtdoorlatende wanden en met name volledig glazen wanden in de ruimten of in de
onmiddellijke omgeving van werkplekken en verkeersroutes, dienen duidelijk te worden gemarkeerd en van
veiligheidsmateriaal vervaardigd te zijn of goed gescheiden te zijn van deze werkplekken en verkeersroutes en
wel zodanig dat de werknemers niet met deze wanden in aanraking kunnen komen en niet gewond kunnen raken
bij verbrijzeling ervan.
7. Ramen en bovenlichten van de ruimten.
7. a. Ramen, bovenlichten en ventilatie-inrichtingen dienen door de werknemers zonder risico te kunnen worden
geopend, gesloten, geregeld en vastgezet.
In geopende stand mogen zij geen gevaar voor de werknemers opleveren.
7. b. Ramen en bovenlichten dienen zodanig te zijn ontworpen en uitgerust dat zij kunnen worden
schoongemaakt zonder gevaar voor de werknemers die dit schoonmaakwerk verrichten of voor de aanwezige
werknemers.
8. Deuren en poorten.
8. a. De lokatie, het aantal, de gebruikte materialen en de afmetingen van deuren en poorten zijn afhankelijk van
de aard en de bestemming van de ruimten.
8. b. Op doorzichtige deuren dient op ooghoogte een markering te worden aangebracht.
8. c. Klapdeuren en poorten moeten transparant zijn of van transparante kijkvensters zijn voorzien.
8. d. Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van
veiligheidsmateriaal zijn vervaardigd en de vrees bestaat dat werknemers bij het verbrijzelen van een van deze
oppervlakten gewond kunnen raken, dienen deze oppervlakten tegen indrukken of induwen te zijn beschermd.
```

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (context by lk-206a6d91-2e08-4a6c-9072-6ef510dd5155)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-2ac04420af2993712dc95de3 (cited by lk-206a6d91-2e08-4a6c-9072-6ef510dd5155)

```text
3. Vluchtroutes en nooduitgangen.
3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een
veiligheidszone te voeren.
Pagina 28 van 37 Copyright Belgisch S taatsblad 18-04-2023
3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden
geëvacueerd.
3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de
bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal
personen dat zich aldaar kan ophouden.
3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de
bepalingen betreffende de veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden
aangebracht.
3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen
vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt.
3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een
veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit.
4. Brandmelding en -bestrijding.
4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de
aanwezige uitrusting, de fysische en chemische eigenschappen van de aanwezige stoffen of materialen alsmede
```

### royal-decree-2001-01-25 p-f519b86564715c10bccb4358 (cited by lk-206a6d91-2e08-4a6c-9072-6ef510dd5155)

```text
het maximale aantal personen dat aanwezig kan zijn, dient er een voldoende aantal passende
brandbestrijdingsmiddelen en voor zover nodig brandmelders en alarmsystemen te worden geplaatst.
4. b. Deze brandbestrijdingsmiddelen, brandmelders en alarmsystemen dienen regelmatig te worden
gecontroleerd en onderhouden.
Op gezette tijden moeten testen en relevante oefeningen plaatsvinden.
4. c. De niet-automatische brandbestrijdingsmiddelen dienen gemakkelijk bereikbaar en te gebruiken te zijn.
Zij dienen te worden voorzien van een markering in overeenstemming met de bepalingen betreffende de
veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op de daarvoor in aanmerking komende plaatsen te worden
aangebracht.
5. Ventilatie.
De werknemers dienen met inachtneming van de werkmethoden en de fysieke belemmeringen waaraan zij zijn
onderworpen, over voldoende verse lucht te beschikken.
Bij gebruik van een ventilatie-inrichting dient deze in gebruiksklare toestand te worden gehouden en de
werknemers niet bloot te stellen aan luchtstromingen die de gezondheid schaden.
Een controlesysteem dient storingen te melden wanneer dat voor de gezondheid van de werknemers nodig is.
6. Blootstelling aan bijzondere risico's.
6. a. De werknemers mogen niet worden blootgesteld aan een schadelijk geluidsniveau noch aan schadelijke
invloeden van buitenaf (bijvoorbeeld gassen, dampen of stof).
6. b. Indien werknemers een zone moeten betreden waar de atmosfeer mogelijk een giftige of schadelijke stof
```

### royal-decree-2001-01-25 p-ce41d7961e53ed3187a6f99e (context by lk-206a6d91-2e08-4a6c-9072-6ef510dd5155)

```text
of onvoldoende zuurstof bevat, of ontvlambaar kan zijn, dient de atmosfeer in deze zone te worden
gecontroleerd en moeten passende maatregelen worden genomen om elk gevaar te voorkomen.
6. c. Een werknemer mag in geen enkel geval worden blootgesteld aan een atmosfeer met verhoogd risico.
Hij moet in ieder geval permanent van buitenaf worden geobserveerd en alle passende voorzorgsmaatregelen
moeten worden getroffen opdat hem onmiddellijk op doeltreffende wijze hulp kan worden geboden.
7. Temperatuur.
De temperatuur dient, rekening houdende met de toegepaste werkmethoden en de van de werknemers
verlangde lichaamsinspanningen, tijdens het werken te zijn afgestemd op het menselijk organisme.
8. Natuurlijke en kunstverlichting van werkplekken, ruimten en verkeersroutes op de bouwplaats.
8. a. Werkplekken, ruimten en verkeersroutes dienen zoveel mogelijk en voldoende natuurlijk te worden verlicht
en 's nachts en overdag wanneer het daglicht niet volstaat op passende en voldoende wijze met kunstlicht te
worden verlicht. Eventueel dienen verplaatsbare, schokbestendige lichtbronnen te worden gebruikt.
De voor de kunstverlichting gebruikte kleur mag de waarneming van de markeringstekens of -borden niet
wijzigen of beïnvloeden.
8. b. De installaties voor de verlichting van ruimten, werkplekken en verkeersroutes dienen zodanig te zijn
geplaatst dat het type verlichting voor de werknemers geen ongevallenrisico meebrengt.
8. c. Ruimten, werkplekken en verkeersroutes waar het uitvallen van de kunstverlichting grote risico's voor de
werknemers kan opleveren dienen met een toereikende noodverlichting te zijn uitgerust.
9. Deuren en poorten.
9. a. Schuifdeuren moeten voorzien zijn van een veiligheidssysteem waardoor verhinderd wordt dat zij uit de
```

### royal-decree-2001-01-25 p-a11fc943d23557ba34bcecac (context by lk-2bdb7536-a34e-4f18-bdd1-35fd8984a4ab)

```text
8. Voertuigen en grondverzet- en materiaalverladingsmachines.
8. a. Alle voertuigen en grondverzet- en materiaalverladingsmachines moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° op de juiste wijze worden gebruikt.
8. b. De bestuurders en bedieners van voertuigen en machines voor grondverzetwerkzaamheden en
materiaalverlading moeten hiervoor speciaal zijn opgeleid.
8. c. Er moeten voorzorgsmaatregelen worden getroffen om te voorkomen dat voertuigen of machines voor
grondverzetwerkzaamheden en materiaalverlading in uitgravingen of in het water terechtkomen.
8. d. Evenwel moeten grondverzet- en materiaalverladingsmachines voorzien zijn van een constructie die moet
voorkomen dat de bestuurder, ingeval de machine omslaat, wordt verpletterd en die bescherming biedt tegen
vallende voorwerpen.
9. Installaties, machines en uitrustingen.
9. a. Installaties, machines en uitrustingen, met inbegrip van al dan niet gemotoriseerde handwerktuigen,
moeten :
1° vakkundig zijn ontworpen en geconstrueerd, waarbij zoveel mogelijk rekening is gehouden met de beginselen
van de ergonomie;
2° in een goede staat van onderhoud zijn;
3° uitsluitend worden gebruikt voor werkzaamheden waarvoor zij zijn ontworpen;
```

