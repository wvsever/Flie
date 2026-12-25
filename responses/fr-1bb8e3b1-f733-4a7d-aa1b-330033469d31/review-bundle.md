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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-143ee126-0ebe-4fee-be4e-fb5d441a925a

- inputSha256: `122b7359a44bbf6313c3bc74ba8a8412025a6755828a9631dc5224f99404a818`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-143ee126-0ebe-4fee-be4e-fb5d441a925a","kind":"definition","title":"CLP Annex VI Note 5: the concentration limits for gaseous mixtures are expressed as a percentage by volume","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"Noot 5:\nDe concentratiegrenzen voor gasvormige mengsels worden uitgedrukt in volumeprocent."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De bij een stof behorende noten zijn opgenomen in de kolom „Noten”."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"}],"actor":{"text":"Manufacturer, importer or downstream user that classifies a mixture with the concentration limits of an entry carrying this note.","evidenceIds":["e1","e2"]},"action":{"text":"The concentration limits for gaseous mixtures are expressed as a percentage by volume.","evidenceIds":["e2"]},"conditions":[{"text":"The entry in Annex VI part 3 carries Note 5 in the \"Notes\" column.","evidenceIds":["e3","e2"]},{"text":"The mixture is gaseous.","evidenceIds":["e2"]}],"exceptions":[{"text":"A percentage by volume differs from the general rule of Annex VI 1.1.2.3, which expresses concentration limits as a percentage by weight of the substance unless stated otherwise.","evidenceIds":["e2","e4"]}],"limitations":["The note only fixes how the concentration is expressed. The limit values are in the individual entries or, where the entry gives none, in Annex I. Which entries carry Note 5 was not listed here.","Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this note are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this note.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): created as the Note 5 successor of lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27, which joined Notes 1, 2, 3 and 5. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27","evidenceIds":["e2"],"note":"Successor for Note 5."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa

- inputSha256: `fabcb4bc3a5083ddb4d204510fc1b6de883758a89597b07bc67f2d5aebb1e1c3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-fdde5280676a246e50af76aa (context), eu-clp-regulation-1272-2008/p-4be11a0cf21bf10898bda2e7 (cited), eu-clp-regulation-1272-2008/p-a1902055f643e6dd7d03e298 (cited), eu-clp-regulation-1272-2008/p-47634e71efa6cfd6a482a210 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-417778be035ac2f740483f60 (context), eu-clp-regulation-1272-2008/p-d888a7efaf28becda4cd1329 (cited), eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa","kind":"reference","title":"CLP Annex IV Part 2: P101 wording in Dutch, English and French (keep the container or label at hand when medical advice is needed), listed for consumer products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4be11a0cf21bf10898bda2e7","quote":"P101 | Taal"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-a1902055f643e6dd7d03e298","quote":"| NL | Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4be11a0cf21bf10898bda2e7","quote":"| EN | If medical advice is needed, have product container or label at hand."},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4be11a0cf21bf10898bda2e7","quote":"| FR | En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2."},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."},{"id":"e11","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d888a7efaf28becda4cd1329","quote":"Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt."},{"id":"e12","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e13","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019"}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e1","e2"]},"action":{"text":"Annex IV part 2 gives the P101 text to be used on the label (Art. 22(4)): Dutch \"Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden.\", English \"If medical advice is needed, have product container or label at hand.\" and French \"En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette.\"","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Annex IV part 1 lists P101 \"as appropriate\" instead of naming a hazard class, with consumer products as the condition for use.","evidenceIds":["e8"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The label text may differ slightly from the Annex IV text if this helps to communicate the safety information and does not weaken or compromise the safety advice.","evidenceIds":["e11"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","Annex IV part 1 of the same copy words P101 differently in Dutch: \"Bij het inwinnen van medisch advies de verpakking of het etiket meenemen.\". Art. 22(4) refers to part 2 for the statements to use.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","The other languages were not compared. Text for translation work only: it does not show that a product needs this statement.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as the P101 successor of lk-bf284f5c-2b18-45f1-bf56-000000000005, which joined the Dutch text of P101 with the English and French texts of P102. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bf284f5c-2b18-45f1-bf56-000000000005","evidenceIds":["e3"],"note":"Successor for statement P101."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e12","e13"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2019/521 (M19, published 28 March 2019). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc

- inputSha256: `2b46dfc5d8be72fca3b0ce8c995adba81e15fe76d0e8a36238160c2ffada5d70`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-835d5dcf3f6b81de83375790 (context), eu-clp-regulation-1272-2008/p-b8b1bb00491a0616b6bffb9a (cited), eu-clp-regulation-1272-2008/p-85b696d1cc51827529540d74 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc","kind":"definition","title":"CLP Annex VI: high-temperature coal tar pitch entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b8b1bb00491a0616b6bffb9a","quote":"648-055-00-5 | pek, koolteer, hoge temperatuur; [het residu dat wordt verkregen bij de destillatie van hogetemperatuurkoolteer. Het is een zwarte vaste stof met een verwekingstraject van ongeveer 30 °C tot 180 °C (86 °F tot 356 °F). Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 266-028-2 | 65996-93-2 | Carc. 1A Muta. 1B Repr. 1B | H350 H340 H360FD | GHS08 Dgr | H350 H340 H360FD"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify the specific entry 648-055-00-5 (CAS 65996-93-2) and its listed Carc. 1A, Muta. 1B and Repr. 1B classifications.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2020/217 (M22, published 18 February 2020). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438

- inputSha256: `5c9da3d784dffc9bb664e95acb10596c9ff43d4192d64cb7122085e2d27675a0`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-055cdb1a735521cd9f4ec5c9 (context), eu-clp-regulation-1272-2008/p-0043acb9c7df6ba2f5bf894b (cited), eu-clp-regulation-1272-2008/p-150b8ce94630305d6bb3b9ed (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438","kind":"definition","title":"CLP Annex VI: asbestos entry","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-0043acb9c7df6ba2f5bf894b","quote":"650-013-00-6 | asbest | — — — — — — — | 12001-28-4 132207-32-0 12172-73-5 77536-66-4 77536-68-6 77536-67-5 12001-29-5 | Carc. 1A STOT RE 1 | H350 H372 ** | GHS08 Dgr | H350 H372 **"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Identify asbestos entry 650-013-00-6, listed Carc. 1A and STOT RE 1. Verify the listed CAS numbers, footnotes and applicable separate asbestos laws.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-beea1d156676c6d7d0ad6fcd1800856e. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI entries and Annex VIII wording are not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Construction use of a purchased product does not itself establish importer or downstream-user placing-on-market status. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2018/669 (M16, published 4 May 2018). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-571bb802-4dd9-413c-8d81-614ae7b997bd

- inputSha256: `a52ab2edb0db1ed1d4341bb248e766126fc79ae819c3954ae633db0a7980e85f`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-571bb802-4dd9-413c-8d81-614ae7b997bd","kind":"exception","title":"CLP Annex VI Note N: refining history","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"For an entry carrying Note N, use Title II for carcinogenicity instead of the harmonised classification only if the entire refining history is known and production from a non-carcinogenic substance can be demonstrated.","evidenceIds":["e1"]},"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2021/643 (M27, published 20 April 2021). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4

- inputSha256: `0b441658759753d610fcb4731105323e715f2a6a7b67e0b9837da679c0a3ddb3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (context), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (cited), eu-clp-regulation-1272-2008/p-1350f41e21f60fd637b41dbd (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4","kind":"threshold","title":"CLP Annex VI Note 11: aggregate boron compounds","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d520f30170dc33374bf3e302","quote":"Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van afzonderlijke boorverbindingen die als giftig voor de voortplanting zijn ingedeeld in het in de handel gebrachte mengsel 0,3 % of meer bedraagt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023"}],"actor":{"text":"Classifier","evidenceIds":["e1"]},"action":{"text":"Where Note 11 applies, classify the mixture as toxic to reproduction if the summed concentrations of individually classified reprotoxic boron compounds in the marketed mixture meet or exceed the stated threshold.","evidenceIds":["e1"]},"quantities":[{"text":"At least 0.3%.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e2","e3"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2023/1434 (M33, published 11 July 2023). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6

- inputSha256: `d5e7dd591cf733f1ddb0785048f0e0bd8a726c5b1cbe47388c2a69dd973db230`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6","kind":"definition","title":"CLP Annex VI Note 1: the concentration is the percentage by weight of the metallic element, calculated on the total weight of the mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"Noot 1:\nde vermelde concentratie, of bij ontbreken daarvan de algemene concentratiegrenzen in deze verordening, is het gewichtspercentage van het metallische element, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De bij een stof behorende noten zijn opgenomen in de kolom „Noten”."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"}],"actor":{"text":"Manufacturer, importer or downstream user that classifies a mixture with the concentration limits of an entry carrying this note.","evidenceIds":["e1","e2"]},"action":{"text":"The concentration stated in the entry or, where the entry states none, the general concentration limits of the Regulation, are the percentage by weight of the metallic element, calculated on the total weight of the mixture.","evidenceIds":["e2"]},"conditions":[{"text":"The entry in Annex VI part 3 carries Note 1 in the \"Notes\" column.","evidenceIds":["e3","e2"]}],"exceptions":[{"text":"Counting only the metallic element differs from the general rule of Annex VI 1.1.2.3, which expresses concentration limits as a percentage by weight of the substance unless stated otherwise.","evidenceIds":["e2","e4"]}],"limitations":["The note only fixes how the concentration is expressed. The limit values are in the individual entries or, where the entry gives none, in Annex I. Which entries carry Note 1 was not listed here.","Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this note are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this note.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): created as the Note 1 successor of lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27, which joined Notes 1, 2, 3 and 5. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27","evidenceIds":["e2"],"note":"Successor for Note 1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-62523dff-c094-422a-990b-87fedbb0a4a9

- inputSha256: `e5acf6f5b9ee5e5da7e3c40b13b7a23388038effcddf86f460e352e17ca337e3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-8f547678badd7ce05d5b20e1 (context), eu-clp-regulation-1272-2008/p-448cc3f543ca53a8d02bfbe8 (cited), eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-20a09a9fee64c7c5c3456f6c (cited), eu-clp-regulation-1272-2008/p-d520f30170dc33374bf3e302 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62523dff-c094-422a-990b-87fedbb0a4a9","kind":"definition","title":"CLP Annex VI Note 2: the stated isocyanate concentration is the percentage by weight of the free monomer, calculated on the total weight of the mixture","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-20a09a9fee64c7c5c3456f6c","quote":"Noot 2:\nDe vermelde isocyanaatconcentratie is het gewichtspercentage van het vrije monomeer, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"De bij een stof behorende noten zijn opgenomen in de kolom „Noten”."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-448cc3f543ca53a8d02bfbe8","quote":"Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel."},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017"}],"actor":{"text":"Manufacturer, importer or downstream user that classifies a mixture with the concentration limits of an entry carrying this note.","evidenceIds":["e1","e2"]},"action":{"text":"The isocyanate concentration stated in the entry is the percentage by weight of the free monomer, calculated on the total weight of the mixture.","evidenceIds":["e2"]},"conditions":[{"text":"The entry in Annex VI part 3 carries Note 2 in the \"Notes\" column.","evidenceIds":["e3","e2"]}],"exceptions":[{"text":"Counting only the free monomer differs from the general rule of Annex VI 1.1.2.3, which expresses concentration limits as a percentage by weight of the substance unless stated otherwise.","evidenceIds":["e2","e4"]}],"limitations":["The note only fixes how the concentration is expressed. The limit values are in the individual entries or, where the entry gives none, in Annex I. Which entries carry Note 2 was not listed here.","Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts that inserted or amended this note are not archived and were not read. UNKNOWN: whether an act not yet included in that copy changes this note.","The archive labels Annex VI passages \"Art. 62\" by inheritance; the actual place is Annex VI. Not a workplace exposure limit, a permission or ban to use a substance, or an executable rule. The record does not classify any product: the exact substance, its form and the product's safety data sheet decide. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im3): created as the Note 2 successor of lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27, which joined Notes 1, 2, 3 and 5. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b85511b-10bc-4b7f-9ea1-a7ff79d88b27","evidenceIds":["e2"],"note":"Successor for Note 2."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e5","e6"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2017/776 (M15, published 5 May 2017). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7

- inputSha256: `1765edde839f9ff8bfb906ee3fcb36ea47180745434bc20b7f7e83197f48d600`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-930f6f0e953276d4233783d4 (context), eu-clp-regulation-1272-2008/p-bc725bdef10cab3ee3818411 (cited), eu-clp-regulation-1272-2008/p-6a5e88047de7e6da52a8fab3 (context), eu-clp-regulation-1272-2008/p-f6d19ee175f54fe6a7e9e417 (cited), eu-clp-regulation-1272-2008/p-405a94abb1020db31e984abe (cited), eu-clp-regulation-1272-2008/p-a18ed797936fc5af00a04180 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7","kind":"exception","title":"CLP Annex VI Note Q: fibre biopersistence evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40"},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"dagen hebben, of"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-bc725bdef10cab3ee3818411","quote":"— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn."},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-f6d19ee175f54fe6a7e9e417","quote":"02008R1272 — NL — 01.07.2026 — 031.001"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-405a94abb1020db31e984abe","quote":"►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021"}],"actor":{"text":"Classifier","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"For an entry carrying Note Q, the harmonised carcinogenic classification applies unless at least one of the specified test-based conditions is fulfilled. Do not infer this exemption from a trade name or fibre type.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"quantities":[{"text":"For fibres longer than 20 μm: weighted half-life under 10 days in the specified inhalation test or under 40 days in the specified intratracheal instillation test; alternative qualifying evidence is described in the other two test conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Draft reading of archived CLP consolidated Dutch text of 1 July 2026; package rq-22841224c3fe06574c0d00e9255691e9. Verify authentic publication, amendments, referenced annexes, table columns and applicable notes.","Annex VI wording is not Article 62 despite inherited index labels. No automatic classification of mixtures, workplace exposure threshold, or executable rule. Verify precise substance identity, applicable entry notes, product-specific safety data sheets and role. Empty arrays do not establish absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e7","e8"],"note":"Date of the archived consolidated text of Regulation (EC) No 1272/2008, which holds this wording as it stood on 1 July 2026. The wording rests on Regulation (EU) 2021/643 (M27, published 20 April 2021). The start clause of this act is not archived, so the rule may have applied before 1 July 2026 in the same or an earlier wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8

- inputSha256: `e13df0c4a10fb63ce9708496ce329875a0a4756cce3596f48b3164de3d4aa782`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-986d5b3c00a1ccb5f2c614c3 (context), eu-ai-act-regulation-2024-1689/p-1cfbacdaedf6038df26a7167 (cited), eu-ai-act-regulation-2024-1689/p-76f0f39f5e9b62b0e4050c27 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8","kind":"prohibition","title":"AI Act Article 5(1)(e): AI systems that create or expand facial recognition databases through untargeted scraping of facial images from the internet or CCTV footage may not be placed on the market, put into service for this purpose or used","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-1cfbacdaedf6038df26a7167","quote":"het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen die databanken voor gezichtsherkenning aanleggen of aanvullen door ongerichte scraping van gezichtsafbeeldingen van internet of CCTV-beelden;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;"}],"actor":{"text":"Anyone who places such AI systems on the market, puts them into service for this specific purpose or uses them.","evidenceIds":["e1"]},"action":{"text":"Must not place on the market, put into service for this specific purpose, or use AI systems that create or expand facial recognition databases through untargeted scraping of facial images from the internet or CCTV footage.","evidenceIds":["e1"]},"timing":[{"text":"Chapter II, which contains Article 5, applies from 2 February 2025. The later date of 2 December 2026 concerns only Article 5(1), first subparagraph, points (ba) and (bb), and Article 5(1a) and (1b), not point (e).","evidenceIds":["e2"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026). The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive. The English wording is a translation.","The three acts are alternatives: each is prohibited on its own. The prohibition does not depend on a high-risk classification. \"Untargeted\" scraping is not defined in the quoted text. The scope and exclusions of Article 2 and the definitions of Article 3 are not modelled here, and data protection law applies separately.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the action now names the three prohibited acts, the application date was added and the irrelevant high-risk caution was removed. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-02","evidenceIds":["e2"],"note":"Article 5(1)(e) of Regulation (EU) 2024/1689 (AI Act) is in Chapter II, which applies from 2 February 2025 (Article 113). The later date of 2 December 2026 concerns other points of Article 5. The quoted text is original wording, not changed by Regulation (EU) 2026/1744."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521

- inputSha256: `c267edbf02c2f0f322707e087a1877cba24c1e343ed0e5cf1ccd2d497b3708f8`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-f9586dd430c274c30d44e9b3 (context), eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (cited), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521","kind":"obligation","title":"High-risk AI provider post-market monitoring system","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f0bf8f68d9a2de96645ee720","quote":"Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Establish and document a monitoring system proportionate to technologies and system risks.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026. Verify article 113 staggered application dates, role, article 2 scope, article 6 classification, applicable annexes and amendments before any product rule; no high-risk classification inferred.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5"],"note":"Latest start among the parts the rule needs. Article 72 of Regulation (EU) 2024/1689 (AI Act) is in Chapter IX, which falls under the general application date of 2 August 2026. It concerns high-risk systems, and the classification and requirements of Chapter III, Sections 1 to 3, apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113, as changed by Regulation (EU) 2026/1744. From 2 August 2028 the rule applies to every group in the record. It applies earlier to Annex III systems, and whether it already has effect between 2 August 2026 and 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d79877b2-90cf-4e27-a8bc-b3272a854925

- inputSha256: `17aa4aa000e74531a5ec50a4cd94bd95bbaa19061a40f984a04da3d643619b5b`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (context), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d79877b2-90cf-4e27-a8bc-b3272a854925","kind":"reference","title":"AI Act preserves more favourable worker protections","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025"}],"actor":{"text":"EU and Member States.","evidenceIds":["e1"]},"action":{"text":"The Regulation does not preclude them from maintaining or introducing legislative or administrative provisions that are more favourable to workers as regards the protection of their rights in relation to the use of AI systems by employers, or from encouraging or allowing the application of collective agreements more favourable to workers.","evidenceIds":["e1"]},"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions.","Not read: the authentic Official Journal texts of Regulation (EU) 2024/1689 and of amending Regulation (EU) 2026/1744 with recitals and corrigenda, the other instruments the Regulation refers to, and Belgian implementing legislation. This record rests on the archived informative Dutch consolidation only.","Whether any Belgian provision or collective agreement of this kind exists was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-02","evidenceIds":["e2"],"note":"Article 2(11) of Regulation (EU) 2024/1689 (AI Act) is in Chapter I, which applies from 2 February 2025 (Article 113). The quoted text is original wording, not changed by Regulation (EU) 2026/1744."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de944847-848f-4f34-9630-0632961e3cc5

- inputSha256: `a89fe14c74bd1925e90434435fb1f827f5caca40a6b590a33a65248f620bbbfe`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (context), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de944847-848f-4f34-9630-0632961e3cc5","kind":"exception","title":"AI Act open-source system scope exception","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025"}],"actor":{"text":"No actor is named: Article 2(12) excludes AI systems released under free and open-source licences, not the persons who release them.","evidenceIds":["e1"]},"action":{"text":"The Regulation does not apply to AI systems released under free and open-source licences, subject to the stated exception.","evidenceIds":["e1"]},"exceptions":[{"text":"The exclusion does not cover systems that are placed on the market or put into service as high-risk AI systems or as an AI system falling under Article 5 or Article 50.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; check authentic Official Journal acts, article 113 application dates, role and classification before applying. No legal classification of Flie is inferred.","Research proposition, not validated, not an executable rule. Empty arrays do not establish absence of other conditions or exceptions.","Not read: the authentic Official Journal texts of Regulation (EU) 2024/1689 and of amending Regulation (EU) 2026/1744 with recitals and corrigenda, the other instruments the Regulation refers to, and Belgian implementing legislation. This record rests on the archived informative Dutch consolidation only."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-02","evidenceIds":["e2"],"note":"Article 2(12) of Regulation (EU) 2024/1689 (AI Act) is in Chapter I, which applies from 2 February 2025 (Article 113). The quoted text is original wording, not changed by Regulation (EU) 2026/1744. The exception named in the same paragraph refers to high-risk systems and Articles 5 and 50, whose own rules start on different later dates; the scope rule itself does not."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-eec69d00-0933-4633-a142-a1ddb95bf4ae

- inputSha256: `2d01ba39f465f2fd4c5a023273080353e00a937005c94cda602278327fbc7d74`
- dependencyDigests: `{"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5": "dc594cda3adf666db9f9846a2af19456ea8a35dc7ac4b10001e065d327d740fa"}`
- passages: eu-ai-act-regulation-2024-1689/p-f0bf8f68d9a2de96645ee720 (context), eu-ai-act-regulation-2024-1689/p-656e652d721d92eb40fd8512 (cited), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (cited), eu-ai-act-regulation-2024-1689/p-7703580785ce574fb8a401e5 (context), eu-ai-act-regulation-2024-1689/p-bdeef1367d5a51839c3aade9 (cited), eu-ai-act-regulation-2024-1689/p-b7b97e893121fd2b1f539379 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-b082dc361adc270efaf212cf (cited), eu-ai-act-regulation-2024-1689/p-0d6e21b258d8a0e163a3f02d (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eec69d00-0933-4633-a142-a1ddb95bf4ae","kind":"deadline","title":"AI Act Article 73(4): in the event of a person's death, the report must be made immediately once a causal link with the high-risk AI system is established or suspected, and at the latest ten days after awareness of the serious incident","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten."},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-bdeef1367d5a51839c3aade9","quote":"een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-05c4f8219beb25e4e766c489","quote":"Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-b082dc361adc270efaf212cf","quote":"In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-656e652d721d92eb40fd8512","quote":"Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"},{"id":"e14","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider of a high-risk AI system placed on the Union market.","evidenceIds":["e1"]},"action":{"text":"Reports it to the market surveillance authority of the Member State where the incident occurred.","evidenceIds":["e2","e1"]},"conditions":[{"text":"A person has died; death is a serious incident when an incident or malfunction of the AI system directly or indirectly leads to it (Article 3(49)(a)).","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Annex III systems whose provider is subject to Union legal instruments with equivalent reporting duties: reporting of serious incidents is limited to incidents under Article 3(49)(c), breach of Union-law obligations protecting fundamental rights (Article 73(9)). A death as such is then not reportable under this article.","evidenceIds":["e5","e6"]},{"text":"Systems that are safety components of devices, or are themselves devices, under Regulations (EU) 2017/745 and (EU) 2017/746: reporting is likewise limited to Article 3(49)(c) incidents and goes to the national competent authority designated for that purpose (Article 73(10)). A death as such is then not reportable under this article.","evidenceIds":["e7","e6"]},{"text":"Provider of a high-risk system for which the AI Office is competent under Article 75(1): it reports every serious incident to the AI Office instead; Article 73(2) to (9), including this time limit, applies accordingly (Article 75(1 bis)).","evidenceIds":["e8"]},{"text":"High-risk systems under Article 6(1) related to products under Annex I, section B: Article 73 is not among the provisions that apply to them (Article 2(2)).","evidenceIds":["e9"]}],"timing":[{"text":"Immediately after the provider or the deployer has established a causal link between the high-risk AI system and the serious incident, or as soon as it suspects one.","evidenceIds":["e2"]},{"text":"At the latest ten days after the date on which the provider or, where applicable, the deployer becomes aware of the serious incident.","evidenceIds":["e2"]},{"text":"Where necessary to ensure timely reporting, an initial incomplete report may be made, followed by a complete report (Article 73(5)).","evidenceIds":["e10"]},{"text":"The Regulation applies in general from 2 August 2026, and Article 73 is not among the listed exceptions. The high-risk classification rules of Article 6 apply only from 2 December 2027 (Annex III) or 2 August 2028 (Annex I) (Article 113).","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Serious harm to a person's health without death is also within Article 3(49)(a) but is not covered by paragraph 4. Reporting duties under other law, for example on accidents at work, are separate and were not examined.","UNKNOWN: how Article 73 operates before the classification rules of Article 6 apply to a system. Article 113 does not say so expressly; no conclusion is drawn here.","The general duty and the 15-day limit are in lk-3cda3b61-f1c4-474f-8cea-5184bca443e5; the staged dates in lk-a0e931a9-797c-4080-8aa1-289a836b9dc2. Article 73(6) (investigation after the report), Article 60(7) (testing in real-world conditions) and the deployer duty to inform the provider in Article 26(5) are not restated. The Commission guidance announced in Article 73(7) was not found in the archive or read. The text counts in days and does not say here how the period is calculated.","Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f, which joined the two accelerated reporting deadlines. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ecc3f7f8-290d-4268-9af6-9e8ccf735c4f","evidenceIds":["e2"],"note":"Successor for Article 73(4): ten-day limit in the event of death."},{"type":"EXCEPTION_TO","target":"lk-3cda3b61-f1c4-474f-8cea-5184bca443e5","evidenceIds":["e2"],"note":"Same report as in that record; this time limit applies notwithstanding the general limit of Article 73(2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-02","evidenceIds":["e11"],"note":"General application date of the AI Act (Art. 113, second paragraph). Art. 73 is in Chapter IX, which is not among the parts that Art. 113 lets start on another day. The rules that classify a system as high-risk (Art. 6) start only on 2 December 2027 (Annex III) or 2 August 2028 (Annex I); how Art. 73 works before then is uncertain, as the record says."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f29c3e69-d28c-4803-bc26-3ba87548b12d

- inputSha256: `62caf302c7017fd1e130f3a118f7840fa861e04cfa86ed691f45743bfe340a4c`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a08e2b4e68504d56169e7821 (context), eu-ai-act-regulation-2024-1689/p-d8a0aac205b4891fba2c60e7 (cited), eu-ai-act-regulation-2024-1689/p-7aca8284f01699e612a0c91d (context), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (context), eu-ai-act-regulation-2024-1689/p-83059fe26d5bf1956c357bfb (cited), eu-ai-act-regulation-2024-1689/p-53e01651b0dcb38d30a1e185 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f29c3e69-d28c-4803-bc26-3ba87548b12d","kind":"definition","title":"AI Act Article 6(1) to (1 quater): two cumulative conditions for product-related high risk, and which AI systems count as safety components","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;"},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-83059fe26d5bf1956c357bfb","quote":"„veiligheidscomponent”: een component van een product of van een AI-systeem die een veiligheidsfunctie voor dat product of AI-systeem vervult of waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid van personen of eigendom in gevaar brengt; voor de toepassing van deze definitie vervult een component een veiligheidsfunctie wanneer het beoogde doel ervan is om risico’s voor de gezondheid en veiligheid van personen of eigendom te voorkomen of te beperken;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt."},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-d8a0aac205b4891fba2c60e7","quote":"Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Classification rule for AI systems linked to products under the Union harmonisation legislation listed in Annex I; it names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"The AI system is high-risk under this route when both conditions are met, whether or not it is placed on the market or put into service independently of the products concerned.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Point (a): the AI system is intended to be used as a safety component of a product, or is itself a product, covered by the Union harmonisation legislation listed in Annex I.","evidenceIds":["e2"]},{"text":"Point (b): the product of which the AI system is the safety component, or the AI system itself as a product, must undergo a third-party conformity assessment for placing on the market or putting into service under that legislation.","evidenceIds":["e3"]},{"text":"Safety component (point (a)): AI systems whose failure or malfunction would endanger health and safety are safety components, notwithstanding paragraph 1 bis (paragraph 1 ter). Article 3 defines the term as a component that fulfils a safety function, or whose failure or malfunction endangers the health and safety of persons or property.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Paragraph 1 bis: AI systems used solely for non-safety-related aspects of user assistance, performance optimisation, service efficiency, automation, convenience or quality control are not safety components, subject to paragraph 1 ter.","evidenceIds":["e6","e4"]},{"text":"Paragraph 1 quater: a product that needs a third-party conformity assessment solely because of risks other than health and safety risks (in particular radio spectrum or electromagnetic interference risks without effect on health and safety) is deemed not to meet point (b).","evidenceIds":["e7"]},{"text":"Annex I, section B: for high-risk systems under Article 6(1) related to products under that legislation, only Article 6(1), Article 60 bis and Articles 102 to 112 apply; Articles 57 to 59 apply only in so far as the high-risk requirements of this Regulation have been integrated into that legislation (Article 2(2)). The classification then does not trigger the ordinary high-risk duties of this Regulation.","evidenceIds":["e8"]}],"timing":[{"text":"Article 6, except paragraph 5, applies from 2 August 2028 to systems classified as high-risk under Article 6(1) and Annex I (Article 113, third paragraph, point (c)(ii)).","evidenceIds":["e9","e10"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026 (source eu-ai-act-regulation-2024-1689). The amending Regulation (EU) 2026/1744 was read only through its effect in that text (mark M1); the authentic Official Journal texts are not archived and were not read. No classification of Flie is inferred.","Art. 111(2) has a transitional rule for high-risk systems placed on the market or put into service before the application date; it was read and is not restated here.","In the archived text the Machinery Regulation (EU) 2023/1230 is item 21 of Annex I, section B (mark M1), and item 1 of section A is deleted. The rest of Annex I and the product legislation listed there were not analysed. The Annex III route is a separate record (lk-6ac9dac5-2658-45c1-8c46-c285a2d4d7f0).","Paragraphs 1 bis and 1 quater also have their own records (lk-8dc9655b-af66-4304-bc28-5e8a4c1115dc and lk-5fc00e4a-0a06-4ad3-9eb3-027c04dc5c10), which currently have the formal status REJECTED; this record rests on its own quotations.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): paragraphs 1 bis, 1 ter and 1 quater, the limit for Annex I section B and the application date were added with quotations, and the two conditions were separated. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e9","e10"],"note":"Future rule: Art. 113, third paragraph, point (c)(ii), of the AI Act, as amended by Regulation (EU) 2026/1744, lets Chapter III, Section 1 (with Art. 6(1)) apply from 2 August 2028 for systems that are high-risk under Art. 6(1) and Annex I. It does not apply before that date. The definition in Art. 3 and the scope rule in Art. 2(2) start earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127

- inputSha256: `2b43a3aac07e86c373d322eb39f36b365dc5cce127fe1ac908e2f573593d0d97`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-a8fe715aecd682c2e244ff4c (context), eu-ai-act-regulation-2024-1689/p-a541e76706b7ad19b0997f8e (cited), eu-ai-act-regulation-2024-1689/p-4cc7f8aff8b9a906be978915 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127","kind":"obligation","title":"AI Act affected person's right to individual decision explanation","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a541e76706b7ad19b0997f8e","quote":"Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Affected person subject to a deployer decision within article 86; deployer supplies the explanation.","evidenceIds":["e1"]},"action":{"text":"Entitled to clear meaningful explanation of the AI system's role and the main elements of the decision.","evidenceIds":["e1"]},"conditions":[{"text":"Decision based on Annex III high-risk AI output, excluding point 2; legal effects or similarly significant influence perceived as adverse to health, safety or fundamental rights.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptions or limitations under Union law or compatible national law.","evidenceIds":["e2"]},{"text":"Applies only to extent Union law does not otherwise provide this right.","evidenceIds":["e3"]}],"limitations":["Archived consolidated text of 27 July 2026; verify articles 2, 3, 6, 113, annexes, authentic amendments and role-specific applicability. No classification of Flie as a high-risk AI system is inferred.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim lists are not proof that no additional conditions or exceptions exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-02","evidenceIds":["e4","e5"],"note":"General application date of the AI Act (Art. 113, second paragraph). Art. 86 is in Chapter IX, which is not among the parts that Art. 113 lets start on another day. The rules that classify Annex III systems as high-risk (Art. 6(2)) start only on 2 December 2027; whether the right already has effect before then is uncertain, because Art. 113 does not say so."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-8f547678badd7ce05d5b20e1 (context by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9)

```text
Gevaarlijk voor de ozonlaag | ►M2 ►C3 Ozone 1 ◄ ◄
(*1) Zie noot U in 1.1.3.
▼B
1.1.2.1.2. Codes voor gevarenaanduidingen
▼M4
De gevarenaanduidingen die overeenkomstig artikel 13, onder b), zijn toegekend, zijn aangegeven overeenkomstig bijlage III. Voor bepaalde gevarenaanduidingen zijn bovendien aan de driecijferige gevarenaanduidingcodes letters toegevoegd. De volgende aanvullende codes worden gebruikt:
▼B
H350i | Kan kanker veroorzaken bij inademing.
H360F | Kan de vruchtbaarheid schaden.
H360D | Kan het ongeboren kind schaden.
H361f | Wordt ervan verdacht de vruchtbaarheid te schaden.
H361d | Wordt ervan verdacht het ongeboren kind te schaden.
H360FD | Kan de vruchtbaarheid schaden. Kan het ongeboren kind schaden.
H361fd | Wordt ervan verdacht de vruchtbaarheid te schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Fd | Kan de vruchtbaarheid schaden. Wordt ervan verdacht het ongeboren kind te schaden.
H360Df | Kan het ongeboren kind schaden. Wordt ervan verdacht de vruchtbaarheid te schaden.
1.1.2.2. Etiketteringscodes
In de kolom voor de etikettering zijn de volgende elementen aangegeven:
i) de gevarenpictogramcodes zoals beschreven in bijlage V, overeenkomstig de voorrangsregels in artikel 26;
ii) de signaalwoordcode „Gvr” voor „Gevaar” of „Wrschwng” voor „Waarschuwing”, overeenkomstig de voorrangsregel in artikel 20, lid 3;
```

### eu-clp-regulation-1272-2008 p-448cc3f543ca53a8d02bfbe8 (cited by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9)

```text
iii) de gevarenaanduidingscodes zoals beschreven in bijlage III, overeenkomstig de indeling;
iv) de codes voor de bijkomende aanduidingen die zijn toegewezen overeenkomstig artikel 25, lid 1, en de regels beschreven in bijlage II, deel 1.
▼M15
1.1.2.3. Specifieke concentratiegrenzen, M-factoren en acute toxiciteitsschattingen (ATE's)
Indien er voor een bepaalde categorie specifieke concentratiegrenzen zijn die verschillen van de algemene concentratiegrenzen in bijlage I, zijn deze in een aparte kolom aangegeven, met de bijbehorende indeling; hiervoor zijn dezelfde codes gebruikt als in sectie 1.1.2.1.1. In diezelfde kolom van tabel 3 worden ook geharmoniseerde ATE's weergegeven. De specifieke concentratiegrenzen en geharmoniseerde ATE's moeten door de fabrikant, importeur of downstreamgebruiker worden gebruikt voor de indeling van een mengsel dat die stof bevat. Wanneer een ATE wordt gebruikt, moet de in punt 3.1.3.6 van bijlage I omschreven somformule worden toegepast. Indien in deze bijlage geen specifieke concentratiegrenzen voor een bepaalde categorie zijn aangegeven, gelden de algemene concentratiegrenzen van bijlage I voor de indeling van stoffen die bepaalde verontreinigingen, additieven of afzonderlijke bestanddelen bevatten, of voor mengsels. Wanneer geen geharmoniseerde ATE's beschikbaar zijn, wordt de correcte waarde vastgesteld aan de hand van de beschikbare gegevens.
Tenzij anders vermeld, worden de concentratiegrenzen uitgedrukt als gewichtspercentage van de stof, berekend ten opzichte van het totaalgewicht van het mengsel.
Indien voor stoffen die als gevaarlijk voor het aquatisch milieu zijn ingedeeld in de categorieën Aquatic Acute 1 of Aquatic Chronic 1 een M-factor geharmoniseerd is, is die M-factor in tabel 3 aangegeven in dezelfde kolom als de specifieke concentratiegrenzen. Indien zowel voor Aquatic Acute 1 als voor Aquatic Chronic 1 een M-factor geharmoniseerd is, wordt elke M-factor op dezelfde regel vermeld als de bijbehorende onderverdeling. Indien in tabel 3 slechts één M-factor staat en de stof als Aquatic Acute 1 en Aquatic Chronic 1 is ingedeeld, gebruikt de fabrikant, importeur of downstreamgebruiker die M-factor voor de indeling van een mengsel dat deze stof bevat voor acuut aquatisch gevaar en aquatisch gevaar op lange termijn met de optelmethode. Is in tabel 3 geen M-factor aangegeven, dan bepaalt de fabrikant, importeur of downstreamgebruiker op basis van de voor de stof beschikbare gegevens een of meer M-factoren. Voor de bepaling en het gebruik van M-factoren, zie punt 4.1.3.5.5.5 van bijlage I.
▼B
1.1.3. Noten
De bij een stof behorende noten zijn opgenomen in de kolom „Noten”. Deze noten worden hieronder toegelicht.
1.1.3.1. Noten betreffende de identificatie, indeling en etikettering van stoffen
Noot A
Onverminderd artikel 17, lid 2, moet op het etiket als naam van de stof een van de benamingen uit deel 3 worden gebruikt.
In deel 3 wordt soms een algemene benaming gebruikt, zoals „verbindingen” of „zouten”. In dat geval moet de leverancier op het etiket de juiste naam vermelden, met inachtneming van sectie 1.1.1.4.
Noot B
Sommige stoffen (zoals zuren en basen) worden als waterige oplossingen met uiteenlopende concentraties op de markt gebracht en deze oplossingen moeten derhalve, al naar het aan iedere concentratie verbonden gevaar, anders worden ingedeeld en geëtiketteerd.
Wanneer in deel 3 noot B wordt vermeld, wordt een algemene benaming gebruikt zoals: „salpeterzuur … %”.
In dat geval moet de leverancier op het etiket de concentratie in procenten vermelden. Tenzij dit anders wordt vermeld, wordt aangenomen dat de concentratie is berekend op basis van het gewichtspercentage.
Noot C
Sommige organische stoffen kunnen in de vorm van een specifiek isomeer of als mengsel van verschillende isomeren op de markt worden gebracht.
```

### eu-clp-regulation-1272-2008 p-930f6f0e953276d4233783d4 (context by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7)

```text
In dat geval moet de leverancier op het etiket vermelden of de stof een specifiek isomeer of een mengsel van isomeren is.
Noot D
Sommige stoffen die spontaan kunnen polymeriseren of ontleden, worden meestal in een gestabiliseerde vorm op de markt gebracht. In deel 3 zijn die stoffen in gestabiliseerde vorm opgenomen.
Dergelijke stoffen worden echter soms in een niet-gestabiliseerde vorm in de handel gebracht. In dat geval moet de leverancier op het etiket de naam van de stof met daaraan toegevoegd de vermelding „niet-gestabiliseerd” aangeven.
▼M15 —————
▼B
Noot F
Deze stof kan een stabilisator bevatten. Indien de gevaarlijke eigenschappen van de stof, zoals vermeld bij de indeling in deel 3, door de toevoeging van deze stabilisator veranderen, moeten voor de indeling en etikettering de voorschriften voor de indeling en etikettering van gevaarlijke mengsels worden gevolgd.
Noot G
Deze stof kan in een ontplofbare vorm op de markt worden gebracht, in welk geval zij met behulp van de onderzoekmethoden daarvoor moet worden beoordeeld. Uit de indeling blijkt het ontploffingsgevaar en op het etiket wordt dit gevaar vermeld.
▼M2 —————
▼M27
Noot J
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot K
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) 1,3-butadieen (Einecs-nr. 203-450-8) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld. Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P210-P403.
Noot L
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 3 % dimethylsulfoxide-extract bevat, gemeten volgens IP 346 („Determination of polycyclic aromatics in unused lubricating base oils and asphaltene free petroleum fractions — Dimethyl sulphoxide extraction refractive index method”, Institute of Petroleum, Londen), in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot M
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,005 % (g/g) benzo(a)pyreen (Einecs-nr. 200-028-5) bevat, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
```

### eu-clp-regulation-1272-2008 p-6a5e88047de7e6da52a8fab3 (context by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7)

```text
▼M15
Noot U (tabel 3)
▼M12
Als zij in de handel worden gebracht, moeten gassen worden ingedeeld als „gassen onder druk”, in een van de groepen samengeperst gas, vloeibaar gas, sterk gekoeld vloeibaar gas of opgelost gas. De groep hangt af van de fysische toestand waarin het gas is verpakt en moet daarom per geval worden toegewezen. De volgende codes worden toegekend:
Press. Gas (Comp.)
Press. Gas (Liq.)
Press. Gas (Ref. Liq.)
Press. Gas (Diss.)
Aerosolen worden niet als gassen onder druk ingedeeld (zie bijlage I, deel 2, punt 2.3.2.1, noot 2).
▼M22
Noot V
Als de stof in de handel wordt gebracht in de vorm van vezels (met diameter < 3 μm, lengte > 5 μm en dimensieverhouding ≥ 3:1), in de vorm van deeltjes van de stof die aan de vezelcriteria van de WHO voldoen, in de vorm van deeltjes met gemodificeerde oppervlaktechemie, moeten hun gevaarlijke eigenschappen worden geëvalueerd overeenkomstig titel II van deze verordening om te beoordelen of een hogere categorie (kankerverwekkendheid categorie 1B of 1A) en/of aanvullende blootstellingsroutes (oraal of via de huid) moeten worden toegepast.
Noot W
Er is vastgesteld dat de kankerverwekkendheid van deze stof ontstaat wanneer inhaleerbaar stof wordt ingeademd in hoeveelheden die leiden tot een aanzienlijke aantasting van de mechanismen in de longen die verantwoordelijk zijn voor het verwijderen van deeltjes.
Deze noot is bedoeld om de specifieke toxiciteit van de stof te beschrijven en vormt geen criterium voor indeling in de zin van deze verordening.
▼M33
Noot X
De indeling voor de gevarenklasse(n) in deze vermelding is uitsluitend gebaseerd op de gevaarlijke eigenschappen van het deel van de stof dat alle stoffen in de vermelding gemeen hebben. De gevaarlijke eigenschappen van stoffen in de vermelding hangen ook af van de eigenschappen van het deel van de stof dat niet in alle stoffen in de groep voorkomt. Dit laatste moet worden geëvalueerd om te beoordelen of voor de gevarenklasse(n) in de vermelding (een) strengere indeling(en) (d.w.z. een hogere categorie) of een bredere indeling (aanvullende onderverdeling, doelorganen en/of gevarenaanduidingen) gerechtvaardigd is.
▼B
1.1.3.2. Noten betreffende de indeling en etikettering van mengsels
```

### eu-clp-regulation-1272-2008 p-20a09a9fee64c7c5c3456f6c (cited by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9)

```text
▼M15
Noot 1:
de vermelde concentratie, of bij ontbreken daarvan de algemene concentratiegrenzen in deze verordening, is het gewichtspercentage van het metallische element, berekend ten opzichte van het totaalgewicht van het mengsel.
▼B
Noot 2:
De vermelde isocyanaatconcentratie is het gewichtspercentage van het vrije monomeer, berekend ten opzichte van het totaalgewicht van het mengsel.
Noot 3:
De vermelde concentratie is het gewichtspercentage van de in water opgeloste chromaationen, berekend ten opzichte van het totaalgewicht van het mengsel.
Noot 5:
De concentratiegrenzen voor gasvormige mengsels worden uitgedrukt in volumeprocent.
Noot 7:
Nikkelhoudende legeringen worden ingedeeld voor huidsensibilisering als de afgiftesnelheid, zoals gemeten met de referentie-testmethode van Europese norm EN 1811, hoger is dan de in deze norm vermelde grenswaarde van 0,5 μg Ni/cm2/week.
▼M27
Noot 8:
De indeling van een mengsel als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 0,1 %.
Noot 9:
De indeling van een mengsel als mutageen is van toepassing, tenzij kan worden aangetoond dat de theoretische maximumconcentratie van formaldehyde die kan vrijkomen uit het mengsel zoals het in de handel wordt gebracht, ongeacht de bron, lager is dan 1 %.
▼M22
Noot 10:
De indeling als kankerverwekkende stof bij inademing is alleen van toepassing op mengsels in de vorm van poeder dat 1 % of meer titaandioxidedeeltjes in de vorm van of ingekapseld in deeltjes met een aerodynamische diameter ≤ 10 μm bevat.
```

### eu-clp-regulation-1272-2008 p-d520f30170dc33374bf3e302 (cited by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9)

```text
▼M33
Noot 11:
Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van afzonderlijke boorverbindingen die als giftig voor de voortplanting zijn ingedeeld in het in de handel gebrachte mengsel 0,3 % of meer bedraagt.
Noot 12:
Mengsels moeten als giftig voor de voortplanting worden ingedeeld als de som van de concentraties van de afzonderlijke stoffen die onder deze vermelding vallen in het in de handel gebrachte mengsel gelijk is aan of hoger is dan de toepasselijke algemene concentratiegrens voor de toegewezen categorie of een in deze vermelding genoemde specifieke concentratiegrens.
▼M15
1.2. Indelingen en gevarenaanduidingen in tabel 3 die voortvloeien uit de omzetting van indelingen van bijlage I bij Richtlijn 67/548/EEG
1.2.1. Minimumindeling
Voor bepaalde gevarenklassen, o.a. acute toxiciteit en STOT (herhaalde blootstelling), komt de indeling overeenkomstig de criteria van Richtlijn 67/548/EEG niet rechtstreeks overeen met de indeling in een gevarenklasse en -categorie overeenkomstig deze verordening. In dat geval wordt de indeling in deze bijlage als minimumindeling beschouwd. Die indeling geldt als geen van de onderstaande voorwaarden van toepassing is:
— de fabrikant of importeur heeft toegang tot gegevens of andere informatie als omschreven in bijlage I, deel 1, die leidt tot indeling in een ernstigere categorie dan de minimumindeling. In dat geval geldt de indeling in de ernstigste categorie;
— de minimumindeling kan worden verfijnd met behulp van de omzettingstabel in bijlage VII als de fabrikant of importeur de fysische toestand van de stof die in de test betreffende acute toxiciteit bij inademing is gebruikt, kent. De indeling die resulteert uit bijlage VII komt dan in de plaats van de in deze bijlage vermelde minimumindeling, als die anders is.
Wanneer een minimumindeling voor een categorie geldt, is dat in de kolom „Indeling” in tabel 3 met * aangegeven.
Het teken * is ook te vinden in de kolom „Specifieke concentratiegrenzen, M-factoren en ATE's”, waar het aangeeft dat de vermelding in kwestie specifieke concentratiegrenzen had overeenkomstig Richtlijn 67/548/EEG voor acute toxiciteit. Deze concentratiegrenzen kunnen niet worden omgezet in concentratiegrenzen overeenkomstig deze verordening, met name wanneer een minimumindeling is vermeld. Wanneer er een asterisk * staat, kan het nodig zijn voor deze vermelding bijzondere aandacht te besteden aan de indeling voor acute toxiciteit.
1.2.2. Blootstellingsroute kan niet worden uitgesloten
Voor bepaalde gevarenklassen, bijv. STOT, hoeft de blootstellingsroute alleen in de gevarenaanduiding te worden vermeld als afdoende bewezen is dat het gevaar overeenkomstig de criteria van bijlage I bij andere blootstellingsroutes niet aanwezig is. Krachtens Richtlijn 67/548/EEG werd de blootstellingsroute voor indelingen met R48 aangegeven als er gegevens beschikbaar waren die de indeling voor deze blootstellingsroute rechtvaardigden. De indeling overeenkomstig Richtlijn 67/548/EEG met vermelding van de blootstellingsroute is omgezet in de overeenkomstige klasse en categorie uit hoofde van deze verordening, maar met een algemene gevarenaanduiding waarin de blootstellingsroute niet wordt genoemd, aangezien de daarvoor benodigde informatie niet beschikbaar is.
Die gevarenaanduidingen zijn in tabel 3 met ** aangegeven.
1.2.3. Gevarenaanduidingen voor voortplantingstoxiciteit
De gevarenaanduidingen H360 en H361 duiden op een algemeen risico voor de vruchtbaarheid en/of ontwikkeling: „Kan de vruchtbaarheid of het ongeboren kind schaden” en „Wordt ervan verdacht de vruchtbaarheid of het ongeboren kind te schaden”. In voorkomend geval kan de algemene gevarenaanduiding worden vervangen door een specifiekere gevarenaanduiding overeenkomstig punt 1.1.2.1.2, waarin wordt aangeven om welk gevaar het gaat. Wanneer de andere onderverdeling niet wordt genoemd, is dit ofwel omdat er bewijs is dat dat gevaar niet bestaat, ofwel omdat de gegevens geen uitsluitsel geven, ofwel omdat er geen gegevens zijn. In dat geval zijn de verplichtingen van artikel 4, lid 3, van toepassing op die onderverdeling.
Om informatie betreffende geharmoniseerde indelingen voor effecten op de vruchtbaarheid en/of ontwikkelingsstoornissen overeenkomstig Richtlijn 67/548/EEG niet verloren te laten gaan, zijn de indelingen uitsluitend voor de effecten met een indeling overeenkomstig die richtlijn omgezet.
Die gevarenaanduidingen zijn in tabel 3 met *** aangegeven.
```

### eu-clp-regulation-1272-2008 p-f6d19ee175f54fe6a7e9e417 (cited by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc, lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438, lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7)

```text
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML//EN" "xhtml-strict.dtd">
02008R1272 — NL — 01.07.2026 — 031.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B | ►C8 VERORDENING (EG) Nr. 1272/2008 VAN HET EUROPEES PARLEMENT EN DE RAAD van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG en tot wijziging van Verordening (EG) nr. 1907/2006 ◄ (Voor de EER relevante tekst) (PB L 353 van 31.12.2008, blz. 1)
Gewijzigd bij:
| | Publicatieblad
nr. | blz. | datum
►M1 | VERORDENING (EG) Nr. 790/2009 VAN DE COMMISSIE van 10 augustus 2009 | L 235 | 1 | 5.9.2009
►M2 | VERORDENING (EU) nr. 286/2011 van de Commissie van 10 maart 2011 | L 83 | 1 | 30.3.2011
M3 | VERORDENING (EU) Nr. 618/2012 VAN DE COMMISSIE van 10 juli 2012 | L 179 | 3 | 11.7.2012
►M4 | VERORDENING (EU) Nr. 487/2013 VAN DE COMMISSIE van 8 mei 2013 | L 149 | 1 | 1.6.2013
►M5 | VERORDENING (EU) Nr. 517/2013 VAN DE RAAD van 13 mei 2013 | L 158 | 1 | 10.6.2013
M6 | VERORDENING (EU) Nr. 758/2013 VAN DE COMMISSIE van 7 augustus 2013 | L 216 | 1 | 10.8.2013
M7 | VERORDENING (EU) Nr. 944/2013 VAN DE COMMISSIE van 2 oktober 2013 | L 261 | 5 | 3.10.2013
►M8 | VERORDENING (EU) Nr. 605/2014 VAN DE COMMISSIE van 5 juni 2014 | L 167 | 36 | 6.6.2014
M9 | Gewijzigd bij: VERORDENING (EU) 2015/491 VAN DE COMMISSIE van 23 maart 2015 | L 78 | 12 | 24.3.2015
►M10 | VERORDENING (EU) Nr. 1297/2014 VAN DE COMMISSIE van 5 december 2014 | L 350 | 1 | 6.12.2014
►M11 | VERORDENING (EU) 2015/1221 VAN DE COMMISSIE van 24 juli 2015 | L 197 | 10 | 25.7.2015
►M12 | VERORDENING (EU) 2016/918 VAN DE COMMISSIE van 19 mei 2016 | L 156 | 1 | 14.6.2016
►M13 | VERORDENING (EU) 2016/1179 VAN DE COMMISSIE van 19 juli 2016 | L 195 | 11 | 20.7.2016
```

### eu-clp-regulation-1272-2008 p-405a94abb1020db31e984abe (cited by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc, lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438, lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7)

```text
M14 | VERORDENING (EU) 2017/542 VAN DE COMMISSIE van 22 maart 2017 | L 78 | 1 | 23.3.2017
►M15 | VERORDENING (EU) 2017/776 VAN DE COMMISSIE van 4 mei 2017 | L 116 | 1 | 5.5.2017
►M16 | VERORDENING (EU) 2018/669 VAN DE COMMISSIE van 16 april 2018 | L 115 | 1 | 4.5.2018
M17 | Bericht betreffende de indeling van pek, koolteer, hoge temperatuur als Aquatic Acute 1 en Aquatic Chronic 1 overeenkomstig Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad 2018/C 239/03 | C 239 | 3 | 9.7.2018
►M18 | VERORDENING (EU) 2018/1480 VAN DE COMMISSIE van 4 oktober 2018 | L 251 | 1 | 5.10.2018
►M19 | VERORDENING (EU) 2019/521 VAN DE COMMISSIE van 27 maart 2019 | L 86 | 1 | 28.3.2019
►M20 | VERORDENING (EU) 2019/1243 VAN HET EUROPEES PARLEMENT EN DE RAAD van 20 juni 2019 | L 198 | 241 | 25.7.2019
►M21 | GEDELEGEERDE VERORDENING (EU) 2020/11 VAN DE COMMISSIE van 29 oktober 2019 | L 6 | 8 | 10.1.2020
►M22 | GEDELEGEERDE VERORDENING (EU) 2020/217 van de Commissie van 4 oktober 2019 | L 44 | 1 | 18.2.2020
►M23 | GEDELEGEERDE VERORDENING (EU) 2020/1182 VAN DE COMMISSIE van 19 mei 2020 | L 261 | 2 | 11.8.2020
M24 | GEDELEGEERDE VERORDENING (EU) 2020/1413 VAN DE COMMISSIE van 29 juni 2020 | L 326 | 1 | 8.10.2020
►M25 | GEDELEGEERDE VERORDENING (EU) 2020/1676 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 1 | 13.11.2020
►M26 | GEDELEGEERDE VERORDENING (EU) 2020/1677 VAN DE COMMISSIE van 31 augustus 2020 | L 379 | 3 | 13.11.2020
►M27 | GEDELEGEERDE VERORDENING (EU) 2021/643 VAN DE COMMISSIE van 3 februari 2021 | L 133 | 5 | 20.4.2021
M28 | GEDELEGEERDE VERORDENING (EU) 2021/797 VAN DE COMMISSIE van 8 maart 2021 | L 176 | 1 | 19.5.2021
►M29 | GEDELEGEERDE VERORDENING (EU) 2021/849 VAN DE COMMISSIE van 11 maart 2021 | L 188 | 27 | 28.5.2021
M30 | GEDELEGEERDE VERORDENING (EU) 2021/1962 VAN DE COMMISSIE van 12 augustus 2021 | L 400 | 16 | 12.11.2021
►M31 | GEDELEGEERDE VERORDENING (EU) 2022/692 VAN DE COMMISSIE van 16 februari 2022 | L 129 | 1 | 3.5.2022
►M32 | GEDELEGEERDE VERORDENING (EU) 2023/707 VAN DE COMMISSIE van 19 december 2022 | L 93 | 7 | 31.3.2023
►M33 | GEDELEGEERDE VERORDENING (EU) 2023/1434 VAN DE COMMISSIE van 25 april 2023 | L 176 | 3 | 11.7.2023
```

### eu-clp-regulation-1272-2008 p-a18ed797936fc5af00a04180 (context by lk-143ee126-0ebe-4fee-be4e-fb5d441a925a, lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa, lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc, lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438, lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4, lk-5da094e0-2631-4c6a-a604-e6c6d9ce49a6, lk-62523dff-c094-422a-990b-87fedbb0a4a9, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7)

```text
►M34 | GEDELEGEERDE VERORDENING (EU) 2023/1435 VAN DE COMMISSIE van 2 mei 2023 | L 176 | 6 | 11.7.2023
►M35 | GEDELEGEERDE VERORDENING (EU) 2024/197 VAN DE COMMISSIE van 19 oktober 2023 | L 197 | 1 | 5.1.2024
►M36 | GEDELEGEERDE VERORDENING (EU) 2024/2564 VAN DE COMMISSIE van 19 juni 2024 | L 2564 | 1 | 30.9.2024
►M37 | VERORDENING (EU) 2024/2865 VAN HET EUROPEES PARLEMENT EN DE RAAD van 23 oktober 2024 | L 2865 | 1 | 20.11.2024
Gerectificeerd bij:
►C1 | Rectificatie, PB L 016, 20.1.2011, blz. 1 (1272/2008)
C2 | Rectificatie, PB L 138, 26.5.2011, blz. 66 (286/2011)
►C3 | Rectificatie, PB L 246, 23.9.2011, blz. 34 (286/2011)
►C4 | Rectificatie, PB L 106, 9.4.2014, blz. 50 (487/2013)
►C5 | Rectificatie, PB L 349, 21.12.2016, blz. 1 (1272/2008)
►C6 | Rectificatie, PB L 089, 1.4.2017, blz. 18 (2016/1179)
►C7 | Rectificatie, PB L 342, 21.12.2017, blz. 85 (2017/776)
►C8 | Rectificatie, PB L 249, 4.10.2018, blz. 19 (nr. 1272/2008)
►C9 | Rectificatie, PB L 117, 3.5.2019, blz. 8 (1272/2008)
C10 | Rectificatie, PB L 125, 14.5.2019, blz. 26 (nr. 487/2013)
C11 | Rectificatie, PB L 051, 25.2.2020, blz. 13 (2020/217)
►C12 | Rectificatie, PB L 214, 17.6.2021, blz. 72 (2020/217)
C13 | Rectificatie, PB L 146, 25.5.2022, blz. 150 (2022/692)
►C14 | Rectificatie, PB L 90120, 23.11.2023, blz. 1 ((EU) 2020/217)
►C15 | Rectificatie, PB L 90724, 18.11.2024, blz. 1 ((EU) 2023/707)
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-fdde5280676a246e50af76aa (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
Aspiratiegevaar (afdeling 3.10) | 1
Gevaar voor het aquatisch milieu, acuut aquatisch gevaar (afdeling 4.1) | 1
Gevaar voor het aquatisch milieu, chronisch aquatisch gevaar (afdeling 4.1) | 1, 2, 3, 4
▼M12
P502 | Raadpleeg fabrikant of leverancier voor informatie over terugwinning of recycling | Gevaar voor de ozonlaag (afdeling 5.1) | 1
▼M19
P503 | Raadpleeg fabrikant/leverancier voor informatie over verwijdering/terugwinning/recycling. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de passende informatiebron specificeren, in overeenstemming met de toepasselijke plaatselijke/nationale/internationale voorschriften.
▼B
2. Deel 2: voorzorgsmaatregelen
De hierna vermelde voorzorgsmaatregelen worden overeenkomstig deel 1 gekozen.
```

### eu-clp-regulation-1272-2008 p-4be11a0cf21bf10898bda2e7 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Tabel 1.1
Voorzorgsmaatregelen — Algemeen
P101 | Taal
| BG | При необходимост от медицинска помощ, носете опаковката или етикета на продукта.
| ES | Si se necesita consejo médico, tener a mano el envase o la etiqueta.
| CS | Je-li nutná lékařská pomoc, mějte po ruce obal nebo štítek výrobku.
| DA | Hvis der er brug for lægehjælp, medbring da beholderen eller etiketten.
| DE | Ist ärztlicher Rat erforderlich, Verpackung oder Kennzeichnungsetikett bereithalten.
| ET | Arsti poole pöördudes võtta kaasa toote pakend või etikett.
| EL | Εάν ζητήσετε ιατρική συμβουλή, να έχετε μαζί σας τον περιέκτη του προϊόντος ή την ετικέτα.
| EN | If medical advice is needed, have product container or label at hand.
| FR | En cas de consultation d’un médecin, garder à disposition le récipient ou l’étiquette.
| GA | Más gá comhairle liachta, bíodh coimeádán nó lipéad an táirge ina aice láimhe.
▼M5
| HR | Ako je potrebna liječnička pomoć pokazati spremnik ili naljepnicu.
▼B
| IT | In caso di consultazione di un medico, tenere a disposizione il contenitore o l'etichetta del prodotto.
| LV | Medicīniska padoma nepieciešamības gadījumā attiecīgā informācija ir norādīta uz iepakojuma vai etiķetes.
| LT | Jei reikalinga gydytojo konsultacija, su savimi turėkite produkto talpyklą ar jo etiketę.
| HU | Orvosi tanácsadás esetén tartsa kéznél a termék edényét vagy címkéjét.
```

### eu-clp-regulation-1272-2008 p-a1902055f643e6dd7d03e298 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
| MT | Jekk ikun meħtieġ parir mediku, ara li jkollok il-kontenitur jew it-tikketta tal-prodott fil-qrib.
| NL | Bij het inwinnen van medisch advies, de verpakking of het etiket ter beschikking houden.
| PL | W razie konieczności zasięgnięcia porady lekarza należy pokazać pojemnik lub etykietę.
| PT | Se for necessário consultar um médico, mostre-lhe a embalagem ou o rótulo.
| RO | Dacă este necesară consultarea medicului, țineți la îndemână recipientul sau eticheta produsului.
| SK | Ak je potrebná lekárska pomoc, majte k dispozícii obal alebo etiketu výrobku.
| SL | Če je potreben zdravniški nasvet, mora biti na voljo posoda ali etiketa proizvoda.
| FI | Jos tarvitaan lääkinnällistä apua, näytä pakkaus tai varoitusetiketti.
| SV | Ha förpackningen eller etiketten till hands om du måste söka läkarvård.
P102 | Taal
| BG | Да се съхранява извън обсега на деца.
| ES | Mantener fuera del alcance de los niños.
| CS | Uchovávejte mimo dosah dětí.
| DA | Opbevares utilgængeligt for børn.
| DE | Darf nicht in die Hände von Kindern gelangen.
| ET | Hoida lastele kättesaamatus kohas.
| EL | Μακριά από παιδιά.
| EN | Keep out of reach of children.
| FR | Tenir hors de portée des enfants.
| GA | Coimeád as aimsiú leanaí.
```

### eu-clp-regulation-1272-2008 p-47634e71efa6cfd6a482a210 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
▼M5
| HR | Čuvati izvan dohvata djece.
▼B
| IT | Tenere fuori dalla portata dei bambini.
| LV | Sargāt no bērniem.
| LT | Laikyti vaikams neprieinamoje vietoje.
| HU | Gyermekektől elzárva tartandó.
| MT | Żommu ‘l bogħod minn fejn jistgħu jilħquh it-tfal.
| NL | Buiten het bereik van kinderen houden.
| PL | Chronić przed dziećmi.
| PT | Manter fora do alcance das crianças.
| RO | A nu se lăsa la îndemâna copiilor.
| SK | Uchovávajte mimo dosahu detí.
| SL | Hraniti zunaj dosega otrok.
| FI | Säilytä lasten ulottumattomissa.
| SV | Förvaras oåtkomligt för barn.
P103 | Taal
| BG | Преди употреба прочетете етикета.
| ES | Leer la etiqueta antes del uso.
| CS | Před použitím si přečtěte údaje na štítku.
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-417778be035ac2f740483f60 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
| EN | To avoid risks to human health and the environment, comply with the instructions for use.
| FR | Respectez les instructions d’utilisation pour éviter les risques pour la santé humaine et l’environnement.
| GA | Chun contúirtí do shláinte an duine agus don timpeallacht a sheachaint, clóigh leis na treoracha maidir le húsáid.
▼M5
| HR | Da bi se izbjegli rizici za zdravlje ljudi i okoliš, treba se pridržavati uputa za uporabu.
▼B
| IT | Per evitare rischi per la salute umana e per l'ambiente, seguire le istruzioni per l'uso.
| LT | Siekiant išvengti neigiamo poveikio žmonių sveikatai ir aplinkai, laikytis naudojimo instrukcijų.
| LV | Lai izvairītos no riska cilvēku veselībai un videi, ievērojiet lietošanas pamācību.
| HU | Az emberi egészség és a környezet veszélyeztetésének elkerülése érdekében be kell tartani a használati utasítás előírásait.
| MT | Biex jiġu evitati r-riskji għal saħħet il-bniedem u għall-ambjent, ħares l-istruzzjonijiet dwar l-użu.
| NL | Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen.
| PL | W celu uniknięcia zagrożeń dla zdrowia ludzi i środowiska, należy stosować się do instrukcji użycia.
| PT | Para evitar riscos para a saúde humana e para o ambiente, respeitar as instruções de utilização.
| RO | Pentru a evita riscurile pentru sănătatea umană și mediul înconjurător, respectați instrucțiunile de utilizare.
| SK | Dodržiavajte návod na používanie, aby ste zabránili vzniku rizík pre ľudské zdravie a životné prostredie.
| SL | Da bi se izognili tveganjem za ljudi in okolje, ravnajte v skladu z navodili za uporabo.
| FI | Noudata käyttöohjeita ihmisen terveydelle ja ympäristölle aiheutuvien vaarojen välttämiseksi.
| SV | För att undvika risker för människors hälsa och för miljön, följ bruksanvisningen.
BIJLAGE IV
```

### eu-clp-regulation-1272-2008 p-d888a7efaf28becda4cd1329 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
LIJST VAN VOORZORGSMAATREGELEN
▼M19
In deze bijlage wordt een matrix uiteengezet met daarin de aanbevolen veiligheidsaanbevelingen voor elke gevarenklasse en gevarencategorie per type veiligheidsaanbeveling. De matrix dient als leidraad om passende veiligheidsaanbevelingen te kiezen en bevat elementen voor alle categorieën veiligheidsaanbeveling. Alle specifieke elementen die verband houden met een bepaalde gevarenklasse, moeten worden gebruikt. Daarnaast worden zo nodig ook algemene, niet aan een specifieke gevarenklasse of -categorie verbonden veiligheidsaanbevelingen gebruikt.
Om bij de toepassing van veiligheidsaanbevelingen voor flexibiliteit te zorgen, wordt het combineren of consolideren van veiligheidsaanbevelingen aanbevolen om op het etiket ruimte te sparen en de leesbaarheid te verhogen. De matrix en de tabellen in deel 1 van deze bijlage bevatten een aantal gecombineerde veiligheidsaanbevelingen. Dit zijn echter slechts voorbeelden; leveranciers mogen de teksten van veiligheidsaanbevelingen verder combineren en consolideren daar waar dit de helderheid en begrijpelijkheid van informatie op etiketten verhoogt, overeenkomstig artikel 22 en artikel 28, lid 3.
Niettegenstaande artikel 22 mag de tekst van veiligheidsaanbevelingen die voorkomen op etiketten en veiligheidsinformatiebladen, enigszins afwijken van de in deze bijlage uiteengezette tekst, mits dergelijke afwijkingen bevorderlijk zijn voor de communicatie van veiligheidsinformatie en het veiligheidsadvies niet wordt afgezwakt of in het gedrang komt. Hierbij zijn inbegrepen spellingsvarianten, synoniemen en andere equivalente termen die passend zijn in de regio waar het product wordt geleverd en gebruikt.
▼M4
In de veiligheidsaanbevelingen worden vierkante haakjes […] gebruikt om aan te geven dat de tekst daartussen niet altijd van toepassing is, en alleen in bepaalde omstandigheden moet worden gebruikt. In zulke gevallen worden de voorwaarden voor gebruik van de tekst in kolom 5 uiteengezet.
▼M12
Een schuine streep [/] in de tekst van een veiligheidsaanbeveling in de kolom (2) geeft aan dat tussen de door die schuine streep gescheiden woorden of woordgroepen moet worden gekozen overeenkomstig de aanwijzingen van kolom (5).
▼M4
Drie punten […] in de tekst van een veiligheidsaanbeveling in kolom 2 worden gebruikt om aan te geven dat details over de te verstrekken gegevens te vinden zijn in kolom 5.
▼M12
Wanneer in de tekst in kolom 5 is aangegeven dat een veiligheidsaanbeveling kan worden weggelaten indien er een andere veiligheidsaanbeveling is vermeld op het etiket, kan deze informatie worden gebruikt voor de selectie van veiligheidsaanbeveling overeenkomstig de artikelen 22 en 28.
▼B
1. Deel 1: criteria voor de keuze van voorzorgsmaatregelen
Tabel 6.1
Algemene voorzorgsmaatregelen
Code | Algemene voorzorgsmaatregelen | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
P101 | Bij het inwinnen van medisch advies de verpakking of het etiket meenemen. | naar gelang van het geval | | Consumentenproducten
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-414d134f-dbb2-4d9c-b85c-73f1041cdbfa)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

