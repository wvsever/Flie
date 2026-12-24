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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at de9231dbdf0260bed10435ca1b1c6ae1a1c9d3c1"
 }
]
```

## lk-3809a75d-2e02-474e-baf9-ac8efc4d44db

- inputSha256: `785d1c7a9f2fb5aa7b3bfc31dfc042392ed63fc57edc597469d3f40de3c16f61`
- dependencyDigests: `{"lk-20cffc52-5887-45ff-84c7-ec9fce35f550": "afe1b786c71de1e49cdcbc9ddd607150f3f6d804fe3a06699a9d5c247ba840fd", "lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853": "fada07d6c7fc037c470c85c07afe9e0405e7a42f3e2fc3709fc0ff1fda99eda6"}`
- passages: wellbeing-at-work-code-2017/p-ba6e255f775875324446db50 (context), wellbeing-at-work-code-2017/p-56a7bd86069e25e6b3262b4b (cited), wellbeing-at-work-code-2017/p-2a9fed3271e0d7cd79c67a88 (context), wellbeing-at-work-code-2017/p-a64bf8505561d597cd502fff (context), wellbeing-at-work-code-2017/p-2b9d7dc4fecae0bc5a4a3273 (cited), wellbeing-at-work-code-2017/p-cb742eab4573fdba157aeacd (context), wellbeing-at-work-code-2017/p-ecd76f728084209f023d5fce (context), wellbeing-at-work-code-2017/p-6e66c3e0b31e0b50a42d6419 (cited), wellbeing-at-work-code-2017/p-5e3ada8f1329fdc027ee8cc2 (context), welfare-act-1996/p-9980687cec1f2040c117d7ca (context), welfare-act-1996/p-4ebbb5d030129a22cc5405a5 (cited), welfare-act-1996/p-a9b5ab0a6dfc922d600c3bd7 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context), welfare-act-1996/p-95ec4dea753830ad44beb6ad (context), welfare-act-1996/p-39fcd8bccb18fe1c8f5a7e0f (cited), welfare-act-1996/p-f78f250008fe7a10c8500c44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3809a75d-2e02-474e-baf9-ac8efc4d44db","kind":"obligation","title":"Where a Committee for Prevention and Protection at Work exists, its worker representatives are entitled to appropriate training, not at their expense, given during working time or under the relevant collective agreements or statutory rules (Code arts. II.7-1 and II.7-30)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56a7bd86069e25e6b3262b4b","quote":"De werknemersvertegenwoordigers in het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56a7bd86069e25e6b3262b4b","quote":"hebben het recht op een passende opleiding."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56a7bd86069e25e6b3262b4b","quote":"Zij mag niet te hunnen laste komen en wordt gegeven tijdens de werktijd of overeenkomstig de desbetreffende collectieve arbeidsovereenkomsten of wettelijke regelingen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"wordt voor de toepassing van de hoofdstukken IV en V van deze titel onder Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"voor Preventie en Bescherming op het Werk."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6e66c3e0b31e0b50a42d6419","quote":"HOOFDSTUK IV. - De werking van het Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56a7bd86069e25e6b3262b4b","quote":"HOOFDSTUK V. - Het huishoudelijk reglement"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-4ebbb5d030129a22cc5405a5","quote":"s worden ingesteld in al de ondernemingen die gewoonlijk gemiddeld ten minste 50 werknemers tewerkstellen."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-39fcd8bccb18fe1c8f5a7e0f","quote":"Inwerkingtreding : 1 oktober 1996"}],"actor":{"text":"Worker representatives in the Committee for Prevention and Protection at Work, who hold the right. The text says the training may not be at their expense; it does not name who provides or pays for it.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Worker representatives in the Committee are entitled to appropriate training, which may not be at their expense.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only where the undertaking has a Committee for Prevention and Protection at Work. Art. II.7-30 is in chapter IV of title II.7 (between the headings of chapters IV and V), and for chapters IV and V 'Comité' means only that Committee (art. II.7-1, second paragraph, derogating from art. I.1-3, 14°), not the union delegation or the workers themselves who take its place under chapters II and III. Committees are set up in undertakings that usually employ on average at least 50 workers (Welfare Act art. 49, first paragraph); the further rules on when a Committee is required are stated in lk-20cffc52-5887-45ff-84c7-ec9fce35f550.","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"The training is given during working time or in line with the relevant collective agreements or statutory rules.","evidenceIds":["e3"]}],"limitations":["Research package rq-994ce29a51cc82d32f71c317568024b0 (wellbeing-at-work-code-2017). Passages: p-56a7bd86069e25e6b3262b4b (Art. II.7-30); context p-2b9d7dc4fecae0bc5a4a3273 (Art. II.7-1), p-6e66c3e0b31e0b50a42d6419 (Art. II.7-20, chapter IV heading) and welfare-act-1996 p-4ebbb5d030129a22cc5405a5 (Art. 49).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Welfare Act art. 49 read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 10 December 2026 was not verified against the Belgian Official Gazette. The averaging method and the social elections rules were not read.","Relevance to Flie: such training time could be recorded as paid working time with a reason code if the company wants; Flie does not decide its pay treatment.","LR5 improvement 2026-12-10: added the condition that a Committee for Prevention and Protection at Work exists (art. II.7-1, second paragraph, for chapter IV; Welfare Act art. 49, 50 workers), with DEPENDS_ON links to the definition record lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853 and the Committee threshold record lk-20cffc52-5887-45ff-84c7-ec9fce35f550; the actor no longer names the employer as provider or payer, which the text does not do.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853","evidenceIds":["e4","e5","e6","e7"],"note":"For chapter IV of title II.7, which contains art. II.7-30, 'Comité' has the meaning given in art. II.7-1, second paragraph: only the Committee for Prevention and Protection at Work."},{"type":"DEPENDS_ON","target":"lk-20cffc52-5887-45ff-84c7-ec9fce35f550","evidenceIds":["e8"],"note":"The right exists only where a Committee exists; Welfare Act art. 49 sets when Committees are set up."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9","e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.7-30, Art. II.7-1, Art. II.7-20, Art. 49."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1

- inputSha256: `5171a3407c4f2724fac8329a7a87184563e7bca65d3288eed6fd0e0bc55d016c`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (cited), wellbeing-at-work-code-2017/p-7e2318c5150cb3df83bb4440 (context), temporary-work-act-1987/p-737b634b94989a58d1d63060 (context), temporary-work-act-1987/p-808c90888fb96b2b1e5b75f3 (cited), temporary-work-act-1987/p-c29996c6903bb427b9276670 (cited), temporary-work-act-1987/p-8f81190847ad6cfd750ffd4d (context), temporary-work-act-1987/p-598b965f8dfca25343727884 (cited), temporary-work-act-1987/p-85756fcbde62f72ba8d52384 (context), temporary-work-act-1987/p-bb07aad8446456c000b6324d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1","kind":"obligation","title":"Codex on well-being at work arts. VI.4-20 and VI.4-21: since 22 December 2025 asbestos demolition or removal by the simple-operations technique may only be done by recognised companies or by companies on the FPS list of art. VI.4-23, except employers doing it only in their own company who meet the conditions and notify the HUA directorate (not for third parties); listed companies must be EEA companies with technical competence for the declared materials, lasting cooperation with staff, only trained staff (basic and yearly training), legal knowledge, a fixed storage place, separated zones where several companies work, no workers made available by another employer (ter beschikking gestelde werknemers, including but not limited to temporary agency workers), only listed or recognised subcontractors, TWW inspections and a validation of the work methods with measured exposure data within two years of the notification","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"kennis hebben van de wetgeving inzake welzijn op het werk"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"moeten de zones en taken van elke onderneming duidelijk afgebakend zijn"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"de door de algemene directie TWW nodig geachte onderzoeken ondergaan"},{"id":"e18","sourceId":"temporary-work-act-1987","passageId":"p-808c90888fb96b2b1e5b75f3","quote":"tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker"},{"id":"e19","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"kan een werkgever, naast zijn gewone activiteit(en), zijn vaste werknemers voor een beperkte tijd ter beschikking stellen van een gebruiker"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e21","sourceId":"temporary-work-act-1987","passageId":"p-c29996c6903bb427b9276670","quote":"<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>"},{"id":"e22","sourceId":"temporary-work-act-1987","passageId":"p-598b965f8dfca25343727884","quote":"<W 2000-08-12/62, art. 182, 1�, 009; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Companies carrying out asbestos removal by simple operations.","evidenceIds":["e1"]},"action":{"text":"Carry out simple operations only as a recognised or listed company; as a listed company meet the conditions of art. VI.4-21 (among them: a company set up under the law of an EEA state, technical competence for the declared materials, lasting cooperation with its staff, knowledge of the well-being legislation, a fixed storage place, clearly delimited zones and tasks where several such companies work on one site, undergoing the examinations the TWW directorate finds necessary), deploy only trained staff, use no workers made available (ter beschikking gestelde werknemers) for the demolition or removal work and only listed or recognised subcontractors.","evidenceIds":["e1","e2","e3","e10","e11","e6","e7","e8","e13","e14","e15","e16","e17","e18","e19"]},"exceptions":[{"text":"Employers working only in their own company may do simple operations if they meet the conditions and notify the HUA directorate; they may not work for third parties and are not listed.","evidenceIds":["e4","e12"]}],"timing":[{"text":"Inserted with effect from 22 December 2025.","evidenceIds":["e5"]},{"text":"Validation of the declared work methods with measured exposure data within two years of the notification.","evidenceIds":["e9"]}],"limitations":["Research packages rq-088a12889ab6324717d205eaac3460c0, rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-26b62002128c9ed1198f9185, p-72e97cdb7fbaa679f6b0c058.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Arts. VI.4-22 to VI.4-24 were read as context outside the package: listing follows a notification to the HUA directorate on the FPS form (art. VI.4-23), and a company is struck off the list after two years without notified simple operations or for breaches (art. VI.4-24). No transitional period for companies already doing simple operations before 22 December 2025 appears in the Codex text. The amending royal decree of 19 December 2025 is archived (asbestos-codex-amendment-royal-decree-2025-12-19): its art. 56 inserts arts. VI.4-19 to VI.4-24, its art. 64 puts the whole decree in force on 22 December 2025, and its repeal provisions (arts. 59 to 63) and time-limited derogations concern limit values and measuring methods only; it contains no transitional rule for simple operations.","Material finding: before this reform the FPS guidance (batch P1-059) described simple operations as open to any employer with trained workers. A construction company doing small asbestos-cement removals for clients now needs a listing or recognition under the text in force since 22 December 2025; the archived amending decree gives no transitional period. Whether the FPS applies any tolerance in practice is not known and is not law.","For Flie: an office warning on an asbestos work order when the company's own listing or recognition is not recorded is plausible; never a block, never a compliance claim.","LR5 improvement 2026-12-10: 'ter beschikking gestelde werknemers' (art. VI.4-21, 8°) was rendered as 'agency workers'; two independent reviews found this too narrow. The Code does not define the term here. The Act of 24 July 1987 (temporary-work-act-1987, archived) uses 'ter beschikking stellen' both for temporary agency workers made available to a user (art. 1, § 1bis) and for an employer that, besides its normal activity, makes its permanent workers available to a user for a limited time (art. 32, § 1), so title and action now keep the Dutch term as 'workers made available by another employer'. Whether the term reaches every form of making workers available was not settled. Agency workers are in any case barred from asbestos demolition and removal by art. X.2-16 (lk-b775567a-c5d0-4056-9001-7078b1bfd2c6).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e20","e21","e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.4-20, Art. VI.4-21, Art. 1, Art. 32. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3207f2db-aa03-433b-9a2d-46a343529e03

- inputSha256: `169ba01c9c31b8b87ebcac318040d79843e66643a429da385c44ea683b34e960`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-697c2f04c62733f0f55cd0c8 (context), wellbeing-at-work-code-2017/p-56cafdfa486867570ea6d84a (cited), wellbeing-at-work-code-2017/p-a285b3ee1871242eaedecc3d (cited), wellbeing-at-work-code-2017/p-edfe05816aedea4d060a41fa (context), wellbeing-at-work-code-2017/p-b22f32fe7feb1573585ff89a (cited), wellbeing-at-work-code-2017/p-358d534f264d2e6bf245f868 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3207f2db-aa03-433b-9a2d-46a343529e03","kind":"obligation","title":"For trainees (pupils or students working with an employer under a school learning programme) the employer analyses the risks as for young workers and sets prevention measures; before putting a trainee on a post needing health surveillance it gives the trainee and the school a document on the post, prevention measures, the specific risk, the trainee's obligations and any training, kept available to the inspector (Codex arts. X.4-2, X.4-3 and X.4-5)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a285b3ee1871242eaedecc3d","quote":"De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"Vooraleer een stagiair te werk te stellen op een werkpost of aan een activiteit waarvoor een type van gezondheidstoezicht noodzakelijk is, verstrekt de werkgever aan de stagiair en aan de onderwijsinstelling waar deze stagiair is ingeschreven, een document"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"alle toe te passen preventiemaatregelen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"de verplichtingen die de stagiair moet naleven in verband met de risico's eigen aan de werkpost of de activiteit;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"Dit document wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"met het oog op het opdoen van beroepservaring;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a285b3ee1871242eaedecc3d","quote":"Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10,"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"de beschrijving van de werkpost of de activiteit die een passend gezondheidstoezicht vereist;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"de aard van het risico dat een specifiek gezondheidstoezicht vereist;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b22f32fe7feb1573585ff89a","quote":"in voorkomend geval, de aangepaste opleiding met het oog op de toepassing van de preventiemaatregelen."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-56cafdfa486867570ea6d84a","quote":"in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer taking on a trainee (stagiair): a pupil or student who actually works for the employer under a learning programme of an educational institution, in conditions similar to its workers, to gain professional experience.","evidenceIds":["e1","e7","e12"]},"action":{"text":"Analyse the trainee's risks as under art. X.3-3 and set prevention measures, applying arts. X.3-4, X.3-8, X.3-9 and X.3-10 § 2 (the young-worker prevention measures, ban on dangerous work and its exception for training); before putting the trainee on a post or activity requiring health surveillance, give the trainee and the school a document describing the post, all prevention measures, the risk requiring specific surveillance, the trainee's obligations and any adapted training; keep it available to the inspector.","evidenceIds":["e2","e3","e4","e5","e6","e8","e9","e10","e11"]},"timing":[{"text":"The document is given before the trainee starts on such a post.","evidenceIds":["e3"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-56cafdfa486867570ea6d84a, p-a285b3ee1871242eaedecc3d, p-b22f32fe7feb1573585ff89a.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Vocational training under art. 2 § 1 of the Welfare Act is excluded from \"educational institution\"; that law was not read here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. X.4-2, Art. X.4-3, Art. X.4-5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8b587af-4349-4097-ada0-46fda5f3c9b3

- inputSha256: `21d626673ec494bd416aa53a388f5583cc67ef056190d99b1cb3e9583abf7d7e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b22f32fe7feb1573585ff89a (context), wellbeing-at-work-code-2017/p-358d534f264d2e6bf245f868 (cited), wellbeing-at-work-code-2017/p-95b2f096b9bad2d70f6c0a5b (cited), wellbeing-at-work-code-2017/p-f3e254fba98cf7a5d521d06f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8b587af-4349-4097-ada0-46fda5f3c9b3","kind":"obligation","title":"Where a trainee does work under health surveillance, the employer ensures it (by its own service or the school's occupational physician); the first employer of a first internship ensures the prior health assessment before the work, repeated only for a new risk, proven by the assessment form the trainee keeps for later employers; no prior assessment is needed for under-18s whose risk analysis shows no surveillance is needed or for mainly screen work, if school medical supervision was less than five years ago (Codex arts. X.4-6 and X.4-7)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"zorgt de werkgever ervoor dat dit type van gezondheidstoezicht wordt uitgevoerd."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de [1 preventieadviseur-arbeidsarts]1 van de interne of externe dienst van de onderwijsinstelling."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"De eerste werkgever bij wie de stagiair wordt tewerkgesteld voor zijn allereerste stage, zorgt ervoor dat de stagiair waarop een type van gezondheidstoezicht van toepassing is, de voorafgaande gezondheidsbeoordeling ondergaat, voordat hij hem belast met de arbeid."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"Bij elke opeenvolgende stage wordt de voorafgaande gezondheidsbeoordeling enkel herhaald, indien de stagiair wordt blootgesteld aan een nieuw risico waarvoor er nog geen gezondheidsbeoordeling is gebeurd."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"dat de stagiair ter beschikking moet houden van elke nieuwe werkgever bij wie hij nadien zal worden tewerkgesteld."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"ofwel jonger is dan 18 jaar en uit de resultaten van de risicoanalyse is gebleken dat elk type van gezondheidstoezicht overbodig is;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"ofwel een activiteit verricht die er hoofdzakelijk in bestaat met een beeldscherm te werken."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"beschikt over een attest dat bewijst dat hij minder dan vijf jaar geleden werd onderworpen aan het medisch schooltoezicht"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-95b2f096b9bad2d70f6c0a5b","quote":"Indien een stage een duurtijd heeft van meer dan zes maanden en indien de stagiair tijdens deze stage wordt blootgesteld aan de risico's die voorkomen in bijlage X.3-1, kan de [1 preventieadviseur-arbeidsarts]1 beslissen dat de voorafgaande gezondheidsbeoordeling wordt aangevuld met een periodieke gezondheidsbeoordeling."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"Bovendien onderwerpt hij de stagiair, in voorkomend geval, aan de inentingen of aan de dosimetrische controle, indien de stagiair, rekening houdend met het verbod bedoeld in artikel X.3-8, wordt blootgesteld aan ioniserende stralingen."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-358d534f264d2e6bf245f868","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Employer of a trainee exposed to a risk requiring health surveillance; in particular the first employer of a first internship.","evidenceIds":["e1","e3"]},"action":{"text":"Ensure the required type of health surveillance (and, where applicable, the vaccinations, or the dosimetric control where the trainee is exposed to ionising radiation); the first employer of a first internship ensures the prior health assessment before assigning the work.","evidenceIds":["e1","e10","e3"]},"conditions":[{"text":"The prior assessment is repeated at later internships only for a new risk not yet assessed; the trainee keeps the assessment form available to every later employer.","evidenceIds":["e4","e5"]},{"text":"For internships longer than six months with annex X.3-1 risks the occupational physician may add periodic assessment.","evidenceIds":["e9"]}],"exceptions":[{"text":"The employer may use the occupational physician of the school's internal or external service.","evidenceIds":["e2"]},{"text":"No prior assessment for a trainee under 18 whose risk analysis shows surveillance unnecessary, or doing mainly screen work, if he has a certificate of school medical supervision less than five years old.","evidenceIds":["e6","e7","e8"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-358d534f264d2e6bf245f868, p-95b2f096b9bad2d70f6c0a5b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Arts. I.4-46 to I.4-52 (assessment form) were not read. Flie may record that a trainee showed a form and its date as company data; not the medical content.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. X.4-6, Art. X.4-7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb

- inputSha256: `1030562a6c3b0c9e79b82a8b7877d7c1dab4f099a8efd7cd48465f1a0f0e228b`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (cited), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (context), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (cited), work-rules-act-1965/p-920ef5bdbb166703e504bb67 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb","kind":"exception","title":"Work Rules Act art. 14: temporary changes of working-day start and end or breaks made under a derogation from the statutory working-time regime need no amendment procedure but a dated, signed notice posted at least 24 hours ahead","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"de namen van de leden van de ondernemingsraad;"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"o) de dagen ter vervanging van de feestdagen;"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie."},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"in geval van invoeging of wijziging van de in artikel 6,"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"g) de namen van de leden van het comit"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"i) de namen van de leden van de syndicale afvaardiging;"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"de procedure, met inbegrip van de formele vereisten en de opzegtermijnen"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt."},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats."},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"}],"actor":{"text":"The employer.","evidenceIds":["e3"]},"action":{"text":"May temporarily change the work-rules provisions on the start and end of the normal working day and breaks, following a derogation from the general working-time regime, without the art. 11 to 13 procedure, by informing the workers concerned with a notice posted in the premises.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The notice is dated and signed and states the date the change takes effect.","evidenceIds":["e4"]},{"text":"Art. 15, third paragraph: the notices prescribed by arts. 11 to 14bis, including this art. 14 notice, must be posted at the same place as the notice stating where the work rules can be consulted, which is posted in a visible and accessible place (art. 15, first paragraph).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"Also outside the procedure: changes to listed factual entries, such as the holiday fund's name and address, names of works council, prevention committee and union delegation members, the days replacing public holidays, holiday duration and collective holiday dates, the termination procedure, including its formal requirements and notice periods, and the periods for appealing a dismissal, or the reference to the rules on these points (q), applicable CAOs, the alcohol and drug policy, and (from 1 January 2024) the illness-during-holiday formalities.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e18","e15"]}],"timing":[{"text":"At least 24 hours in advance.","evidenceIds":["e3"]}],"quantities":[{"text":"24 hours.","evidenceIds":["e3"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-0397a79e945492870dc25f2a, p-14934ed1853f7af5150a274c.","For Flie: a temporary change of a site's daily start or end time or breaks that follows a derogation from the general working-time regime set by working-time legislation needs this posted, dated and signed notice at least 24 hours before; other schedule changes are not covered by art. 14, 1°. Flie can help prepare and time-stamp a notice but posting it in the premises is the employer's act, and whether an electronic notice suffices was not established.","Whether 'lokalen van de inrichting' covers temporary construction sites was not established.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: the title and the Flie note now carry the art. 14, 1° condition that the temporary change follows a derogation from the statutory working-time regime. Art. 14 takes these changes out of the art. 12 procedure recorded in lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0.","LR5 improvement 2026-12-11: added the art. 15 posting-place rule (p-7fd53ed5abc9ae7491e10405, context outside the package): the art. 14 notice is posted where the notice on consulting the work rules is posted. Whether that place may be on a temporary construction site remains not established.","LR5 improvement 2026-12-11: art. 14, 2°, q) is now described as covering the termination-procedure entry itself (formal requirements, notice periods, appeal periods) or the reference to its rules, not only references (p-0397a79e945492870dc25f2a).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 14, Art. 15. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9cadcb26-d791-40e3-82c3-62f6096c0b68

- inputSha256: `d71dfbd7235a307b7ed233fbe856ef8a91334b7e1bf57b0f261a5996b94c1a57`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-d4815a8e7abd01dc64bde7ef (context), work-rules-act-1965/p-31e57246bfbaa2fb6c9b5461 (cited), work-rules-act-1965/p-b9ff50085f0fa30dab25dcf8 (context), work-rules-act-1965/p-6a7a4f978232dbe7be3e3bc8 (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (cited), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (context), social-documents-royal-decree-5-1978/p-b539033fb1c01142218d726c (cited), social-documents-royal-decree-5-1978/p-aa45be5e7bc2b99f351ce4cf (cited), social-documents-royal-decree-5-1978/p-638e420579de95affb304683 (context), social-documents-royal-decree-1980/p-eec69824dbb5009ec0310eab (context), social-documents-royal-decree-1980/p-6ca1a3c2c354e1c67e6105f7 (cited), social-documents-royal-decree-1980/p-57894018f1b8f2749a9ebef5 (cited), social-documents-royal-decree-1980/p-b10bd71e4c05ee71492e0706 (cited), social-documents-royal-decree-1980/p-38c54ecee3019747ef76cacb (context), social-documents-royal-decree-5-1978/p-3279ad10bc169c6ffa105c02 (context), work-rules-act-1965/p-ab9259e574e50e6d29c546af (context), work-rules-act-1965/p-3544c67f2f558086927ae262 (cited), work-rules-act-1965/p-b870cd2065df1fdddc351c1c (context), social-documents-royal-decree-5-1978/p-ec874f21bc42eb6baa4901f7 (context), social-documents-royal-decree-5-1978/p-e13a2ba62fd61918ac4d298c (cited), social-documents-royal-decree-5-1978/p-069be02c28ce966915df1223 (context), social-documents-royal-decree-1980/p-c6bd5646771da688815732d0 (context), social-documents-royal-decree-1980/p-8bd00c99e7c3224928aa26aa (cited), social-documents-royal-decree-1980/p-c0bdcd2d89b2875967968ffe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9cadcb26-d791-40e3-82c3-62f6096c0b68","kind":"reference","title":"Work Rules Act art. 20: employers must comply with the decrees implementing the Act of 26 January 1951 on simplifying social documents (a spent reference: the Act was repealed from 1 January 1981 and its 1952 implementing decree by the royal decree of 8 August 1980)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-31e57246bfbaa2fb6c9b5461","quote":"moeten zich gedragen naar de bepalingen van de besluiten genomen ter uitvoering van de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-31e57246bfbaa2fb6c9b5461","quote":"De werkgevers, met uitzondering van de in artikel 1, tweede lid, 2"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-31e57246bfbaa2fb6c9b5461","quote":"De Koning kan het geheel of een deel van de bepalingen van de voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan toepasselijk verklaren op de bij artikel 1, tweede lid,"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"met werkgevers: de personen die onder 1"},{"id":"e6","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-aa45be5e7bc2b99f351ce4cf","quote":"de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;"},{"id":"e7","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-aa45be5e7bc2b99f351ce4cf","quote":"worden opgeheven:"},{"id":"e8","sourceId":"social-documents-royal-decree-1980","passageId":"p-6ca1a3c2c354e1c67e6105f7","quote":"worden bewaard overeenkomstig de bepalingen van dit besluit."},{"id":"e9","sourceId":"social-documents-royal-decree-1980","passageId":"p-b10bd71e4c05ee71492e0706","quote":"Het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, treedt in werking op 1 januari 1981"},{"id":"e10","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-b539033fb1c01142218d726c","quote":"Hoofdstuk VI_ Slotbepalingen."},{"id":"e11","sourceId":"social-documents-royal-decree-1980","passageId":"p-57894018f1b8f2749a9ebef5","quote":"het koninklijk besluit van 12 november 1952 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving opgelegd is, gewijzigd bij het koninklijk besluit van 14 oktober 1953;"},{"id":"e12","sourceId":"social-documents-royal-decree-1980","passageId":"p-57894018f1b8f2749a9ebef5","quote":"Opgeheven worden:"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-d1bcc3a4e4236332f1665a9b","quote":"<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-3544c67f2f558086927ae262","quote":"Inwerkingtreding : 1 juni 1965"},{"id":"e15","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-e13a2ba62fd61918ac4d298c","quote":"Inwerkingtreding : 1 januari 1981"},{"id":"e16","sourceId":"social-documents-royal-decree-1980","passageId":"p-8bd00c99e7c3224928aa26aa","quote":"Inwerkingtreding : 1 januari 1981"}],"actor":{"text":"Employers covered by the Work Rules Act.","evidenceIds":["e2"]},"action":{"text":"Comply with the decrees issued under the Act of 26 January 1951 on simplifying documents whose keeping is required by social legislation.","evidenceIds":["e1"]},"conditions":[{"text":"The Act of 26 January 1951 to which art. 20 refers was repealed by art. 28, 1° of royal decree no. 5 of 23 October 1978 on keeping social documents, subject to transitional provisions; the consolidated art. 20 was not updated. Social documents prescribed under the 1951 Act are to be retained (bewaard) in accordance with the royal decree of 8 August 1980 (its art. 26).","evidenceIds":["e7","e6","e8"]},{"text":"The royal decree of 12 November 1952 on simplifying social documents (as amended on 14 October 1953) was repealed by art. 27, 1°, of the royal decree of 8 August 1980; whether it was the only decree implementing the 1951 Act was not checked.","evidenceIds":["e12","e11"]}],"exceptions":[{"text":"Persons treated as employers only because they employ people who work under another's authority otherwise than under an employment contract (art. 1, second paragraph, 2°) are excluded, unless the King declares the 1951 Act and its decrees applicable to them.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Royal decree no. 5, including its art. 28 in chapter VI (final provisions), entered into force on 1 January 1981 under art. 28 of the royal decree of 8 August 1980 (except art. 4 § 2 and chapter V sections 1 and 3 and art. 17, with other dates); the 1951 Act is therefore read as repealed from 1 January 1981, subject to any transitional provisions of the King, which were not checked.","evidenceIds":["e9","e10","e7"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-31e57246bfbaa2fb6c9b5461). Art. 1 (p-d1bcc3a4e4236332f1665a9b, outside the package) is cited to identify the excluded persons.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: this article only refers onward, and to a repealed Act: royal decree no. 5 of 23 October 1978 (social-documents-royal-decree-5-1978), art. 28, 1°, repealed the Act of 26 January 1951, and the royal decree of 8 August 1980 (social-documents-royal-decree-1980) governs the social documents. Whether art. 20 must now be read as a reference to royal decree no. 5 and its decrees is not stated in a saved text; no text makes that substitution expressly. The 1951 Act is archived only as a scanned Gazette excerpt without extractable text (social-documents-simplification-act-1951-01-26-gazette-excerpt), was not read and is not needed for current duties. Whether a royal decree under the second paragraph exists was not checked.","For Flie: the social documents decrees, not this article, determine which personnel and working-time records must be kept.","LR5 improvement 2026-12-11: added the 1 January 1981 entry into force of royal decree no. 5 (royal decree of 8 August 1980, art. 28; art. 28 of royal decree no. 5 sits after the heading of chapter VI) and the repeal of the royal decree of 12 November 1952 by art. 27, 1°, of the 1980 decree, and qualified the title as a spent reference. The archived Justel texts of royal decree no. 5 and of the 1980 decree were not re-checked for amendments after their consolidation dates.","LR5 improvement 2026-12-11: corrected the statement that the 1951 Act is not archived; a scanned Gazette excerpt is archived but has no extractable passages and was not read.","LR5 improvement 2026-12-11: 'worden bewaard' in art. 26 of the royal decree of 8 August 1980 is now rendered as retained, not kept, so it is not read as a duty to keep the old documents up to date.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e13","e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 1, Art. 20, Art. 28, Art. 26, Art. 27. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88434593-6337-457f-91b4-3de21c9dd3c0

- inputSha256: `26ace965e2f6f2f5973a0cd7ac78d10b903101c3947f20dd7aa5445aa9484f3f`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88434593-6337-457f-91b4-3de21c9dd3c0","kind":"obligation","title":"Work Rules Act art. 6/1: work rules for flexitime (glijdend uurrooster) must state core and flexible time, maximum and average hours, the reference period, recovery rules and sanctions, with an annex","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"b) de maximale dagelijkse en wekelijkse arbeidsduur;"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"c) de gemiddelde dagelijkse arbeidsduur;"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster."},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"Deze bijlage maakt integraal deel uit van het arbeidsreglement."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"op voorwaarde dat alle vermeldingen bepaald bij"},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"An employer applying flexitime under art. 20ter of the Labour Act of 16 March 1971.","evidenceIds":["e1"]},"action":{"text":"Adds to the work rules: start and end of core and flexible time and break lengths; maximum daily and weekly hours; average daily hours; start and end of the averaging period; rules for recovering hours worked above or below the average within the reference period; and specific sanctions for breaches of the flexitime rules; plus an annex restating all flexitime rules, which is part of the work rules.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e11"]},"exceptions":[{"text":"By derogation from arts. 11 and 12, a company-level collective agreement under art. 20ter that amends the work rules is inserted from its deposit at the registry, if it contains all § 1 entries.","evidenceIds":["e9","e12","e13"]}],"timing":[{"text":"Inserted by the Act of 5 March 2017, in force 1 February 2017.","evidenceIds":["e10"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-53e118b1a4f71c40a5cc9329.","Related: lk-7cab0cc3-7a41-4f84-83c6-2388585c71a8 (Labour Act art. 20ter flexitime limits).","For Flie: a flexitime balance shown to workers would follow the company's own core times, averaging period and recovery rules; Flie does not validate them.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 6/1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-96e357b5-c507-470e-91e5-39b6c8f49c80

- inputSha256: `ebadb1aa849464ff565d99369b536edabf1edf5937c841c8c80d88ef8e40f965`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (context), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (cited), work-rules-act-1965/p-452a68e64179b767dfbfa286 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96e357b5-c507-470e-91e5-39b6c8f49c80","kind":"obligation","title":"Work Rules Act art. 6/2: work rules for an alternating-week regime must set the average weekly hours over the cycle, weekdays, daily window and minimum and maximum daily and weekly hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"de minimale en maximale dagelijkse arbeidsduur;"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"de minimale en maximale wekelijkse arbeidsduur.]1"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"moet het arbeidsreglement, in afwijking van artikel 6, "},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-6570aad551552c3a6f6946f0","quote":"<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"The employer, for workers in an alternating-week regime under art. 20quater of the Labour Act.","evidenceIds":["e1"]},"action":{"text":"Sets in the work rules, instead of the art. 6 § 1, 1° entries, the framework of the regime: the average weekly hours to be met within the cycle, the weekdays on which work can be scheduled, the daily window, and the minimum and maximum daily and weekly hours.","evidenceIds":["e2","e3","e4","e5","e6","e8","e9"]},"timing":[{"text":"Inserted by the Act of 3 October 2022, in force 20 November 2022.","evidenceIds":["e7"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-6570aad551552c3a6f6946f0.","The Labour Act art. 20quater conditions (written request and agreement, cycle length, daily and weekly limits, notice to stop, documents kept) are in the saved Labour Act and recorded in lk-ef8569e4-da70-46ef-9dd8-be269ff4d8b3 and lk-ed5bad6d-bb63-4c77-af89-711451fc92ff.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 6/2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f

- inputSha256: `9c4c3a6d4ffbb35faa24f89b5171deee0d7c2beb5e265157d4c6ea320d623df2`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-b1cad0f7818ebb8c9a53a793 (context), working-time-definitions-royal-decree-2001/p-eca7d7ddde11eee40b17c6e8 (cited), working-time-definitions-royal-decree-2001/p-f6e721152312544756299eea (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (context), rsz-dmfa-working-time-codification/p-0d3b82aeb947f93f35941e04 (context), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (cited), rsz-dmfa-working-time-codification/p-65da66fa58cbab6683f4e04a (context), rsz-dmfa-working-time-codification/p-fd695a8eae795d1f432dd1c3 (context), rsz-dmfa-working-time-codification/p-d5e68ef60a65925295f74e91 (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f","kind":"definition","title":"Royal decree of 10 June 2001 art. 16: catch-up rest, including 'construction catch-up rest' under royal decree no. 213 or a PC 124 working-time reduction agreement, kept apart from other catch-up rest","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"Onder \" inhaalrust \" wordt verstaan :"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"\" inhaalrust bouwbedrijf \" : de afwezigheid van het werk wegens rust bedoeld in het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comit"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"afgesloten collectieve arbeidsovereenkomst met betrekking tot de arbeidsduurvermindering;"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"\" inhaalrust, andere dan inhaalrust bouwbedrijf \" : de afwezigheid van het werk"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"Deze rust wordt toegekend ingevolge de in de artikelen 14 en 15 van dit besluit bedoelde prestaties;"},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-eca7d7ddde11eee40b17c6e8","quote":"\" inhaalrust in het kader van arbeidsduurvermindering \" : de afwezigheid van het werk wegens rust toegekend in het kader van een regeling van vermindering van de arbeidsduur."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"in de huidige praktijk niet zelden verkeerdelijk als \" vakantiedagen \" gekwalificeerd - worden voortaan gedefinieerd als \" inhaalrust bouwbedrijf \""},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen."},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen."},{"id":"e12","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-86134ec69646b0ed06219fce","quote":"de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden."},{"id":"e14","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e16","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Employers declaring absences for catch-up rest, including PC 124 construction employers.","evidenceIds":["e1","e2"]},"action":{"text":"Distinguish three kinds of catch-up rest: catch-up rest other than construction (rest under the Labour Act or the Public Holidays Act granted for extra work under arts. 14 and 15), 'construction catch-up rest' (rest under royal decree no. 213 of 26 September 1983 or a PC 124 working-time reduction agreement) and catch-up rest under a working-time reduction scheme.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"According to the Report, the construction absence days under royal decree no. 213 or a PC 124 agreement, often wrongly called 'holidays', are defined as construction catch-up rest, granted under a working-time reduction scheme.","evidenceIds":["e7","e8"]},{"text":"According to the Report, both the royal-decree and the collective-agreement catch-up rest days are treated as assimilated days in the social-security schemes.","evidenceIds":["e9"]},{"text":"Art. 2 of royal decree no. 213 gives construction workers six rest days for every year after 2000, on dates set by the King after advice of the joint committee, and treats these days as working days for social security.","evidenceIds":["e10","e11","e13"]},{"text":"RSZ guidance (DmfA instructions 2026/4, not law): the construction catch-up rest days granted as working-time reduction are declared under code 12, apart from other catch-up rest (code 1).","evidenceIds":["e12","e14"]}],"quantities":[{"text":"Six rest days a year under art. 2 of royal decree no. 213 (every year after 2000).","evidenceIds":["e10"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-eca7d7ddde11eee40b17c6e8, p-dbe47cd5b70a99de4907cc79).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 2 of royal decree no. 213 (royal-decree-213-1983) was read: six rest days a year, assimilated to working days for social security, which confirms the Report. The further rest days come from PC 124 working-time reduction agreements and the yearly dates from royal decrees (see the PC 124 rest-days propositions of batch P1-040 and pc124-rest-days-royal-decree-2022-05-18); they are not repeated here. The RSZ code is guidance, not law.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: PC 124 collective rest days ('ADV' or 'compensatiedagen') could be recorded as their own absence type rather than as holiday; the label used in payroll exports must be confirmed with the payroll provider.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e15","e16"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 16, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804

- inputSha256: `8d606aef301858afe2e0d8483a03867098be01c9d23883de00c974679297c6f9`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-552098d552bba887c88bed4a (context), working-time-definitions-royal-decree-2001/p-a909060b424871d0979ccf92 (cited), working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (cited), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (context), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (cited), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804","kind":"definition","title":"Royal decree of 10 June 2001 art. 21: replacement day for a public holiday that falls on a Sunday or a usual day of inactivity; per the Report, the employer keeps paying replacement days within 30 days after a suspension for illness, accident or maternity starts","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-a909060b424871d0979ccf92","quote":"Onder \" vervangingsdag van een feestdag \" wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-a909060b424871d0979ccf92","quote":"met uitzondering van de vervangingsdag bedoeld in artikel 22."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"Voor deze dagen worden geen uitkeringen toegekend."},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"a) een ziekte of een ongeval;"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"De werknemer behoudt het recht op het loon voor de feestdagen die vallen :"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is"},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"}],"actor":{"text":"Employers declaring replacement days for public holidays.","evidenceIds":["e1"]},"action":{"text":"Declare as a replacement day the absence on a day that replaces a public holiday coinciding with a Sunday or a usual day of inactivity, under section 2 of chapter II of the Public Holidays Act.","evidenceIds":["e1"]},"conditions":[{"text":"According to the Report, the replacement day is defined separately because the employer must keep paying wage for replacement days in the thirty days after the start of a suspension for illness, accident, occupational disease or maternity rest, and no benefits are granted for those days.","evidenceIds":["e3","e4"]},{"text":"The thirty-day rule the Report refers to is art. 12, 3° of the royal decree of 18 April 1974: the worker keeps the wage for the public holidays falling in the thirty days after the start of a suspension caused by illness or accident, by a work accident or occupational disease with total incapacity, by pregnancy or maternity rest, or by a strike or lock-out meeting art. 11.","evidenceIds":["e7","e5","e6"]}],"exceptions":[{"text":"A replacement day in a period of temporary unemployment is covered by art. 22.","evidenceIds":["e2","e8"]}],"quantities":[{"text":"Thirty days after the start of the suspension (Report).","evidenceIds":["e3"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-a909060b424871d0979ccf92, p-dbe47cd5b70a99de4907cc79).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 12 of the royal decree of 18 April 1974 (royal-decree-1974-04-18) was read: it sets the thirty-day rule (3°) and a fourteen-day rule for other suspensions (4°). Art. 12 speaks of public holidays; that a replacement day is treated as the public holiday it replaces follows from the Public Holidays Act (public-holidays-act-1974), which was not re-read here.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: replacement days chosen by the company (or by PC 124 agreement) could be recorded as their own calendar entries.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e9","e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 21, Art. 16, Art. 22, Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7809be0b-4986-464f-ac4a-bcc279b400ca

- inputSha256: `d5c13b2c2973dd323451dd55c515db0cbf5d302d65392ee28a152258e6501213`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-63533aee132916a8fcc78d00 (context), working-time-definitions-royal-decree-2001/p-3f6401a0afbb1fb4270d4e06 (cited), working-time-definitions-royal-decree-2001/p-d55ee9a89590e3a251763476 (context), working-time-definitions-royal-decree-2001/p-9bd427fcd0d3fead26eb1c77 (context), working-time-definitions-royal-decree-2001/p-8c3f8bee1a54d24470a2503d (cited), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (context), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-515e720f7f4f9fc6d97859a3 (cited), working-time-definitions-royal-decree-2001/p-286f2589d495be5efabfd6a9 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7809be0b-4986-464f-ac4a-bcc279b400ca","kind":"definition","title":"Royal decree of 10 June 2001 art. 30: unpaid absence for incapacity for work or prophylactic leave; per the Report, guaranteed wage of the first week and the guaranteed monthly wage are borne solely by the employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3f6401a0afbb1fb4270d4e06","quote":"Onder \" afwezigheid zonder behoud van loon ingevolge arbeidsongeschiktheid of ingevolge profylactisch verlof \" wordt verstaan de afwezigheid op het werk zonder behoud van loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3f6401a0afbb1fb4270d4e06","quote":"met uitzondering van de afwezigheden bedoeld in de artikelen 24, 28, 29 en 52."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"Een aantal van deze afwezigheden zijn uitsluitend ten laste van de werkgever : \" arbeidsongeschiktheid met gewaarborgd loon eerste week \" (artikel 25) en \" arbeidsongeschiktheid met gewaarborgd maandloon \" (artikel 27)."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"De afwezigheden wegens arbeidsongeschiktheid zoals bepaald in de artikelen 26, 28, 29 en 30, kunnen geheel of gedeeltelijk ten laste worden genomen door de verplichte ziekte- en invaliditeitsverzekering"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"Het is evenwel niet aangewezen deze oorzaak op te vragen aan de werkgever."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-515e720f7f4f9fc6d97859a3","quote":"<Opgeheven bij W 2016-05-16/01, art. 20, 006; Inwerkingtreding : 02-06-2016>"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8c3f8bee1a54d24470a2503d","quote":"Wat betreft de \" arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. nr. 12bis of nr. 13bis \" (artikel 28)"},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employers declaring absences for incapacity for work.","evidenceIds":["e1"]},"action":{"text":"Declare as unpaid absence for incapacity or prophylactic leave the absence without wage during the suspension of the contract for incapacity or prophylactic leave under art. 239, § 1 of the royal decree of 3 July 1996, other than the absences of arts. 24, 28, 29 and 52.","evidenceIds":["e1","e2"]},"conditions":[{"text":"According to the Report, guaranteed wage of the first week (art. 25) and the guaranteed monthly wage (art. 27) are borne solely by the employer; the absences of arts. 26, 28, 29 and 30 can be taken over wholly or partly by health, accident or occupational-disease insurance.","evidenceIds":["e3","e4","e6"]},{"text":"In its remarks on art. 28 (incapacity with a supplement or advance under CAO no. 12bis or 13bis), the Report states that it is not advisable to ask the employer for the legal cause of the incapacity (illness, work accident, occupational disease); the remark is not made about art. 30.","evidenceIds":["e8","e5"]}],"exceptions":[{"text":"Art. 24 (waiting day), excluded from art. 30 and explained in the Report, was repealed with effect from 2 June 2016.","evidenceIds":["e7"]}],"limitations":["Research package rq-aab06618621564e72f7a608365cdb8d6 (p-8c3f8bee1a54d24470a2503d, p-6ee9a9d11cedd3aa16bafe17, report on arts. 24 to 30). Research package rq-8d33ec191640bdf194a54664130a5145 (p-3f6401a0afbb1fb4270d4e06, art. 30). Art. 24 (p-515e720f7f4f9fc6d97859a3) lies outside the packages and is cited for its repeal.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","The Report passage on the waiting day (art. 24) describes a definition repealed by the Act of 16 May 2016; no proposition is made on it.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: absence records for illness should hold no diagnosis or cause; the payroll provider determines guaranteed-wage periods. Health data handling falls under the Privacy Act art. 9 and the GDPR.","LR5 improvement 2026-12-11: the Report's remark on not asking the employer for the cause is now attributed to its discussion of art. 28, not to art. 30.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 30, Art. 24, Art. 54."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c55d8418-e48e-475c-a095-feb18a8ac2e2

- inputSha256: `94a1f6a3a77e34d7c30f5b8626101fed83ff99e8bc6ed74cd0c1a129adcac3ba`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-d55ee9a89590e3a251763476 (context), working-time-definitions-royal-decree-2001/p-89dd4f980dffb05748376fcb (cited), working-time-definitions-royal-decree-2001/p-b31334d08435636060638ecd (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (context), labour-act-1971/p-18982cf9c145b3edc33bfa04 (cited), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), health-insurance-royal-decree-1996-07-03/p-c6b871aa99c5cc9ee9e0963f (context), health-insurance-royal-decree-1996-07-03/p-388f82c6f62020a408995c50 (cited), health-insurance-royal-decree-1996-07-03/p-6634ce232207dc3009f4e290 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c55d8418-e48e-475c-a095-feb18a8ac2e2","kind":"definition","title":"Royal decree of 10 June 2001 art. 32: adapted work with loss of wage, as a maternity-protection measure or after a work accident or occupational disease (incapacity of at least 30%) or with the medical adviser's consent; per the Report, the nature of the risk is not asked of the employer except for maternity protection","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"\" aangepaste arbeid met loonverlies als maatregel van moederschapsbescherming \" : het verrichten van de arbeidsprestaties van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"waarvoor de werkgever aan de betrokken werkneemster een loon verschuldigd is dat lager ligt dan het loon uit haar gewone activiteit;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"\" andere aangepaste arbeid met loonverlies \" : het verrichten van arbeidsprestaties door een slachtoffer van een arbeidsongeval, een ongeval overkomen op weg van of naar het werk of van een beroepsziekte van wie de arbeidsongeschiktheid ten minste 30 pct. bedraagt"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"of door een werknemer die in staat van primaire ongeschiktheid of van invaliditeit is en die arbeid verricht met toestemming van de adviserende geneesheer"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"overplaatsing naar werk overdag;"},{"id":"e9","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-388f82c6f62020a408995c50","quote":"en van wie het loon, ontvangen na de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden of na de verandering van arbeidsplaats, lager ligt dan het loon uit haar gewone activiteit, kan aanspraak maken op een moederschapsuitkering waarvan het bedrag wordt vastgesteld op 60 % van het verschil"},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-89dd4f980dffb05748376fcb","quote":"of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"health-insurance-royal-decree-1996-07-03","passageId":"p-388f82c6f62020a408995c50","quote":"<KB 2018-02-04/01, art. 1, 263; Inwerkingtreding : 01-01-2018>"},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-18982cf9c145b3edc33bfa04","quote":"<W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995>"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"<W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995>"}],"actor":{"text":"Employers of workers doing adapted work at a lower wage.","evidenceIds":["e2"]},"action":{"text":"Declare adapted work with loss of wage in two kinds: as a maternity-protection measure for a pregnant, recently delivered or breastfeeding worker, and other adapted work by a victim of a work or commuting accident or occupational disease with at least 30% incapacity, or by a worker in primary incapacity or invalidity working with the consent of the medical adviser, in each case for a wage lower than that of the usual activity.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"According to the Report, except for maternity protection the nature of the risk is not communicated, as it is not appropriate to ask the employer for it.","evidenceIds":["e5"]},{"text":"The maternity-protection measures are those of arts. 42 and 43 of the Labour Act: where a risk is found, a temporary adaptation of working conditions or risk-related working hours or, failing that, other permitted work (art. 42, § 1, 1° and 2°), and a transfer to day work for a worker who may not be required to work at night (art. 43); art. 32 also cites art. 43bis, second paragraph, of the Labour Act, which is not set out here.","evidenceIds":["e6","e7","e8","e10"]},{"text":"Where the wage after such a maternity-protection measure (adapted working conditions or hours, or another workplace) is lower than the wage from her usual activity, the worker can claim a maternity benefit of 60 pct. of the difference between the lost wage and the occupational income she receives after the measure (art. 219ter, § 1 of the royal decree of 3 July 1996).","evidenceIds":["e9"]}],"quantities":[{"text":"Incapacity of at least 30% for adapted work after a work accident, commuting accident or occupational disease.","evidenceIds":["e3"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-89dd4f980dffb05748376fcb). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, report on arts. 31 to 34).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: arts. 42, 43 and 43bis of the Labour Act (labour-act-1971) were read. They oblige the employer to adapt the work or give other work; whether the wage drops is not in those articles. Where neither measure is possible the contract is suspended (art. 42, § 1, 3°), which is not adapted work.","9 December 2026, archived texts: art. 219ter of the royal decree of 3 July 1996 implementing the Health Insurance Act (health-insurance-royal-decree-1996-07-03, Justel, text updated to 23 November 2026) was read: it gives the benefit that tops up a lower wage after a measure under arts. 42, § 1, first paragraph, 1° or 2°, or 43, § 1, second paragraph, 1° of the Labour Act. The ceiling on the difference (art. 87 of the coordinated Act) and the definition of the lost wage (art. 113) were not read. Art. 219bis of the same decree (benefit of 78.237 pct. where the contract is suspended) concerns the case that is not adapted work.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: such workers could have reduced planned hours, but Flie should not store the medical reason; this is health data under the GDPR and the Privacy Act.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e11","e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 219ter, Art. 32, Art. 54, Art. 42, Art. 43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66714027-7f80-4cd2-945d-b04826de9e10

- inputSha256: `659400ce3237e68275db6881a7db50171b2fbd87503a267362442ae98db2bec4`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-e925640ef313e8be8dd1c430 (context), working-time-definitions-royal-decree-2001/p-896712f6a138c9561dd43683 (cited), working-time-definitions-royal-decree-2001/p-e7af09818e4893fb8faa9155 (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66714027-7f80-4cd2-945d-b04826de9e10","kind":"definition","title":"Royal decree of 10 June 2001 art. 40: unpaid absence while sitting as a social judge or counsellor in the labour courts; per the Report, unpaid absences under arts. 39 to 50 are in principle not borne by social security","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-896712f6a138c9561dd43683","quote":"Onder \" functie van rechter in sociale zaken \" wordt verstaan de afwezigheid op het werk zonder behoud van loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-896712f6a138c9561dd43683","quote":"gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en rechtbanken."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" functie van rechter in sociale zaken \" (artikel 40)"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-896712f6a138c9561dd43683","quote":"ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 28, "},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employers of a worker who sits as a social judge or counsellor.","evidenceIds":["e1"]},"action":{"text":"Declare as an unpaid absence the time the worker must sit as counsellor or judge in social matters in the labour courts and tribunals (suspension under art. 28, 3° of the Employment Contracts Act).","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"According to the Report, this and the other unpaid absences of arts. 39 to 50 are in principle not borne by social security.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-896712f6a138c9561dd43683). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, p-ebf5eac054d4e8cd8e2d0e45, report on arts. 39 to 50).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: rare absence type; it could be one entry in a configurable absence list.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 54."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffd44207-075e-4225-85eb-2c519d82b381