### eu-clp-regulation-1272-2008 p-835d5dcf3f6b81de83375790 (context by lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc; excerpt; retrieve the complete passage with source.passages)

```text
648-029-00-3 | pyridine, alkylderivaten; ruwe teerbasen; [de complexe verzameling polygealkyleerde pyridinen, verkregen uit de destillatie van koolteer of als hoogkokend destillaat (boven ongeveer 150 oC (302 oF)) uit de reactie van ammoniak met aceetaldehyde, formaldehyde of paraformaldehyde.] | 269-929-9 | 68391-11-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-030-00-9 | teerbasen, kool, picolinefractie; gedestilleerde teerbasen; [pyridinebasen met een kooktraject van ongeveer 125 oC tot 160 oC (257 oF tot 320 oF) die worden verkregen door destillatie van geneutraliseerd zuurextract van de basebevattende teerfractie die wordt verkregen door de destillatie van bitumineuze koolteer. Bestaat voornamelijk uit lutidinen en picolinen.] | 295-548-2 | 92062-33-4 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-031-00-4 | teerbasen, kool, lutidinefractie; gedestilleerde teerbasen | 293-766-2 | 91082-52-9 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-032-00-X | extractieoliën (kool), teerbase, collidinefractie; gedestilleerde teerbasen; [het extract dat wordt gevormd door de zure extractie van basen uit aromatische oliën die afkomstig zijn uit ruwe koolteer, neutralisatie alsmede destillatie van de basen. Bestaat voornamelijk uit collidinen, aniline, toluïdinen, lutidinen en xylidinen.] | 273-077-3 | 68937-63-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-033-00-5 | teerbasen, kool, collidinefractie; gedestilleerde teerbasen; [de destillatiefractie met een kooktraject van ongeveer 181 oC tot 186 oC (356 oF tot 367 oF) die afkomstig is uit de ruwe basen die worden verkregen uit de geneutraliseerde zuurgeëxtraheerde basebevattende teerfracties die worden gevormd door de destillatie van bitumineuze koolteer. Bevat voornamelijk aniline en collidinen.] | 295-543-5 | 92062-28-7 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-034-00-0 | teerbasen, kool, anilinefractie; gedestilleerde teerbasen; [de destillatiefractie met een kooktraject van ongeveer 180 oC tot 200 oC (356 oF tot 392 oF) die afkomstig is uit de ruwe basen die worden verkregen door de verwijdering van fenolen en basen uit de gefenoliseerde olie die afkomstig is uit de destillatie van koolteer. Bevat voornamelijk aniline, collidinen, lutidinen en toluïdinen.] | 295-541-4 | 92062-27-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-035-00-6 | teerbasen, kool, toluïdinefractie; gedestilleerde teerbasen | 293-767-8 | 91082-53-0 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-036-00-1 | destillaten (aardolie), pyrolyseolie uit de alkeen-alkynproductie, gemengd met hogetemperatuurkoolteer, indeenfractie; geherdestilleerde fracties; [een complexe verzameling koolwaterstoffen die wordt verkregen als een herdestillaat uit de fractionele destillatie van bitumineuze hogetemperatuurkoolteer en residuoliën die zijn verkregen bij de pyrolytische productie van alkenen en alkynen uit aardolieproducten of aardgas. Bestaat voornamelijk uit indeen en heeft een kooktraject van ongeveer 160 oC tot 190 oC (320 oF tot 374 oF).] | 295-292-1 | 91995-31-2 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-037-00-7 | destillaten (kool), residuele pyrolyseoliën uit koolteer, naftaleenoliën; geherdestilleerde fracties; [het herdestillaat dat wordt verkregen uit de fractionele destillatie van bitumineuze hogetemperatuurkoolteer en residuele pyrolyseoliën, met een kooktraject van ongeveer 190 oC tot 270 oC (374 oF tot 518 oF). Bestaat voornamelijk uit gesubstitueerde bicyclische aromaten.] | 295-295-8 | 91995-35-6 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-038-00-2 | extractieoliën (kool), residuele pyrolyseoliën uit koolteer, naftaleenolie, herdestillaat; geherdestilleerde fracties; [het herdestillaat dat afkomstig is uit de fractionele destillatie van, van basen en fenolen ontdane, methylnaftaleenolie die wordt verkregen uit bitumineuze hogetemperatuurkoolteer en residuele pyrolyseoliën, met een kooktraject van ongeveer 220 oC tot 230 oC (428 oF tot 446 oF). Bestaat voornamelijk uit ongesubstitueerde en gesubstitueerde bicyclische aromatische koolwaterstoffen.] | 295-329-1 | 91995-66-3 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-039-00-8 | extractie-oliën (kool), koolteer en pyrolyse-residuoliën, naftaleenoliën; geherdestilleerde fracties; [een neutrale olie, die wordt verkregen door het van basen en fenolen ontdoen van de olie afkomstig uit de destillatie van hogetemperatuurteer en residuele pyrolyseoliën, met een kooktraject van 225 oC tot 255 oC (437 oF tot 491 oF). Bestaat voornamelijk uit gesubstitueerde bicyclische aromatische koolwaterstoffen.] | 310-170-0 | 122070-79-5 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-040-00-3 | extractieoliën (kool), koolteer en pyrolyse-residuoliën, naftaleenolie, destillatieresiduen geherdestilleerde fracties; [residu van de destillatie van, van fenolen en basen ontdane, methylnaftaleenolie (afkomstig uit bitumineuze koolteer en residuele pyrolyseoliën) met een kooktraject van 240 oC tot 260 oC (464 oF tot 500 oF). Bestaat voornamelijk uit gesubstitueerde bicyclische aromatische en heterocyclische koolwaterstoffen.] | 310-171-6 | 122070-80-8 | Carc. 1B Muta. 1B | H350 H340 | GHS08 Dgr | H350 H340 | | | J
648-041-00-9 | absorptieoliën, bicycloaromatische en heterocyclische koolwaterstoffractie; wasolie, herdestillaat; [een complexe verzameling koolwaterstoffen die wordt verkregen als een herdestillaat uit de destillatie van wasolie. Bestaat voornamelijk uit aromatische en heterocyclische koolwaterstoffen met twee ringen en heeft een kooktraject van ongeveer 260 oC tot 290 oC (500 oF tot 554 oF).] | 309-851-5 | 101316-45-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-042-00-4 | destillaten (koolteer), bovenste, rijk aan fluoreen; wasolie, herdestillaat; [een complexe verzameling koolwaterstof
[... 2614 more characters]
```