- inputSha256: `1f86813c4ed2cc8de7e85b91eafc7f2c51751ceb045fcca6f5ffdae8c7c72d8e`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9140e9aa2f60ee217c371b38 (context), working-time-definitions-royal-decree-2001/p-45625552f7df22d516941265 (cited), working-time-definitions-royal-decree-2001/p-6f3af85f22f83b110646401b (context), working-time-definitions-royal-decree-2001/p-f9f8e881c92a8b86d322a4b0 (context), working-time-definitions-royal-decree-2001/p-ef00b64a8c9a60772b1f4775 (cited), working-time-definitions-royal-decree-2001/p-7eb2119fa33bdadfc8a5719e (context), working-time-definitions-royal-decree-2001/p-9300d3f67fbf3c5461be9250 (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), employment-contracts-act-1978/p-93573d772f2e6fac88e0339b (context), employment-contracts-act-1978/p-8be670a9a4bfd16086a6af7f (cited), employment-contracts-act-1978/p-14098c14dd502a9c0e98ccc2 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffd44207-075e-4225-85eb-2c519d82b381","kind":"definition","title":"Royal decree of 10 June 2001 art. 53: temporary unemployment for technical breakdown under art. 49 of the Employment Contracts Act, excluding the period in which the manual worker keeps the normal wage (art. 36)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-45625552f7df22d516941265","quote":"Onder \" tijdelijke werkloosheid ingevolge technische stoornis \" wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 49 van de wet van 3 juli 1978"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-45625552f7df22d516941265","quote":"met uitzondering van de periode waarbinnen de werkman het recht op normaal loon behoudt."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ef00b64a8c9a60772b1f4775","quote":"Onder \" technische stoornis in de onderneming \" wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon in toepassing van artikel 49"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-6ee9a9d11cedd3aa16bafe17","quote":"niet ten laste kan worden genomen door de werkloosheidsverzekering."},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" tijdelijke werkloosheid ingevolge technische stoornis \" (artikel 53)"},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"moet beschouwd worden als de eerste dag van de periode van zeven dagen."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"wanneer hij weigert elk vervangingswerk te aanvaarden"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-8be670a9a4bfd16086a6af7f","quote":"<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>"},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employers whose workers' contracts are suspended for a technical breakdown in the company.","evidenceIds":["e1"]},"action":{"text":"Temporary unemployment for technical breakdown means the absence under art. 49 of the Employment Contracts Act after the period in which the manual worker keeps the normal wage; the paid period itself is technical breakdown with normal wage, defined separately in art. 36.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"According to the Report, temporary unemployment under arts. 51 to 60 (including art. 53) can be borne by unemployment insurance and its declaration lets the sector decide on the benefit, whereas the paid technical-breakdown absence of art. 36 cannot.","evidenceIds":["e4","e5","e6"]},{"text":"Under art. 49 of the Employment Contracts Act the manual worker keeps the normal wage for seven days from the date of the technical breakdown; the working day interrupted by the breakdown and paid under art. 27 counts as the first of the seven days. The worker loses that wage by refusing suitable replacement work.","evidenceIds":["e7","e8","e9"]},{"text":"The employer notifies the National Employment Office (RVA) electronically of the date and nature of the breakdown and the start of the suspension at the latest on the first working day after the breakdown, and sends the list of the workers concerned within six days; an employer who does not, or does so late, owes the normal wage for six days from the first day of unemployment (art. 49).","evidenceIds":["e10","e11","e12"]}],"quantities":[{"text":"Seven days of normal wage from the date of the breakdown; notification by the first working day after it and list of workers within six days; six days of normal wage as the sanction for a missing or late notification (art. 49 of the Employment Contracts Act).","evidenceIds":["e7","e10","e11","e12"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-45625552f7df22d516941265). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-6ee9a9d11cedd3aa16bafe17, p-ebf5eac054d4e8cd8e2d0e45, report on arts. 35 to 60). Art. 36 (p-ef00b64a8c9a60772b1f4775) lies outside the packages and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 49 of the Employment Contracts Act (employment-contracts-act-1978) was read and its paid period and notifications are now in the claims. The King's detailed rules for the electronic notification, and the director's refusal to recognise a breakdown (in which case the wage stays due for the whole suspension), were not read further. PC 124 rules on recovering allowances for technical, weather and economic unemployment are covered by the P1-040 propositions on the supplementary unemployment CAO.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a site stop for a breakdown could be recorded with its own reason so that paid days and temporary-unemployment days can be separated in the export; Flie must not file the unemployment declaration.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the action was reworded from an instruction (\"Declare as ...\") to the definition art. 53 gives; the art. 49 duties in the conditions repeat lk-5cc8baa7-45fa-4bec-b0ba-b8e393623055 for context and are left unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-10-01","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 49, Art. 53, Art. 36, Art. 54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c

- inputSha256: `41f32932b3cc7034048481072100fdc1990b7344f57ff50d60f9eafd155abe99`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-c0522192dfb581fabeba0be0 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (cited), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (context), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (cited), working-time-definitions-royal-decree-2001/p-7ea63317184578ddf99bfe23 (context), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c","kind":"definition","title":"Royal decree of 10 June 2001 art. 69: its definitions replace, by operation of law, non-matching working-time definitions in the social-security schemes; derogations only by the King after reasoned advice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De Koning kan afwijkingen bepalen op de in dit besluit genomen definities."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-44ecc03c887f0a7defe74706","quote":"Afwijkingen zijn slechts toegelaten na een met redenen omkleed advies van de Nationale Arbeidsraad"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-44ecc03c887f0a7defe74706","quote":"Het is dus in principe uitgesloten dat een begrip dat gedefinieerd wordt in onderstaand koninklijk besluit"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-44ecc03c887f0a7defe74706","quote":"De Raad van State wijst op de rechtsonzekerheid die deze bepaling kan meebrengen"},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Co"},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad."},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-44ecc03c887f0a7defe74706","quote":"De Raad van State merkt op dat de Koning in geen geval bevoegd is om af te wijken van het begrippenkader"},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"(Nota : Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1)"},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"The social-security schemes listed in art. 1 of the decree.","evidenceIds":["e1"]},"action":{"text":"Working-time definitions in those schemes that do not match the decree are replaced by the decree's definitions from its entry into force.","evidenceIds":["e1"]},"conditions":[{"text":"According to the Report, a term defined in the decree is in principle not used in a narrower or wider sense in a sector scheme unless the basic regulation provides for a derogation.","evidenceIds":["e4"]}],"exceptions":[{"text":"The King may set derogations, only after reasoned advice of the General Coordination Committee of the Crossroads Bank for Social Security and of the National Labour Council. The Report adds the Council of State's remark that the King may in no case derogate from the framework of terms on the basis of the sector-specific statutory powers.","evidenceIds":["e2","e6","e7","e3","e8"]}],"timing":[{"text":"From the entry into force of the decree (1 January 2003); the Report notes the Council of State's warning of legal uncertainty about which notion replaces which.","evidenceIds":["e1","e9","e5"]}],"limitations":["Research package rq-aab06618621564e72f7a608365cdb8d6 (p-44ecc03c887f0a7defe74706, report on art. 69). Art. 69 itself (p-1b994f21f1c9887cb802b504) and art. 70 (p-35f3e7f1003edaec5652d066) lie outside the package and are cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","The Report records that the Council of State warned of legal uncertainty about which term replaces which; no royal decree making derogations was read.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 69, Art. 70."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9

- inputSha256: `626b9bf2abe08258553809af033fb15bab3c2677f2beccc1fd5fb19d6ae8248b`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-d9fce468d5aea4f4d689be6f (context), working-time-definitions-royal-decree-2001/p-1dba838aa51da8aac7c180d1 (cited), working-time-definitions-royal-decree-2001/p-77612cd457f3cdae436b6fdf (cited), working-time-definitions-royal-decree-2001/p-7969b13e5276744cd56138c7 (cited), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (context), rsz-dmfa-working-time-codification/p-fd695a8eae795d1f432dd1c3 (context), rsz-dmfa-working-time-codification/p-d5e68ef60a65925295f74e91 (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9","kind":"reference","title":"Report to the King on the royal decree of 10 June 2001: the employer is the authentic source of working-time data on the performance, suspension and end of the employment contract, declared once and electronically in the multifunctional declaration","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1dba838aa51da8aac7c180d1","quote":"De invoering van een multifunctionele aangifte heeft als doel de werkgever toe te laten de gegevens inzake lonen en arbeidstijden van werknemers, nodig voor de berekening en de inning van de bijdragen en de berekening van uitkeringen van sociale zekerheid, eenmalig en elektronisch mee te delen."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1dba838aa51da8aac7c180d1","quote":"De bedoeling is dat eenmaal gegevens meegedeeld zijn, ze via het netwerk van de Kruispuntbank voor alle sectoren van sociale zekerheid beschikbaar zijn."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-77612cd457f3cdae436b6fdf","quote":"Op basis van de analyses van de arbeidstijdgegevens werd immers vastgesteld dat de huidige begrippen zoals arbeidsdag, gewerkte dag, bezoldigde dag, gelijkgestelde dag per sector een andere betekenis hebben."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-77612cd457f3cdae436b6fdf","quote":"arbeidstijdgegevens die betrekking hebben op de schorsing van de uitvoering van de arbeidsovereenkomst;"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-7969b13e5276744cd56138c7","quote":"Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-7969b13e5276744cd56138c7","quote":"Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-7969b13e5276744cd56138c7","quote":"Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-77612cd457f3cdae436b6fdf","quote":"arbeidstijdgegevens die betrekking hebben op de uitvoering van de arbeidsovereenkomst;"},{"id":"e9","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"Voor de gewone codes is de werkgever de authentieke bron: enkel hij kan aanduiden om welk soort arbeidstijdgegeven het gaat."},{"id":"e10","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-d5e68ef60a65925295f74e91","quote":"waarvoor de werkgever wel de authentieke bron is voor het aantal dagen of uren afwezigheid, maar meestal niet voor de kwalificatie ervan."},{"id":"e11","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003 (ART. (1))"}],"actor":{"text":"Employer of employees covered by the employee social-security schemes.","evidenceIds":["e1","e5"]},"action":{"text":"Is regarded as the authentic source of the working-time data on the performance, suspension and end of the employment contract, which it communicates once and electronically so that they are available to all social-security sectors through the Crossroads Bank network.","evidenceIds":["e1","e2","e8","e4","e5"]},"conditions":[{"text":"The harmonised definitions replace sector-specific notions such as working day, worked day, paid day and assimilated day, which had different meanings per sector.","evidenceIds":["e3"]},{"text":"RSZ guidance (DmfA instructions 2026/4, not law) keeps this principle: for the ordinary codes the employer is the authentic source of the kind of working-time data; for the indicative codes (for example a day of temporary unemployment) the employer is the authentic source of the number of days or hours of absence but usually not of their qualification.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Data held by a social-security institution or another authority (for example controlled unemployment days or days covered by a health-insurance benefit) are not sourced from the employer and are not in the decree.","evidenceIds":["e6"]}],"quantities":[{"text":"The number of defined working-time data items does not match the number of codes in the declaration.","evidenceIds":["e7"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-1dba838aa51da8aac7c180d1, p-77612cd457f3cdae436b6fdf, p-7969b13e5276744cd56138c7).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the current RSZ instructions on the codification of working-time data (rsz-dmfa-working-time-codification, instructions 2026/4, guidance, not law) were read and confirm the Report's principle. The Report describes the situation in 2001 and the planned multifunctional declaration; the number of defined data items does not match the number of declaration codes.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: Flie is not the employer's declaration channel; its time and absence records could feed a payroll provider, but Flie must not present them as the declared social-security data.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 71."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-ba6e255f775875324446db50 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-29. De leden van het Comit� mogen zowel de globale als de individuele informatie waarover zij beschikken ingevolge de functies of mandaten die zij vervullen, niet aan anderen meedelen of openbaar maken, indien dit de belangen van de werkgever of van de werknemers schaadt.
De bepaling van het eerste lid heeft niet tot doel de normale betrekkingen tussen de vakverenigingen en de werknemersvertegenwoordigers in het Comit� te belemmeren en doet geen afbreuk aan hun recht om zich tot de werkgever te wenden in geval een geschil rijst in het Comit�.
```

### wellbeing-at-work-code-2017 p-56a7bd86069e25e6b3262b4b (cited by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-30. De werknemersvertegenwoordigers in het Comit� hebben het recht op een passende opleiding.
Zij mag niet te hunnen laste komen en wordt gegeven tijdens de werktijd of overeenkomstig de desbetreffende collectieve arbeidsovereenkomsten of wettelijke regelingen.
HOOFDSTUK V. - Het huishoudelijk reglement
```

### wellbeing-at-work-code-2017 p-2a9fed3271e0d7cd79c67a88 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-31. Onverminderd de bepalingen van hoofdstuk III van deze titel, bevat het huishoudelijk reglement ten minste de volgende punten :
1� de nadere regels betreffende de plaats en het tijdstip van de vergaderingen;
2� de naam en voornaam van de gewone en plaatsvervangende leden die de werkgever vertegenwoordigen en de naam en voornaam van de gewone en plaatsvervangende leden die de werknemers vertegenwoordigen;
3� de naam en voornaam van de voorzitter en, in voorkomend geval, van zijn plaatsvervanger;
4� de nadere regels betreffende de taak van de voorzitter en de wijze waarop hij zich kan laten vervangen;
5� de wijze waarop een punt kan worden ingeschreven op de agenda;
6� de wijze waarop de leden worden opgeroepen voor de vergadering;
7� de nadere regels betreffende het verloop van de vergaderingen;
8� de nadere regels betreffende het vereiste aanwezigheidsquorum om rechtsgeldig te kunnen vergaderen en de wijze waarop wordt vastgesteld dat er een akkoord is;
9� de wijze waarop inzage wordt verleend in de verslagen, adviezen en alle andere documenten die door de werkgever ter beschikking van het Comit� moeten worden gehouden;
10� de wijze van bewaring en de termijn van bewaring van het archief van het Comit� en de nadere regels betreffende de inzage ervan door de leden van het Comit�;
11� de nadere regels betreffende de aanduiding van de afvaardigingen bedoeld in de artikelen II.7-10 tot II.7-12 en de samenstelling van die afvaardigingen;
12� de aard van de middelen, inzonderheid onder de vorm van een notitieboekje of een gelijkwaardig rapporteringmiddel, die in toepassing van artikel II.7-20 ter beschikking worden gesteld van de leden van het Comit�;
13� de nadere regels betreffende de contacten bedoeld in artikel II.7-17;
14� de nadere regels betreffende de voorbereidende vergaderingen en de bijkomende vergaderingen.
15� de wijze waarop, in voorkomend geval, deskundigen worden uitgenodigd;
16� de wijze waarop het personeel wordt ge�nformeerd over de agendapunten en de beslissingen van het Comit�;
17� de procedure tot wijziging van het reglement.
TITEL 8. - RECHTSTREEKSE PARTICIPATIE
```

### wellbeing-at-work-code-2017 p-a64bf8505561d597cd502fff (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.6-16. [1 In het kader van de behandeling van de erkenningsaanvragen zoals beschreven in deze titel en in het kader van het jaarverslag opgesteld in toepassing van artikel II.6-11, � 7 wordt de FOD Werkgelegenheid als de verwerkingsverantwoordelijke beschouwd.
De documenten die aan de FOD Werkgelegenheid worden bezorgd, worden er bijgehouden, gedurende een periode van 10 jaar na de indiening ervan.]1
----------
(1)<Ingevoegd bij KB 2024-04-09/19, art. 13, 030; Inwerkingtreding : 01-06-2024>
TITEL 7. - COMITES VOOR PREVENTIE EN BESCHERMING OP HET WERK
HOOFDSTUK I. - Definities
```

### wellbeing-at-work-code-2017 p-2b9d7dc4fecae0bc5a4a3273 (cited by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-1. Voor de toepassing van de hoofdstukken II en III van deze titel wordt onder Comit� verstaan : het Comit� voor Preventie en Bescherming op het Werk, bij ontstentenis van een comit�, de vakbondsafvaardiging, en, bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet.
In afwijking van artikel I.1-3, 14� wordt voor de toepassing van de hoofdstukken IV en V van deze titel onder Comit� verstaan : het Comit� voor Preventie en Bescherming op het Werk.
HOOFDSTUK II. - Opdrachten van het Comit�
```

### wellbeing-at-work-code-2017 p-cb742eab4573fdba157aeacd (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-.2.In toepassing van artikel 65 van de wet heeft het Comit� inzonderheid als opdracht adviezen uit te brengen en voorstellen te formuleren omtrent het beleid inzake het welzijn van de werknemers bij de uitvoering van hun werk, omtrent het globaal preventieplan en het jaaractieplan opgesteld door de werkgever, de wijzigingen, de uitvoering en de resultaten ervan.
Het Comit� wordt tevens betrokken bij het beheer en de werkzaamheden van het departement belast met het medisch toezicht van de interne dienst door ten minste tweemaal per jaar, met een tijdsverloop van maximaal zes maanden, hieraan aandacht te besteden op grond van een verslag dat hiertoe door de [1 preventieadviseur-arbeidsarts]1 wordt opgesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-ecd76f728084209f023d5fce (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-19. De werkgever geeft zo vlug mogelijk een conform gevolg aan de met algemene stemmen uitgebrachte adviezen van het Comit� met betrekking tot ernstige risico's voor het welzijn van de werknemers waarbij de schade dreigend is en geeft er een passend gevolg aan in geval van uiteenlopende adviezen.
Hij geeft gevolg aan alle andere adviezen binnen de door het Comit� gestelde termijn of, indien geen termijn is bepaald, uiterlijk binnen de zes maanden.
De werkgever die niet overeenkomstig de adviezen heeft gehandeld, er geen gevolg aan heeft gegeven of gekozen heeft onder de uiteenlopende adviezen, deelt de redenen hiervan mee aan het Comit�.
Hij verklaart tevens de maatregelen die in gewettigd dringend geval werden genomen zonder het Comit� vooraf te raadplegen of te informeren.
```

### wellbeing-at-work-code-2017 p-6e66c3e0b31e0b50a42d6419 (cited by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-20. De werkgever stelt de nodige middelen ter beschikking van de leden van het Comit�, waardoor zij de vastgestelde gevaren of risico's kunnen signaleren aan het rechtstreeks bevoegde lid van de hi�rarchische lijn.
In het kader van de informatieverplichting stelt hij tevens een uithangbord of een ander geschikt communicatiemiddel waarmee alle werknemers kunnen worden bereikt, ter beschikking van het Comit�.
HOOFDSTUK IV. - De werking van het Comit�
```

### wellbeing-at-work-code-2017 p-5e3ada8f1329fdc027ee8cc2 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. II.7-21. De werkgever zorgt ervoor dat het Comit� ten minste ��nmaal per maand vergadert, evenals wanneer ten minste een derde van de werknemersvertegenwoordigers in het Comit� erom verzoekt.
De werkgever zorgt ervoor dat het Comit� ten minste tweemaal per jaar met een tussentijd van maximaal zes maanden vergadert over de zaken die betrekking hebben op het gezondheidstoezicht, wanneer er een departement belast met het medisch toezicht is opgericht bij de interne dienst.
Het Comit� vergadert op de zetel van de technische bedrijfseenheid.
```

### welfare-act-1996 p-9980687cec1f2040c117d7ca (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. 48. De bepalingen van dit hoofdstuk zijn niet toepasselijk op de inrichtingen en instellingen waarvan het personeel onderworpen is aan wettelijke of reglementaire bepalingen die hun syndicaal statuut vaststellen en die in maatregelen betreffende overleg inzake veiligheid, gezondheid en verfraaiing van de werkplaatsen voorzien.
Afdeling 2. - Oprichting.
```

### welfare-act-1996 p-4ebbb5d030129a22cc5405a5 (cited by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. 49.Comités worden ingesteld in al de ondernemingen die gewoonlijk gemiddeld ten minste 50 werknemers tewerkstellen. In de mijnen, graverijen en ondergrondse groeven worden deze Comités ingesteld, zodra zij gewoonlijk gemiddeld 20 werknemers tewerkstellen.
Onverminderd de bepalingen van artikel 69 [1 en van artikel 76bis]1, dient voor de toepassing van deze afdeling te worden verstaan onder :
1° onderneming : de technische bedrijfseenheid, bepaald (in het kader van deze wet) op grond van de economische en sociale criteria; in geval van twijfel primeren de sociale criteria; <W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>
(2° werknemers : de personen die tewerkgesteld zijn krachtens een arbeidsovereenkomst of leerovereenkomst; de Koning kan, in de gevallen die Hij bepaalt, bepaalde categorieën van personen die, zonder verbonden te zijn door een arbeids- of een leerovereenkomst, arbeidsprestaties leveren onder het gezag van een andere persoon, gelijkstellen met werknemers; de onderzoekers aangeworven door het Nationaal Fonds voor Wetenschappelijk Onderzoek alsmede door de Fondsen geassocieerd met het Nationaal Fonds voor Wetenschappelijk Onderzoek, worden beschouwd als werknemers van de instelling waar zij hun onderzoeksopdracht uitoefenen.) <W 2003-05-03/37, art. 6, 009; Inwerkingtreding : 01-06-2003>
De Koning schrijft een procedure voor die moet worden gevolgd om het begrip technische bedrijfseenheid paritair te bepalen.
(Om het aantal werknemers, bedoeld in deze afdeling, vast te stellen, kan de Koning bepaalde categorieën van werknemers die tijdelijk werknemers van de onderneming vervangen, uitsluiten.) <W 1999-03-05/32, art. 15, 2°, 004; Inwerkingtreding : 28-03-1999>
----------
(1)<W 2013-05-27/15, art. 52, 024; Inwerkingtreding : 01-08-2013>
```

### welfare-act-1996 p-a9b5ab0a6dfc922d600c3bd7 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Art. 50. § 1. De onderneming is er ook toe verplicht een Comité op te richten wanneer ze als juridische entiteit ten minste 50 werknemers tewerkstelt, welke ook het aantal werknemers is tewerkgesteld in ieder van de zetels.
Voor de toepassing van het eerste lid worden in de mijnen, graverijen en ondergrondse groeven ten minste 20 werknemers in aanmerking genomen.
§ 2. De Koning kan alle maatregelen treffen om voor alle werknemers van de betrokken technische bedrijfseenheden de deelneming aan de verkiezingen en de werking van de Comités te waarborgen.
§ 3. (Meerdere juridische entiteiten worden vermoed, tot het tegendeel wordt bewezen, een technische bedrijfseenheid te vormen, indien het bewijs kan worden geleverd :
(1) dat ofwel deze juridische entiteiten deel uitmaken van eenzelfde economische groep of beheerd worden door eenzelfde persoon of door personen die onderling een economische band hebben,
ofwel dat deze juridische entiteiten éénzelfde activiteit hebben of activiteiten die op elkaar afgestemd zijn;
(2) en dat er elementen bestaan die wijzen op een sociale samenhang tussen deze juridische entiteiten, zoals met name een gemeenschap van mensen verzameld in dezelfde gebouwen of in nabije gebouwen, een gemeenschappelijk personeelsbeheer, een gemeenschappelijk personeelsbeleid, een arbeidsreglement of collectieve arbeidsovereenkomsten die gemeenschappelijk zijn of die gelijkaardige bepalingen bevatten.
Wanneer het bewijs wordt geleverd van één van de voorwaarden bedoeld in (1) en het bewijs van bepaalde elementen bedoeld in (2), zullen de betrokken juridische entiteiten beschouwd worden als vormend een enkele technische bedrijfseenheid behalve indien de werkgever(s) het bewijs levert(en) dat het personeelsbeheer en -beleid geen sociale criteria aan het licht brengen, kenmerkend voor het bestaan van een technische bedrijfseenheid in de zin van artikel 49.) <W 1999-03-05/32, art. 16, 004; Inwerkingtreding : 28-03-1999>
(Dat vermoeden mag geen weerslag hebben op de continuïteit, de werking en de bevoegdheidssfeer van de nu bestaande organen en mag enkel worden ingeroepen door de werknemers en de organisaties die hen vertegenwoordigen in de zin van artikel 3, § 2, eerste lid.) <W 2003-05-03/37, art. 7, 009; Inwerkingtreding : 01-06-2003>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db, lk-3207f2db-aa03-433b-9a2d-46a343529e03)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db, lk-3207f2db-aa03-433b-9a2d-46a343529e03)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db, lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### welfare-act-1996 p-95ec4dea753830ad44beb6ad (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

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
Dossiernummer : 1996080400
Naar boven
Naar boven
```

### welfare-act-1996 p-39fcd8bccb18fe1c8f5a7e0f (cited by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Titel
1996012650
4 AUGUSTUS 1996. - Wet betreffende het welzijn van de werknemers bij de uitvoering van hun werk. (NOTA 1 : art. 3; 31bis tot en met 31septies gewijzigd in de toekomst bij W 2012-12-27/12, art. 2 tot en met 10, 026; Inwerkingtreding : onbepaald . Artikelen 2 tot en met 10 ingetrokken door W 2013-12-08/07, art. 15; Inwerkingtreding : 20-12-2013)(NOTA : Raadpleging van vroegere versies vanaf 18-09-1996 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 18 september 1996
Nummer: 1996012650
bladzijde: 24309
Dossiernummer: 1996-08-04/00
Inwerkingtreding : 1 oktober 1996
Deze tekst heeft de volgende teksten gewijzigd:
1971063001 1952061001 1919091501
50 gearchiveerde versies
276 uitvoeringbesluiten
```