### eu-clp-regulation-1272-2008 p-b8b1bb00491a0616b6bffb9a (cited by lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc; excerpt; retrieve the complete passage with source.passages)

```text
[... 825 characters before]
 | | | M
648-051-00-3 | destillaten (koolteer), pek, pyreenfractie; zware antraceenolie, herdestillaat; [het herdestillaat dat wordt verkregen uit de gefractioneerde destillatie van pekdestillaat en een kooktraject heeft van ongeveer 380 oC tot 410 oC (716 oF tot 770 oF). Bestaat voornamelijk uit tri- en polynucleaire aromatische koolwaterstoffen en heterocyclische verbindingen.] | 295-313-4 | 91995-52-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-052-00-9 | paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kool; steenkoolteerextract; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatieteer met geactiveerde kool om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.] | 308-296-6 | 97926-76-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-053-00-4 | paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met klei; steenkoolteerextract; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatieteer met bentoniet om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.] | 308-297-1 | 97926-77-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-054-00-X | pek; pek | 263-072-4 | 61789-60-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
▼M22
648-055-00-5 | pek, koolteer, hoge temperatuur; [het residu dat wordt verkregen bij de destillatie van hogetemperatuurkoolteer. Het is een zwarte vaste stof met een verwekingstraject van ongeveer 30 °C tot 180 °C (86 °F tot 356 °F). Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 266-028-2 | 65996-93-2 | Carc. 1A Muta. 1B Repr. 1B | H350 H340 H360FD | GHS08 Dgr | H350 H340 H360FD
▼M16
648-056-00-0 | pek, koolteer, hoge temperatuur, met warmte behandeld; pek; [het met warmte behandelde residu van de destillatie van hogetemperatuurkoolteer. Het is een zwarte vaste stof met een verwekingstraject van ongeveer 80 oC tot 180 oC (176 oF tot 356 oF). Bestaat voornamelijk uit een complexe verzameling van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 310-162-7 | 121575-60-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-057-00-6 | pek, koolteer, hoge temperatuur, secundair; pek, herdestillaat; [het residu, verkregen tijdens de destillatie van hoogkokende fracties uit hogetemperatuurteer uit bitumineuze kool en/of pek-cokes-olie, met een verwekingspunt van 140 oC tot 170 oC (284 oF tot 392 oF)volgens DIN 52025. Bestaat voornamelijk uit tri- en polynucleaire aromatische verbindingen die ook heteroatomen bevatten.] | 302-650-3 | 94114-13-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-058-00-1 | residuen (koolteer), pekdestillatie-; pek, herdestillaat; [residu van de gefractioneerde destillatie van pekdestillaat, met een kooktraject van ongeveer 400 oC tot 470 oC (752 oF tot 846 oF). Bestaat voornamelijk uit polynucleaire aromatische koolwaterstoffen en heterocyclische verbindingen.] | 295-507-9 | 92061-94-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-059-00-7 | teer, kool, hoge temperatuur, destillatie- en opslagresiduen; steenkoolteer, vaste bestanddelen; [cokes en as bevattende vaste residuen die worden afgescheiden b
[... 3098 characters after]
```