### welfare-act-1996 p-f78f250008fe7a10c8500c44 (context by lk-3809a75d-2e02-474e-baf9-ac8efc4d44db)

```text
Inhoudstafel
```

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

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

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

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

### wellbeing-at-work-code-2017 p-7e2318c5150cb3df83bb4440 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Art. VI.4-22. [1 De onderneming houdt alle documenten, stukken en bewijzen waaruit blijkt dat aan de voorwaarden bedoeld in dit hoofdstuk is voldaan, ter beschikking van de met het toezicht belaste ambtenaren. De algemene directie HUA en de algemene directie TWW kunnen bij de onderneming te allen tijde deze documenten, stukken en bewijzen opvragen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 3. [1 - Procedure om te worden opgenomen in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### temporary-work-act-1987 p-737b634b94989a58d1d63060 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Tekst
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### temporary-work-act-1987 p-808c90888fb96b2b1e5b75f3 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
Artikel 1.� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. De tewerkstelling in het kader van een tewerkstellingstraject erkend door het gewest waar de vestiging ligt waarin de werknemer tewerkgesteld wordt kan tijdelijke arbeid uitmaken voorzover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en mits voorafgaandelijk wordt ter kennis gebracht volgens door de Koning bepaalde procedure.
```

### temporary-work-act-1987 p-c29996c6903bb427b9276670 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
De duur van de tijdelijke arbeid is beperkt tot een periode van zes maand, verlenging met een totale duur van zes maand is mogelijk mits volgens de procedure nader bepaald door de Koning.
De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, betreffen de niet-werkende werkzoekende en de leefloontrekkers. De Koning kan de doelgroepen wijzigen na overleg in de Ministerraad.) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
Art. 1_DUITSTALIGE_GEMEENSCHAP.
� 1. Tijdelijke arbeid in de zin van deze wet is de activiteit die op grond van een arbeidsovereenkomst wordt uitgeoefend en tot doel heeft in de vervanging van een vaste werknemer te voorzien of te beantwoorden aan een (tijdelijke vermeerdering van werk) of te zorgen voor de uitvoering van een uitzonderlijk werk. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 1bis. Tijdelijke arbeid is tevens de activiteit die op grond van een arbeidsovereenkomst voor uitzendarbeid wordt uitgeoefend en die tot doel heeft een uitzendkracht ter beschikking te stellen van een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking.]1
� 2. Onder vervanging van een vaste werknemer wordt verstaan :
1� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst in haar uitvoering is geschorst, behoudens bij gebrek aan werk wegens economische oorzaken of bij slechte weersomstandigheden;
2� de tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst is be�indigd.
(3� de tijdelijke vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn functie niet of slechts deeltijds uitoefent;) <W 1994-03-30/31, art. 75, 004; Inwerkingtreding : 10-04-1994>
(4� de tijdelijke vervanging van een werknemer die met toepassing van artikel 102 van de herstelwet van 22 januari 1985 houdende sociale bepalingen, zijn arbeidsprestaties heeft verminderd voor zover de wijziging van de arbeidsvoorwaarden niet voor een onbepaalde tijd werd gesloten.) <W 1996-07-26/32, art. 47, 006; Inwerkingtreding : 01-05-1997>
� 3. In geval van tijdelijke vervanging van een vaste werknemer dient de tijdelijke werknemer tot dezelfde beroepscategorie te behoren.
Voor de toepassing van deze wet wordt onder beroepscategorie enkel de categorie arbeiders en de categorie bedienden bedoeld.
� 4. (Onder uitzonderlijk werk worden verstaan de werkzaamheden bepaald in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en door de Koning algemeen verbindend verklaard of bepaald door de Koning wanneer de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s niet van toepassing is.) <W 2001-09-05/32, art. 19, 010; Inwerkingtreding : 30-09-2000>
� 5. De na te leven procedure en de duur van de tijdelijke arbeid worden geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad, in de volgende gevallen :
- de vervanging van een werknemer waarvan de arbeidsovereenkomst be�indigd werd;
- bij (tijdelijke vermeerdering van werk);
- bij staking of lock-out bij de gebruiker bedoeld door de bepalingen vervat in de hoofdstukken II en III van deze wet. <W 1996-07-26/32, art. 46, 006; Inwerkingtreding : 01-05-1997>
[1 � 5bis. In geval van terbeschikkingstelling van een uitzendkracht aan een gebruiker voor de invulling van een vacante betrekking, met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking, worden de na te leven procedure, de duur van de tijdelijke arbeid, het maximaal aantal verschillende uitzendkrachten dat per vacante betrekking mag worden ter beschikking gesteld van de gebruiker, de minimale duur van tewerkstelling door het uitzendbureau en de minimale duur van elke arbeidsovereenkomst voor uitzendarbeid geregeld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.]1
```

### temporary-work-act-1987 p-8f81190847ad6cfd750ffd4d (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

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

### temporary-work-act-1987 p-598b965f8dfca25343727884 (cited by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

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

### temporary-work-act-1987 p-85756fcbde62f72ba8d52384 (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1; excerpt; retrieve the complete passage with source.passages)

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

### temporary-work-act-1987 p-bb07aad8446456c000b6324d (context by lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1)

```text
(� 6. De artistieke prestaties die worden geleverd en/of de artistieke werken die worden geproduceerd tegen betaling van een loon, ten bate van een occasionele werkgever of een occasionele gebruiker, kunnen tijdelijke arbeid uitmaken.
Voor de toepassing van het voorgaande lid wordt onder " het leveren van artistieke prestaties en/of het produceren van artistieke werken " verstaan de creatie en/of uitvoering of interpretatie van artistieke oeuvres in de audiovisuele en de beeldende kunsten, in de muziek, de literatuur, het spektakel, het theater en de choreografie.
De prestaties uitgevoerd door podiumtechnici kunnen ook beschouwd worden als artistieke prestaties, die tijdelijke arbeid kunnen uitmaken.
De Koning bepaalt bij een besluit vastgesteld na overleg in de Ministerraad wat moet worden verstaan onder occasionele werkgever en occasionele gebruiker.) <W 2002-12-24/31, art. 182, 011; Inwerkingtreding : 01-07-2003>
(� 7. [2 De tewerkstelling in het kader van een tewerkstellingstraject erkend door de [3 door de Regering bepaalde dienst]3 kan tijdelijke arbeid uitmaken voor zover zij met een arbeidsovereenkomst voor uitzendarbeid wordt uitgevoerd en op voorwaarde dat zij voorafgaandelijk ter kennis wordt gebracht volgens de door de Regering bepaalde procedure.]2
[2 De duur van de tijdelijke arbeid is beperkt tot een periode van zes maanden; verlenging met een totale duur van zes maanden is mogelijk volgens de door de Regering bepaalde procedure.]2
[2 De doelgroepen die in aanmerking komen voor de toepassing van een tewerkstellingstraject bepaald in het eerste lid, zijn de niet-werkende werkzoekenden en de leefloontrekkers. De Regering kan de doelgroepen wijzigen.]2) <W 2005-12-23/30, art. 56, 013 ; Inwerkingtreding : 01-08-2006>
----------
(1)<W 2013-06-26/04, art. 2, 018; Inwerkingtreding : 01-09-2013>
(2)<DDG 2016-04-25/10, art. 31, 022; Inwerkingtreding : 01-01-2016>
(3)<DDG 2023-11-13/19, art. 9, 034; Inwerkingtreding : 01-01-2024>
Afdeling 2. - De arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
```

### wellbeing-at-work-code-2017 p-697c2f04c62733f0f55cd0c8 (context by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-1. Deze titel is van toepassing op de werkgevers, de stagiairs en de onderwijsinstellingen.
```

### wellbeing-at-work-code-2017 p-56cafdfa486867570ea6d84a (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-2. Voor de toepassing van deze titel wordt verstaan onder :
1� stagiair : elke leerling of student die in het kader van een leerprogramma georganiseerd door een onderwijsinstelling, daadwerkelijk arbeid verricht bij een werkgever, in gelijkaardige omstandigheden als de werknemers in dienst van die werkgever, en dit met het oog op het opdoen van beroepservaring;
2� werkgever : de werkgever die de stagiair tewerkstelt;
3� onderwijsinstelling : elke instelling die onderwijs verschaft, met uitzondering van de instellingen die de beroepsopleidingen organiseren bedoeld in artikel 2, � 1, tweede lid, 1�, b) van de wet;
4� passend gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 1;
5� specifiek gezondheidstoezicht : het gezondheidstoezicht zoals bedoeld in artikel X.3-12, � 2;
6� type van gezondheidstoezicht : het passend gezondheidstoezicht of het specifiek gezondheidstoezicht.
HOOFDSTUK II. - Verplichtingen van de werkgever inzake risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-a285b3ee1871242eaedecc3d (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-3. De werkgever voert overeenkomstig artikel X.3-3 een analyse uit van de risico's waaraan de stagiairs kunnen worden blootgesteld en stelt de preventiemaatregelen vast die moeten in acht genomen worden.
Bij het vaststellen van deze preventiemaatregelen past hij de bepalingen van de artikelen X.3-4, X.3-8, X.3-9 en X.3-10, � 2 toe.
```

### wellbeing-at-work-code-2017 p-edfe05816aedea4d060a41fa (context by lk-3207f2db-aa03-433b-9a2d-46a343529e03)

```text
Art. X.4-4. De werkgever stelt de onderwijsinstelling in kennis van de resultaten van de risicoanalyse bedoeld in artikel X.4-3.
Die resultaten vermelden inzonderheid, al naargelang het geval :
1� ofwel dat elk type van gezondheidstoezicht overbodig is, in toepassing van artikel I.4-3, � 2;
2� ofwel dat het passend gezondheidstoezicht van toepassing is;
3� ofwel dat het specifiek gezondheidstoezicht van toepassing is;
4� in voorkomend geval, de aard van de verplichte inentingen;
5� de noodzaak onmiddellijk preventiemaatregelen te treffen die verband houden met de moederschapsbescherming.
```

### wellbeing-at-work-code-2017 p-b22f32fe7feb1573585ff89a (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-a8b587af-4349-4097-ada0-46fda5f3c9b3)

```text
Art. X.4-5. Vooraleer een stagiair te werk te stellen op een werkpost of aan een activiteit waarvoor een type van gezondheidstoezicht noodzakelijk is, verstrekt de werkgever aan de stagiair en aan de onderwijsinstelling waar deze stagiair is ingeschreven, een document dat informatie bevat betreffende :
1� de beschrijving van de werkpost of de activiteit die een passend gezondheidstoezicht vereist;
2� alle toe te passen preventiemaatregelen;
3� de aard van het risico dat een specifiek gezondheidstoezicht vereist;
4� de verplichtingen die de stagiair moet naleven in verband met de risico's eigen aan de werkpost of de activiteit;
5� in voorkomend geval, de aangepaste opleiding met het oog op de toepassing van de preventiemaatregelen.
Dit document wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
```

### wellbeing-at-work-code-2017 p-358d534f264d2e6bf245f868 (cited by lk-3207f2db-aa03-433b-9a2d-46a343529e03, lk-a8b587af-4349-4097-ada0-46fda5f3c9b3)

```text
Art. X.4-6.� 1. Wanneer uit de risicoanalyse blijkt dat de stagiair wordt tewerkgesteld aan een activiteit waarvoor een type van gezondheidstoezicht van toepassing is, zorgt de werkgever ervoor dat dit type van gezondheidstoezicht wordt uitgevoerd.
Bovendien onderwerpt hij de stagiair, in voorkomend geval, aan de inentingen of aan de dosimetrische controle, indien de stagiair, rekening houdend met het verbod bedoeld in artikel X.3-8, wordt blootgesteld aan ioniserende stralingen.
Elk type van gezondheidstoezicht wordt uitgevoerd door het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst van de werkgever.
� 2. In afwijking van � 1, derde lid, kan de werkgever voor de uitvoering van het gezondheidstoezicht van de stagiairs een beroep doen op de [1 preventieadviseur-arbeidsarts]1 van de interne of externe dienst van de onderwijsinstelling.
Een exemplaar van het formulier voor de gezondheidsbeoordeling afgeleverd door deze [1 preventieadviseur-arbeidsarts]1, wordt aan de onderwijsinstelling bezorgd.
De onderwijsinstelling overhandigt een kopie van dit formulier aan de werkgever en aan de stagiair.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-95b2f096b9bad2d70f6c0a5b (cited by lk-a8b587af-4349-4097-ada0-46fda5f3c9b3)

```text
Art. X.4-7.� 1. De eerste werkgever bij wie de stagiair wordt tewerkgesteld voor zijn allereerste stage, zorgt ervoor dat de stagiair waarop een type van gezondheidstoezicht van toepassing is, de voorafgaande gezondheidsbeoordeling ondergaat, voordat hij hem belast met de arbeid.
Bij elke opeenvolgende stage wordt de voorafgaande gezondheidsbeoordeling enkel herhaald, indien de stagiair wordt blootgesteld aan een nieuw risico waarvoor er nog geen gezondheidsbeoordeling is gebeurd.
Indien een stage een duurtijd heeft van meer dan zes maanden en indien de stagiair tijdens deze stage wordt blootgesteld aan de risico's die voorkomen in bijlage X.3-1, kan de [1 preventieadviseur-arbeidsarts]1 beslissen dat de voorafgaande gezondheidsbeoordeling wordt aangevuld met een periodieke gezondheidsbeoordeling.
Het bewijs dat de stagiair werd onderworpen aan de voorafgaande gezondheidsbeoordeling en, in voorkomend geval, aan een periodieke gezondheidsbeoordeling wordt geleverd door het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, dat de stagiair ter beschikking moet houden van elke nieuwe werkgever bij wie hij nadien zal worden tewerkgesteld.
� 2. De voorafgaande gezondheidsbeoordeling, bedoeld in � 1, eerste lid, is niet verplicht wanneer een stagiair :
1� ofwel jonger is dan 18 jaar en uit de resultaten van de risicoanalyse is gebleken dat elk type van gezondheidstoezicht overbodig is;
2� ofwel een activiteit verricht die er hoofdzakelijk in bestaat met een beeldscherm te werken.
De in het eerste lid bedoelde vrijstelling is enkel mogelijk wanneer de stagiair bedoeld in het eerste lid, 1� of 2�, beschikt over een attest dat bewijst dat hij minder dan vijf jaar geleden werd onderworpen aan het medisch schooltoezicht, in het kader van de van kracht zijnde onderwijsreglementering.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-f3e254fba98cf7a5d521d06f (context by lk-a8b587af-4349-4097-ada0-46fda5f3c9b3)

```text
Art. X.4-8. Vooraleer de stagiair te werk te stellen, neemt de werkgever, na advies van de preventieadviseur belast met de leiding van de interne dienst of de afdeling van deze dienst en na advies van het Comit�, de nodige maatregelen inzake onthaal en begeleiding van de stagiairs, zulks met het oog op de bevordering van hun aanpassing en integratie in de werkomgeving en om ervoor te zorgen dat zij in staat zijn hun arbeid naar behoren uit te oefenen.
HOOFDSTUK III. - Specifieke tariefregeling
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (context by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (cited by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (context by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (cited by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### work-rules-act-1965 p-920ef5bdbb166703e504bb67 (context by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb)

```text
Art. 15bis. <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003> § 1. Dit hoofdstuk is van toepassing op de personen tewerkgesteld in de overheidsdiensten als bedoeld in artikel 1, 3°, van het koninklijk besluit van 28 september 1984.
§ 2. In dit hoofdstuk dient te worden verstaan onder :
1° "de wet van 19 december 1974" : de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
2° "het koninklijk besluit van 28 september 1984 : het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° "het gemeenschappelijk comité voor alle overheidsdiensten : het comité bedoeld in artikel 3, § 1, 3°, van de wet van 19 december 1974;
4° "het bevoegde onderhandelingscomité" : één van de onderhandelingscomités als bedoeld in artikel 5, § 1, van de wet van 19 december 1974;
5° "het bevoegde overlegcomité" : één van de overlegcomités opgericht krachtens artikel 10 van de wet van 19 december 1974.
```

### work-rules-act-1965 p-ab9259e574e50e6d29c546af (context by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb, lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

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
Dossiernummer : 1965040801
Naar boven
Naar boven
```

### work-rules-act-1965 p-3544c67f2f558086927ae262 (cited by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb, lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Titel
1965040816
8 APRIL 1965. - Wet tot instelling van de arbeidsreglementen. (NOTA : Raadpleging van vroegere versies vanaf 01-09-1981 en tekstbijwerking tot 01-06-2026)
Publicatie: 5 mei 1965
Nummer: 1965040816
bladzijde: 5064
Dossiernummer: 1965-04-08/01
Inwerkingtreding : 1 juni 1965
31 gearchiveerde versies
33 uitvoeringbesluiten
```

### work-rules-act-1965 p-b870cd2065df1fdddc351c1c (context by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb, lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Inhoudstafel
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d4815a8e7abd01dc64bde7ef (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 19bis. <Ingevoegd bij W 2002-12-18/55, art. 8; Inwerkingtreding : 01-07-2003> De artikelen 16 tot 19 van deze wet zijn niet van toepassing op de openbare diensten die, voor de inwerkingtreding van deze bepaling, niet onder het toepassingsgebied van deze wet vielen.
HOOFDSTUK V. _ Toezicht.
```

### work-rules-act-1965 p-31e57246bfbaa2fb6c9b5461 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 20. De werkgevers, met uitzondering van de in artikel 1, tweede lid, 2°, bedoelde personen, moeten zich gedragen naar de bepalingen van de besluiten genomen ter uitvoering van de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd.
De Koning kan het geheel of een deel van de bepalingen van de voormelde wet van 26 januari 1951 en van de uitvoeringsbesluiten ervan toepasselijk verklaren op de bij artikel 1, tweede lid, 2°, bedoelde personen.
```

### work-rules-act-1965 p-b9ff50085f0fa30dab25dcf8 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 21.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 46, 022; Inwerkingtreding : 01-07-2011>
```

### work-rules-act-1965 p-6a7a4f978232dbe7be3e3bc8 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Tekst
HOOFDSTUK I. _ Toepassingsgebied.
```

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### social-documents-royal-decree-5-1978 p-b539033fb1c01142218d726c (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 27. <wijzigingsbepaling>
Hoofdstuk VI_ Slotbepalingen.
```

### social-documents-royal-decree-5-1978 p-aa45be5e7bc2b99f351ce4cf (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 28. Onverminderd de overgangsbepalingen door de Koning vast te stellen, worden opgeheven:
1° de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953;
2° de wet tot vaststelling van het statuut van het Nationaal Comité voor de huisarbeid;
3° <Opheffingsbepaling>
```

### social-documents-royal-decree-5-1978 p-638e420579de95affb304683 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 29. Dit besluit treedt in werking op een door de Koning vast te stellen datum, met uitzondering van de secties I en III van hoofdstuk V evenals van artikel 17 die in werking treden de tiende dag nadat dit besluit in het "Belgisch Staatsblad" is bekendgemaakt.
De Koning kan verschillende data vaststellen voor bepaalde categorieën van personen waarvoor dit besluit geldt.
```

### social-documents-royal-decree-1980 p-eec69824dbb5009ec0310eab (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 25.<KB 2002-11-29/36, art. 3, 008; Inwerkingtreding : 01-09-2002> De werkgever bewaart gedurende vijf jaar (het algemeen personeelsregister en het speciaal personeelsregister), de speciale personeelsregisters, de individuele rekeningen en de bijlagen ervan, de overeenkomsten voor tewerkstelling van studenten, de overeenkomsten voor tewerkstelling van huisarbeiders [1 , de overeenkomst over de mobiliteitsvergoeding met toepassing van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding, de overeenkomst over het mobiliteitsbudget met toepassing van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget]1 en de beroepsinlevingsovereenkomsten. <KB 2003-02-25/31, art. 8, 009; Inwerkingtreding : 01-01-2003>
----------
(1)<KB 2019-07-17/01, art. 6, 011; Inwerkingtreding : 08-08-2019>
HOOFDSTUK IV. - ALGEMENE EN SLOTBEPALINGEN.
```

### social-documents-royal-decree-1980 p-6ca1a3c2c354e1c67e6105f7 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 26. De sociale documenten voorgeschreven door de wet van 26 januari 1951 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving is opgelegd, gewijzigd bij de wet van 28 mei 1953, worden bewaard overeenkomstig de bepalingen van dit besluit.
```

### social-documents-royal-decree-1980 p-57894018f1b8f2749a9ebef5 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 27. Opgeheven worden:
1° het koninklijk besluit van 12 november 1952 betreffende de vereenvoudiging der documenten waarvan het bijhouden door de sociale wetgeving opgelegd is, gewijzigd bij het koninklijk besluit van 14 oktober 1953;
2° het koninklijk besluit van 15 juli 1935 gegeven in uitvoering van artikel 29 van de wet van 10 februari 1934 houdende regeling van het thuiswerk op gebied van lonen en hygiëne.
```

### social-documents-royal-decree-1980 p-b10bd71e4c05ee71492e0706 (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 28. Het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, treedt in werking op 1 januari 1981, met uitzondering van artikel 4, § 2 dat op een later te bepalen datum in werking zal treden, en van de secties 1 en 3 van hoofdstuk V, evenals van artikel 17 die reeds in werking zijn getreden.
```

### social-documents-royal-decree-1980 p-38c54ecee3019747ef76cacb (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 29. Dit besluit treedt in werking op 1 januari 1981.
```

### social-documents-royal-decree-5-1978 p-3279ad10bc169c6ffa105c02 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Art. 26. <wijzigingsbepaling>
```

### social-documents-royal-decree-5-1978 p-ec874f21bc42eb6baa4901f7 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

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
Dossiernummer : 1978102301
Naar boven
Naar boven
```

### social-documents-royal-decree-5-1978 p-e13a2ba62fd61918ac4d298c (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Titel
1978102310
23 OKTOBER 1978. - Koninklijk besluit nr. 5 betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 08-07-1989 en tekstbijwerking tot 11-07-2022)
Publicatie: 2 december 1978
Nummer: 1978102310
bladzijde: 14952
Dossiernummer: 1978-10-23/01
Inwerkingtreding : 1 januari 1981
22 gearchiveerde versies
60 uitvoeringbesluiten
```

### social-documents-royal-decree-5-1978 p-069be02c28ce966915df1223 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Inhoudstafel
Hoofdstuk I_ Toepassingsgebied.
```

### social-documents-royal-decree-1980 p-c6bd5646771da688815732d0 (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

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
Dossiernummer : 1980080803
Naar boven
Naar boven
```

### social-documents-royal-decree-1980 p-8bd00c99e7c3224928aa26aa (cited by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Titel
1980080803
8 AUGUSTUS 1980. - Koninklijk besluit betreffende het bijhouden van sociale documenten. (NOTA : Raadpleging van vroegere versies vanaf 11-02-1984 en tekstbijwerking tot 29-07-2019)
Publicatie: 27 augustus 1980
Nummer: 1980080803
bladzijde: 9863
Dossiernummer: 1980-08-08/03
Inwerkingtreding : 1 januari 1981
Erratum :Publicatie van 10 juni 1981, nummer 1981000890, bladzijde 7447
Erratum: Publicatie van 10 juni 1981, nummer 1981000922, bladzijde 7698, ERRATA
10 gearchiveerde versies
7 uitvoeringbesluiten
```

### social-documents-royal-decree-1980 p-c0bdcd2d89b2875967968ffe (context by lk-9cadcb26-d791-40e3-82c3-62f6096c0b68)

```text
Inhoudstafel
HOOFDSTUK I. - INLEIDENDE BEPALINGEN.
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (context by lk-88434593-6337-457f-91b4-3de21c9dd3c0)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (cited by lk-88434593-6337-457f-91b4-3de21c9dd3c0, lk-96e357b5-c507-470e-91e5-39b6c8f49c80)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### work-rules-act-1965 p-6570aad551552c3a6f6946f0 (cited by lk-88434593-6337-457f-91b4-3de21c9dd3c0, lk-96e357b5-c507-470e-91e5-39b6c8f49c80)

```text
Art. 6/2. [1 Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971, moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur;
5° de minimale en maximale wekelijkse arbeidsduur.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>
```

### work-rules-act-1965 p-452a68e64179b767dfbfa286 (context by lk-96e357b5-c507-470e-91e5-39b6c8f49c80)

```text
Art. 7. De Koning kan voor alle werkgevers of voor sommige categorieën van werkgevers, voor afdelingen van een inrichting of voor sommige categorieën van werknemers bepalen dat andere dan de bij artikel 6 voorgeschreven vermeldingen worden opgenomen.
Hij wint het advies in van het bevoegde paritair comité of van het betrokken paritair samengesteld orgaan, dat bij of krachtens een wet is ingesteld voor bepaalde categorieën van personen, waarop de verordening van toepassing is.
Dit advies wordt echter gegeven door de Nationale Arbeidsraad, wanneer de verordening behoort tot de bevoegdheid van verschillende paritaire comités of paritair samengestelde organen, of bij ontstentenis van dergelijke organen of comités.
De geraadpleegde instellingen delen hun advies mede binnen twee maanden nadat hun het verzoek daartoe werd gedaan, zoniet wordt er geen rekening mede gehouden.
```

### working-time-definitions-royal-decree-2001 p-b1cad0f7818ebb8c9a53a793 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 15. Onder " andere meerprestaties mits inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 20, 20bis, 22, 1° en 2°, en 23 van de arbeidswet van 16 maart 1971, waarvoor geen overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
HOOFDSTUK IV. - Schorsing van de uitvoering van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-eca7d7ddde11eee40b17c6e8 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 16. Onder " inhaalrust " wordt verstaan :
1° " inhaalrust, andere dan inhaalrust bouwbedrijf " : de afwezigheid van het werk, met uitzondering van de in 2° en 3° bedoelde inhaalrust, wegens rust overeenkomstig de artikelen 16, 26bis, 29, § 4, 32, § 2, en 33 van de arbeidswet of de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen. Deze rust wordt toegekend ingevolge de in de artikelen 14 en 15 van dit besluit bedoelde prestaties;
2° " inhaalrust bouwbedrijf " : de afwezigheid van het werk wegens rust bedoeld in het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren of een binnen het paritair comité voor het bouwbedrijf afgesloten collectieve arbeidsovereenkomst met betrekking tot de arbeidsduurvermindering;
3° " inhaalrust in het kader van arbeidsduurvermindering " : de afwezigheid van het werk wegens rust toegekend in het kader van een regeling van vermindering van de arbeidsduur.
```

### working-time-definitions-royal-decree-2001 p-f6e721152312544756299eea (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 17.Onder " wettelijke vakantie " wordt verstaan de afwezigheid van het werk ingevolge schorsing van de uitvoering van de arbeidsovereenkomst wegens jaarlijkse vakantie bedoeld in de artikelen 3 [1 , 5 en 17bis]1 van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971.
----------
(1)<W 2014-04-25/77, art. 31, 005; Inwerkingtreding : 01-04-2012>
```

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster.
De hoeveelheid te presteren arbeid zoals aangeduid in het werkrooster voor een bepaald tijdvak stemt niet noodzakelijk overeen met het " normaal gemiddeld aantal uren per week ". Het werkrooster kan zodanig opgesteld zijn dat gedurende een bepaald tijdvak gemiddeld 40 uren per week gearbeid wordt terwijl het " normaal gemiddeld aantal uren per week " slechts 38 bedraagt. Door toekenning van inhaalrustdagen voorzien in het werkrooster blijft de gemiddelde wekelijkse arbeidsduur gehandhaafd. De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid.
De artikelen 9 en 10 definiëren wat begrepen wordt onder voltijdse en deeltijdse werknemer.
Onder " voltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet.
De maximale wettelijke arbeidsduur kan worden ingekort bij al dan niet algemeen verbindend verklaarde sectoriële cao, bij cao op het niveau van de onderneming, bij andere akkoorden of bij arbeidsreglement. In ondernemingen waar geen arbeidsreglement kan worden opgelegd kan de maximale wettelijke arbeidsduur worden ingekort voor een groep werknemers bij individuele overeenkomsten.
Onder " deeltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
Tenslotte wordt in artikel 11 ten behoeve van een aantal sectoren de notie vaste arbeidsregeling gedefinieerd. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal in aanmerking te nemen dagen.
Artikelen 12 tot 15
In deze artikelen worden een viertal soorten arbeidsprestaties gedefinieerd : " normale werkelijke arbeid " (artikel 12), " meerprestaties zonder inhaalrust " (artikel 13), " meerprestaties mits inhaalrust " (artikel 14) en " andere meerprestaties mits inhaalrust " (artikel 15).
Met " normale werkelijke arbeid " wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust.
Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust.
Binnen de meerprestaties die recht geven op overloon wordt een onderscheid gemaakt tussen " meerprestaties zonder inhaalrust " (b.v. dringende arbeid aan machines, arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval), en " meerprestaties mits inhaalrust " (b.v. werken aan inventarissen en balansen, voorbereidend werk of nawerk,...).
Tenslotte zijn er de " andere meerprestaties mits inhaalrust " waarvoor geen overloon verschuldigd is omdat deze deel uitmaken van een regeling van de arbeid, maar wél aanleiding geven tot inhaalrust (b.v. in het kader van ploegenarbeid).
De aangifte van de inhaalrust veronderstelt dat de in de artikelen 14 en 15 bedoelde meerprestaties onbetaald zijn en in principe niet aangegeven worden.
Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties en wel om de hierna vermelde reden.
Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever.
```

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Artikel 16
De eerste bepaling van dit artikel definieert wat moet worden begrepen onder inhaalrust. Hierbij wordt geen onderscheid gemaakt naargelang deze inhaalrust toegekend wordt ingevolge de prestaties bedoeld in artikel 14, of ingevolge prestaties bedoeld in artikel 15.
Ten behoeve van de sociale zekerheid is het irrelevant onderscheid te maken binnen de inhaalrust naargelang de aard van de prestaties : in beide gevallen betreft het immers arbeidstijd, overeenstemmende met de in artikel 14 en/of 15 omschreven prestaties, die bezoldigd is en niet ten laste kan worden genomen door de sociale zekerheid.
De inhaalrustdagen waarop de werknemer recht heeft in het kader van een vermindering van de arbeidsduur (artikel 16, 3°), worden afzonderlijk gedefinieerd aangezien zij voor de vaststelling van het loon en voor de toekenning van sociale prestaties op een specifieke wijze behandeld worden. Anders dan de in artikel 16, 2° bedoelde inhaalrust zijn zij niet sowieso bezoldigd.
De afwezigheidsdagen die toegekend worden in de bouwsector op grond van het koninklijk besluit nr. 213 van 26 september 1983 of bij een binnen het paritair comité voor het bouwbedrijf afgesloten C.A.O. - in de huidige praktijk niet zelden verkeerdelijk als " vakantiedagen " gekwalificeerd - worden voortaan gedefinieerd als " inhaalrust bouwbedrijf " (artikel 16, 2°). Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering.
In haar advies over het koninklijk besluit tot het in overeenstemming brengen van sommige koninklijke besluiten merkt de Raad van State op dat de wijzigingen ingevolge de eenvormige definiëring geen voldoende rechtsgrond vinden in artikel 39 van de wet van 26 juli 1996.
Nochtans heeft de Ministerraad met het oog op vereenvoudiging en harmonisering eertijds geopteerd de bestaande regeling inzake vrijstelling van sociale zekerheidsbijdragen te behouden, met dien verstande dat zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen.
Dit impliceert niet alleen dat bedoelde dagen eenvormig gedefinieerd worden; maar dat zij tevens in de bestaande reglementeringen gelijkgesteld worden.
Artikelen 17, 18 en 19
Voormelde artikelen definiëren wat begrepen wordt onder afwezigheid op het werk wegens jaarlijkse vakantie. Er wordt een onderscheid gemaakt tussen " wettelijke vakantie " (artikel 17), " vakantie krachtens algemeen verbindend verklaarde C.A.O. " (artikel 18) en " bijkomende vakantie " (artikel 19).
De wettelijke vakantie wordt als dusdanig gedefinieerd omwille van de verschillende betalingsbron naargelang het gaat om een arbeider of een bediende (vakantiekassen of werkgever).
Bovendien kunnen de wettelijke vakantiedagen - anders dan de aanvullende of bijkomende vakantie - in de onderscheiden reglementeringen niet beschouwd worden als een loutere afwezigheid met behoud van loon.
Zo bijvoorbeeld gelden specifieke regels wat betreft de uitputting ervan alvorens ten laste te vallen van de sociale zekerheid.
De vakantiedagen toegekend bij algemeen verbindend verklaarde C.A.O. o.b.v. van artikel 6 van de gecoördineerde wetten op de jaarlijkse vakantie worden afzonderlijk gedefinieerd in artikel 18.
Aangezien de kwalificatie van de Vacantex-vakantiedagen als conventioneel aanvullende vakantiedagen een loonkostenverhoging van ongeveer 1 % zou betekenen, werd eertijds geopteerd de bestaande regeling te behouden.
De in artikel 19 gedefinieerde vakantie wordt aangeduid met de notie " bijkomende vakantie " om verwarring te vermijden met de notie " aanvullende vakantie voor jeugdige werknemers " zoals omschreven in de gecoördineerde wetten op de jaarlijkse vakantie. Er wordt geen onderscheid gemaakt naargelang deze vakantie toegekend wordt bij C.A.O. al dan niet afgesloten in een paritair orgaan.
Artikelen 20, 21 en 22
In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden : " de feestdag tijdens de arbeidsovereenkomst " (artikel 20, 1°), " de vervangingsdag van een feestdag " (artikel 21), " de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " (artikel 22) en " de feestdag na beëindiging van de arbeidsovereenkomst " (artikel 20, 2°).
De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust. Voor deze dagen worden geen uitkeringen toegekend.
De " feestdag na beëindiging van de arbeidsovereenkomst " en de " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " betreffen twee bijzondere types van dagen die ten behoeve van de sociale zekerheid onderscheiden worden van overige feestdagen en vervangingsdagen.
```