### eu-clp-regulation-1272-2008 p-85b696d1cc51827529540d74 (context by lk-462fb810-ea2a-40c1-a74d-5e3cb43fb1fc; excerpt; retrieve the complete passage with source.passages)

```text
648-067-00-0 | paraffinewassen (kool), bruinkool-hogetemperatuurteer, behandeld met kiezelzuur; steenkoolteerextract; [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van lignietcarbonisatie teer met kiezelzuur om sporenbestanddelen en onzuiverheden te verwijderen. Bestaat voornamelijk uit verzadigde vertakte en niet-vertakte koolwaterstoffen, overwegend groter dan C12.] | 308-298-7 | 97926-78-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-068-00-6 | teer, kool, lage temperatuur, destillatieresiduen; teerolie, bij middentemperaturen kokend; [residuen die worden verkregen uit de fractionele destillatie van bij lage temperatuur verkregen koolteer, waarbij oliën met een kookpunt tot ongeveer 300 oC (572 oF) worden verwijderd. Bestaat voornamelijk uit aromatische verbindingen.] | 309-887-1 | 101316-85-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-069-00-1 | pek, koolteer, lage temperatuur; pekresidu; [een complexe zwarte vaste of halfvaste stof die wordt verkregen uit de destillatie van een lagetemperatuurkoolteer. Verweekt in het traject van ongeveer 40 oC tot 180 oC (104 oF tot 356 oF). Bestaat voornamelijk uit een complex mengsel van koolwaterstoffen.] | 292-651-4 | 90669-57-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-070-00-7 | pek, koolteer, lage temperatuur, geoxideerd; pekresidu, geoxideerd; [het product dat wordt verkregen door het doorblazen met lucht, bij verhoogde temperatuur, van lagetemperatuur-koolteerpek Heeft een verwekingstraject van ongeveer 70 oC tot 180 oC (158 oF tot 356 oF). Bestaat voornamelijk uit een complex mengsel van koolwaterstoffen.] | 292-654-0 | 90669-59-3 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-071-00-2 | pek, koolteer, lage temperatuur, met warmte behandeld; pekresidu, geoxideerd; pekresidu, met warmte behandeld; [een complexe zwarte vaste stof die wordt verkregen door de warmtebehandeling van lagetemperatuur-koolteerpek. Heeft een verwekingstraject van ongeveer 50 oC tot 140 oC (122 oF tot 284 oF). Bestaat voornamelijk uit een complex mengsel van aromatische verbindingen.] | 292-653-5 | 90669-58-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-072-00-8 | destillaten (kool-aardolie), gecondenseerde ringen aromatisch; destillaten; [het destillaat van een mengsel van koolteer en aromatische aardoliestromen, met een destillatietraject van ongeveer 220 oC tot 450 oC (428 oF tot 842 oF). Bestaat voornamelijk samengesteld uit aromatische koolwaterstoffen met drie of vier gecondenseerde ringen.] | 269-159-3 | 68188-48-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-073-00-3 | aromatische koolwaterstoffen, C20-28-, polycyclisch, afkomstig uit de pyrolyse van gemengde koolteerpek, polyethyleen en polypropyleen; pyrolyseproducten; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de pyrolyse van gemengde koolteerpek, polyethyleen en polypropyleen. Bestaat voornamelijk uit polycyclische aromatische koolwaterstoffen, overwegend C20 tot en met C28, met een verwekingstraject van 100 oC tot 220 oC (212 oF tot 428 oF) volgens DIN 52025.]; | 309-956-6 | 101794-74-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-074-00-9 | aromatische koolwaterstoffen, C20-28-, polycyclisch, afkomstig uit de pyrolyse van gemengde koolteerpek en polyethyleen; pyrolyseproducten; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de pyrolyse van gemengde koolteerpek en polyethyleen. Bestaat voornamelijk uit polycyclische aromatische koolwaterstoffen, overwegend C20 tot en met C28, met een verwekingstraject van 100 oC tot 220 oC (212 oF tot 428 oF) volgens DIN 52025.] | 309-957-1 | 101794-75-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-075-00-4 | aromatische koolwaterstoffen, C20-28-, polycyclisch, afkomstig uit de pyrolyse van gemengde koolteerpek en polystyreen; pyrolyseproducten; [een complexe verzameling koolwaterstoffen die wordt verkregen uit de pyrolyse van gemengde koolteerpek, polyethyleen en polypropyleen. Bestaat voornamelijk uit polycyclische aromatische koolwaterstoffen, overwegend C20 tot en met C28, met een verwekingstraject van 100 oC tot 220 oC (212 oF tot 428 oF) volgens DIN 52025.] | 309-958-7 | 101794-76-7 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-076-00-X | pek, koolteer-aardolie; pekresiduen; [residu uit de destillatie van een mengsel van koolteer en aromatische aardoliestromen. Het is een vaste stof met een verwekingstraject van 40 oC tot 180 oC (140 oF tot 356 oF). Bestaat voornamelijk uit een complexe verzameling van aromatische koolwaterstoffen met drie- of meervoudig gecondenseerde ringen.] | 269-109-0 | 68187-57-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-077-00-5 | fenantreen, destillatieresiduen; zware antraceenolie, herdestillaat; [residu dat wordt verkregen bij de destillatie van ruwe fenantreen met een kooktraject van ongeveer 340 oC tot 420 oC (644 oF tot 788 oF). Bestaat voornamelijk uit fenantreen, antraceen en carbazool.] | 310-169-5 | 122070-78-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-078-00-0 | destillaten (koolteer), bovenste, fluoreenvrij; wasolie, herdestillaat; [een complexe verzameling van koolwaterstoffen die wordt verkregen door de kristallisatie van teerolie. Bestaat uit aromatische polycyclische koolwaterstoffen, voornamelijk difenyl, dibenzofuran en acenafteen.] | 284-899-7 | 84989-10-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-079-00-6 | antraceenolie; antraceenolie; [een complexe verzameling polycyclische aromatische koolwaterstoffen die wordt verkregen uit koolteer met een destillatietraject van ongeveer 300 oC tot 400 oC (572 oF tot 752 oF). Bestaat voornamelijk uit fenantreen, antraceen en carbazool.] | 292-602-7 | 90640-80-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | M
648-080-00-1 | residuen (koolteer), creosootolie-destillatie; wasolie, herdestillaat; [het residu van de fractionele destillatie van wasolie, met een kooktraject van ongeveer 270 oC tot 330 oC (518 oF tot 626 oF). Bestaat voornamelijk uit bicyc
[... 2824 more characters]
```