### working-time-definitions-royal-decree-2001 p-7d34726c0c99748eabbf6b6f (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Ofschoon deze dagen zich situeren in een periode waarin betrokkene in principe ten laste is van de sociale zekerheid worden voor deze dagen geen uitkeringen toegekend aangezien de werkgever verplicht is loon te betalen voor deze dagen.
De sector werkloosheid en de sector geneeskundige verzorging en uitkeringen brengen deze wel in rekening voor de berekening van de wachttijd.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### rsz-dmfa-working-time-codification p-0d3b82aeb947f93f35941e04 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
Omdat de vakantieregeling van zeevarenden op een zeer specifieke manier georganiseerd is, worden de opgenomen vakantiedagen aangegeven met een aparte prestatiecode 102. Het betreft slechts enkele aangevers.
CODE 2
wettelijke vakantie voor arbeiders
Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam. Het zijn de dagen gedekt door een vakantiecheque.
CODE 3
bijkomende vakantie voor arbeiders
Onder deze code worden de dagen aangegeven waarop de arbeider vakantie heeft genomen en die niet worden aangegeven onder code 2 of code 12. Het zijn dus door de werkgever betaalde dagen met loon waarop socialezekerheidsbijdragen verschuldigd zijn.
CODE 4
afwezigheid eerste dag wegens slecht weer bouwbedrijf
Het gaat hier om dagen waarvoor een onvolledig loon wordt uitbetaald. U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen.
CODE 5
betaald educatief verlof
Het gaat hier om de dagen waarvoor de werkgever het loon betaalt en waarop de werknemer geniet van de regeling van het betaald educatief verlof. Binnen de wettelijk voorziene regels wordt het loon voor deze dagen door de bevoegde geregionaliseerde entiteit terugbetaald. Vanaf 1 april 2015 zal het contact tussen de werkgevers en de administratie met betrekking tot de aanvragen om terugbetaling nog enkel via deze weg gebeuren. Meer informatie en contactadressen zijn terug te vinden op de website FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Voor opleidingen met startdatum 1 september 2019, treedt het Vlaams equivalent in werking. Voor het Vlaams Opleidingsverlof (VOV) zal in de DmfA eveneens deze code moeten worden gebruikt om een tegemoetkoming te kunnen krijgen.
Vanaf het 1ste kwartaal 2020 moet daarbij ook in de zone 'Aantal uren Vlaams opleidingsverlof' het aantal uren afwezigheid om deze opleiding te volgen, meegegeven worden.
CODE 10
gewaarborgd loon tweede week;
feestdagen en vervangingsdagen tijdens periode van tijdelijke werkloosheid;
schorsing van de arbeidsovereenkomst voor een functie van rechter sociale zaken;
De dagen tijdelijke volledige arbeidsongeschiktheid ingevolge een arbeidsongeval of een beroepsziekte die recht geven op schadeloosstelling zijn niet in deze code vervat, maar worden aangegeven onder een specifieke indicatieve code.
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### rsz-dmfa-working-time-codification p-65da66fa58cbab6683f4e04a (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f)

```text
De prestatiecode 14 geldt voor arbeiders en bedienden. Bedienden krijgen voor deze dagen een vakantiegeld bij activiteitsaanvang of -hervatting van hun werkgever. Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds.
CODE 15
flexivakantiedagen
Gezien het eigen specifieke systeem van vakantiegeld is de gewone prestatiecode die met vakantie te maken heeft (2) niet toepasselijk voor de flexi-jobwerknemers. Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11). De flexivakantiedagen moeten dan ook aangegeven worden met deze aparte prestatiecode.
CODE 16 (vanaf 1 januari 2025)
Binnen de 12 maanden opgenomen overgedragen vakantiedagen
Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar, gedekt door enkel vakantiegeld uitbetaald op het einde van het vakantiejaar of door de vakantiecheque, in het geval de vakantie bijvoorbeeld wegens ziekte of arbeidsongeschiktheid niet opgenomen kan worden tijdens het vakantiejaar zelf (enkel vakantieregeling privé-sector). De prestatiecode 16 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 17 (vanaf 1 januari 2026)
Tijdens de periode van 13 tot 24 maanden opgenomen overgedragen vakantiedagen
Deze prestatiecode staat voor de opname van de eventueel resterende overgedragen vakantiedagen vanaf de 13de maand tot en met de 24ste maand na het vakantiejaar; de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast (enkel vakantieregeling privé-sector). De prestatiecode 17 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 20
inhaalrust in het kader van arbeidsduurvermindering
Onder deze code plaatst u de opgenomen inhaalrustdagen die kaderen in een systeem waarbij een vermindering van de arbeidstijd verwezenlijkt wordt door de toekenning van compensatiedagen die niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon. Deze techniek houdt in dat het uurloon dat aangegeven wordt, eigenlijk een langere periode dekt dan louter dat uur. De werknemer creëert immers een aan de arbeidsduurvermindering overeenkomstige periode van niet-betaalde recuperatie.
Samengevat kan men dus twee verschillende systemen gebruiken om via recuperatiedagen een arbeidsduurvermindering in te voeren:
enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;
anderzijds het systeem waarbij de recuperatiedag niet betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies.
Het is voor dit systeem van recuperatie in het kader van een arbeidsduurvermindering waarbij de recuperatiedag niet betaald wordt op het moment dat hij wordt opgenomen, dat tevens het percentage bezoldiging op jaarbasis moet worden vermeld.
Let op: enkel de dagen die werkelijk werden opgenomen in de loop van het kwartaal mogen onder deze code worden aangegeven.
De inhaalrust die wel degelijk betaald wordt op het moment dat de inhaalrust genomen wordt, geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is.
CODE 21
```

### rsz-dmfa-working-time-codification p-fd695a8eae795d1f432dd1c3 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Codering van de arbeidstijdgegevens
```

### rsz-dmfa-working-time-codification p-d5e68ef60a65925295f74e91 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Inhoudstafel
Manier van aangeven van de prestaties van de werknemers
Codering van de arbeidstijdgegevens
Alle arbeidstijdgegevens worden voor de aangifte gegroepeerd in codes. Dat betekent dat u niet elke component uit de code apart moet aangeven, maar dat u deze componenten moet samenvoegen en aangeven onder de voorgeschreven code. Hierbij wordt nogmaals herhaald dat het essentieel is dat de prestaties (net als de lonen die erop betrekking hebben) opgesplitst worden per tewerkstellingslijn.
Op die manier hebben alle sectoren van sociale zekerheid voldoende gegevens om hun opdracht te vervullen. Enkel waar er zich in de loop van een kwartaal een sociaal risico voordoet moeten bijkomende gegevens worden doorgestuurd, via de aangifte van een sociaal risico. Verder is het belangrijk te weten dat een bepaalde dag of periode slechts één keer wordt aangegeven. U kan dus nooit een bepaalde dag onder meer dan één code plaatsen.
De codes zijn opgedeeld in "gewone codes" en " indicatieve codes". Voor de gewone codes is de werkgever de authentieke bron: enkel hij kan aanduiden om welk soort arbeidstijdgegeven het gaat. Met de indicatieve codes duidt men bepaalde toestanden aan, waarvoor de werkgever wel de authentieke bron is voor het aantal dagen of uren afwezigheid, maar meestal niet voor de kwalificatie ervan. Zo kan een werkgever enkel aanduiden dat het gaat om een dag waarop er zich een situatie van tijdelijke werkloosheid heeft voorgedaan. Hij weet echter niet altijd zeker of die dag ook effectief zal worden vergoed. Het gebruik van indicatieve codes laat toe dat de verschillende instellingen van sociale zekerheid die bepaalde dag kunnen terugvinden in de aangifte. Ze zijn daarnaast ook van belang in het kader van de bijdrageverminderingen.
Om de bespreking van de codes niet te verzwaren wordt bij de codes steeds gesproken van de aangifte van dagen. Het zal duidelijk zijn dat voor de werknemers voor wie zowel dagen als uren moeten worden aangegeven (o.a. deeltijdse werknemers), per code ook het aantal uren moet worden meegedeeld.
Een aantal prestatiecodes die alleen gelden voor de overheid worden uitgelegd bij de bespreking van Capelo
Gewone codes
CODE 1
normale werkelijke arbeid (ook aangepaste arbeid met loonverlies);
meerprestaties zonder inhaalrust;
inhaalrust andere dan inhaalrust bouwbedrijf en inhaalrust in het kader van arbeidsduurvermindering (zie echter code 20 voor inhaalrust met het systeem van verhoogd uurloon);
arbeidsongeschiktheid met gewaarborgd loon 1ste week of gewaarborgd maandloon;
periode van opzegtermijn of periode gedekt door de verbrekingsvergoeding of de inschakelingsvergoeding;
kort verzuim;
dwingende reden met behoud van loon;
afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid;
gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid;
technische stoornis in de onderneming;
```

### rsz-dmfa-working-time-codification p-2acf779e02f5e3d7af1e1f17 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
sluiting van de onderneming ter bescherming van het leefmilieu;
feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;
andere afwezigheid met behoud van normaal loon met RSZ-bijdragen (b.v. toegestane afwezigheid met behoud van loon, politiek verlof, ...);
wettelijke en bijkomende vakantie voor bedienden.
Deze code bevat alle dagen waarvoor er een loon wordt betaald waarop RSZ-bijdragen verschuldigd zijn, en die niet apart moeten worden opgegeven. Elke dag waarvoor u een loon heeft betaald en die u niet onder een andere code kan plaatsen, wordt in deze code gegroepeerd.
Ook de periode waarin het gaat om de verbreking van de arbeidsovereenkomst met betaling van een verbrekingsvergoeding wordt onder deze code aangegeven als volgt:
op de eerste tewerkstellingslijn de dagen die overeenstemmen met de periode van tewerkstelling;
op een tweede tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de verbrekingsvergoeding m.b.t. het kwartaal van de verbreking;
op een volgende tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de vergoeding m.b.t. de overige kwartalen van het lopende kalenderjaar;
enz. voor elk der latere kalenderjaren
De aanduiding van de periode waarop de vergoeding betrekking heeft (d.w.z. de begin- en einddatum van iedere tewerkstellingslijn), gebeurt dus altijd op het moment waarop de vergoeding zelf wordt aangegeven.
De periode gedekt door een verbrekingsvergoeding die in maandelijkse termijnen wordt uitbetaald en de periode gedekt door een inschakelingsvergoeding toegekend in het kader van een herstructurering, worden gespreid aangegeven over de verschillende kwartalen waarin de vergoeding wordt betaald. Indien de vergoeding dus meerdere kwartalen dekt, wordt per volledig kwartaal voor de begin- en einddatum van de tewerkstellingslijn de begin- en einddatum van dit kwartaal vermeld, zodat de begin- en einddatum van de periode gedekt door de verbrekingsvergoeding slechts voorkomen in respectievelijk het eerste en laatste kwartaal van de gedekte periode
Zoals reeds gezegd wordt een feestdag die de werkgever moet betalen en die valt na het einde van de arbeidsovereenkomst, steeds vermeld op de aangifte van het kwartaal waarin de arbeidsovereenkomst eindigt, zelfs als die feestdag in het daaropvolgende kw artaal valt
Wat betreft de afwezigheden met gewaarborgd loon is het belangrijk te noteren dat bij herval na een werkhervatting in geval van een ziekte van gemeen recht of een ongeval dat geen arbeidsongeval is, er slechts opnieuw gewaarborgd loon verschuldigd is indien de herneming ten minste veertien dagen duurt. Bij een arbeidsongeval en bij beroepsziekte daarentegen is er bij herval na een werkhervatting steeds opnieuw gewaarborgd loon verschuldigd
De wettelijke vakantiedagen die een bediende niet heeft kunnen opnemen omwille van arbeidsongeschiktheid, mogen niet onder deze code worden aangegeven. U moet ze aangeven met de indicatieve code voor de arbeidsongeschiktheid.
CODE 101
vaartdagen zeevarenden
Omwille van de bijzondere pensioenregeling van zeevarenden moet de werkgever de vaartdagen aangeven onder deze code en niet onder code 1. De standby-dagen, de bijwerkdagen en de dagen waarvoor een opzeggingsvergoeding verschuldigd is, blijven aangegeven onder prestatiecode 1.
CODE 102
opgenomen vakantiedagen zeevarenden
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381, lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381, lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-ca98e31f-d256-41b5-9c80-9f54e5ca6b0f, lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381, lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c, lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-552098d552bba887c88bed4a (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 20. Onder " feestdag " wordt verstaan :
1° "de feestdag tijdens de arbeidsovereenkomst" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de feestdag bedoeld in artikel 22;
2° "de feestdag na beëindiging van de arbeidsovereenkomst" : de dag waarvoor de werkgever na beëindiging van de arbeidsovereenkomst aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-a909060b424871d0979ccf92 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 21. Onder " vervangingsdag van een feestdag " wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de vervangingsdag bedoeld in artikel 22.
```

### working-time-definitions-royal-decree-2001 p-58507b0d92d4972d5cb7cae8 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 22. Onder " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " wordt verstaan de in de artikelen 20, 1°, en 21 bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### royal-decree-1974-04-18 p-db7e52db2677454f22c87610 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 11. Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :
1� de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
2� de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;
3� van een staking in de onderneming :
a) voor de werknemers die eraan hebben deelgenomen op voorwaarde dat deze staking de instemming of de steun heeft bekomen van ��n van de in de Nationale Arbeidsraad vertegenwoordigde interprofessionnele vakverenigingen;
b) voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend op grond van artikel 129 van het koninklijk besluit van 20 december 1963 betreffende de arbeidsvoorziening en de werkloosheid;
(4� een lock-out) <KB 9-1-1975>;
5� elk geval van overmacht;
6� elke reden die vooraf door de werkgever wordt aanvaard;
7� de deelneming aan stages of studiedagen die gewijd zijn aan de arbeidersopvoeding of de vakbondsopleiding en die georganiseerd worden door de representatieve werknemersorganisaties of door gespecialiseerde instellingen die daartoe erkend zijn door de Minister van Tewerkstelling en Arbeid of de Minister van Sociale Voorzorg. In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;
8� verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie, en de uitvoeringsbesluiten daarvan.
Uiterlijk de dag v��r zijn afwezigheid, ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen, dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 12. De werknemer behoudt het recht op het loon voor de feestdagen die vallen :
1� in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;
2� in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;
3� in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :
a) een ziekte of een ongeval;
b) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;
c) een periode van zwangerschaps- of bevallingsrust;
d) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;
4� in de periode van veertien dagen die volgt op de aanvang van :
a) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
b) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804, lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### royal-decree-1974-04-18 p-cc4c193a9bbd16927ad85d89 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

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
Dossiernummer : 1974041802
Naar boven
Naar boven
```

### royal-decree-1974-04-18 p-d8d77d7092eecf5d04fad503 (cited by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Titel
1974041801
18 APRIL 1974. - Koninklijk besluit tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen. (NOTA : Raadpleging van vroegere versies vanaf 01-03-1982 en tekstbijwerking tot 14-02-2008)
Publicatie: 24 april 1974
Nummer: 1974041801
bladzijde: 5840
Dossiernummer: 1974-04-18/02
Inwerkingtreding : 24 april 1974
4 gearchiveerde versies
5 uitvoeringbesluiten
```

### royal-decree-1974-04-18 p-2bb3f827087fe27af07f8232 (context by lk-e50aead9-0b34-4d1d-8eb4-3c99fe1bc804)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-63533aee132916a8fcc78d00 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 29. Onder " arbeidsongeschiktheid met arbeidsongevallenvergoeding in toepassing van artikel 54 van de Arbeidsongevallenwet " wordt verstaan de afwezigheid op het werk waarvoor de werkgever aan de werknemer de dagelijkse vergoedingen betaalt in toepassing van artikel 54 van de Arbeidsongevallenwet van 10 april 1971 en waarvoor de werkgever de sociale zekerheidsbijdragen zelf afhoudt.
```

### working-time-definitions-royal-decree-2001 p-3f6401a0afbb1fb4270d4e06 (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 30. Onder " afwezigheid zonder behoud van loon ingevolge arbeidsongeschiktheid of ingevolge profylactisch verlof " wordt verstaan de afwezigheid op het werk zonder behoud van loon, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst wegens arbeidsongeschiktheid of wegens profylactisch verlof, zoals bedoeld bij artikel 239, § 1, van het koninklijk besluit van 3 juli 1996 tot uitvoering van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994, met uitzondering van de afwezigheden bedoeld in de artikelen 24, 28, 29 en 52.
```

### working-time-definitions-royal-decree-2001 p-d55ee9a89590e3a251763476 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 31. Onder " volledige werkverwijdering als maatregel van moederschapsbescherming" wordt verstaan de afwezigheid op het werk, zonder behoud van loon, van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 42, § 1, eerste lid, 3°, artikel 43, § 1, tweede lid, 2°, of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971.
```

### working-time-definitions-royal-decree-2001 p-9bd427fcd0d3fead26eb1c77 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Artikel 23
Ofschoon arbeidsrechtelijk geen onderscheid gemaakt wordt naargelang de reden van afwezigheid waarvoor het gewaarborgd dagloon verschuldigd is, worden ten behoeve van de sociale zekerheid een drietal soorten " afwezigheden gedekt door gewaarborgd dagloon " onderscheiden : " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " (artikel 23, 1°), " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid " (artikel 23, 2°) en " afwezigheid eerste dag wegens slecht weer bouwbedrijf " (artikel 23, 3°).
De Raad van State merkt op dat in artikel 27 van de wet van 3 juli 1978 niet uitgegaan wordt van de hypothese arbeidsongeschiktheid. Voor de toepassing van de sociale zekerheid dient echter een onderscheid gemaakt te worden naargelang de reden waarvoor het gewaarborgd dagloon verschuldigd is.
De " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " wordt als dusdanig gedefinieerd aangezien het arbeidstijd betreft die ten laste kan worden genomen door de arbeidsongevallenverzekering en waarvoor een specifieke terugbetalingsregeling geldt.
Indien de arbeidsongeschiktheid het gevolg is van een arbeidsongeval of een beroepsziekte, dan heeft de betrokkene voor de dag waarop het ongeval zich voordoet recht op een vergoeding gelijk aan het normaal loon (100 %) - in tegenstelling met de dagen die daarop volgen waarvoor de betrokkene recht heeft op een vergoeding gelijk aan 90 %.
De " afwezigheid eerste dag wegens slecht weer bouwbedrijf " wordt als dusdanig gedefinieerd aangezien voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
In artikel 23, 2° wordt bepaald wat begrepen wordt onder " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid ".
In het kader van de verlenging van de nabevallingsrust moet deze afwezigheid gekend zijn ten behoeve van de sector geneeskundige verzorging en uitkeringen. Het volstaat nochtans dat deze aangegeven worden samen met ander afwezigheden die voor deze doelstelling in aanmerking komen.
```

### working-time-definitions-royal-decree-2001 p-8c3f8bee1a54d24470a2503d (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Artikel 24
De in artikel 24 bedoelde carensdag wordt als dusdanig gedefinieerd ten behoeve van de sector werkloosheid en de sector geneeskundige verzorging en uitkeringen.
Voor de sector geneeskundige verzorging en uitkeringen is deze dag van belang in de gevallen waar tussenkomst verleend wordt tijdens een periode van arbeidsongeschiktheid van minder dan 14 dagen, bijvoorbeeld in geval van tijdelijke werkloosheid. In dat geval dienen ziekte-uitkeringen te worden toegekend voor alle niet bezoldigde dagen met inbegrip van de carensdag, op voorwaarde dat de sector zelf de carensdag niet toepast.
Binnen de werkloosheidsreglementering moet deze dag kunnen worden onderscheiden van de andere dagen voor de berekening van de inkomensgarantie-uitkering voor deeltijdse werknemers met behoud van rechten.
Artikelen 25 tot 30
Voormelde artikelen bevatten een aantal definities van arbeidstijd overeenstemmende met afwezigheid op het werk wegens arbeidsongeschiktheid.
Een aantal van deze afwezigheden zijn uitsluitend ten laste van de werkgever : " arbeidsongeschiktheid met gewaarborgd loon eerste week " (artikel 25) en " arbeidsongeschiktheid met gewaarborgd maandloon " (artikel 27).
De afwezigheden wegens arbeidsongeschiktheid zoals bepaald in de artikelen 26, 28, 29 en 30, kunnen geheel of gedeeltelijk ten laste worden genomen door de verplichte ziekte- en invaliditeitsverzekering voor werknemers, de arbeidsongevallen- of beroepsziekteverzekering.
De in artikel 26 gedefinieerde " arbeidsongeschiktheid met gewaarborgd loon tweede week " wordt afzonderlijk gedefinieerd omdat voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
Bovendien worden de dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week " in aanmerking genomen voor de opening en het behoud van het recht op arbeidsongeschiktheidsuitkeringen, ofschoon het gewaarborgd loon tweede week niet aan bijdragen onderworpen is.
Wat betreft de " arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. nr. 12bis of nr. 13bis " (artikel 28) wordt in de definiëring geen onderscheid gemaakt naargelang de oorzaak van de arbeidsongeschiktheid (ziekte/ongeval van gemeen recht, arbeidsongeval, beroepsziekte).
De aangifte van deze arbeidstijd door de werkgever moet de sectoren die deze ten laste kunnen nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van arbeidsongeschiktheidsuitkeringen of inzake terugbetaling van het voorschot aan de werkgever.
Deze sectoren hebben uiteraard behoefte aan de juridische kwalificatie van de oorzaak. Het is evenwel niet aangewezen deze oorzaak op te vragen aan de werkgever. De werkgever is van de uiteindelijke kwalificatie niet op de hoogte en medisch gezien is het trouwens niet eenvoudig om te bepalen of de arbeidsongeschiktheid toe te schrijven is aan een arbeidsongeval, een beroepsziekte, een andere oorzaak of aan een combinatie van beide.
Bovendien is mogelijk dat de juridische kwalificatie in de loop van de arbeidsongeschiktheidsperiode gewijzigd wordt.
```

### working-time-definitions-royal-decree-2001 p-9300d3f67fbf3c5461be9250 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 29 bepaalt wat begrepen wordt onder " arbeidsongeschiktheid met arbeidsongevallenvergoeding in toepassing van artikel 54 van de Arbeidsongevallenwet ".
```

### working-time-definitions-royal-decree-2001 p-6ee9a9d11cedd3aa16bafe17 (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Artikel 54 Arbeidsongevallenwet laat toe dat de statuten van een gemeenschappelijke kas bepalen dat de vergoedingen wegens tijdelijke arbeidsongeschiktheid voor een periode van ten hoogste 6 maanden rechtstreeks aan de getroffene worden betaald door de werkgever voor rekening van een gemeenschappelijke kas.
In dit geval moet de vergoeding ten laste van de werkgever worden gezien als een voorschot op een sociale zekerheidsuitkering die door de verzekeraar aan de werkgever terugbetaald wordt.
Aangezien de afrekening tussen de werkgever en de verzekeraar slechts na verloop van tijd gebeurt en de sector arbeidsongevallen deze informatie slechts laattijdig aan het netwerk kan aanbieden, wordt deze informatie in eerste instantie bij de werkgever opgevraagd.
" Afwezigheden zonder behoud van loon wegens arbeidsongeschiktheid of ingevolge profylactisch verlof " worden gedefinieerd in artikel 30. Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering.
Artikelen 31 tot 34
Deze artikelen betreffen arbeidstijd die geheel of gedeeltelijk ten laste kan worden genomen door de verplichte ziekte- en invaliditeitsverzekering of de beroepsziekteverzekering : nl. de " volledige werkverwijdering als maatregel van moederschapsbescherming " (artikel 31), " aangepaste arbeid met loonverlies " (artikel 32), " moederschapsrust " (artikel 33) en " vaderschapsverlof " (artikel 34).
Anders dan de in artikelen 25 tot 30 gedefinieerde afwezigheden betreft het hier arbeidstijd die ingevolge de wet van 22 december 1989 en de wet van 4 augustus 1996 niet meer kan beschouwd worden als zijnde " arbeidsongeschiktheid ".
Het moederschaps- en vaderschapsverlof zijn dagen die ten laste genomen worden door de sector geneeskundige verzorging en uitkeringen.
De arbeidstijd overeenstemmende met volledige werkverwijdering of aangepaste arbeid met loonverlies, betreft arbeidstijd die naargelang de situatie, door de sector geneeskundige verzorging en uitkeringen, door de sector arbeidsongevallen of door de sector beroepsziekten ten laste kan worden genomen.
De aangifte van deze arbeidstijd door de werkgever onder een tweetal codes moet de sector die deze ten laste kan nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van uitkeringen.
Wat betreft de " aangepaste arbeid met loonverlies " wordt een onderscheid gemaakt tussen deze in het kader van een maatregel van moederschapsbescherming en overige aangepaste arbeid met loonverlies.
Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen.
In geval van moederschapsbescherming daarentegen dient de informatie wel aan de werkgever gevraagd te worden aangezien de maatregel uitgaat van de werkgever.
Artikelen 35 tot 38
De voormelde artikelen betreffen afwezigheden op het werk met behoud van loon om een andere reden dan wegens jaarlijkse vakantie, arbeidsongeschiktheid, moederschap, beëindiging van de arbeidsovereenkomst of inhaalrust.
Hieronder wordt o.a. begrepen : " kort verzuim " (artikel 35), " technische stoornis in de onderneming " (artikel 36), " dwingende redenen met behoud van loon " (artikel 37) en " sluiting van de onderneming ter bescherming van het leefmilieu " (artikel 38).
Afwezigheden om dwingende redenen met behoud van loon worden afzonderlijk gedefinieerd ten behoeve van de sector geneeskundige verzorging en uitkeringen met het oog op de verlenging van de nabevallingsrust.
Er wordt opgemerkt dat de afwezigheid om reden van " sluiting van de onderneming ter bescherming van het leefmilieu " of " technische stoornis in de onderneming " - anders dan de in artikelen 51 en 53 gedefinieerde arbeidstijd - niet ten laste kan worden genomen door de werkloosheidsverzekering.
Artikelen 39 tot 50
Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid.
```

### working-time-definitions-royal-decree-2001 p-ebf5eac054d4e8cd8e2d0e45 (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca, lk-c55d8418-e48e-475c-a095-feb18a8ac2e2, lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381, lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Hieronder wordt o.a. begrepen : " burgerplichten zonder behoud van loon " (artikel 39), " functie van rechter in sociale zaken " (artikel 40), " syndicale opdracht " (artikel 41), " staking " (artikel 42), " lock-out " (artikel 43), " sociale promotie " (artikel 44), " militieverplichtingen " (artikel 45), " verlof om dwingende redenen zonder behoud van loon " (artikel 46), " openbaar mandaat " (artikel 47), " verlof zonder wedde " (artikel 48) en " voorlopige hechtenis " (artikel 49) en " vrijheidsberoving " (artikel 50).
Er wordt opgemerkt dat de afwezigheid om reden van " staking " of " lock-out " deze betreft welke - anders dan de in artikel 56 gedefinieerde arbeidstijd - niet ten laste wordt genomen door de werkloosheidsverzekering.
Wat betreft de definiëring van het begrip " staking " in artikel 42 is dezelfde graad van precisie behouden als in de huidige reglementering.
Wat betreft de notie " militieverplichtingen " wordt geen onderscheid gemaakt naargelang de aard van de militaire verplichting (oproeping, wederoproeping, civiele bescherming,...) aangezien de werkgever hiervan niet de authentieke bron van informatie is.
De afwezigheid op het werk om reden van verblijf in een recruterings- en selectiecentrum wordt niet begrepen onder de in artikel 45 bedoelde " militieverplichtingen ". Deze afwezigheid wordt in dit besluit gekwalificeerd als " kort verzuim " zoals gedefinieerd in artikel 35.
Artikelen 51 tot 67
Het betreft hier arbeidstijd waarvoor de werknemer een werkloosheids- of onderbrekingsuitkering kan ontvangen.
De artikelen 51 tot 60 definiëren de arbeidstijd die ten laste kan worden genomen door de werkloosheidsverzekering : nl. " tijdelijke werkloosheid ingevolge overmacht " (artikel 51), " tijdelijke werkloosheid ingevolge medische overmacht " (artikel 52), " tijdelijke werkloosheid ingevolge technische stoornis " (artikel 53), " tijdelijke werkloosheid ingevolge slecht weer " (artikel 54), " tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen " (artikel 55), " tijdelijke werkloosheid ingevolge staking of lock-out " (artikel 56), " tijdelijke werkloosheid in geval van ontslag van beschermde werknemers " (artikel 57), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens jaarlijkse vakantie " (artikel 58), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst " (artikel 59), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens inhaalrust in het kader van een arbeidsduurvermindering " (artikel 60).
De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan.
De artikelen 61 en 62 definiëren de arbeidstijd die niet ten laste is van de werkloosheidsverzekering, maar waarvoor een onderbrekingsuitkering kan toegekend worden : " volledige beroepsloopbaanonderbreking " (artikel 61), " gedeeltelijke beroepsloopbaanonderbreking " (artikel 62).
Artikelen 64 tot 68
Deze artikelen definiëren deze arbeidstijd gedurende dewelke de werknemer ten laste is van de werkgever in geval van beëindiging van de arbeidsovereenkomst door opzegging of verbreking : nl. " opzeggingstermijn " (artikel 64), " beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord " (artikel 65), " onregelmatige beëindiging van de arbeidsovereenkomst " (artikel 66), " eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden " (artikel 67) en " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " (artikel 68).
Ofschoon een vijftal definities voorzien worden voor arbeidstijd n.a.v. beëindiging van de arbeidsovereenkomst, volstaat het dat de werkgever deze aangeeft onder twee codes.
Er wordt in de aangifte geen onderscheid gemaakt binnen de in artikelen 65, 66, 67 en 68 gedefinieerde arbeidstijd aangezien de sectoren deze op dezelfde wijze behandelen.
Er wordt opgemerkt dat de in artikel 68 bedoelde periode geacht wordt onmiddellijk in te gaan na het verstrijken van de in artikel 64 of 65 bedoelde periode.
De periodes gedekt door loon of door een vergoeding wegens onregelmatige verbreking van de arbeidsovereenkomst kunnen dus niet meer overlappen met de periode die wordt gedekt door een vergoeding aan beschermde werknemers.
```

### working-time-definitions-royal-decree-2001 p-515e720f7f4f9fc6d97859a3 (cited by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 24.
<Opgeheven bij W 2016-05-16/01, art. 20, 006; Inwerkingtreding : 02-06-2016>
```

### working-time-definitions-royal-decree-2001 p-286f2589d495be5efabfd6a9 (context by lk-7809be0b-4986-464f-ac4a-bcc279b400ca)

```text
Art. 25. Onder " arbeidsongeschiktheid met gewaarborgd loon eerste week " wordt verstaan de afwezigheid op het werk met behoud van het normaal loon gedurende een periode van zeven dagen in toepassing van de artikelen 52, 54, 71, 72 of 112 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-89dd4f980dffb05748376fcb (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 32. Onder " aangepaste arbeid met loonverlies " wordt verstaan :
1° " aangepaste arbeid met loonverlies als maatregel van moederschapsbescherming " : het verrichten van de arbeidsprestaties van de zwangere of reeds bevallen werkneemster of de werkneemster die haar kind borstvoeding geeft, in toepassing van artikel 42, § 1, eerste lid, 1° en 2°, artikel 43, § 1, tweede lid, 1°, of artikel 43bis, tweede lid, van de arbeidswet van 16 maart 1971, waarvoor de werkgever aan de betrokken werkneemster een loon verschuldigd is dat lager ligt dan het loon uit haar gewone activiteit;
2° " andere aangepaste arbeid met loonverlies " : het verrichten van arbeidsprestaties door een slachtoffer van een arbeidsongeval, een ongeval overkomen op weg van of naar het werk of van een beroepsziekte van wie de arbeidsongeschiktheid ten minste 30 pct. bedraagt, of door een werknemer die in staat van primaire ongeschiktheid of van invaliditeit is en die arbeid verricht met toestemming van de adviserende geneesheer, waarvoor de werkgever aan de betrokken werknemer een loon verschuldigd is dat lager ligt dan het loon uit zijn gewone activiteit.
```

### working-time-definitions-royal-decree-2001 p-b31334d08435636060638ecd (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 33. Onder " moederschapsrust " wordt verstaan de afwezigheid van de werkneemster op het werk, zonder behoud van loon, ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst wegens voor- en nabevallingsrust in toepassing van artikel 39 van de arbeidswet van 16 maart 1971.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-9bdf5f20376c001a03a4afce (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 43. <W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995> § 1. De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :
1° gedurende een periode van acht weken vóór de vermoedelijke datum van de bevalling;
2° op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :
a) gedurende andere periodes tijdens de zwangerschap;
b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de beëindiging van het verlof bedoeld in artikel 39, tweede lid.
In de gevallen bedoeld in het eerste lid neemt de werkgever één van de volgende maatregelen :
1° overplaatsing naar werk overdag;
2° wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenzijdig door de overheid is geregeld vrijgesteld van arbeid.
In afwijking van het tweede lid, 2°, wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week, vóór de vermoedelijke datum van de bevalling.
Onverminderd de bepalingen van artikel 43bis moet de werkneemster zodra de periode waarvoor één van de in deze paragraaf bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden tewerkgesteld.
Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur.
De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van deze paragraaf.
§ 2. De bepalingen van § 1 doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### health-insurance-royal-decree-1996-07-03 p-c6b871aa99c5cc9ee9e0963f (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 219bis.[1 § 1. De zwangere gerechtigde, voor wie de uitvoering van de arbeidsovereenkomst is geschorst of die van arbeid is vrijgesteld krachtens de artikelen 42, § 1 eerste lid, 3° of 43, § 1, tweede lid, 2° van de arbeidswet van 16 maart 1971 kan aanspraak maken op een moederschapsuitkering waarvan het bedrag vastgesteld is op 78,237 pct. van het gederfde loon, bedoeld in artikel 113, derde lid, van de gecoördineerde wet. [2 ...]2
[2 ...]2
§ 2. De bevallen gerechtigde, of de gerechtigde die borstvoeding geeft, voor wie de uitvoering van de arbeidsovereenkomst is geschorst of die van arbeid is vrijgesteld krachtens de artikelen 42, § 1 eerste lid, 3°, 43, § 1, tweede lid, 2° en 43bis, tweede lid, van de arbeidswet van 16 maart 1971 kan aanspraak maken op een moederschapsuitkering, waarvan het bedrag vastgesteld is op 60 pct. van het gederfde loon, bedoeld in artikel 113, derde lid, van de gecoördineerde wet.
Het tijdvak waarover de gerechtigde die borstvoeding geeft, aanspraak kan maken op de bovenvermelde moederschapsuitkering, mag een periode van vijf maanden vanaf de dag van de bevalling niet overschrijden.
§ 3. De aligneringsmaatregel bepaald in artikel 217 is eveneens van toepassing op de deeltijdse werkneemsters met behoud van rechten, die een inkomensgarantieuitkering ontvangen overeenkomstig de bepalingen van artikel 131bis van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering [3 , evenals op de vrijwillig deeltijds werkneemsters die halve uitkeringen ontvangen overeenkomstig de bepalingen van artikel 104, § 1 van het voormelde koninklijk besluit van 25 november 1991 en op de vrijwillig deeltijds werkneemsters die een inkomensgarantie-uitkering ontvangen overeenkomstig de bepalingen van artikel 104, § 1bis, van het voormelde koninklijk besluit van 25 november 1991]3.]1
----------
(1)<KB 2010-04-18/05, art. 1, 174; Inwerkingtreding : 01-01-2010>
(2)<W 2020-06-12/06, art. 5, 283; Inwerkingtreding : 01-03-2020>
(3)<KB 2023-02-26/03, art. 2, 307; Inwerkingtreding : 01-01-2023>
```

### health-insurance-royal-decree-1996-07-03 p-388f82c6f62020a408995c50 (cited by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 219ter.<ingevoegd bij KB 1997-04-13/51, art. 9, 007; Inwerkingtreding : 06-10-1996> § 1. [2 De zwangere of bevallen gerechtigde of de gerechtigde die borstvoeding geeft, die onder een maatregel valt als bedoeld in de artikelen 42, § 1, eerste lid, 1° of 2° of 43, § 1, tweede lid, 1°, van de voormelde wet van 16 maart 1971 en van wie het loon, ontvangen na de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden of na de verandering van arbeidsplaats, lager ligt dan het loon uit haar gewone activiteit, kan aanspraak maken op een moederschapsuitkering waarvan het bedrag wordt vastgesteld op 60 % van het verschil, tussen, enerzijds, het gederfde loon bedoeld in artikel 113, derde lid, van de gecoördineerde wet, zonder echter de toepassing van het maximumbedrag bedoeld in artikel 87, eerste lid, van de gecoördineerde wet, dat zij verdiende vóór de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden of vóór de verandering van arbeidsplaats en, anderzijds, het bedrag van het in werkdagen gewaardeerde beroepsinkomen, dat de gerechtigde ontvangt, hetzij na de aanpassing van de arbeidsomstandigheden of de risicogebonden werktijden, hetzij na de verandering van de arbeidsplaats. Het maximumbedrag tot beloop waarvan dat verschil in aanmerking wordt genomen, is het bedrag dat is vastgesteld krachtens artikel 87, eerste lid, van de gecoördineerde wet.
Onder "beroepsinkomen" als bedoeld in het eerste lid, moet worden verstaan de bezoldigingen en andere voordelen die kunnen in aanmerking genomen worden om het gederfde loon, bedoeld in artikel 113, derde lid, van de gecoördineerde wet te bepalen, evenals het gewaarborgd loon tweede week en de vergoeding bedoeld in de collectieve arbeidsovereenkomsten nr. 12bis en nr. 13bis. Elke uitkering, vergoeding of rente die haar wegens het derven van dat inkomen wordt verleend, wordt eveneens in aanmerking genomen.]2
[6 ...]6
§ 2. De zwangere of bevallen gerechtigde, of de gerechtigde die borstvoeding geeft, die meerdere activiteiten in loondienst uitoefent en voor wie de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid krachtens de artikelen 42, § 1, eerste lid, 3°, 43, § 1, tweede lid, 2°, of 43bis, tweede lid, van de voormelde wet van 16 maart 1971 slechts betrekking heeft op één of meerdere maar niet op al die activiteiten, heeft aanspraak op een moederschapsuitkering waarvan het bedrag wordt vastgesteld op 60 pct. van het gederfd loon, bedoeld in artikel 113, derde lid van de gecoördineerde wet, dat voortvloeit uit de activiteit of activiteiten die de gerechtigde onderbroken heeft.
[2 ...]2
(Lid 3 opgeheven) <KB 2006-02-02/38, art. 1, 4°, 125 ; Inwerkingtreding : 01-01-2005>
§ 3. De (aligneringsmaatregel) bepaald in artikel 217 is eveneens van toepassing voor de deeltijdse werkneemsters met behoud van rechten, die een inkomensgarantieuitkering ontvangen overeenkomstig de bepalingen van artikel 131bis van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering [5 , evenals op de vrijwillig deeltijds werkneemsters die halve uitkeringen ontvangen overeenkomstig de bepalingen van artikel 104, § 1 van het voormelde koninklijk besluit van 25 november 1991 en op de vrijwillig deeltijds werkneemsters die een inkomensgarantie-uitkering ontvangen overeenkomstig de bepalingen van artikel 104, § 1bis, van het voormelde koninklijk besluit van 25 november 1991]5. <KB 2003-07-11/66, art. 3, 097; Inwerkingtreding : 01-01-2003>
§ 4. (...) <KB 2006-02-02/38, art. 1, 5°, 125 ; Inwerkingtreding : 01-01-2005>
§ 5. (De moederschapsuitkeringen bedoeld in deze afdeling zijn niet verschuldigd aan de zwangere of bevallen gerechtigden, of de gerechtigden die borstvoeding geven, die een activiteit aanvangen of verder zetten die niet onderworpen is aan de bepalingen van de arbeidswet van 16 maart 1971.
In afwijking van de bepalingen van het eerste lid mogen de moederschapsuitkeringen echter toegekend worden aan de gerechtigde die tijdens het tijdvak van moederschapsbescherming als bedoeld in artikel 114bis van de gecoördineerde wet, de zelfstandige activiteit verder zet die zij uitoefende onmiddellijk voorafgaand aan het bedoelde tijdvak van moederschapsbescherming. Hiertoe moet zij de voorafgaandelijke toestemming vragen aan de adviserend [4 arts]4 van haar verzekeringsinstelling [1 ...]1. Bovendien moet zij een geneeskundig attest voorleggen waaruit blijkt dat deze activiteit geen risico inhoudt voor haar gezondheid of deze van haar kind. Zij mag deze activiteit niet uitoefenen op de dagen of uren waarop zij normaal gewerkt zou hebben, indien er geen maatregel inzake moederschapsbescherming was genomen.
[1 De toelating van de adviserend [4 arts]4 geeft de aard, het volume en de voorwaarden van de zelfstandige activiteit nader op. Deze toelating wordt in het geneeskundig en administratief dossier van de betrokkene bij de verzekeringsinstelling opgenomen. De toelating wordt ter kennis van de gerechtigde gebracht.]1
In dat geval wordt het bedrag van de moederschapsuitkering, waarop betrokkene aanspraak kan maken met toepassing van artikel 219bis of 219ter, verminderd met 10 pct.) <KB 2000-02-04/34, art. 1, 047; Inwerkingtreding : 2000-04-01>
----------
(1)<KB 2013-03-12/12, art. 2, 199; Inwerkingtreding : 12-04-2013>
(2)<KB 2018-02-04/01, art. 1, 263; Inwerkingtreding : 01-01-2018>
(3)<KB 2018-06-27/06, art. 5, 267; Inwerkingtreding : 01-01-2018>
(4)<KB 2018-06-27/06, art. 7, 267; Inwerkingtreding : 19-07-2018>
(5)<KB 2023-02-26/03, art. 3, 307; Inwerkingtreding : 01-01-2023>
(6)<KB 2024-04-24/09, art. 1, 325; Inwerkingtreding : 01-01-2024>
Afdeling VIII. - De verlenging van de nabevallingsrust.
```

### health-insurance-royal-decree-1996-07-03 p-6634ce232207dc3009f4e290 (context by lk-c55d8418-e48e-475c-a095-feb18a8ac2e2)

```text
Art. 220.<KB 2001-06-10/60, art. 40, 063; Inwerkingtreding : 01-01-2003> Voor het verlengen van de nabevallingsrust met toepassing van artikel 114, tweede lid, van de gecoördineerde wet, wordt gelijkgesteld met een periode tijdens welke de gerechtigde is blijven doorwerken :
1° [2 de perioden wettelijke vakantie, waaronder begrepen de periode gedekt door de uitgestelde bezoldiging verleend aan de tijdelijke of interim leerkrachten na het einde van de arbeidsovereenkomst of van de tijdelijke aanwijzing, de perioden vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de perioden bijkomende vakantie en de perioden aanvullende vakantie;]2
2° de periode functie van rechter in sociale zaken;
3° de dagen kort verzuim;
4° de dagen dwingende redenen met behoud van loon en de dagen verlof om dwingende redenen zonder behoud van loon;
5° de dagen afwezigheid met gewaarborgd dagloon;
6° [3 de perioden technische stoornis in de onderneming, tijdelijke werkloosheid ingevolge overmacht, tijdelijke werkloosheid ingevolge technische stoornis, tijdelijke werkloosheid ingevolge slecht weer, tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen, evenals de perioden van schorsing van de uitvoering van de overeenkomst en van gedeeltelijke arbeid bedoeld in de artikelen 77/1 tot 77/8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;]3
7° de periode sluiting van de onderneming ter bescherming van het leefmilieu;
8° de feestdagen tijdens de arbeidsovereenkomst, de vervangingsdagen van een feestdag en de feestdagen of vervangingsdagen tijdens een periode van tijdelijke werkloosheid;
9° voor de gerechtigde die afwisselend volgens de vijfdagen- en de zesdagenweekregeling arbeidt, de dag in de week van de vijfdaagse arbeidsregeling waarop er normaal zou zijn gearbeid indien die dag in een week van zesdaagse arbeidsregeling was gevallen;
10° de dagen inhaalrust;
(11° de vakantiedagen en wettelijke feestdagen van de onthaalouders zonder opvang van kinderen, bedoeld in artikel 203, vierde lid, 14;) <KB 2004-04-25/61, art. 2, 107; Inwerkingtreding : 01-04-2003>
[1 12° De perioden waarin de werkneemster één of meerdere activiteiten tijdens een periode van moederschapsbescherming bedoeld in artikel 114bis van de gecoördineerde wet heeft uitgeoefend of één of meerdere activiteiten tijdens haar arbeidsongeschiktheid onder de voorwaarden bedoeld in artikel 100, § 2 van de gecoördineerde wet heeft hervat;]1
[3 13° de dagen van arbeidsongeschiktheid zoals omschreven in artikel 100, § 1, van de gecoördineerde wet;
14° de periode van volledige werkverwijdering als maatregel van moederschapsbescherming.]3
----------
(1)<KB 2014-07-09/01, art. 2, 221; Inwerkingtreding : 16-06-2014>
(2)<KB 2015-12-06/13, art. 2, 237; Inwerkingtreding : 01-04-2012>
(3)<W 2020-06-12/06, art. 4, 283; Inwerkingtreding : 01-03-2020>
Afdeling IX. - [1 Omgezet moederschapsverlof in geval van overlijden of hospitalisatie van de moeder]1
```