### eu-clp-regulation-1272-2008 p-055cdb1a735521cd9f4ec5c9 (context by lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438; excerpt; retrieve the complete passage with source.passages)

```text
649-532-00-0 | extracten (aardolie), met oplosmiddel geraffineerde paraffinisch zwaar destillaat-oplosmiddel-; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen, verkregen als het extract van de herextractie van met oplosmiddel geraffineerd paraffinisch zwaar destillaat. Bestaat uit verzadigde en aromatische koolwaterstoffen, overwegend C20 tot en met C50.] | 272-180-0 | 68783-04-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-533-00-6 | extracten (aardolie), zware paraffinische destillaten, met oplosmiddel gedeasfalteerd; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen als het extract van een oplosmiddelextractie van paraffinisch zwaar destillaat.] | 272-342-0 | 68814-89-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-534-00-1 | extracten (aardolie), naftenisch zwaar destillaat-oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door de behandeling van een oplosmiddelextract van naftenisch zwaar destillaat met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C20 tot en met C50, en vormt een voltooide olie van ten minste 19 cSt bij 40 oC (100 SUS bij 100 oF). | 292-631-5 | 90641-07-9 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-535-00-7 | extracten (aardolie), paraffinisch zwaar destillaat-oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt gevormd door de behandeling van een oplosmiddelextract van paraffinisch zwaar destillaat met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit koolwaterstoffen, overwegend C21 tot en met C33, met een kooktraject van ongeveer 350 oC tot 480 oC (662 oF tot 896 oF).] | 292-632-0 | 90641-08-0 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-536-00-2 | extracten (aardolie), licht paraffinisch destillaat oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt gevormd door de behandeling van een oplosmiddelextract van paraffinisch licht destillaat met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit koolwaterstoffen, overwegend C17 tot en met C26, met een kooktraject van ongeveer 280 oC tot 400 oC (536 oF tot 752 oF).] | 292-633-6 | 90641-09-1 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-537-00-8 | extracten (aardolie), met waterstof behandeld paraffinisch licht destillaat-oplosmiddel-; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen als het extract uit oplosmiddelextractie van het middelste paraffinische, bij aftoppen verkregen, oplosmiddeldestillaat dat is behandeld met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C16 tot en met C36.] | 295-335-4 | 91995-73-2 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-538-00-3 | extracten (aardolie), naftenisch licht destillaat-oplosmiddel-, met waterstof ontzwaveld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van het, uit een oplosmiddelextractieproces verkregen, extract met waterstof in de aanwezigheid van een katalysator onder omstandigheden die primair gericht zijn op de verwijdering van zwavelverbindingen. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C15 tot en met C30. Deze stroom bevat waarschijnlijk 5 of meer gewichtsprocenten aromatische koolwaterstoffen met vier- tot zesvoudig gecondenseerde ringen.] | 295-338-0 | 91995-75-4 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-539-00-9 | extracten (aardolie), paraffinisch licht destillaat-oplosmiddel-, zuurbehandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen als een fractie uit de destillatie van een extract uit de oplosmiddelextractie van lichte paraffinische, bij aftoppen verkregen, destillaten uit aardolie dat is onderworpen aan een zuivering met zwavelzuur. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C16 tot en met C32.] | 295-339-6 | 91995-76-5 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-540-00-4 | extracten (aardolie), paraffinisch licht destillaat-oplosmiddel-, met waterstof ontzwaveld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie van een paraffinehoudend licht destillaat en wordt behandeld met waterstof om organische zwavel om te zetten in waterstofsulfide dat wordt verwijderd. Bestaat voornamelijk uit koolwaterstoffen, overwegend C15 tot en met C40, en vormt een voltooide olie met een viscositeit groter dan 10 cSt bij 40 oC.] | 295-340-1 | 91995-77-6 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-541-00-X | extracten (aardolie), lichte vacuümgasolie oplosmiddel-, met waterstof behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door oplosmiddelextractie uit lichte vacuümgasoliën uit aardolie en behandeld met waterstof in de aanwezigheid van een katalysator. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C13 tot en met C30.] | 295-342-2 | 91995-79-8 | Carc. 1B | H350 | GHS08 Dgr | H350 | | | L
649-542-00-5 | extracten (aardolie), paraffinisch zwaar destillaat-oplosmiddel-, met klei behandeld; aromatisch extract van destillaat (bewerkt); [een complexe verzameling koolwaterstoffen die wordt verkregen door behandeling van een aardoliefractie met een natuurlijke of gemodificeerde klei in een contact- of een percolatieproces waarbij sporen van polaire verbindingen en aanwezige onzuiverheden worden verwijderd. Bestaat voornamelijk uit aromatische koolwaterstoffen, overwegend C20 tot e
[... 4555 more characters]
```

### eu-clp-regulation-1272-2008 p-0043acb9c7df6ba2f5bf894b (cited by lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438)

```text
650-003-00-1 | fenson (ISO); 4-chloorfenylbenzeensulfonaat; | 201-274-6 | 80-38-6 | Acute Tox. 4 * Eye Irrit. 2 Aquatic Chronic 2 | H302 H319 H411 | GHS07 GHS09 Wng | H302 H319 H411
650-004-00-7 | norbormide (ISO); 5-(α-hydroxy-α-2-pyridylbenzyl)-7-(α-2-pyridylbenzylideen)bicyclo[2.2.1]hept-5-een-2,3-dicarboximide | 213-589-6 | 991-42-4 | Acute Tox. 4 * | H302 | GHS07 Wng | H302
650-005-00-2 | (2R,6aS,12aS)-1,2,6,6a,12,12a-hexahydro-2-isopropenyl-8,9-dimethoxychromeno[3,4-b]furo[2,3-h]chromeen-6-on, rotenon | 201-501-9 | 83-79-4 | Acute Tox. 3 * Eye Irrit. 2 STOT SE 3 Skin Irrit. 2 Aquatic Acute 1 Aquatic Chronic 1 | H301 H319 H335 H315 H400 H410 | GHS06 GHS09 Dgr | H301 H319 H335 H315 H410
650-006-00-8 | benquinox (ISO); p-benzochinon-1-benzoylhydrazon-4-oxim | 207-807-9 | 495-73-8 | Acute Tox. 3 * Acute Tox. 4 * | H301 H312 | GHS06 Dgr | H301 H312
650-007-00-3 | chloordimeform (ISO); N2-(4-chloor-o-tolyl)-N 1,N 1-dimethylformamidine | 228-200-5 | 6164-98-3 | Carc. 2 Acute Tox. 4 * Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H312 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H312 H302 H410
650-008-00-9 | drazoxolon (ISO); 4-(2-chloorfenylhydrazon)-3-methyl-5-isoxazolon | 227-197-8 | 5707-69-7 | Acute Tox. 3 * Aquatic Acute 1 Aquatic Chronic 1 | H301 H400 H410 | GHS06 GHS09 Dgr | H301 H410
650-009-00-4 | chloordimeform-hydrochloride; N'-(4-chloor-o-tolyl)-N,N-dimethylformamidine-monohydrochloride; N2-(4-chloor-o-tolyl)-N 1,N 1-dimethylformamidine-hydrochloride | 243-269-1 | 19750-95-9 | Carc. 2 Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H351 H302 H400 H410 | GHS08 GHS07 GHS09 Wng | H351 H302 H410
650-010-00-X | benzyl violet 4B; α-[4-(4-dimethylamino-α-{4-[ethyl(3-natriosulfonato-benzyl)amino] fenyl}benzylideen)cyclohexa-2,5-diënylideen(ethyl)ammonio]tolueen-3-sulfonaat | 216-901-9 | 1694-09-3 | Carc. 2 | H351 | GHS08 Wng | H351
650-012-00-0 | erioniet | — | 12510-42-8 | Carc. 1A | H350 | GHS08 Dgr | H350
650-013-00-6 | asbest | — — — — — — — | 12001-28-4 132207-32-0 12172-73-5 77536-66-4 77536-68-6 77536-67-5 12001-29-5 | Carc. 1A STOT RE 1 | H350 H372 ** | GHS08 Dgr | H350 H372 **
650-014-00-1 | diëthyl-2,4-dihydroxycyclodisiloxaan-2,4-diylbis(trimethyleen)difosfonaat, tetranatriumzout, reactieproducten met dinatriummetasilicaat | 401-770-4 | — | Skin Corr. 1B Acute Tox. 4 * | H314 H302 | GHS05 GHS07 Dgr | H314 H302
650-015-00-7 | pijnhars; colofonium | 232-475-7 232-484-6 277-299-1 | 8050-09-7 8052-10-6 73138-82-6 | Skin Sens. 1 | H317 | GHS07 Wng | H317
650-016-00-2 | minerale wol, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van meer dan 18 gewichtsprocent] | — | — | Carc. 2 | H351 | GHS08 Wng | H351 | | | AQR
650-017-00-8 | vuurvaste keramische vezels, vezels voor speciale toepassingen, tenzij elders in deze bijlage vermeld; [kunstmatige (silicaat)glasvezels met een willekeurige oriëntatie en een gehalte aan alkali- en aardalkalioxiden (Na2O + K2O + CaO + MgO + BaO) van ten hoogste 18 gewichtsprocent] | — | — | Carc. 1B | H350i | GHS08 Dgr | H350i | | | AR
650-018-00-3 | reactieproduct van: acetofenon, formaldehyde, cyclohexylamine, methanol en azijnzuur | 406-230-1 | — | Flam. Liq. 3 Carc. 2 Skin Corr. 1B Acute Tox. 4 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H226 H351 H314 H332 H317 H400 H410 | GHS02 GHS08 GHS05 GHS07 GHS09 Dgr | H226 H351 H314 H332 H317 H410
650-031-00-4 | bis(4-hydroxy-N-methylanilinium)sulfaat | 200-237-1 | 55-55-0 | Acute Tox. 4 * STOT RE 2 * Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H302 H373 ** H317 H400 H410 | GHS08 GHS07 GHS09 Wng | H302 H373 ** H317 H410
▼M15
650-032-00-X | cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol | — | 94361-06-5 | Repr. 1B Acute Tox. 3 STOT RE 2 Aquatic Acute 1 Aquatic Chronic 1 | H360D H301 H373 (lever) H400 H410 | GHS08 GHS06 GHS09 Dgr | H360D H301 H373 (lever) H410 | | M = 10 M = 1
▼M1 —————
▼M16
```

### eu-clp-regulation-1272-2008 p-150b8ce94630305d6bb3b9ed (context by lk-50fe1c42-33bc-4dcf-9567-1c3fbfd02438)

```text
650-041-00-9 | triasulfuron (ISO); 1-[2-(2-chloorethoxy)fenylsulfonyl]-3-(4-methoxy-6-methyl-1,3,5-triazine-2-yl)ureum | — | 82097-50-5 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
650-042-00-4 | reactieproduct van: polyethyleen-polyamine-(C16-C18)-alkylamiden met monothio-(C2)-alkylfosfonaten | 417-450-2 | — | Eye Irrit. 2 Skin Irrit. 2 Skin Sens. 1 Aquatic Chronic 3 | H319 H315 H317 H412 | GHS07 Wng | H319 H315 H317 H412
650-043-00-X | reactieproduct van: 3,5-bis-tert-butylsalicylzuur en aluminiumsulfaat | 420-310-3 | — | Acute Tox. 4 * Aquatic Acute 1 Aquatic Chronic 1 | H302 H400 H410 | GHS07 GHS09 Wng | H302 H410
650-044-00-5 | gemengde lineaire en vertakte C14-15-alcoholen, geëthoxyleerd, reactieproduct met epichloorhydrine | 420-480-9 | 158570-99-1 | Skin Irrit. 2 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H315 H317 H400 H410 | GHS07 GHS09 Wng | H315 H317 H410
650-045-00-0 | reactieproduct van: 1,2,3-propaantricarbonzuur, 2-hydroxy, diëthylester, 1-propanol en zirkonium-tetra-n-propanolaat | 417-110-3 | — | Flam. Liq. 2 Skin Irrit. 2 Eye Dam. 1 Aquatic Chronic 2 | H225 H315 H318 H411 | GHS02 GHS05 GHS09 Dgr | H225 H315 H318 H411
650-046-00-6 | di(tetramethylammonium)(29H,31H-ftalocyanine-N 29,N 30,N 31,N 32)disulfonamide-disulfonaat, koper(II)complex, derivaten | 416-180-2 | 12222-04-7 | Acute Tox. 4 * STOT RE 2 * Aquatic Chronic 2 | H302 H373 ** H411 | GHS08 GHS07 GHS09 Wng | H302 H373 ** H411
650-047-00-1 | dibenzylfenylsulfonium-hexafluoroantimonaat | 417-760-8 | 134164-24-2 | STOT RE 1 Acute Tox. 4 * Eye Dam. 1 Skin Sens. 1 Aquatic Chronic 2 | H372 ** H302 H318 H317 H411 | GHS08 GHS05 GHS07 GHS09 Dgr | H372 ** H302 H318 H317 H411
650-048-00-7 | reactieproduct van: borax, waterstofperoxide, azijnzuuranhydride en azijnzuur | 420-070-1 | — | Org. Perox. D **** Acute Tox. 4 * Acute Tox. 4 * Acute Tox. 4 * Skin Corr. 1A Aquatic Acute 1 | H242 H332 H312 H302 H314 H400 | GHS02 GHS05 GHS07 GHS09 Dgr | H242 H332 H312 H302 H314 H400
650-049-00-2 | 2-alkoyloxyethyl-hydrogeenmaleaat, waarbij alkoyl staat voor 70 tot 85 % onverzadigd octadecoyl, 0,5 tot 10 % verzadigd octadecoyl en 2 tot 18 % verzadigd hexadecoyl (in gewichtsprocenten) | 417-960-5 | — | Skin Irrit. 2 Eye Dam. 1 Skin Sens. 1 Aquatic Acute 1 Aquatic Chronic 1 | H315 H318 H317 H400 H410 | GHS05 GHS07 GHS09 Dgr | H315 H318 H317 H410
650-050-00-8 | reactiemassa van: 1-methyl-3-hydroxypropyl-3,5-[1,1-dimethylethyl]-4-hydroxydihydro-cinnamaat en/of 3-hydroxybutyl-3,5-[1,1-dimethylethyl]-4-hydroxydihydrocinnamaat; 1,3-butaandiol-bis[3-(3'-(1,1-dimethylethyl)-4'-hydroxyfenyl)propionaat]-isomeren; 1,3-butaandiol-bis[3-(3',5'-(1,1-dimethylethyl)-4'-hydroxyfenyl)propionaat]-isomeren; | 423-600-8 | — | Aquatic Chronic 2 | H411 | GHS09 | H411
650-055-00-5 | natriumzilverzirkoniumwaterstoffosfaat | 422-570-3 | 155925-27-2 | Aquatic Acute 1 Aquatic Chronic 1 | H400 H410 | GHS09 Wng | H410
▼M22
650-056-00-0 | dibutylbis(pentaan-2,4-dionato-O,O”)tin | 245-152-0 | 22673-19-4 | Repr. 1B STOT RE 1 | H360FD H372 (immuunsysteem) | GHS08 Dgr | H360FD H372 (immuunsysteem)
▼M23
650-057-00-6 | margosa-extract [koudgeperste olie van zaden van Azadirachta indica zonder dop, geëxtraheerd met superkritisch koolstofdioxide] | 283-644-7 | 84696-25-3 | Aquatic Chronic 3 | H412 | | H412
▼M31
650-058-00-1 | margosa-extract [van het zaad van Azadirachta indica, geëxtraheerd met water en verder behandeld met organische oplosmiddelen] | 283-644-7 | 84696-25-3 | Repr. 2 Skin Sens. 1 Aquatic Chronic 1 | H361d H317 H410 | GHS08 GHS07 GHS09 Wng | H361d H317 H410 | | M = 10
(*1) ATE's voor blootstellingsroutes via de mond en de huid worden uitgedrukt in mg/kg lg, wat milligram per kilogram lichaamsgewicht betekent. ▼B
▼M13 —————
▼B
```