### working-time-definitions-royal-decree-2001 p-e925640ef313e8be8dd1c430 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Art. 39. Onder " burgerplichten zonder behoud van loon " wordt verstaan de afwezigheid op het werk zonder behoud van loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst wegens het vervullen van burgerplichten zoals bedoeld in het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het loon van de werklieden, de dienstboden, de bedienden en de werknemers aangeworven voor de dienst op binnenschepen, voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en die door de werkgever toegekend worden als aanvulling op de afwezigheden waarop de werknemer recht heeft krachtens voormeld koninklijk besluit.
```

### working-time-definitions-royal-decree-2001 p-896712f6a138c9561dd43683 (cited by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Art. 40. Onder " functie van rechter in sociale zaken " wordt verstaan de afwezigheid op het werk zonder behoud van loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 28, 3°, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en rechtbanken.
```

### working-time-definitions-royal-decree-2001 p-e7af09818e4893fb8faa9155 (context by lk-66714027-7f80-4cd2-945d-b04826de9e10)

```text
Art. 41. Onder " syndicale opdracht " wordt verstaan de afwezigheid op het werk zonder behoud van loon wegens het vervullen van een opdracht als een door een vakorganisatie aangewezen of door werknemers verkozen afgevaardigde, ter behartiging van de belangen van de werknemers bij instanties buiten de onderneming.
```

### working-time-definitions-royal-decree-2001 p-44ecc03c887f0a7defe74706 (cited by lk-66714027-7f80-4cd2-945d-b04826de9e10, lk-ffd44207-075e-4225-85eb-2c519d82b381, lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Artikel 69
Dit artikel bepaalt dat de in dit besluit gedefinieerde arbeidstijdgegevens van rechtswege vervangen worden in de regelingen opgenomen in artikel 1.
De Raad van State wijst op de rechtsonzekerheid die deze bepaling kan meebrengen aangezien het niet altijd even duidelijk zal zijn welk begrip in de plaats komt van een ander.
De begrippen opgenomen in onderstaand besluit worden geacht een multifunctioneel karakter te hebben en zijn zodanig gedefinieerd dat ze inhoudelijk een minimum lading dekken.
Het is dus in principe uitgesloten dat een begrip dat gedefinieerd wordt in onderstaand koninklijk besluit, in een sectoriële regeling in meer beperkte of ruime betekenis gehanteerd wordt, tenzij in de basisreglementering een afwijking of een mogelijkheid tot afwijken van het begrippenapparaat opgenomen wordt.
De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen zijn slechts toegelaten na een met redenen omkleed advies van de Nationale Arbeidsraad en van het Algemeen Coördinatiecomité bij de Kruispuntbank, het orgaan waarin in onderling overleg tussen vertegenwoordigers van instellingen van sociale zekerheid de organisatie en de uitbouw van het netwerk wordt voorbereid en een oplossing gezocht wordt voor alle ermee verwante problemen.
De Raad van State merkt op dat de Koning in geen geval bevoegd is om af te wijken van het begrippenkader o.b.v. de respectievelijke sectoriële wettelijke machtigingen.
```

### working-time-definitions-royal-decree-2001 p-9140e9aa2f60ee217c371b38 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 52. Onder " tijdelijke werkloosheid ingevolge medische overmacht " wordt verstaan :
1° de afwezigheid van het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst in geval de werknemer in toepassing van de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen als arbeidsgeschikt werd verklaard doch deze beslissing betwist voor de bevoegde rechtsmacht;
2° de afwezigheid van het werk ingevolge het advies van een arbeidsgeneesheer of een door het werkloosheidsbureau erkende geneesheer volgens hetwelk de werknemer tijdelijk arbeidsongeschikt is voor de overeengekomen functie.
```

### working-time-definitions-royal-decree-2001 p-45625552f7df22d516941265 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 53. Onder " tijdelijke werkloosheid ingevolge technische stoornis " wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst krachtens artikel 49 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten met uitzondering van de periode waarbinnen de werkman het recht op normaal loon behoudt.
```

### working-time-definitions-royal-decree-2001 p-6f3af85f22f83b110646401b (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 54. Onder " tijdelijke werkloosheid ingevolge slecht weer " wordt verstaan de afwezigheid op het werk wegens schorsing van de uitvoering van de arbeidsovereenkomst ingevolge ongunstige weersomstandigheden die de uitvoering van het werk volledig onmogelijk maken met toepassing van artikel 50 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-f9f8e881c92a8b86d322a4b0 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 35. Onder " kort verzuim " wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon door of krachtens de bepalingen van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van de werklieden, de dienstboden, de bedienden en de werknemers aangeworven voor de dienst op binnenschepen, ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten.
```

### working-time-definitions-royal-decree-2001 p-ef00b64a8c9a60772b1f4775 (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 36. Onder " technische stoornis in de onderneming " wordt verstaan de afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst met behoud van het normaal loon in toepassing van artikel 49 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### working-time-definitions-royal-decree-2001 p-7eb2119fa33bdadfc8a5719e (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 37. Onder " dwingende redenen met behoud van loon " wordt verstaan de afwezigheid op het werk met behoud van het normaal loon ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### employment-contracts-act-1978 p-93573d772f2e6fac88e0339b (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 48.
<Opgeheven bij W 2013-12-26/08, art. 28, 080; Inwerkingtreding : 01-01-2014>
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-8be670a9a4bfd16086a6af7f (cited by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 49.[2 � 1.]2 In geval van technische stoornis in de onderneming wordt de uitvoering van de overeenkomst geschorst. Tijdens een periode van zeven dagen te rekenen vanaf de datum van deze technische stoornis, behoudt de werkman zijn recht op het normale loon.
De arbeidsdag die onderbroken werd wegens deze technische stoornis en die aan de werkman betaald wordt ingevolge het bepaalde in artikel 27, moet beschouwd worden als de eerste dag van de periode van zeven dagen.
De werkman verliest zijn recht op het bij het eerste lid vastgestelde loon, wanneer hij weigert elk vervangingswerk te aanvaarden dat overeenstemt met zijn lichamelijke en verstandelijke geschiktheden en verenigbaar is met zijn beroepskwalificatie. Nochtans is die weigering op zichzelf geen dringende reden die de be�indiging van de overeenkomst rechtvaardigt.
(([1 Uiterlijk de eerste werkdag na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, het volgende mee aan de Rijksdienst voor Arbeidsvoorziening :
1� de datum en de aard van de technische stoornis;
2� de datum van het begin van de schorsing van de uitvoering van de arbeidsovereenkomst.
Binnen zes dagen na de dag van de technische stoornis deelt de werkgever op elektronische wijze, overeenkomstig de nadere regelen die door de Koning worden bepaald, aan de Rijksdienst voor Arbeidsvoorziening een lijst mee met de naam, de voornamen en het identificatienummer van de sociale zekerheid van de werklieden van wie de arbeidsovereenkomst in haar uitvoering is geschorst.]1
De directeur van het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is betekent, binnen de door de Koning vastgestelde voorwaarden en nadere regelen, zijn weigering tot erkenning van de ingeroepen omstandigheden die een technische stoornis vormen in de zin van deze wet.) <W 2001-12-30/30, art. 69, 050; Inwerkingtreding : 18-11-2002>
In dat geval blijft het loon van de werknemer ten laste van de werkgever voor de volledige duur van de schorsing van de uitvoering van de arbeidsovereenkomst.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
(De werkgever die zich niet gedraagt naar de bepalingen van het vierde en het vijfde lid betreffende de formaliteiten van mededeling of die er zich te laat naar gedraagt, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zes dagen die aanvangt de eerste dag van het werkloos stellen.) <W 1992-06-26/30, art. 97, 028; Inwerkingtreding : 10-07-1992>
Uiterlijk de vierde dag die de datum van de technische stoornis volgt, deelt de werkgever aan de ondernemingsraad of, bij onstentenis van een ondernemingsraad aan de vakbondsafvaardiging de aard van de technische stoornis mee die deze periode van werkloosheid rechtvaardigt.) <KB254 1983-12-31/49, art. 1, 007>
[1 De Koning bepaalt de voorwaarden waaronder de elektronische mededeling, bedoeld in het vierde en het vijfde lid, vervangen kan worden door een mededeling bij een ter post aangetekende brief die verzonden wordt aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[2 � 2. De werkgever is eveneens verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de arbeidsovereenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing van artikel 50, derde lid, of artikel 51, � 3quater, eerste lid.
Als de werkgever zich niet naar de bepalingen van het eerste lid gedraagt of er zich te laat naar gedraagt, zijn de bepalingen van � 1, zevende lid, van toepassing.]2
----------
(1)<W 2011-07-04/03, art. 5, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 10, 076; Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 45, 077; Inwerkingtreding : onbepaald >
```

### employment-contracts-act-1978 p-14098c14dd502a9c0e98ccc2 (context by lk-ffd44207-075e-4225-85eb-2c519d82b381)

```text
Art. 50.Het slechte weder schorst de uitvoering van de overeenkomst, voor zover het werk onmogelijk wordt en op voorwaarde dat de werkman werd verwittigd dat hij zich niet moet aanbieden.
(Voor de toepassing van dit artikel kan de Koning, na advies van het Beheerscomit� van het Fonds tot vergoeding van de in geval van sluiting van ondernemingen ontslagen werknemers, opgericht bij artikel [4 27 van de wet van 26 juni 2002 betreffende de sluiting van ondernemingen]4, en van de Nationale Arbeidsraad, bepalen wat moet worden verstaan onder het slechte weer dat het werk onmogelijk maakt.) <W 1992-06-26/30, art. 98, 028; Inwerkingtreding : 10-07-1992>
([1 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mede te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende het bewijs van het slechte weder en betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]1
[3 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]3
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [2 van artikel 49, � 2, eerste lid, of]2 van artikel 51, � 3quater, eerste lid.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
Maakt het weder het werk opnieuw mogelijk, dan moet de werkman verwittigd worden dat het werk wordt hervat.
[5 ...]5
(De werkgever die zich niet gedraagt naar de bepalingen van het derde lid is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst ingevolge het eerste lid werkelijk geschorst is. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.) <W 1999-03-26/30, art. 124, 042; Inwerkingtreding : 01-01-1999>
----------
(1)<W 2011-07-04/03, art. 6, 073; Inwerkingtreding : 01-10-2011>
(2)<W 2012-06-22/02, art. 11, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(3)<W 2012-12-27/06, art. 46, 077; Inwerkingtreding : onbepaald >
(4)<W 2013-12-26/08, art. 17, 080; Inwerkingtreding : 01-01-2014>
(5)<W 2013-12-26/08, art. 29, 080; Inwerkingtreding : 01-01-2014>
```

### working-time-definitions-royal-decree-2001 p-c0522192dfb581fabeba0be0 (context by lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Art. 68. Onder " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " wordt verstaan het beëindigen van de arbeidsovereenkomst waarvoor de werkgever aan de werknemer een vergoeding verschuldigd is in toepassing van artikel 20 van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardiging van het personeel der ondernemingen.
```

### working-time-definitions-royal-decree-2001 p-1b994f21f1c9887cb802b504 (cited by lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Art. 69. De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities. De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad.
```

### working-time-definitions-royal-decree-2001 p-35f3e7f1003edaec5652d066 (cited by lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Art. 70. Dit besluit treedt in werking op een door de Koning te bepalen datum.
(Nota : Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1)
```

### working-time-definitions-royal-decree-2001 p-7ea63317184578ddf99bfe23 (context by lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Artikel 70
Dit artikel stelt de inwerkingtreding van het besluit vast op een door de Koning te bepalen datum.
```

### working-time-definitions-royal-decree-2001 p-21c7c44e016d185fa760d358 (context by lk-ec417d63-e13d-48b3-9f5e-51c63f25f35c)

```text
Art. 71. Onze Minister van Werkgelegenheid, Onze Minister van Sociale Zaken en Pensioenen, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### working-time-definitions-royal-decree-2001 p-d9fce468d5aea4f4d689be6f (context by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
11; 19BIS; 34-34TER; 61; 62
```

### working-time-definitions-royal-decree-2001 p-1dba838aa51da8aac7c180d1 (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt uitvoering te geven aan artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
1. Situering
Voormelde wet voorziet in de nodige wettelijke basis voor een harmonisatie van de basisbegrippen met het oog op een grondige vereenvoudiging van de administratieve verplichtingen inzake de wijze van inzameling van gegevens nodig voor de toepassing van de sociale zekerheid.
Zij bepaalt tevens dat het beheer van de gegevens gebeurt overeenkomstig de bepalingen van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, waarin deze belast wordt met de uitwisseling en de inzameling van sociale gegevens.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
De invoering van een multifunctionele aangifte heeft als doel de werkgever toe te laten de gegevens inzake lonen en arbeidstijden van werknemers, nodig voor de berekening en de inning van de bijdragen en de berekening van uitkeringen van sociale zekerheid, eenmalig en elektronisch mee te delen.
Voor het ogenblik moet de werkgever driemaandelijks aangifte doen van de loon- en arbeidstijdgegevens van de door hem tewerkgestelde werknemers aan de RSZ.
Daarnaast moet de werkgever, wanneer zich een sociaal risico voordoet, talrijke papieren formulieren invullen waarop nogmaals loon- en arbeidstijdinformatie wordt opgevraagd.
Door de eenmalige multifunctionele aangifte wordt de werkgever ontlast van deze meervoudige administratieve formaliteiten.
De bedoeling is dat eenmaal gegevens meegedeeld zijn, ze via het netwerk van de Kruispuntbank voor alle sectoren van sociale zekerheid beschikbaar zijn.
Tal van papieren formulieren kunnen aldus afgeschaft (1) of sterk vereenvoudigd (2) worden.
( (1) 1.057.077 formulieren per jaar (het cijfer is het resultaat van schattingen door de sectoren.) )
( (2) 5.259.206 formulieren per jaar (het cijfer is het resultaat van schattingen door de sectoren.) )
Naast een kwantitatieve vereenvoudiging wordt bovendien door een eenvormige en duidelijke conceptie van de multifunctionele aangifte de kwaliteit van de gegevens dermate verbeterd dat de werkgever niet telkens moet herinterpreteren in functie van de verschillende reglementeringen.
Deze kwalitatieve vereenvoudiging gaat gepaard met de nodige zorg voor neutraliteit zowel vanuit het oogpunt van de rechten van de sociaal verzekerden als vanuit het oogpunt van de specifieke regels binnen de onderscheiden reglementeringen.
2. Methodologie
In opdracht van de werkgroep belast met de voorbereiding van de vereenvoudiging en modernisering van de administratieve verplichtingen, heeft de Kruispuntbank een stapsgewijze methodologie uitgewerkt ter voorbereiding van de invoering van de multifunctionele aangifte.
```

### working-time-definitions-royal-decree-2001 p-77612cd457f3cdae436b6fdf (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Deze methodologie is erop gericht op een pragmatische wijze, aan de hand van de bestaande formulieren de informatiebehoeften over de sectoren heen te definiëren, en in functie daarvan, na wegwerking van een aantal complicerende factoren die niet meer te verantwoorden zijn, een totaal nieuwe set aan (elektronische) opvraagformulieren te definiëren.
De methode bevat verscheidene fasen die stapsgewijze gerealiseerd worden :
- opstellen van een inventaris van de gegevens die zich op de formulieren uitgaande van de sectoren van sociale zekerheid bevinden en die door de werkgever ingevuld moeten worden;
- analyse van de opgevraagde gegevens en opdeling ervan in basiscomponenten (looncomponenten, arbeidstijdcomponenten, andere componenten);
- uitwerking van voorstellen tot vereenvoudiging en harmonisatie;
- opstelling van een gegevensmodel (entiteiten-relatiemodel) aan de hand van voormelde voorstellen;
- opstellen van nieuwe elektronische formulieren.
Voorliggend besluit betreft één bepaald aspect van het gegevensmodel; meer bepaald de invoering van nieuwe eenduidige begrippen m.b.t. arbeidstijdgegevens.
Er dient te worden vermeld dat de Nationale Arbeidsraad van bij de aanvang nauw betrokken werd bij de evolutie van het dossier. De krachtlijnennota werd aan de Raad voorgesteld en er werd toelichting gegeven bij de voorgestelde methodologie.
De voorbereidende documenten m.b.t. arbeidstijdgegevens werden ter beschikking gesteld van de Raad.
3. Doel van dit besluit
Gelet op de situering in het kader van vereenvoudiging van administratieve verplichtingen, geeft voorliggend ontwerp van besluit uitvoering aan artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Het heeft tot doel een eenvormige definiëring te geven van begrippen met betrekking tot één soort gegevens van het gegevensmodel, nl. arbeidstijdgegevens.
Op basis van de analyses van de arbeidstijdgegevens werd immers vastgesteld dat de huidige begrippen zoals arbeidsdag, gewerkte dag, bezoldigde dag, gelijkgestelde dag per sector een andere betekenis hebben.
Teneinde een eenmalige inzameling van tewerkstellings-, loon- en arbeidstijdinformatie te kunnen waarborgen, is het nodig een harmonisatie door te voeren van sommige basisbegrippen met betrekking tot arbeidstijdgegevens.
Deze harmonisatie vergt de bereidheid om af te stappen van voormelde noties en in de plaats daarvan nieuwe eenduidige begrippen in te voeren die door alle sectoren van de sociale zekerheid gehanteerd kunnen worden voor de berekening en de inning van de sociale zekerheidsbijdragen, alsook voor de berekening van arbeidstijdgerelateerde uitkeringen van de sociale zekerheid.
Naast het toepassingsgebied en een aantal algemene beginselen, worden in onderstaand besluit een drietal soorten arbeidstijdgegevens behandeld :
- arbeidstijdgegevens die betrekking hebben op de uitvoering van de arbeidsovereenkomst;
- arbeidstijdgegevens die betrekking hebben op de schorsing van de uitvoering van de arbeidsovereenkomst;
- arbeidstijdgegevens die betrekking hebben op de beëindiging van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-7969b13e5276744cd56138c7 (cited by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie.
Daarnaast bestaat eveneens behoefte aan gegevens die geen betrekking hebben op de uitvoering, schorsing of beëindiging van de arbeidsovereenkomst en die ter beschikking zijn van een sociale zekerheidsinstelling (b.v. dagen gecontroleerde werkloosheid, dagen gedekt door een ZIV-uitkering,...) of een andere overheidsinstelling (b.v. afwezigheden wegens oproeping, wederoproeping, dienst gewetensbezwaarde,...).
Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit.
Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte - hetzij de trimestriële, hetzij bij wijze van bijlage bij de aangifte van een sociaal risico. Sommige definities zijn bedoeld met het oog op de aangifte ervan bij middel van bijlage bij de aangifte van een sociaal risico, niettegenstaande voor de trimestriële RSZ-aangifte geen aparte codes noodzakelijk zijn. Zo bijvoorbeeld worden verschillende soorten arbeidstijd gedekt door loon gedefinieerd (kort verzuim, dwingende reden, gewaarborgd dagloon, technische stoornis en sluiting leefmilieu), niettegenstaande deze onder één code aangegeven kunnen worden.
4. Onderzoek van de artikelen
```

### working-time-definitions-royal-decree-2001 p-847b83319552133cb977c80f (context by lk-eb04a59f-9cf5-45af-b1dd-72aab7d836d9)

```text
Artikel 1
Dit artikel bepaalt het materieel toepassingsgebied van het besluit, meer bepaald ten behoeve van welke sociale zekerheidsregelingen arbeidstijdgegevens eenvormig gedefinieerd worden.
De notie " sociale zekerheid " wordt hier beperkt opgevat en bevat :
- de regeling betreffende de heffing en de inning van de bijdragen;
- de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen).
De wijziging van deze regelingen in functie van deze eenvormige definiëring maakt het voorwerp uit van twee afzonderlijke koninklijke besluiten en een ministerieel besluit tot het in overeenstemming brengen van de sociale zekerheid.
Behoren geenszins tot de " sociale zekerheid " bedoeld in artikel 1 :
- het stelsel der zelfstandigen;
- de overzeese sociale zekerheid;
- de sociale bijstandsregelingen.
De eenvormige definiëring strekt zich niet uit tot voormelde regelingen.
De Raad van State wijst op de rechtsonzekerheid die de toepassing van dit besluit kan meebrengen gelet op het materieel toepassingsgebied. Dit lijkt ons nochtans voldoende afgebakend aangezien het aansluit bij de regelingen bedoeld in artikel 2, eerste lid, 1°, a) en g) van de Kruispuntbankwet.
Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt.
Voor de toepassing van onderstaand besluit worden de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders, geacht werknemers of werkgevers te zijn en geacht partij te zijn bij een arbeidsovereenkomst.
Deze bepaling heeft in de eerste plaats tot gevolg dat het personeel toepassingsgebied van onderstaand besluit volledig afgestemd wordt op het personeel toepassingsgebied van de wet van 27 juni 1969. Bovendien wordt zo vermeden dat in elk artikel moet worden verwezen naar de specifieke modaliteiten en regelgeving voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
```