### eu-clp-regulation-1272-2008 p-bc725bdef10cab3ee3818411 (cited by lk-571bb802-4dd9-413c-8d81-614ae7b997bd, lk-62b882e4-d7d6-423f-8681-46ae1b1b19b7)

```text
Noot N
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij kan worden aangetoond dat volledig bekend is hoe de raffinage daarvan is verlopen en kan worden aangetoond dat zij is geproduceerd uit een stof die niet kankerverwekkend is, in welk geval ook voor die gevarenklasse de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Noot P
De geharmoniseerde indeling van de stof als kankerverwekkend of mutageen is van toepassing, tenzij kan worden aangetoond dat zij minder dan 0,1 % (g/g) benzeen (Einecs-nr. 200-753-7) bevat, in welk geval ook voor die gevarenklassen de stof overeenkomstig titel II van deze verordening wordt ingedeeld.
Als de stof niet als kankerverwekkend of mutageen wordt ingedeeld, gelden hiervoor minimaal de voorzorgsmaatregelen (P102-)P260-P262-P301 + P310-P331.
Noot Q
De geharmoniseerde indeling van de stof als kankerverwekkend is van toepassing, tenzij zij aan een van de volgende voorwaarden voldoet:
— bij bepaling van de biologische persistentie in een kortdurende inhalatietest is gebleken dat de vezels met een lengte van meer dan 20 μm een gewogen halfwaardetijd van minder dan tien dagen hebben, of
— bij bepaling van de biologische persistentie in een kortdurende intratracheale instillatietest is gebleken dat de vezels langer dan 20 μm een gewogen halfwaardetijd van minder dan 40
dagen hebben, of
— uit een adequate intraperitoneale test is geen bovenmatige kankerverwekkendheid gebleken, of
— afwezigheid van substantiële pathogeniteit of neoplastische veranderingen in een geschikte inhalatietest op lange termijn.
Noot R
De geharmoniseerde indeling van een stof als kankerverwekkend is van toepassing, behalve in het geval van vezels waarvan het naar lengte gewogen meetkundig gemiddelde van de diameter (Length Weighted Geometric Mean Diameter — LWGMD), minus twee keer de meetkundige standaardfout, groter is dan 6 μm, zoals gemeten overeenkomstig testmethode A.22 in de bijlage bij Verordening (EG) nr. 440/2008 van de Commissie ( *4 ).
▼M15
Noot S
Voor deze stof is eventueel geen etiket overeenkomstig artikel 17 vereist (zie punt 1.3 van bijlage I) (tabel 3).
▼B
Noot T
Deze stof mag in de handel worden gebracht in een vorm die niet de fysische gevaren heeft die overeenkomen met de indeling in deel 3. Als uit de resultaten van de desbetreffende methode(n) overeenkomstig deel 2 van Bijlage I bij deze verordening blijkt dat de specifieke vorm waarin de stof in de handel gebracht wordt, deze fysische eigenschap of dit fysisch gevaar niet vertoont, wordt de stof ingedeeld aan de hand van de uitkomst van deze test(s). In het veiligheidsinformatieblad worden hierover gegevens verstrekt, waaronder een verwijzing naar de testmethode(n).
```

### eu-clp-regulation-1272-2008 p-1350f41e21f60fd637b41dbd (context by lk-5b62a318-bf1a-475c-8afb-7af71c49e1f4)

```text
1.2.4. Er kon geen juiste indeling voor fysische gevaren worden vastgesteld
Voor sommige vermeldingen kon geen juiste indeling voor fysische gevaren worden vastgesteld, omdat niet voldoende gegevens beschikbaar zijn om de indelingscriteria in deze verordening toe te passen. De vermelding kan worden geplaatst in een andere (ook hogere) categorie of zelfs een andere gevarenklasse dan aangegeven. De juiste indeling wordt bevestigd door tests.
De vermeldingen met fysische gevaren die door tests moeten worden bevestigd, worden aangegeven met **** in tabel 3.
▼M37
2. DEEL 2: DOSSIERS VOOR GEHARMONISEERDE INDELINGEN EN ETIKETTERINGEN
Dit deel bevat de algemene beginselen voor het opstellen van dossiers waarin een geharmoniseerde indeling en etikettering worden voorgesteld en gemotiveerd.
Voor de opzet en het formaat van dossiers worden de desbetreffende gedeelten van de hoofdstukken 1, 2 en 3 van bijlage I bij Verordening (EG) nr. 1907/2006 gevolgd.
Voor alle dossiers wordt eventuele relevante informatie uit de registratiedossiers in aanmerking genomen en kan alle verdere beschikbare informatie worden gebruikt. Bij gebruik van informatie over de gevaren die niet eerder aan het Agentschap is voorgelegd, wordt een deugdelijke onderzoekssamenvatting in het dossier opgenomen.
Een dossier voor geharmoniseerde indeling en etikettering bevat het volgende:
— Voorstel
Het voorstel bevat de identiteit van de desbetreffende stof(fen) en de voorgestelde geharmoniseerde indeling en etikettering.
— Motivering van de voorgestelde geharmoniseerde indeling en etikettering
Rekening houdend met de algemene beginselen in deel 1 van bijlage I bij deze verordening wordt een vergelijking van de beschikbare informatie met de criteria van de delen 2 tot en met 5 opgesteld en gedocumenteerd volgens het in deel B van het chemisch veiligheidsrapport in bijlage I bij Verordening (EG) nr. 1907/2006 vastgestelde formaat.
— Motivering van de voorgestelde groepering van stoffen met het oog op een geharmoniseerde indeling en etikettering
Wanneer voor een groep stoffen een voorstel voor een geharmoniseerde indeling en etikettering wordt gedaan, bevat het dossier een wetenschappelijke onderbouwing.
— Motivering in geval van stoffen met andere effecten op Gemeenschapsniveau.
In het geval van stoffen met andere effecten dan kankerverwekkendheid, mutageniteit, voortplantingstoxiciteit, hormoonontregelende werking voor de menselijke gezondheid of het milieu, persistent, bioaccumulerend en toxisch, zeer persistent en zeer bioaccumulerend, persistent, mobiel en toxisch, zeer persistent en zeer mobiel, en sensibilisatie van de luchtwegen wordt onderbouwd dat er een aantoonbare behoefte is aan optreden op het niveau van de Unie. Dit geldt niet voor een werkzame stof in de zin van Verordening (EG) nr. 1107/2009 of Verordening (EU) nr. 528/2012.
▼M15
3. DEEL 3: GEHARMONISEERDE INDELING EN ETIKETTERING
Tabel 3
```

### eu-ai-act-regulation-2024-1689 p-986d5b3c00a1ccb5f2c614c3 (context by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
Artikel 5
Verboden AI-praktijken
1.
De volgende AI-praktijken zijn verboden:
a)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat subliminale technieken waarvan personen zich niet bewust zijn of doelbewust manipulatieve of misleidende technieken gebruikt, met als doel of effect het gedrag van personen of een groep personen wezenlijk te verstoren door hun vermogen om een geïnformeerd besluit te nemen merkbaar te belemmeren, waardoor zij een besluit nemen dat zij anders niet hadden genomen, op een wijze die ertoe leidt of er redelijkerwijs waarschijnlijk toe zal leiden dat deze of andere personen, of een groep personen, aanzienlijke schade oplopen;
b)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat gebruikmaakt van de kwetsbaarheden van een natuurlijke persoon of specifieke groep personen als gevolg van hun leeftijd, handicap of een specifieke sociale of economische omstandigheid, met als doel of met als gevolg het gedrag van die persoon of personen die tot deze groep behoren, wezenlijk te verstoren op een wijze die ertoe leidt of waarvan redelijkerwijze te verwachten is dat deze ertoe zal leiden dat deze of andere personen aanzienlijke schade oplopen;
▼M1
b bis)
het in de handel brengen, het in gebruik stellen of het gebruiken van een AI-systeem dat realistische beelden, video’s, audio of soortgelijk materiaal genereert of manipuleert van de intieme delen van een identificeerbare natuurlijke persoon, of van een identificeerbare natuurlijke persoon die expliciete seksuele gedragingen verricht, zonder de vrijelijk gegeven, specifieke, geïnformeerde, ondubbelzinnige en uitdrukkelijke toestemming van die persoon voor die generatie of manipulatie;
b ter)
het in de handel brengen, in gebruik stellen of gebruiken van een AI-systeem dat materiaal of een voorstelling genereert of manipuleert in de zin van artikel 2, punten c) en e), van Richtlijn 2011/93/EU, behalve wanneer krachtens het nationale recht een „wederrechtelijke” verdediging van toepassing is;
▼B
c)
het in de handel brengen, het in gebruik stellen of het gebruiken van AI-systemen voor de evaluatie of classificatie van natuurlijke personen of groepen personen gedurende een bepaalde periode op basis van hun sociale gedrag of bekende, afgeleide of voorspelde persoonlijke of persoonlijkheidskenmerken, waarbij de sociale score een of beide van de volgende gevolgen heeft:
i)
de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen in een sociale context die geen verband houdt met de context waarin de data oorspronkelijk werden gegenereerd of verzameld;
ii)
de nadelige of ongunstige behandeling van bepaalde natuurlijke personen of groepen personen die ongerechtvaardigd of onevenredig met hun sociale gedrag of de ernst hiervan is;
```

### eu-ai-act-regulation-2024-1689 p-1cfbacdaedf6038df26a7167 (cited by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
d)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van een AI-systeem voor risicobeoordelingen van natuurlijke personen om het risico dat een natuurlijke persoon een strafbaar feit pleegt te beoordelen of te voorspellen, uitsluitend op basis van de profilering van een natuurlijke persoon of op basis van de beoordeling van diens persoonlijkheidseigenschappen en -kenmerken; dit verbod geldt niet voor AI-systemen die worden gebruikt ter ondersteuning van de menselijke beoordeling van de betrokkenheid van een persoon bij een criminele activiteit, die reeds op rechtstreeks met de criminele activiteit verband houdende objectieve en verifieerbare feiten is gebaseerd;
e)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen die databanken voor gezichtsherkenning aanleggen of aanvullen door ongerichte scraping van gezichtsafbeeldingen van internet of CCTV-beelden;
f)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van AI-systemen om emoties van een natuurlijke persoon op de werkplek en in het onderwijs uit af te leiden, behalve wanneer het gebruik van het AI-systeem is bedoeld om uit medische of veiligheidsoverwegingen te worden ingevoerd of in de handel te worden gebracht;
g)
het in de handel brengen, het voor dit specifieke doel in gebruik stellen of het gebruiken van systemen voor biometrische categorisering die natuurlijke personen individueel in categorieën indelen op basis van biometrische gegevens om hun ras, politieke opvattingen, lidmaatschap van een vakbond, religieuze of levensbeschouwelijke overtuigingen, seksleven of seksuele gerichtheid af te leiden; dit verbod geldt niet voor het labelen of filteren van rechtmatig verkregen biometrische datasets, zoals afbeeldingen, op basis van biometrische gegevens of categorisering van biometrische gegevens op het gebied van rechtshandhaving;
h)
het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, tenzij en voor zover een dergelijk gebruik strikt noodzakelijk is voor een van de volgende doelstellingen:
i)
het gericht zoeken naar specifieke slachtoffers van ontvoering, mensenhandel of seksuele uitbuiting van mensen, alsook het zoeken naar vermiste personen;
ii)
het voorkomen van een specifieke, aanzienlijke en imminente dreiging voor het leven of de fysieke veiligheid van natuurlijke personen of een reële en actuele of reële en voorspelbare dreiging van een terroristische aanslag;
iii)
de lokalisatie of identificatie van een persoon die ervan wordt verdacht een strafbaar feit te hebben gepleegd, ten behoeve van een strafrechtelijk onderzoek of vervolging of tenuitvoerlegging van een straf voor in bijlage II genoemde strafbare feiten waarop in de betrokken lidstaat een vrijheidsstraf of een tot vrijheidsbeneming strekkende maatregel staat met een maximumduur van ten minste vier jaar.
Punt h) van de eerste alinea doet geen afbreuk aan artikel 9 van Verordening (EU) 2016/679 voor de verwerking van biometrische gegevens voor andere doeleinden dan rechtshandhaving.
▼M1
1 bis.
Voor de toepassing van lid 1, eerste alinea, punten b bis) en b ter), is:
```

### eu-ai-act-regulation-2024-1689 p-76f0f39f5e9b62b0e4050c27 (context by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8)

```text
a)
het in lid 1, eerste alinea, punt b bis) of b ter), bedoelde in de handel brengen of in gebruik stellen van een AI-systeem dat het materiaal of de voorstelling genereert of manipuleert, alleen verboden indien:
i)
die generatie of manipulatie het beoogde doel van het AI-systeem is; of
ii)
het ontwerp, de training, de architectuur, de capaciteiten of de gebruikersgerichte functionaliteiten van het systeem maken dat het genereren of manipuleren een redelijkerwijs te voorzien en reproduceerbaar resultaat oplevert, zonder dat daarvoor aanzienlijke technische wijzigingen nodig zijn, en het systeem niet beschikt over redelijke en adequate technische veiligheidsmaatregelen en andere waarborgen om het genereren of manipuleren op betrouwbare wijze te voorkomen, rekening houdend met redelijkerwijs te voorzien misbruik, en om waargenomen of gemeld misbruik te corrigeren;
b)
het in lid 1, eerste alinea, punten b bis) en b ter, bedoelde gebruik van een AI-systeem dat het materiaal of de voorstelling genereert of manipuleert, alleen verboden wanneer de gebruiksverantwoordelijke het systeem gebruikt voor het genereren of manipuleren van dergelijk materiaal of een dergelijke voorstelling.
1 ter.
Voor de toepassing van lid 1, eerste alinea, punt b bis), vormt een AI-systeem dat materiaal zodanig manipuleert dat de blootstelling aan afgebeelde intieme delen niet toeneemt of dat de aard van afgebeelde seksueel expliciete gedragingen niet wordt gewijzigd, geen manipulatie.
▼B
2.
Het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving voor de in lid 1, eerste alinea, punt h), bedoelde doelstellingen wordt ingezet voor de in dat punt bedoelde doeleinden, uitsluitend om de identiteit van de specifiek beoogde persoon te bevestigen en daarbij wordt rekening gehouden met het volgende:
a)
de aard van de situatie die aanleiding geeft tot het mogelijke gebruik van het systeem, met inbegrip van de ernst, waarschijnlijkheid en omvang van de schade die zonder het gebruik van het systeem zou worden veroorzaakt;
b)
de gevolgen van het gebruik van het systeem voor de rechten en vrijheden van alle betrokken personen, en met name de ernst, waarschijnlijkheid en omvang van deze gevolgen.
Daarnaast moet het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving voor de in lid 1, eerste alinea, punt h), genoemde doelstellingen in overeenstemming zijn met noodzakelijke en evenredige waarborgen en voorwaarden in verband met het gebruik in overeenstemming met het nationale recht dat het gebruik ervan toelaat, en met name ten aanzien van de beperking in de tijd en de geografische en persoonlijke beperkingen. Het gebruik van het systeem voor biometrische identificatie op afstand in real time in openbare ruimten wordt alleen toegestaan indien de rechtshandhavingsinstantie een in artikel 27 voorziene effectbeoordeling op het gebied van de grondrechten heeft uitgevoerd en het systeem volgens artikel 49 in de EU-databank heeft geregistreerd. In naar behoren gemotiveerde spoedeisende gevallen kan echter met het gebruik van dergelijke systemen worden begonnen zonder de systemen in de EU-databank te registreren, op voorwaarde dat die registratie zonder onnodige vertraging wordt voltooid.
3.
Voor de toepassing van lid 1, eerste alinea, punt h), en lid 2, wordt elk gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving afhankelijk gesteld van een voorafgaande toestemming die wordt verleend door een gerechtelijke instantie of een onafhankelijke administratieve instantie, waarvan het besluit bindend is, van de lidstaat waarin het gebruik moet plaatsvinden en die wordt gegeven op verzoek en in overeenstemming met de gedetailleerde regels van het nationale recht als bedoeld in lid 5. In een naar behoren gemotiveerde spoedeisende situatie kan echter zonder toestemming met het gebruik van een dergelijk systeem worden begonnen, op voorwaarde dat een dergelijke toestemming zonder onnodige vertraging en ten minste binnen 24 uur wordt aangevraagd. Bij weigering van die toestemming wordt het gebruik onmiddellijk gestaakt en worden alle gegevens, resultaten en outputs van dat gebruik onmiddellijk verwijderd en gewist.
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8, lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521, lk-d79877b2-90cf-4e27-a8bc-b3272a854925, lk-de944847-848f-4f34-9630-0632961e3cc5, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8, lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521, lk-d79877b2-90cf-4e27-a8bc-b3272a854925, lk-de944847-848f-4f34-9630-0632961e3cc5, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-ac340ba7-0c6e-4dd2-b3c9-1b2adeb7aed8, lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521, lk-d79877b2-90cf-4e27-a8bc-b3272a854925, lk-de944847-848f-4f34-9630-0632961e3cc5, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d, lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-f9586dd430c274c30d44e9b3 (context by lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521)

```text
Artikel 71
EU-databank voor in bijlage III vermelde AI-systemen met een hoog risico
1.
De Commissie zorgt in samenwerking met de lidstaten voor het opzetten en onderhouden van een EU-databank met de in de leden 2 en 3 van dit artikel bedoelde informatie betreffende in artikel 6, lid 2, bedoelde AI-systemen met een hoog risico die overeenkomstig de artikelen 49 en 60 zijn geregistreerd en AI-systemen die niet als AI-systemen met een hoog risico worden beschouwd op grond van artikel 6, lid 3, en die zijn geregistreerd overeenkomstig artikel 6, lid 4 en artikel 49. Bij het vaststellen van de functionele specificaties van een dergelijke databank raadpleegt de Commissie de deskundigen ter zake, en bij het bijwerken van die functionele specificaties raadpleegt de Commissie de AI-board.
2.
De in afdelingen A en B van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de aanbieder of, in voorkomend geval, de gemachtigde.
3.
De in afdeling C van bijlage VIII vermelde gegevens worden in de EU-databank ingevoerd door de gebruiksverantwoordelijke die, overeenkomstig artikel 49, leden 3 en 4, een overheidsinstantie, agentschap of orgaan is of namens hen optreedt.
4.
Uitgezonderd voor het in artikel 49, lid 4, en artikel 60, lid 4, punt c), bedoelde deel is de informatie in de overeenkomstig artikel 49 geregistreerde EU-databank op gebruikersvriendelijke wijze openbaar toegankelijk. De informatie moet gemakkelijk te doorzoeken en machineleesbaar zijn. De overeenkomstig artikel 60 geregistreerde informatie is alleen toegankelijk voor markttoezichtautoriteiten en de Commissie, tenzij de aanbieder of potentiële aanbieder toestemming heeft gegeven om de informatie ook toegankelijk te maken voor het publiek.
5.
De EU-databank bevat alleen persoonsgegevens voor zover die nodig zijn voor het verzamelen en verwerken van informatie overeenkomstig deze verordening. Die informatie bevat de namen en contactgegevens van natuurlijke personen die verantwoordelijk zijn voor de registratie van het systeem en wettelijk gemachtigd zijn de aanbieder of de gebruiksverantwoordelijke, naargelang het geval, te vertegenwoordigen.
6.
De Commissie is voor de EU-databank de verantwoordelijke voor de verwerking. Zij stelt adequate technische en administratieve ondersteuning ter beschikking van aanbieders, potentiële aanbieders en gebruiksverantwoordelijken. De EU-databank voldoet aan de toepasselijke toegankelijkheidseisen.
HOOFDSTUK IX
MONITORING NA HET IN DE HANDEL BRENGEN, INFORMATIE-UITWISSELING EN MARKTTOEZICHT
AFDELING 1
Monitoring na het in de handel brengen
```

### eu-ai-act-regulation-2024-1689 p-f0bf8f68d9a2de96645ee720 (cited by lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 72
Monitoring door aanbieders na het in de handel brengen en plan voor monitoring na het in de handel brengen voor AI-systemen met een hoog risico
1.
Aanbieders moeten een systeem voor monitoring na het in de handel brengen vaststellen en documenteren op een manier die evenredig is aan de aard van de AI-technologieën en de risico’s van het AI-systeem met een hoog risico.
2.
Het systeem voor monitoring na het in de handel brengen verzamelt, documenteert en analyseert actief en systematisch relevante data die door gebruiksverantwoordelijken kunnen zijn verstrekt of via andere bronnen kunnen zijn verzameld, over de prestaties van AI-systemen met een hoog risico gedurende hun hele levensduur, en die de aanbieder in staat stellen na te gaan of AI-systemen blijvend voldoen aan de in hoofdstuk III, afdeling 2, vermelde voorschriften. In voorkomend geval omvat de monitoring na het in de handel brengen een analyse van de interactie met andere AI-systemen. Deze verplichting geldt niet voor gevoelige operationele gegevens van gebruiksverantwoordelijken die rechtshandhavingsinstanties zijn.
▼M1
3.
Het systeem voor monitoring na het in de handel brengen, is gebaseerd op een plan voor monitoring na het in de handel brengen. Het plan voor monitoring na het in de handel brengen, maakt deel uit van de in bijlage IV bedoelde technische documentatie. De Commissie stelt uiterlijk op 2 september 2027 richtsnoeren vast, met inbegrip van een model, voor het plan voor monitoring na het in de handel brengen en houdt daarbij zoveel mogelijk rekening met het advies van de AI-board.
▼B
4.
Voor AI-systemen met een hoog risico die onder de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie vallen, hebben aanbieders, indien er krachtens die wetgeving reeds een systeem en een plan voor monitoring na het in de handel brengen zijn vastgesteld, ten behoeve van de consistentie, ter vermijding van doublures en om extra lasten tot een minimum te beperken, de keuze om de noodzakelijke in de leden 1, 2 en 3 beschreven elementen te integreren, met gebruikmaking van het in lid 3 bedoelde model, in systemen en plannen die reeds bestaan op grond van die wetgeving, mits dat een gelijkwaardig beschermingsniveau garandeert.
De eerste alinea van dit lid is ook van toepassing op in punt 5 van bijlage III bedoelde aI-systemen met een hoog risico die in de handel worden gebracht of in gebruik worden gesteld door financiële instellingen waarvoor krachtens het Unierecht inzake financiële diensten vereisten met betrekking tot hun interne governance, regelingen of processen gelden.
AFDELING 2
Delen van informatie over ernstige incidenten
```

### eu-ai-act-regulation-2024-1689 p-656e652d721d92eb40fd8512 (cited by lk-ad638e3a-43b9-4c10-bf87-b5e13ae7c521, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 73
Melding van ernstige incidenten
1.
Aanbieders van in de Unie in de handel gebrachte AI-systemen met een hoog risico melden ernstige incidenten bij de markttoezichtautoriteiten van de lidstaten waarin dat incident heeft plaatsgevonden.
2.
De in lid 1 bedoelde melding wordt gedaan onmiddellijk nadat de aanbieder een oorzakelijk verband tussen het AI-systeem en het ernstige incident of de redelijke waarschijnlijkheid van een dergelijk verband heeft vastgesteld en in ieder geval uiterlijk 15 dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
Bij de in de eerste alinea bedoelde meldingstermijn wordt rekening gehouden met de ernst van het ernstige incident.
3.
Niettegenstaande lid 2 van dit artikel wordt bij een wijdverbreide inbreuk of een ernstig incident, zoals gedefinieerd in artikel 3, punt 49), b), de in lid 1 van dit artikel bedoelde melding onmiddellijk gedaan, doch uiterlijk twee dagen nadat de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van dat incident.
4.
Niettegenstaande lid 2 wordt bij overlijden van een persoon de melding gedaan onmiddellijk nadat de aanbieder of de gebruiksverantwoordelijke een oorzakelijk verband heeft vastgesteld, of zodra hij of zij dit vermoedt, tussen het AI-systeem met een hoog risico en het ernstige incident, doch uiterlijk tien dagen na de datum waarop de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke zich bewust wordt van het ernstige incident.
5.
Indien dit nodig is om tijdige melding te waarborgen, kan de aanbieder of, in voorkomend geval, de gebruiksverantwoordelijke een eerste, onvolledige, melding doen die wordt gevolgd door een volledige melding.
6.
Na de melding van een ernstig incident op grond van lid 1 verricht de aanbieder onverwijld het nodige onderzoek in verband met het ernstige incident en het betrokken AI-systeem. Dit omvat een risicobeoordeling van het incident en corrigerende maatregelen.
De aanbieder werkt tijdens het in de eerste alinea genoemde onderzoek samen met de bevoegde autoriteiten en, in voorkomend geval, met de betrokken aangemelde instantie, en verricht geen onderzoek waarbij het AI-systeem wordt gewijzigd op een wijze die van invloed kan zijn op de latere evaluatie van de oorzaken van het incident, zonder de bevoegde autoriteiten daarvan vooraf in kennis te stellen.
7.
Na ontvangst van een melding met betrekking tot een ernstig incident als bedoeld in artikel 3, punt 49), c), stelt de betrokken markttoezichtautoriteit de in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen in kennis. De Commissie ontwikkelt specifieke richtsnoeren om nakoming van de in lid 1 van dit artikel vermelde verplichtingen te vergemakkelijken. Die richtsnoeren worden uiterlijk op 2 augustus 2025 uitgevaardigd en worden regelmatig geëvalueerd.
8.
De markttoezichtautoriteit neemt passende maatregelen, zoals bedoeld in artikel 19 van Verordening (EU) 2019/1020, binnen zeven dagen na de datum waarop zij de in lid 1 van dit artikel bedoelde kennisgeving heeft ontvangen, en volgt de kennisgevingsprocedures waarin die verordening voorziet.
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-d79877b2-90cf-4e27-a8bc-b3272a854925, lk-de944847-848f-4f34-9630-0632961e3cc5, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-d79877b2-90cf-4e27-a8bc-b3272a854925, lk-de944847-848f-4f34-9630-0632961e3cc5, lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (context by lk-d79877b2-90cf-4e27-a8bc-b3272a854925, lk-de944847-848f-4f34-9630-0632961e3cc5, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
„AI-systeem”: een op een machine gebaseerd systeem dat is ontworpen om met verschillende niveaus van autonomie te werken en dat na het inzetten ervan aanpassingsvermogen kan vertonen, en dat, voor expliciete of impliciete doelstellingen, uit de ontvangen input afleidt hoe output te genereren zoals voorspellingen, inhoud, aanbevelingen of beslissingen die van invloed kunnen zijn op fysieke of virtuele omgevingen;
2)
„risico”: de combinatie van de kans op schade en de ernst van die schade;
3)
„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;
4)
„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;
5)
„gemachtigde”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een schriftelijke machtiging heeft gekregen en aanvaard van een aanbieder van een AI-systeem of een AI-model voor algemene doeleinden om namens die aanbieder de verplichtingen en procedures van deze verordening respectievelijk na te komen en uit te voeren;
6)
„importeur”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een AI-systeem in de handel brengt dat de naam of het merk van een in een derde land gevestigde natuurlijke of rechtspersoon draagt;
7)
„distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de aanbieder of de importeur, die een AI-systeem in de Unie op de markt aanbiedt;
8)
„operator”: een aanbieder, productfabrikant, gebruiksverantwoordelijke, gemachtigde, importeur of distributeur;
9)
```

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
9.
Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten.
▼C2
10.
Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan.
11.
De nationale bevoegde autoriteiten stellen de Commissie onmiddellijk in kennis van elk ernstig incident, ongeacht of zij al dan niet maatregelen hebben getroffen, overeenkomstig artikel 20 van Verordening (EU) 2019/1020.
▼B
AFDELING 3
Handhaving
```

### eu-ai-act-regulation-2024-1689 p-7703580785ce574fb8a401e5 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
36)
„biometrische verificatie”: de geautomatiseerde één-op-éénverificatie, met inbegrip van de authenticatie, van de identiteit van natuurlijke personen door hun biometrische gegevens te vergelijken met eerder verstrekte biometrische gegevens;
37)
„bijzondere categorieën persoonsgegevens”: de categorieën persoonsgegevens als bedoeld in artikel 9, lid 1, van Verordening (EU) 2016/679, artikel 10 van Richtlijn (EU) 2016/680 en artikel 10, lid 1, van Verordening (EU) 2018/1725;
38)
„gevoelige operationele gegevens”: operationele gegevens met betrekking tot activiteiten op het gebied van preventie, opsporing, onderzoek of vervolging van strafbare feiten waarvan de openbaarmaking de integriteit van strafprocedures in het gedrang zou kunnen brengen;
39)
„systeem voor het herkennen van emoties”: een AI-systeem dat is bedoeld voor het vaststellen of afleiden van de emoties of intenties van natuurlijke personen op basis van hun biometrische gegevens;
40)
„systeem voor biometrische categorisering” een AI-systeem dat is bedoeld voor het indelen van natuurlijke personen in specifieke categorieën op basis van hun biometrische gegevens, tenzij dit een aanvulling vormt op een andere commerciële dienst en om objectieve technische redenen strikt noodzakelijk is;
41)
„systeem voor biometrische identificatie op afstand”: een AI-systeem dat is bedoeld voor het identificeren van natuurlijke personen, zonder dat zij daar actief bij betrokken zijn en doorgaans van een afstand, door middel van vergelijking van de biometrische gegevens van een persoon met de biometrische gegevens die zijn opgenomen in een referentiedatabank;
42)
„systeem voor biometrische identificatie op afstand in real time”: een systeem voor biometrische identificatie op afstand, waarbij het vastleggen van biometrische gegevens, de vergelijking en de identificatie zonder significante vertraging plaatsvinden, zowel wanneer de identificatie niet enkel onmiddellijk plaatsvindt, maar ook wanneer de identificatie met beperkte korte vertragingen plaatsvindt, om omzeiling te voorkomen;
43)
„systeem voor biometrische identificatie op afstand achteraf”: een ander biometrisch systeem voor de identificatie op afstand dan een systeem voor biometrische identificatie op afstand in real time;
44)
„openbare ruimte”: een fysieke plek die in publieke of private handen is en toegankelijk is voor een onbepaald aantal natuurlijke personen, ongeacht of bepaalde voorwaarden voor de toegang van toepassing zijn, en ongeacht eventuele capaciteitsbeperkingen;
45)
„rechtshandhavingsinstantie”:
```

### eu-ai-act-regulation-2024-1689 p-bdeef1367d5a51839c3aade9 (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
a)
iedere overheidsinstantie die bevoegd is voor de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid, of
b)
ieder ander orgaan dat of iedere andere entiteit die krachtens het recht van de lidstaten is gemachtigd openbaar gezag en openbare bevoegdheden uit te oefenen met het oog op de voorkoming van, het onderzoek naar, de opsporing en de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
46)
„rechtshandhaving”: activiteiten die worden verricht door of namens rechtshandhavings-instanties met het oog op de voorkoming van, het onderzoek naar, de opsporing of de vervolging van strafbare feiten of de uitvoering van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid;
47)
„AI-bureau”: de taak van de Commissie waarbij zij bijdraagt aan de uitvoering van, de monitoring van en het toezicht op AI-systemen en AI-modellen voor algemene doeleinden, en AI-governance, als bepaald in het besluit van de Commissie van 24 januari 2024; verwijzingen in deze verordening naar het AI-bureau worden begrepen als verwijzingen naar de Commissie;
48)
„nationale bevoegde autoriteit”: een aanmeldende autoriteit of een de markttoezichtautoriteit; wat betreft AI-systemen die door instellingen, organen en instanties van de EU in gebruik worden gesteld of worden gebruikt, worden verwijzingen naar nationale bevoegde autoriteiten of markttoezichtautoriteiten in deze verordening begrepen als verwijzingen naar de Europese Toezichthouder voor gegevensbescherming;
49)
„ernstig incident”: een incident of gebrekkig functioneren van een AI-systeem dat direct of indirect leidt tot:
a)
het overlijden van een persoon of ernstige schade voor de gezondheid van een persoon;
b)
een ernstige en onomkeerbare verstoring van het beheer of de exploitatie van kritieke infrastructuur;
c)
een schending van de uit het recht van de Unie voortvloeiende verplichtingen ter bescherming van de grondrechten;
d)
ernstige schade aan eigendommen of het milieu;
```

### eu-ai-act-regulation-2024-1689 p-b7b97e893121fd2b1f539379 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
50)
„persoonsgegevens”: persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
51)
„niet-persoonsgebonden gegevens”: andere gegevens dan persoonsgegevens zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2016/679;
52)
„profilering”: profilering zoals gedefinieerd in artikel 4, punt 4, van Verordening (EU) 2016/679;
53)
„plan voor testen onder reële omstandigheden”: een document waarin de doelstellingen, methode, geografische reikwijdte, betrokken personen, duur, monitoring, organisatie en wijze van uitvoering van een test onder reële omstandigheden worden omschreven;
54)
„testomgevingsplan”: tussen de deelnemende aanbieder en de bevoegde autoriteit overeengekomen document waarin de doelstellingen, de voorwaarden, het tijdschema, de methode en de vereisten voor de in de testomgeving uitgevoerde activiteiten worden beschreven;
55)
„AI-testomgeving voor regelgeving”: een door een bevoegde autoriteit opgezet gecontroleerd kader dat aanbieders of toekomstige aanbieders van AI-systemen de mogelijkheid biedt een innovatief AI-systeem te ontwikkelen, trainen, valideren en testen, zo nodig onder reële omstandigheden, volgens een testomgevingsplan, voor een beperkte periode en onder begeleiding van een toezichthouder;
56)
„AI-geletterdheid”: vaardigheden, kennis en begrip die aanbieders, gebruiksverantwoordelijken en betrokken personen, rekening houdend met hun respectieve rechten en plichten in het kader van deze verordening, in staat stellen geïnformeerd AI-systemen in te zetten en zich bewuster te worden van de kansen en risico’s van AI en de mogelijke schade die zij kan veroorzaken;
57)
„testen onder reële omstandigheden”: het tijdelijk testen van een AI-systeem voor zijn beoogde doel onder reële omstandigheden buiten een laboratorium of anderszins gesimuleerde omgeving teneinde betrouwbare en robuuste gegevens te verkrijgen, en te beoordelen en te verifiëren of het AI-systeem overeenstemt met de voorschriften van deze verordening en het wordt niet aangemerkt als het in de handel brengen of in gebruik stellen van het AI-systeem in de zin van deze verordening, mits aan alle in artikel 57 of artikel 60 vastgestelde voorwaarden is voldaan;
58)
„proefpersoon” in het kader van tests onder reële omstandigheden: een natuurlijk persoon die deelneemt aan een test onder reële omstandigheden;
59)
„geïnformeerde toestemming”: de vrijelijk gegeven, specifieke, ondubbelzinnige en vrijwillige uiting door een proefpersoon van zijn of haar bereidheid deel te nemen aan een bepaalde test onder reële omstandigheden, na geïnformeerd te zijn over alle aspecten van de test die van belang zijn voor zijn of haar beslissing om deel te nemen;
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

### eu-ai-act-regulation-2024-1689 p-b082dc361adc270efaf212cf (cited by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
In afwijking van artikel 73 melden aanbieders van AI-systemen met een hoog risico die op grond van lid 1 van dit artikel onder de bevoegdheid van het AI-bureau vallen, elk ernstig incident aan het AI-bureau. Artikel 73, leden 2 tot en met 9, is van overeenkomstige toepassing. Het AI-bureau geeft de relevante informatie onverwijld door aan de markttoezichtautoriteit van de lidstaat op het grondgebied waarvan de aanbieder of zijn wettelijke vertegenwoordiger zich bevindt.
1 ter.
De autoriteiten die betrokken zijn bij de toepassing van deze verordening werken actief samen met het AI-bureau en bieden het AI-bureau de nodige bijstand voor de uitoefening van zijn bevoegdheden, met inbegrip van, in voorkomend geval, met betrekking tot inspecties of andere handhavingsmaatregelen die op het grondgebied van een lidstaat moeten worden uitgevoerd. Daartoe beschikken die autoriteiten over de bevoegdheden waarin wordt voorzien op grond van deze verordening en Verordening (EU) 2019/1020, en in voorkomend geval en beperkt tot wat nodig is om hun taken uit hoofde van dit lid te vervullen, overeenkomstig de toepasselijke nationale procedures.
1 quater.
Bij het nemen van onderzoeks- of handhavingsmaatregelen op het grondgebied van een lidstaat waarbij toegang tot de gegevens of het AI-systeem van een overheidsinstantie betrokken is, wordt het AI-bureau bijgestaan door de relevante markttoezichtautoriteit.
1 quinquies.
Alvorens een besluit te nemen dat tot gevolg zou hebben dat het op een nationale markt aanbieden of in gebruik stellen van het AI-systeem wordt verboden of beperkt, of een besluit om het AI-systeem uit de handel te nemen of terug te roepen van die markt, stelt het AI-bureau de voor die markt bevoegde markttoezichtautoriteit zonder onnodige vertraging in kennis van zijn voornemen om een dergelijk besluit te nemen. Het AI-bureau raadpleegt in voorkomend geval de bij de toepassing van deze verordening betrokken autoriteiten over alle aangelegenheden die verband houden met de toepassing en handhaving van deze verordening.
1 sexies.
Het AI-bureau is bevoegd voor conformiteitsbeoordelingen en tests ten aanzien van in lid 1 van dit artikel bedoelde AI-systemen als die zijn ingedeeld als AI-systemen met een hoog risico en onderworpen zijn aan conformiteitsbeoordelingen door derden op grond van artikel 43, voordat dergelijke AI-systemen in de handel worden gebracht of in gebruik worden gesteld. Bij deze tests en beoordelingen wordt nagegaan of de systemen voldoen aan de desbetreffende eisen van deze verordening en overeenkomstig deze verordening in de Unie in de handel mogen worden gebracht of in gebruik worden gesteld. De Commissie vertrouwt de uitvoering van deze tests of beoordelingen toe aan overeenkomstig deze verordening aangewezen aangemelde instanties, in welk geval de aangemelde instantie namens de Commissie optreedt. Indien een aangemelde instantie waaraan de Commissie uit hoofde van dit lid taken heeft gedelegeerd, deze taken niet naar behoren uitvoert, kan de Commissie de delegatie met onmiddellijke ingang intrekken.
De vergoedingen voor test- en beoordelingsactiviteiten worden opgelegd aan de aanbieder van een AI-systeem met een hoog risico die bij de Commissie een conformiteitsbeoordeling door een derde partij heeft aangevraagd. De aanbieder betaalt de kosten in verband met de diensten die de Commissie overeenkomstig dit artikel aan de aangemelde instanties toevertrouwt rechtstreeks aan de aangemelde instantie.
▼B
2.
Indien de relevante markttoezichtautoriteiten voldoende reden hebben om van mening te zijn dat AI-systemen voor algemene doeleinden die door gebruiksverantwoordelijken rechtstreeks kunnen worden gebruikt voor ten minste één doel dat op grond van deze verordening naar hoog risico is ingedeeld, niet in overeenstemming zijn met de voorschriften van deze verordening, werken zij samen met het AI-bureau om nalevingsevaluaties te verrichten, en stellen zij de AI-board en andere markttoezichtautoriteiten daarvan in kennis.
▼M1
2 bis.
Wanneer een markttoezichtautoriteit gegronde en voldoende redenen heeft om te vermoeden dat een aanbieder of gebruiksverantwoordelijke van een in lid 1 van dit artikel bedoeld AI-systeem inbreuk heeft gemaakt op deze verordening, kan zij het AI-bureau via het desbetreffende overeenkomstig artikel 70, lid 2, aangewezen centrale contactpunt verzoeken de zaak te beoordelen om de nodige toezichts- en handhavingsmaatregelen te nemen om een snelle naleving van deze verordening te waarborgen. Een dergelijk verzoek wordt terdege gemotiveerd en bevat ten minste het volgende:
a)
de naam van de betrokken aanbieder of gebruiksverantwoordelijke;
b)
een beschrijving van de relevante feiten, de bepalingen van deze verordening waarop inbreuk zou zijn gemaakt en alle gegronde en voldoende redenen om een inbreuk te vermoeden, waaronder in voorkomend geval een beschrijving van de negatieve gevolgen van de vermeende inbreuk;
```

### eu-ai-act-regulation-2024-1689 p-0d6e21b258d8a0e163a3f02d (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae)

```text
c)
de markttoezichtautoriteit die het verzoek indient.
Het AI-bureau houdt zoveel mogelijk rekening met het verzoek en de markttoezichtautoriteit werkt actief samen met het AI-bureau en verleent het de nodige bijstand bij de uitoefening van zijn bevoegdheden overeenkomstig lid 1 bis.
Het AI-bureau stelt het centrale contactpunt zonder onnodige vertraging en in elk geval uiterlijk vier maanden na ontvangst van het verzoek in kennis van zijn voornemen om zijn bevoegdheden overeenkomstig artikel 75 bis uit te oefenen of van de redenen waarom het zijn bevoegdheden niet uitoefent. Indien het AI-bureau besluit zijn bevoegdheden overeenkomstig artikel 75 bis uit te oefenen, stelt het dat centrale contactpunt periodiek in kennis van belangrijke ontwikkelingen in de procedure en de uitkomst van die procedure, zonder vertrouwelijke informatie openbaar te maken.
▼B
3.
Indien een markttoezichtautoriteit haar onderzoek naar het AI-systeem met een hoog risico niet kan afronden omdat zij geen toegang heeft tot bepaalde informatie met betrekking tot het AI-model voor algemene doeleinden, hoewel zij al het nodige heeft gedaan om die informatie te verkrijgen, kan zij een met redenen omkleed verzoek indienen bij het AI-bureau, waarmee de toegang tot die informatie wordt afgedwongen. In dat geval verstrekt het AI-bureau de verzoekende autoriteit onverwijld, en in ieder geval binnen dertig dagen, alle informatie die het relevant acht om vast te stellen of een AI-systeem met een hoog risico non-conform is. Markttoezichtautoriteiten waarborgen dat de door hen verkregen informatie overeenkomstig artikel 78 van deze verordening vertrouwelijk wordt behandeld. De procedure van hoofdstuk VI van Verordening (EU) 2019/1020 is van overeenkomstige toepassing.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-eec69d00-0933-4633-a142-a1ddb95bf4ae, lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op:
a)
aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;
b)
gebruiksverantwoordelijken van AI-systemen die in de Unie zijn gevestigd of er zich bevinden;
c)
aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;
d)
importeurs en distributeurs van AI-systemen;
e)
fabrikanten van producten die samen met hun product en onder hun eigen naam of merk een AI-systeem in de handel brengen of in gebruik stellen;
f)
gemachtigden van aanbieders die niet in de Unie gevestigd zijn;
g)
getroffen personen die zich in de Unie bevinden.
▼M1
2.
```

### eu-ai-act-regulation-2024-1689 p-a08e2b4e68504d56169e7821 (context by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
De bevoegde gerechtelijke instantie of onafhankelijke administratieve instantie, waarvan het besluit bindend is verleent de toestemming slechts wanneer zij op basis van objectief bewijs of duidelijke indicaties die aan haar zijn voorgelegd ervan overtuigd is dat het gebruik van het betreffende systeem voor biometrische identificatie op afstand in real time noodzakelijk is voor en evenredig is aan het bereiken van een van de in lid 1, eerste alinea, punt h), gespecificeerde doelstellingen, zoals genoemd in het verzoek en met name beperkt blijft tot wat strikt noodzakelijk is met betrekking tot de periode en de geografische en personele werkingssfeer. Bij haar beslissing over het verzoek houdt die instantie rekening met de in lid 2 bedoelde elementen. Een besluit dat nadelige rechtsgevolgen heeft voor een persoon mag niet uitsluitend worden genomen op basis van de output van het systeem voor biometrische identificatie op afstand in real time.
4.
Onverminderd lid 3 wordt elk gebruik van een systeem voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving gemeld bij de bevoegde markttoezichtautoriteit en de nationale gegevensbeschermingsautoriteit in overeenstemming met de in lid 5 bedoelde nationale regels. Die melding bevat ten minste de in lid 6 bepaalde informatie en bevat geen gevoelige operationele gegevens.
5.
Een lidstaat kan besluiten om te voorzien in de mogelijkheid om volledig of gedeeltelijk toestemming te verlenen voor het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving binnen de grenzen en onder de voorwaarden van lid 1, eerste alinea, punt h), en de leden 2 en 3. De betrokken lidstaten leggen in hun nationale recht de noodzakelijke gedetailleerde regels vast voor het verzoek om en de afgifte en het gebruik van, evenals het toezicht en verslaglegging in verband met, de in lid 3 bedoelde vergunningen. In deze regels wordt ook gespecificeerd voor welke doelstellingen van lid 1, eerste alinea, punt h), en voor welke strafbare feiten als bedoeld in punt h), iii), daarvan de bevoegde autoriteiten deze systemen mogen gebruiken met het oog op de rechtshandhaving. De lidstaten stellen de Commissie uiterlijk dertig dagen na de vaststelling van die regels in kennis. De lidstaten kunnen in overeenstemming met het Unierecht restrictievere wetgeving inzake het gebruik van systemen voor biometrische identificatie op afstand invoeren.
6.
Nationale markttoezichtautoriteiten en nationale gegevensbeschermingsautoriteiten van lidstaten die op grond van lid 4 in kennis zijn gesteld van het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, dienen bij de Commissie jaarverslagen over dat gebruik in. Daartoe verstrekt de Commissie de lidstaten en de nationale markttoezicht- en gegevensbeschermingsautoriteiten een sjabloon, met informatie over het aantal besluiten dat is genomen door bevoegde gerechtelijke instanties of een onafhankelijke administratieve instantie, waarvan het besluit bindend is overeenkomstig lid 3, alsook het resultaat van die besluiten.
7.
De Commissie publiceert jaarverslagen over het gebruik van systemen voor biometrische identificatie op afstand in real time in openbare ruimten met het oog op de rechtshandhaving, op basis van geaggregeerde gegevens in de lidstaten op basis van de in lid 6 bedoelde jaarverslagen. Die jaarverslagen bevatten geen gevoelige operationele gegevens van de gerelateerde rechtshandhavingsactiviteiten.
8.
Dit artikel doet geen afbreuk aan de verbodsbepalingen die van toepassing zijn wanneer een AI-praktijk een inbreuk vormt op het Unierecht.
HOOFDSTUK III
AI-SYSTEMEN MET EEN HOOG RISICO
AFDELING 1
Classificatie van AI-systemen als AI-systemen met een hoog risico
```

### eu-ai-act-regulation-2024-1689 p-d8a0aac205b4891fba2c60e7 (cited by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
Artikel 6
Classificatieregels voor AI-systemen met een hoog risico
1.
Ongeacht of een AI-systeem los van in de punten a) en b) bedoelde producten in de handel wordt gebracht of in gebruik wordt gesteld, wordt een AI-systeem als AI-systeem met een hoog risico beschouwd wanneer aan beide van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om te worden gebruikt als veiligheidscomponent van een product of het AI-systeem is zelf een product dat valt onder de in bijlage I opgenomen harmonisatiewetgeving van de Unie;
b)
voor het product waarvan het AI-systeem de veiligheidscomponent op grond van punt a) vormt of voor het AI-systeem als product zelf moet een conformiteits-beoordeling door een derde partij worden uitgevoerd met het oog op het in de handel brengen of in gebruik stellen van dat product op grond van de in bijlage I opgenomen harmonisatiewetgeving van de Unie.
▼M1
1 bis.
Voor de toepassing van deze verordening, met inbegrip van lid 1 van dit artikel, worden AI-systemen die uitsluitend worden gebruikt voor niet-veiligheidsgerelateerde aspecten van bijstand aan gebruikers, optimalisering van de prestaties, efficiëntie van de dienstverlening, automatisering of gemak of kwaliteitscontrole, niet als veiligheidscomponenten aangemerkt.
1 ter.
Niettegenstaande lid 1 bis worden AI-systemen waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid in gevaar zou brengen, beschouwd als veiligheidscomponenten.
1 quater.
Een product dat uitsluitend vanwege andere risico’s dan risico’s voor de gezondheid en veiligheid, met name risico’s in verband met de verdeling van het radiospectrum of elektromagnetische interferentie die geen gevolgen hebben voor de gezondheid en veiligheid, aan een conformiteitsbeoordeling door een derde partij moet worden onderworpen, wordt niet geacht aan de voorwaarde van lid 1, punt b), te voldoen.
▼B
2.
Naast de in lid 1 bedoelde AI-systemen met een hoog risico worden ook AI-systemen zoals bedoeld in bijlage III als AI-systeem met een hoog risico beschouwd.
3.
In afwijking van lid 2 wordt een in bijlage III bedoeld AI-systeem niet als AI-systeem met een hoog risico beschouwd wanneer het geen significant risico op schade voor de gezondheid, veiligheid of de grondrechten van natuurlijke personen inhoudt, onder meer doordat het de uitkomst van de besluitvorming niet wezenlijk beïnvloedt.
```

### eu-ai-act-regulation-2024-1689 p-7aca8284f01699e612a0c91d (context by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
De eerste alinea is van toepassing wanneer aan een van de volgende voorwaarden is voldaan:
a)
het AI-systeem is bedoeld om een beperkte procedurele taak uit te voeren;
b)
het AI-systeem is bedoeld om het resultaat van een eerder voltooide menselijke activiteit te verbeteren;
c)
het AI-systeem is bedoeld om besluitvormingspatronen of afwijkingen van eerdere besluitvormingspatronen op te sporen en is niet bedoeld om de eerder voltooide menselijke beoordeling zonder behoorlijke menselijke toetsing te vervangen of te beïnvloeden, of
d)
het AI-systeem is bedoeld om een voorbereidende taak uit te voeren voor een beoordeling die relevant is voor de in bijlage III vermelde gebruiksgevallen.
Niettegenstaande de eerste alinea wordt een in bijlage III bedoeld AI-systeem altijd als een AI-systeem met een hoog risico beschouwd indien het AI-systeem profilering van natuurlijke personen uitvoert.
4.
Een aanbieder die van mening is dat een in bijlage III bedoeld AI-systeem geen hoog risico inhoudt, documenteert zijn beoordeling voordat dat systeem in de handel wordt gebracht of in gebruik wordt gesteld. Die aanbieder is onderworpen aan de registratieverplichting van artikel 49, lid 2. Op verzoek van de nationale bevoegde autoriteiten verstrekt de aanbieder de documentatie van de beoordeling.
5.
De Commissie verstrekt na raadpleging van de Europese raad voor artificiële intelligentie (de „AI-board”) en uiterlijk op 2 februari 2026 richtsnoeren voor de praktische uitvoering van dit artikel in overeenstemming met artikel 96, samen met een uitgebreide lijst van praktische voorbeelden van gebruiksgevallen van AI-systemen met een hoog risico en zonder hoog risico.
6.
De Commissie is bevoegd overeenkomstig artikel 97 gedelegeerde handelingen vast te stellen om teneinde lid 3, tweede alinea, van dit artikel te wijzigen door nieuwe voorwaarden toe te voegen aan de daarin vastgelegde voorwaarden, of door hen te wijzigen, indien er concrete en betrouwbare bewijzen zijn voor het bestaan van AI-systemen die onder het toepassingsgebied van bijlage III vallen, maar die geen significant risico inhouden op schade voor de gezondheid, veiligheid of grondrechten van natuurlijke personen.
7.
De Commissie stelt overeenkomstig artikel 97 gedelegeerde handelingen vast om lid 3, tweede alinea, van dit artikel te wijzigen door de daarin vastgelegde voorwaarden te schrappen, indien er concrete en betrouwbare aanwijzingen zijn dat dit noodzakelijk is om het in deze verordening bepaalde niveau van bescherming van de gezondheid, de veiligheid en de grondrechten te behouden.
8.
Overeenkomstig de leden 6 en 7 van dit artikel vastgestelde wijzigingen van de in lid 3, tweede alinea, vastgelegde voorwaarden doen geen afbreuk aan het in deze verordening bepaalde algemene niveau van bescherming van de gezondheid, de veiligheid en de grondrechten, en zorgen voor samenhang met de op grond van artikel 7, lid 1, vastgestelde gedelegeerde handelingen en houdenrekening met markt- en technologische ontwikkelingen.
```

### eu-ai-act-regulation-2024-1689 p-83059fe26d5bf1956c357bfb (cited by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
„in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een AI-systeem of een AI-model voor algemene doeleinden;
10)
„op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een AI-systeem of een AI-model voor algemene doeleinden met het oog op distributie of gebruik op de markt van de Unie;
11)
„in gebruik stellen”: de directe levering van een AI-systeem aan de gebruiksverantwoordelijke voor het eerste gebruik of voor eigen gebruik in de Unie voor het beoogde doel;
12)
„beoogd doel”: het gebruik waarvoor een AI-systeem door de aanbieder is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de aanbieder in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
13)
„redelijkerwijs te voorzien misbruik”: het gebruik van een AI-systeem op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of redelijkerwijs te voorziene interactie met andere systemen, waaronder andere AI-systemen;
▼M1
14)
„veiligheidscomponent”: een component van een product of van een AI-systeem die een veiligheidsfunctie voor dat product of AI-systeem vervult of waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid van personen of eigendom in gevaar brengt; voor de toepassing van deze definitie vervult een component een veiligheidsfunctie wanneer het beoogde doel ervan is om risico’s voor de gezondheid en veiligheid van personen of eigendom te voorkomen of te beperken;
▼M1
14 bis)
„micro-, kleine en middelgrote onderneming” of „kmo”: een kleine, middelgrote of micro-onderneming zoals gedefinieerd in artikel 2 van de bijlage bij Aanbeveling 2003/361/EG;
14 ter)
„kleine midcaponderneming”: een kleine midcaponderneming zoals gedefinieerd in punt 2 van de bijlage bij Aanbeveling (EU) 2025/1099 van de Commissie;
▼B
15)
„gebruiksinstructies”: de door de aanbieder verstrekte informatie om de gebruiksverantwoordelijke te informeren over met name het beoogde doel en juiste gebruik van een AI-systeem;
```

### eu-ai-act-regulation-2024-1689 p-53e01651b0dcb38d30a1e185 (context by lk-f29c3e69-d28c-4803-bc26-3ba87548b12d)

```text
16)
„terugroepen van een AI-systeem”: een maatregel gericht op het retourneren aan de aanbieder, het buiten gebruik stellen of het onbruikbaar maken van een AI-systeem dat aan gebruiksverantwoordelijken ter beschikking is gesteld;
17)
„uit de handel nemen van een AI-systeem”: een maatregel waarmee wordt beoogd te voorkomen dat een AI-systeem dat zich in de toeleveringsketen bevindt, op de markt wordt aangeboden;
18)
„prestaties van een AI-systeem”: het vermogen van een AI-systeem om het beoogde doel te verwezenlijken;
19)
„aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en kennisgeving van de conformiteitsbeoordelingsinstanties en de monitoring hiervan;
20)
„conformiteitsbeoordeling”: het proces waarbij de naleving wordt aangetoond van de voorschriften van hoofdstuk III, afdeling 2, in verband met een AI-systeem met een hoog risico;
21)
„conformiteitsbeoordelingsinstantie”: een instantie die als derde partij conformiteits-beoordelingsactiviteiten verricht, zoals onder meer testen, certificeren en inspecteren;
22)
„aangemelde instantie”: een conformiteitsbeoordelingsinstantie die overeenkomstig deze verordening en andere relevante harmonisatiewetgeving van de Unie, is aangemeld;
23)
„substantiële wijziging”: een verandering van een AI-systeem nadat dit in de handel is gebracht of in gebruik is gesteld, die door de aanbieder niet is voorzien of gepland in de initiële conformiteitsbeoordeling en als gevolg waarvan de overeenstemming van het AI-systeem met de voorschriften van hoofdstuk III, afdeling 2, wordt beïnvloed, of die leidt tot een wijziging van het beoogde doel waarvoor het AI-systeem is beoordeeld;
24)
„CE-markering”: een markering waarmee een aanbieder aangeeft dat een AI-systeem in overeenstemming is met de voorschriften van hoofdstuk III, afdeling 2, en andere toepasselijke harmonisatiewetgeving van de Unie, die in het aanbrengen ervan voorzien;
25)
„systeem voor monitoring na het in de handel brengen”: alle door aanbieders van AI-systemen verrichte activiteiten voor het verzamelen en evalueren van ervaringen met door hen in de handel gebrachte of in gebruik gestelde AI-systemen, teneinde te kunnen vaststellen of er onmiddellijk corrigerende dan wel preventieve maatregelen nodig zijn;
```

### eu-ai-act-regulation-2024-1689 p-a8fe715aecd682c2e244ff4c (context by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 85
Recht om een klacht in te dienen bij een markttoezichtautoriteit
Onverminderd andere administratieve of gerechtelijke rechtsmiddelen kan elke natuurlijke of rechtspersoon die redenen heeft om van mening te zijn dat er inbreuk is gepleegd op de bepalingen van deze verordening, klachten indienen bij de relevante markttoezichtautoriteit.
Overeenkomstig Verordening (EU) 2019/1020 worden dergelijke klachten in aanmerking genomen ter uitvoering van markttoezichtactiviteiten en worden zij behandeld in overeenstemming met de specifieke procedures die de markttoezichtautoriteiten daartoe hebben vastgesteld.
```

### eu-ai-act-regulation-2024-1689 p-a541e76706b7ad19b0997f8e (cited by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 86
Recht op uitleg bij individuele besluitvorming
1.
Elke getroffen persoon op wie een besluit van toepassing is dat door de gebruiksverantwoordelijke wordt genomen op basis van de output van een in bijlage III vermeld AI-systeem met een hoog risico, met uitzondering van systemen die in punt 2 van die bijlage zijn vermeld, en dat rechtsgevolgen heeft voor die persoon, of op deze op vergelijkbare wijze aanzienlijke invloed heeft die hij of zij als nadelige gevolgen voor zijn of haar gezondheid, veiligheid of grondrechten beschouwt, heeft het recht om van de gebruiksverantwoordelijke duidelijke, inhoudelijke uitleg te verkrijgen bij de rol van het AI-systeem in de besluitvormingsprocedure en de voornaamste elementen van het genomen besluit.
2.
Lid 1 is niet van toepassing op het gebruik van AI-systemen waarvoor uitzonderingen op of beperkingen van de verplichting krachtens dat lid voortvloeien uit het Unierecht of het nationale recht in naleving van het Unierecht.
3.
Dit artikel is enkel van toepassing voor zover het Unierecht niet anderszins in het in lid 1 bedoelde recht voorziet.
```

### eu-ai-act-regulation-2024-1689 p-4cc7f8aff8b9a906be978915 (context by lk-f932b5b1-7b3f-43bb-b5ff-a41e8a146127)

```text
Artikel 87
Melding van inbreuken en bescherming van melders
Richtlijn (EU) 2019/1937 is van toepassing op het melden van inbreuken op deze verordening en op de bescherming van personen die dergelijke inbreuken melden.
AFDELING 5
Toezicht, onderzoek, handhaving en monitoring ten aanzien van aanbieders van AI-modellen voor algemene doeleinden
```

